/**
 * Favorites Page
 * Display all favorited repositories
 */

import { useFavorites } from '@/hooks/useFavorites';
import { RepoCard } from '@/components/RepoCard';
import { LanguageStats } from '@/components/LanguageStats';
import { Button } from '@/components/ui/button';
import { Heart, Github, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';

export default function Favorites() {
  const { favorites, clearFavorites, exportAsJSON, count } = useFavorites();
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-red-500 fill-red-500" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  我的收藏
                </h1>
                <p className="text-sm text-muted-foreground">
                  {count} 个项目已收藏
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="gap-2"
            >
              <Github className="w-4 h-4" />
              返回浏览
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="backdrop-blur-md bg-card/60 border border-border/50 rounded-xl p-12 text-center"
          >
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              还没有收藏任何项目
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              浏览项目列表，点击心形按钮收藏感兴趣的项目
            </p>
            <Button
              onClick={() => navigate('/')}
              className="gap-2"
            >
              <Github className="w-4 h-4" />
              去浏览
            </Button>
          </motion.div>
        ) : (
          <>
            {/* Language Statistics */}
            <LanguageStats repositories={favorites} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {favorites.map((repo, index) => (
                <RepoCard key={repo.id} repo={repo} index={index} />
              ))}
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center gap-3 flex-wrap"
            >
              <Button
                variant="outline"
                onClick={() => exportAsJSON()}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                导出为 JSON
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  if (confirm('确定要清空所有收藏吗？')) {
                    clearFavorites();
                  }
                }}
                className="text-destructive hover:text-destructive"
              >
                清空收藏
              </Button>
            </motion.div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p>
            数据来自{' '}
            <a
              href="https://docs.github.com/en/rest"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              GitHub API
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
