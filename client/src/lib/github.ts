/**
 * GitHub API Service
 * Design: Data-Driven Minimalism - Clean, functional API layer
 */

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  created_at: string;
  updated_at: string;
  owner: {
    login: string;
    avatar_url: string;
    html_url: string;
  };
  topics: string[];
}

export interface SearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
}

export type TimeRange = 'daily' | 'weekly' | 'monthly' | 'yearly';

const GITHUB_API_BASE = 'https://api.github.com';

/**
 * Calculate date for time range
 */
function getDateForRange(range: TimeRange): string {
  const now = new Date();
  const date = new Date(now);
  
  switch (range) {
    case 'daily':
      date.setDate(date.getDate() - 1);
      break;
    case 'weekly':
      date.setDate(date.getDate() - 7);
      break;
    case 'monthly':
      date.setMonth(date.getMonth() - 1);
      break;
    case 'yearly':
      date.setFullYear(date.getFullYear() - 1);
      break;
  }
  
  return date.toISOString().split('T')[0];
}

/**
 * Fetch trending repositories from GitHub
 */
export async function fetchTrendingRepos(
  range: TimeRange = 'daily',
  language?: string,
  perPage: number = 20,
  page: number = 1
): Promise<SearchResponse> {
  const date = getDateForRange(range);
  
  // Build query
  let query = `created:>${date}`;
  if (language) {
    query += ` language:${language}`;
  }
  
  // Build URL
  const params = new URLSearchParams({
    q: query,
    sort: 'stars',
    order: 'desc',
    per_page: perPage.toString(),
    page: page.toString(),
  });
  
  const url = `${GITHUB_API_BASE}/search/repositories?${params}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/vnd.github+json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }
    
    const data: SearchResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch trending repos:', error);
    throw error;
  }
}

/**
 * Get popular programming languages
 */
export const POPULAR_LANGUAGES = [
  'JavaScript',
  'TypeScript',
  'Python',
  'Java',
  'Go',
  'Rust',
  'C++',
  'C',
  'C#',
  'Ruby',
  'PHP',
  'Swift',
  'Kotlin',
  'Dart',
  'R',
  'Shell',
] as const;

/**
 * Format number with K/M suffix
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

/**
 * Get language color
 */
export function getLanguageColor(language: string | null): string {
  const colors: Record<string, string> = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    Java: '#b07219',
    Go: '#00ADD8',
    Rust: '#dea584',
    'C++': '#f34b7d',
    C: '#555555',
    'C#': '#178600',
    Ruby: '#701516',
    PHP: '#4F5D95',
    Swift: '#F05138',
    Kotlin: '#A97BFF',
    Dart: '#00B4AB',
    R: '#198CE7',
    Shell: '#89e051',
  };
  
  return language ? colors[language] || '#8b949e' : '#8b949e';
}

/**
 * Generate AI summary for a repository
 */
export async function generateRepoSummary(repo: GitHubRepository): Promise<string> {
  // This will be called from the server-side tRPC procedure
  // For now, return a placeholder
  return `Loading summary for ${repo.name}...`;
}
