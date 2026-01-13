/**
 * Home Page - GitHub Trending Explorer
 * Design: Data-Driven Minimalism - Asymmetric layout with glassmorphic cards
 */

import { useState, useEffect } from 'react';
import { fetchTrendingRepos, TimeRange, GitHubRepository } from '@/lib/github';
import { FilterPanel } from '@/components/FilterPanel';
import { StatsBar } from '@/components/StatsBar';
import { RepoCard } from '@/components/RepoCard';
import { Button } from '@/components/ui/button';
import { Github, Loader2, AlertCircle, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { useFavorites } from '@/hooks/useFavorites';

function FavoritesButton() {
  const [, navigate] = useLocation();
  const { count } = useFavorites();

  return (
    <Button
      variant="outline"
      onClick={() => navigate('/favorites')}
      className="gap-2 whitespace-nowrap"
    >
      <Heart className="w-4 h-4" />
      {count > 0 && (
        <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full ml-1">
          {count}
        </span>
      )}
      收藏夹
    </Button>
  );
}

export default function Home() {
  const [timeRange, setTimeRange] = useState<TimeRange>('daily');
  const [language, setLanguage] = useState<string | null>(null);
  const [repos, setRepos] = useState<GitHubRepository[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  const itemsPerPage = 20;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  // Fetch data when filters or page changes
  useEffect(() => {
    const loadRepos = async () => {
      setIsLoading(true);
      setApiError(null);
      
      try {
        const response = await fetchTrendingRepos(
          timeRange,
          language || undefined,
          itemsPerPage,
          page
        );
        setRepos(response.items);
        setTotalCount(response.total_count);
      } catch (err) {
        setApiError(err instanceof Error ? err.message : 'Failed to fetch repositories');
      } finally {
        setIsLoading(false);
      }
    };

    loadRepos();
  }, [timeRange, language, page]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [timeRange, language]);

  // Calculate stats
  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-md bg-background/80 sticky top-0 z-50">
        <div className="container py-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Github className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  GitHub Trending Explorer
                </h1>
                <p className="text-sm text-muted-foreground">
                  Discover the hottest repositories on GitHub
                </p>
              </div>
            </div>
            <FavoritesButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
          {/* Left Sidebar - Filters */}
          <aside>
            <FilterPanel
              timeRange={timeRange}
              onTimeRangeChange={setTimeRange}
              language={language}
              onLanguageChange={setLanguage}
            />
          </aside>

          {/* Right Content Area */}
          <div>
            {/* Stats Bar */}
            <StatsBar
              totalRepos={repos.length}
              totalStars={totalStars}
              totalForks={totalForks}
              loading={isLoading}
            />

            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
                  <p className="text-muted-foreground">Loading trending repositories...</p>
                </div>
              </div>
            )}

            {/* Error State */}
            {apiError && !isLoading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="backdrop-blur-md bg-destructive/10 border border-destructive/50 rounded-xl p-8 text-center"
              >
                <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-destructive mb-2">
                  Failed to Load Repositories
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{apiError}</p>
                <Button
                  onClick={() => window.location.reload()}
                  variant="outline"
                >
                  Retry
                </Button>
              </motion.div>
            )}

            {/* Repository Grid */}
            {!isLoading && !apiError && repos.length > 0 && (
              <>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
                  {repos.map((repo, index) => (
                    <RepoCard key={repo.id} repo={repo} index={index} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1 || isLoading}
                  >
                    Previous
                  </Button>
                  
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum = page - 2 + i;
                      if (pageNum < 1) pageNum = 1 + i;
                      if (pageNum > totalPages) pageNum = totalPages - 4 + i;
                      if (pageNum < 1 || pageNum > totalPages) return null;
                      
                      return (
                        <Button
                          key={pageNum}
                          variant={pageNum === page ? "default" : "outline"}
                          onClick={() => setPage(pageNum)}
                          disabled={isLoading}
                          className="w-10 h-10 p-0"
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => setPage(Math.min(totalPages, page + 1))}
                    disabled={page === totalPages || isLoading}
                  >
                    Next
                  </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground mt-4">
                  Page {page} of {totalPages} ({totalCount} total repositories)
                </div>
              </>
            )}

            {/* Empty State */}
            {!isLoading && !apiError && repos.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="backdrop-blur-md bg-card/60 border border-border/50 rounded-xl p-12 text-center"
              >
                <Github className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  No Repositories Found
                </h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your filters to see more results
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p>
            Data powered by{' '}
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
