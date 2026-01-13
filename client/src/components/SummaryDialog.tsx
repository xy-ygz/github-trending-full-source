/**
 * Summary Dialog Component
 * Displays AI-generated project summary in a modal dialog
 */

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Streamdown } from 'streamdown';
import { generateRepositorySummary } from '@/lib/api';
import { GitHubRepository } from '@/lib/github';

interface SummaryDialogProps {
  repo: GitHubRepository | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SummaryDialog({ repo, open, onOpenChange }: SummaryDialogProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSummary = async () => {
    if (!repo) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await generateRepositorySummary(
        repo.name,
        repo.owner.login,
        repo.description || undefined
      );

      // 格式化总结内容
      let summaryText = '';
      if (result.summary) {
        summaryText += `## 项目简介\n${result.summary}\n\n`;
      }
      if (result.highlights) {
        summaryText += `## 核心亮点\n${result.highlights}\n\n`;
      }
      if (result.useCases) {
        summaryText += `## 适用场景\n${result.useCases}`;
      }

      setSummary(summaryText || '生成总结失败，请稍后重试');
    } catch (err) {
      console.error('Failed to generate summary:', err);
      setError('生成总结失败，请稍后重试');
      setSummary(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    onOpenChange(newOpen);
    if (!newOpen) {
      setSummary(null);
      setError(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>📋 项目总结</span>
            {repo && (
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-normal text-primary hover:underline"
              >
                {repo.name}
              </a>
            )}
          </DialogTitle>
        </DialogHeader>

        {!summary && !isLoading && !error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-8 text-center"
          >
            <p className="text-muted-foreground mb-6">
              点击下方按钮生成 AI 驱动的项目总结报告
            </p>
            <Button
              onClick={generateSummary}
              disabled={isLoading}
              className="gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  生成中...
                </>
              ) : (
                '🤖 生成 AI 总结'
              )}
            </Button>
          </motion.div>
        )}

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 flex flex-col items-center justify-center"
          >
            <Loader2 className="w-8 h-8 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">正在生成总结...</p>
          </motion.div>
        )}

        {error && !isLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-8 text-center"
          >
            <p className="text-destructive mb-6">{error}</p>
            <Button
              onClick={generateSummary}
              disabled={isLoading}
              className="gap-2"
            >
              🔄 重试
            </Button>
          </motion.div>
        )}

        {summary && !isLoading && !error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="prose prose-invert max-w-none"
          >
            <Streamdown>{summary}</Streamdown>

            <div className="flex gap-2 mt-6 pt-4 border-t border-border">
              <Button
                variant="outline"
                onClick={generateSummary}
                disabled={isLoading}
              >
                🔄 重新生成
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleOpenChange(false)}
              >
                关闭
              </Button>
            </div>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}
