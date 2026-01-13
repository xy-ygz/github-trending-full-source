/**
 * REST API 调用服务
 * 用于调用 Spring Boot 后端的 REST API
 */

import axios from 'axios';

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * 生成项目总结
 */
export async function generateRepositorySummary(
  repoName: string,
  owner: string,
  description?: string
) {
  try {
    const response = await apiClient.post('/repo/summarize', {
      repoName,
      owner,
      description,
    });
    return response.data;
  } catch (error) {
    console.error('Failed to generate summary:', error);
    throw error;
  }
}

/**
 * 获取当前用户信息
 */
export async function getCurrentUser() {
  try {
    const response = await apiClient.get('/auth/me');
    return response.data;
  } catch (error) {
    console.error('Failed to get current user:', error);
    throw error;
  }
}

/**
 * 用户登出
 */
export async function logout() {
  try {
    const response = await apiClient.post('/auth/logout');
    return response.data;
  } catch (error) {
    console.error('Failed to logout:', error);
    throw error;
  }
}

/**
 * 用户登录
 */
export async function login(openId: string, name: string, email: string, loginMethod: string) {
  try {
    const response = await apiClient.post('/auth/login', {
      openId,
      name,
      email,
      loginMethod,
    });
    return response.data;
  } catch (error) {
    console.error('Failed to login:', error);
    throw error;
  }
}

export default apiClient;
