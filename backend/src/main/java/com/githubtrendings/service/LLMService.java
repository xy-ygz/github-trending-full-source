package com.githubtrendings.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.githubtrendings.dto.RepositorySummaryDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Slf4j
@Service
@RequiredArgsConstructor
public class LLMService {
    
    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    
    @Value("${app.llm.api-url:https://api.openai.com/v1}")
    private String llmApiUrl;
    
    @Value("${app.llm.api-key:}")
    private String llmApiKey;
    
    /**
     * 生成项目总结
     */
    public RepositorySummaryDTO generateRepositorySummary(String repoName, String owner, String description) {
        try {
            String prompt = buildPrompt(repoName, owner, description);
            String response = callLLM(prompt);
            return parseResponse(repoName, owner, response);
        } catch (Exception e) {
            log.error("Failed to generate summary for repository: {}/{}", owner, repoName, e);
            return buildDefaultSummary(repoName, owner, description);
        }
    }
    
    /**
     * 调用 LLM API
     */
    private String callLLM(String prompt) {
        try {
            String requestBody = buildRequestBody(prompt);
            
            String response = webClient
                    .post()
                    .uri(llmApiUrl + "/chat/completions")
                    .header("Authorization", "Bearer " + llmApiKey)
                    .header("Content-Type", "application/json")
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();
            
            return extractContent(response);
        } catch (Exception e) {
            log.error("LLM API call failed", e);
            throw new RuntimeException("Failed to call LLM API", e);
        }
    }
    
    /**
     * 构建 LLM 请求体
     */
    private String buildRequestBody(String prompt) throws Exception {
        return objectMapper.writeValueAsString(new Object() {
            public String model = "gpt-3.5-turbo";
            public Object[] messages = {
                new Object() {
                    public String role = "system";
                    public String content = "你是一个专业的技术文档撰写专家。请用中文为 GitHub 项目生成简洁、专业的总结报告。";
                },
                new Object() {
                    public String role = "user";
                    public String content = prompt;
                }
            };
            public int max_tokens = 500;
            public double temperature = 0.7;
        });
    }
    
    /**
     * 从 LLM 响应中提取内容
     */
    private String extractContent(String response) throws Exception {
        JsonNode root = objectMapper.readTree(response);
        return root.path("choices")
                .get(0)
                .path("message")
                .path("content")
                .asText();
    }
    
    /**
     * 构建 Prompt
     */
    private String buildPrompt(String repoName, String owner, String description) {
        return String.format(
                "请为以下 GitHub 项目生成一份总结报告（中文）：\n\n" +
                "项目名称：%s\n" +
                "所有者：%s\n" +
                "项目描述：%s\n\n" +
                "请按以下格式生成报告：\n" +
                "1. 项目简介（2-3 句话）\n" +
                "2. 核心亮点（3-5 个要点）\n" +
                "3. 适用场景（2-3 个场景）\n\n" +
                "要求：内容简洁、通俗易懂、专业准确。",
                repoName, owner, description != null ? description : "暂无描述"
        );
    }
    
    /**
     * 解析 LLM 响应
     */
    private RepositorySummaryDTO parseResponse(String repoName, String owner, String response) {
        String[] sections = response.split("\\d+\\.");
        
        String summary = sections.length > 1 ? sections[1].trim() : response;
        String highlights = sections.length > 2 ? sections[2].trim() : "";
        String useCases = sections.length > 3 ? sections[3].trim() : "";
        
        return RepositorySummaryDTO.builder()
                .repositoryName(repoName)
                .owner(owner)
                .url("https://github.com/" + owner + "/" + repoName)
                .summary(summary)
                .highlights(highlights)
                .useCases(useCases)
                .build();
    }
    
    /**
     * 构建默认总结（当 LLM 调用失败时）
     */
    private RepositorySummaryDTO buildDefaultSummary(String repoName, String owner, String description) {
        return RepositorySummaryDTO.builder()
                .repositoryName(repoName)
                .owner(owner)
                .url("https://github.com/" + owner + "/" + repoName)
                .summary(description != null ? description : "项目总结生成失败，请稍后重试。")
                .highlights("暂无数据")
                .useCases("暂无数据")
                .build();
    }
}
