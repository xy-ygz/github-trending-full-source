/**
 * RepoCard Component
 * Design: Data-Driven Minimalism - Glassmorphic card with data pulse animation
 */

import { GitHubRepository, formatNumber, getLanguageColor } from '@/lib/github';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, GitFork, ExternalLink, Sparkles, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { SummaryDialog } from '@/components/SummaryDialog';
import { useFavorites } from '@/hooks/useFavorites';

interface RepoCardProps {
  repo: GitHubRepository;
  index: number;
}

export function RepoCard({ repo, index }: RepoCardProps) {
  const [summaryOpen, setSummaryOpen] = useState(false);
  const { isFavorited, toggleFavorite } = useFavorites();
  const languageColor = getLanguageColor(repo.language);
  const isFav = isFavorited(repo.id);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.3, 
        delay: index * 0.05,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      <Card 
        className="group relative overflow-hidden backdrop-blur-md bg-card/60 border-border/50 hover:bg-card/80 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
      >
        <a 
          href={repo.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="block p-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <img 
                src={repo.owner.avatar_url} 
                alt={repo.owner.login}
                className="w-10 h-10 rounded-full ring-2 ring-border/50"
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                  {repo.name}
                </h3>
                <p className="text-sm text-muted-foreground truncate">
                  {repo.owner.login}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <motion.button
                onClick={(e) => {
                  e.preventDefault();
                  toggleFavorite(repo);
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-1.5 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <Heart 
                  className={`w-5 h-5 transition-colors ${
                    isFav 
                      ? 'fill-red-500 text-red-500' 
                      : 'text-muted-foreground hover:text-red-500'
                  }`}
                />
              </motion.button>
              <ExternalLink className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-foreground/80 mb-4 line-clamp-2 min-h-[2.5rem]">
            {repo.description || 'No description provided'}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-3">
            <motion.div 
              className="flex items-center gap-1.5"
              whileHover={{ scale: 1.05 }}
            >
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-mono font-medium text-yellow-400">
                {formatNumber(repo.stargazers_count)}
              </span>
            </motion.div>
            
            <div className="flex items-center gap-1.5">
              <GitFork className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-mono text-muted-foreground">
                {formatNumber(repo.forks_count)}
              </span>
            </div>

            {repo.language && (
              <div className="flex items-center gap-1.5">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: languageColor }}
                />
                <span className="text-sm text-muted-foreground">
                  {repo.language}
                </span>
              </div>
            )}
          </div>

          {/* Topics */}
          {repo.topics && repo.topics.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {repo.topics.slice(0, 3).map((topic) => (
                <span 
                  key={topic}
                  className="px-2 py-1 text-xs rounded-md bg-secondary/50 text-secondary-foreground border border-border/30"
                >
                  {topic}
                </span>
              ))}
              {repo.topics.length > 3 && (
                <span className="px-2 py-1 text-xs text-muted-foreground">
                  +{repo.topics.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Summary Button */}
          <div className="flex gap-2 pt-3 border-t border-border/30">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                setSummaryOpen(true);
              }}
              className="gap-1 text-xs h-8 flex-1"
            >
              <Sparkles className="w-3 h-3" />
              AI 总结
            </Button>
          </div>
        </a>
      </Card>

      <SummaryDialog
        repo={repo}
        open={summaryOpen}
        onOpenChange={setSummaryOpen}
      />
    </motion.div>
  );
}
