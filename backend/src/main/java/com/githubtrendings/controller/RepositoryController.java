package com.githubtrendings.controller;

import com.githubtrendings.dto.RepositorySummaryDTO;
import com.githubtrendings.service.LLMService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/repo")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class RepositoryController {
    
    private final LLMService llmService;
    
    /**
     * 生成项目 AI 总结
     */
    @PostMapping("/summarize")
    public ResponseEntity<?> summarizeRepository(@RequestBody Map<String, String> request) {
        try {
            String repoName = request.get("repoName");
            String owner = request.get("owner");
            String description = request.get("description");
            
            if (repoName == null || owner == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "repoName and owner are required"));
            }
            
            RepositorySummaryDTO summary = llmService.generateRepositorySummary(
                    repoName, owner, description
            );
            
            return ResponseEntity.ok(summary);
        } catch (Exception e) {
            log.error("Failed to summarize repository", e);
            return ResponseEntity.status(500)
                    .body(Map.of("error", "Failed to generate summary: " + e.getMessage()));
        }
    }
}
