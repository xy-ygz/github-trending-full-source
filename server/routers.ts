import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // GitHub Trending features
  github: router({
    /**
     * Generate AI summary for a repository
     */
    summarizeRepo: publicProcedure
      .input(
        z.object({
          name: z.string(),
          description: z.string().nullable(),
          language: z.string().nullable(),
          topics: z.array(z.string()),
          stargazers_count: z.number(),
          forks_count: z.number(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const prompt = `请用中文为以下 GitHub 项目生成一份简洁的项目总结报告。

项目名称: ${input.name}
项目描述: ${input.description || "暂无描述"}
编程语言: ${input.language || "未指定"}
主题标签: ${input.topics.join(", ") || "无"}
星标数: ${input.stargazers_count}
Fork 数: ${input.forks_count}

请按以下格式生成总结（使用 Markdown）：

## 📌 项目简介
[用 1-2 句话简洁描述这个项目是干什么的]

## ✨ 核心亮点
- [亮点 1]
- [亮点 2]
- [亮点 3]

## 🎯 适用场景
[描述这个项目适合什么场景使用]

## 📊 项目热度
- 星标: ${input.stargazers_count}
- Fork: ${input.forks_count}
- 语言: ${input.language || "多语言"}

总结要求：
1. 通俗易懂，避免过度技术术语
2. 突出项目的核心价值和创新点
3. 简洁明快，不超过 200 字
4. 使用中文回复`;

          const response = await invokeLLM({
            messages: [
              {
                role: "system",
                content: "你是一个专业的技术项目分析师，擅长用通俗易懂的语言介绍开源项目。",
              },
              {
                role: "user",
                content: prompt,
              },
            ],
          });

          const summary =
            response.choices[0]?.message?.content || "无法生成总结";

          return {
            success: true,
            summary: summary,
          };
        } catch (error) {
          console.error("Failed to generate summary:", error);
          return {
            success: false,
            summary: "生成总结失败，请稍后重试",
          };
        }
      }),
  })
});

export type AppRouter = typeof appRouter;
