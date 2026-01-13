/**
 * useFavorites Hook
 * Manages favorite repositories with localStorage persistence
 */

import { useState, useEffect, useCallback } from 'react';
import { GitHubRepository } from '@/lib/github';

const STORAGE_KEY = 'github-trending-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<GitHubRepository[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setFavorites(parsed);
      }
    } catch (error) {
      console.error('Failed to load favorites:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
      } catch (error) {
        console.error('Failed to save favorites:', error);
      }
    }
  }, [favorites, isLoading]);

  // Check if a repository is favorited
  const isFavorited = useCallback((repoId: number): boolean => {
    return favorites.some(fav => fav.id === repoId);
  }, [favorites]);

  // Add a repository to favorites
  const addFavorite = useCallback((repo: GitHubRepository): void => {
    setFavorites(prev => {
      if (prev.some(fav => fav.id === repo.id)) {
        return prev;
      }
      return [repo, ...prev];
    });
  }, []);

  // Remove a repository from favorites
  const removeFavorite = useCallback((repoId: number): void => {
    setFavorites(prev => prev.filter(fav => fav.id !== repoId));
  }, []);

  // Toggle favorite status
  const toggleFavorite = useCallback((repo: GitHubRepository): void => {
    if (isFavorited(repo.id)) {
      removeFavorite(repo.id);
    } else {
      addFavorite(repo);
    }
  }, [isFavorited, addFavorite, removeFavorite]);

  // Clear all favorites
  const clearFavorites = useCallback((): void => {
    setFavorites([]);
  }, []);

  // Export favorites as JSON
  const exportAsJSON = useCallback((): void => {
    if (favorites.length === 0) {
      alert('没有收藏项目可导出');
      return;
    }

    const exportData = {
      exportDate: new Date().toISOString(),
      version: '1.0',
      count: favorites.length,
      repositories: favorites.map(repo => ({
        id: repo.id,
        name: repo.name,
        url: repo.html_url,
        owner: repo.owner.login,
        description: repo.description,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        topics: repo.topics,
      })),
    };

    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `github-trending-favorites-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [favorites]);

  return {
    favorites,
    isFavorited,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    exportAsJSON,
    isLoading,
    count: favorites.length,
  };
}
