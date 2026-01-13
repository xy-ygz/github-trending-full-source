-- GitHub Trending Explorer - MySQL 建表脚本
-- 创建数据库
CREATE DATABASE IF NOT EXISTS github_trending CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 使用数据库
USE github_trending;

-- 创建用户表
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY COMMENT '用户 ID',
    open_id VARCHAR(64) NOT NULL UNIQUE COMMENT 'Manus OAuth 标识符',
    name VARCHAR(255) COMMENT '用户名称',
    email VARCHAR(320) COMMENT '用户邮箱',
    login_method VARCHAR(64) COMMENT '登录方式',
    role ENUM('user', 'admin') DEFAULT 'user' NOT NULL COMMENT '用户角色',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    last_signed_in TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '最后登录时间',
    INDEX idx_open_id (open_id),
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- 创建收藏表（可选，用于持久化收藏数据）
CREATE TABLE IF NOT EXISTS favorites (
    id INT AUTO_INCREMENT PRIMARY KEY COMMENT '收藏 ID',
    user_id INT NOT NULL COMMENT '用户 ID',
    repo_id BIGINT NOT NULL COMMENT 'GitHub 仓库 ID',
    repo_name VARCHAR(255) NOT NULL COMMENT '仓库名称',
    repo_owner VARCHAR(255) NOT NULL COMMENT '仓库所有者',
    repo_url VARCHAR(500) NOT NULL COMMENT '仓库 URL',
    description TEXT COMMENT '仓库描述',
    language VARCHAR(100) COMMENT '编程语言',
    stars INT DEFAULT 0 COMMENT '星标数',
    forks INT DEFAULT 0 COMMENT 'Fork 数',
    topics JSON COMMENT '主题标签（JSON 数组）',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '收藏时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_repo (user_id, repo_id),
    INDEX idx_user_id (user_id),
    INDEX idx_repo_id (repo_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='收藏表';

-- 创建 AI 总结缓存表（可选，用于缓存 AI 生成的总结）
CREATE TABLE IF NOT EXISTS repo_summaries (
    id INT AUTO_INCREMENT PRIMARY KEY COMMENT '总结 ID',
    repo_id BIGINT NOT NULL UNIQUE COMMENT 'GitHub 仓库 ID',
    repo_name VARCHAR(255) NOT NULL COMMENT '仓库名称',
    repo_owner VARCHAR(255) NOT NULL COMMENT '仓库所有者',
    summary LONGTEXT NOT NULL COMMENT 'AI 生成的总结',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_repo_id (repo_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI 总结缓存表';

-- 查看表结构
SHOW TABLES;
DESCRIBE users;
DESCRIBE favorites;
DESCRIBE repo_summaries;
