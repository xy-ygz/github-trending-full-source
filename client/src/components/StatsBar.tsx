/**
 * StatsBar Component
 * Design: Data-Driven Minimalism - Full-width statistics bar
 */

import { formatNumber } from '@/lib/github';
import { Star, GitFork, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatsBarProps {
  totalRepos: number;
  totalStars: number;
  totalForks: number;
  loading?: boolean;
}

export function StatsBar({ totalRepos, totalStars, totalForks, loading }: StatsBarProps) {
  const stats = [
    { label: 'Repositories', value: totalRepos, icon: Eye, color: 'text-primary' },
    { label: 'Total Stars', value: totalStars, icon: Star, color: 'text-accent' },
    { label: 'Total Forks', value: totalForks, icon: GitFork, color: 'text-secondary-foreground' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="backdrop-blur-md bg-card/60 border border-border/50 rounded-xl p-6 mb-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex items-center gap-4"
          >
            <div className={`p-3 rounded-lg bg-secondary/30 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className={`text-2xl font-bold font-mono ${stat.color}`}>
                {loading ? (
                  <span className="animate-pulse">---</span>
                ) : (
                  formatNumber(stat.value)
                )}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
