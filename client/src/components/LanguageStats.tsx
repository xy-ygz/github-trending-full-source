/**
 * Language Statistics Component
 * Display programming language distribution of favorite repositories
 */

import { useMemo } from 'react';
import { GitHubRepository } from '@/lib/github';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

interface LanguageStatsProps {
  repositories: GitHubRepository[];
}

// Color palette for different languages
const LANGUAGE_COLORS: Record<string, string> = {
  'TypeScript': '#3178c6',
  'JavaScript': '#f7df1e',
  'Python': '#3776ab',
  'Java': '#007396',
  'Go': '#00add8',
  'Rust': '#ce422b',
  'C++': '#00599c',
  'C': '#a8b9cc',
  'C#': '#239120',
  'Ruby': '#cc342d',
  'PHP': '#777bb4',
  'Swift': '#fa7343',
  'Kotlin': '#7f52ff',
  'Dart': '#0175c2',
  'R': '#276dc3',
  'Shell': '#89e051',
  'HTML': '#e34c26',
  'CSS': '#563d7c',
  'Vue': '#4fc08d',
  'React': '#61dafb',
};

export function LanguageStats({ repositories }: LanguageStatsProps) {
  const stats = useMemo(() => {
    const languageMap = new Map<string, number>();
    
    repositories.forEach(repo => {
      if (repo.language) {
        languageMap.set(repo.language, (languageMap.get(repo.language) || 0) + 1);
      }
    });

    // Convert to array and sort by count
    const data = Array.from(languageMap.entries())
      .map(([language, count]) => ({
        name: language,
        value: count,
        color: LANGUAGE_COLORS[language] || '#8884d8',
      }))
      .sort((a, b) => b.value - a.value);

    // Calculate statistics
    const totalLanguages = data.length;
    const noLanguageCount = repositories.length - repositories.filter(r => r.language).length;

    return { data, totalLanguages, noLanguageCount };
  }, [repositories]);

  if (repositories.length === 0) {
    return null;
  }

  const chartData = stats.data;
  const hasData = chartData.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="backdrop-blur-md bg-card/60 border border-border/50 rounded-xl p-6 mb-8"
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          📊 编程语言分布
        </h2>
        <p className="text-sm text-muted-foreground">
          共 {repositories.length} 个项目，{stats.totalLanguages} 种编程语言
          {stats.noLanguageCount > 0 && ` (${stats.noLanguageCount} 个项目未指定语言)`}
        </p>
      </div>

      {!hasData ? (
        <div className="text-center py-8 text-muted-foreground">
          <p>暂无语言信息</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pie Chart */}
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} 个项目`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(value) => `${value} 个项目`} />
                <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Language List */}
      {hasData && (
        <div className="mt-8 pt-6 border-t border-border/50">
          <h3 className="text-sm font-semibold text-foreground mb-4">语言详情</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {chartData.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-2 p-3 rounded-lg bg-background/50 hover:bg-background/80 transition-colors"
              >
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: lang.color }}
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {lang.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {lang.value} 个
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
