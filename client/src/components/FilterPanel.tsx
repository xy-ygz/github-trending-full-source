/**
 * FilterPanel Component
 * Design: Data-Driven Minimalism - Left sidebar with time range and language filters
 */

import { TimeRange, POPULAR_LANGUAGES } from '@/lib/github';
import { Button } from '@/components/ui/button';
import { Calendar, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

interface FilterPanelProps {
  timeRange: TimeRange;
  onTimeRangeChange: (range: TimeRange) => void;
  language: string | null;
  onLanguageChange: (language: string | null) => void;
}

const TIME_RANGES: { value: TimeRange; label: string; icon: string }[] = [
  { value: 'daily', label: 'Today', icon: '📅' },
  { value: 'weekly', label: 'This Week', icon: '📊' },
  { value: 'monthly', label: 'This Month', icon: '📈' },
  { value: 'yearly', label: 'This Year', icon: '🚀' },
];

export function FilterPanel({
  timeRange,
  onTimeRangeChange,
  language,
  onLanguageChange,
}: FilterPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-6 space-y-6"
    >
      {/* Time Range Section */}
      <div className="backdrop-blur-md bg-card/60 border border-border/50 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Time Range</h2>
        </div>
        <div className="space-y-2">
          {TIME_RANGES.map((range) => (
            <Button
              key={range.value}
              variant={timeRange === range.value ? 'default' : 'outline'}
              className="w-full justify-start gap-3 h-12"
              onClick={() => onTimeRangeChange(range.value)}
            >
              <span className="text-xl">{range.icon}</span>
              <span className="font-medium">{range.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Language Filter Section */}
      <div className="backdrop-blur-md bg-card/60 border border-border/50 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Language</h2>
        </div>
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          <Button
            variant={language === null ? 'default' : 'outline'}
            className="w-full justify-start h-10"
            onClick={() => onLanguageChange(null)}
          >
            All Languages
          </Button>
          {POPULAR_LANGUAGES.map((lang) => (
            <Button
              key={lang}
              variant={language === lang ? 'default' : 'outline'}
              className="w-full justify-start h-10"
              onClick={() => onLanguageChange(lang)}
            >
              {lang}
            </Button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
