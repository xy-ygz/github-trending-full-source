# GitHub Trending Explorer - 快速开始指南

## 📦 项目结构

```
github-trending/
├── client/                 # React 前端应用
├── backend/                # Spring Boot 后端（Java 8）
├── server/                 # 原 Node.js 后端（已弃用）
├── QUICK_START.md          # 本文件
└── TECH_STACK.md          # 技术栈详解
```

## 🚀 快速开始

### 前置条件

- **Node.js**: 22.13.0 或更高版本
- **pnpm**: 10.4.1 或更高版本
- **Java**: 8 或更高版本
- **Maven**: 3.8.0 或更高版本
- **MySQL**: 8.0 或更高版本

### 1️⃣ 启动后端（Spring Boot）

```bash
# 进入后端目录
cd backend

# 配置数据库连接
# 编辑 src/main/resources/application.yml
# 修改 datasource 配置

# 安装依赖
mvn clean install

# 启动应用
mvn spring-boot:run

# 或构建后运行
mvn clean package
java -jar target/github-trending-backend-1.0.0.jar
```

**后端将在 `http://localhost:8080/api` 启动**

### 2️⃣ 启动前端（React）

```bash
# 进入前端目录
cd client

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 或构建生产版本
pnpm build
```

**前端将在 `http://localhost:5173` 启动**

### 3️⃣ 配置环境变量

#### 后端环境变量

编辑 `backend/src/main/resources/application.yml` 或设置系统环境变量：

```bash
# 数据库配置
export DB_USERNAME=root
export DB_PASSWORD=your_password

# JWT 配置
export JWT_SECRET=your-secret-key-change-in-production

# LLM 配置（可选，用于 AI 总结）
export LLM_API_URL=https://api.openai.com/v1
export LLM_API_KEY=your-openai-api-key
```

#### 前端环境变量

创建 `client/.env` 文件：

```env
VITE_API_URL=http://localhost:8080/api
```

## 📚 API 文档

### 认证相关

```bash
# 获取当前用户
curl http://localhost:8080/api/auth/me

# 用户登出
curl -X POST http://localhost:8080/api/auth/logout

# 用户登录
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "openId": "user-id",
    "name": "User Name",
    "email": "user@example.com",
    "loginMethod": "oauth"
  }'
```

### 项目相关

```bash
# 生成项目 AI 总结
curl -X POST http://localhost:8080/api/repo/summarize \
  -H "Content-Type: application/json" \
  -d '{
    "repoName": "react",
    "owner": "facebook",
    "description": "A JavaScript library for building user interfaces"
  }'
```

## 🗄️ 数据库初始化

### 创建数据库

```sql
CREATE DATABASE github_trending CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 自动表创建

Spring Boot 会根据 JPA 实体自动创建表。确保 `application.yml` 中配置了：

```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: update  # 自动创建/更新表
```

## 🧪 测试应用

### 测试清单

- [ ] 后端成功启动（日志显示 "Started GitHubTrendingApplication"）
- [ ] 前端成功启动（浏览器打开 http://localhost:5173）
- [ ] 前端能显示 GitHub 热门项目列表
- [ ] 能点击"AI 总结"按钮生成项目总结
- [ ] 能收藏项目到收藏夹
- [ ] 能导出收藏列表为 JSON
- [ ] 收藏夹页面显示语言分布统计图表

### 常见问题排查

#### 后端启动失败

```
问题：数据库连接失败
解决：检查 MySQL 是否运行，确认用户名和密码正确

问题：端口 8080 已被占用
解决：修改 application.yml 中的 server.port 配置

问题：找不到 Java 编译器
解决：确保安装了 JDK（不是 JRE），并配置了 JAVA_HOME
```

#### 前端启动失败

```
问题：npm/pnpm 命令找不到
解决：确保已安装 Node.js 和 pnpm

问题：依赖安装失败
解决：删除 node_modules 和 pnpm-lock.yaml，重新安装
```

#### API 调用失败

```
问题：CORS 错误
解决：后端已配置 CORS，检查前端 API URL 是否正确

问题：404 错误
解决：确保后端已启动，检查 API 路径是否正确
```

## 📝 项目特性

### 前端功能

- ✅ GitHub 热门项目浏览（日/周/月/年）
- ✅ 编程语言筛选
- ✅ 项目卡片展示（星标、Fork、描述）
- ✅ AI 驱动的项目总结
- ✅ 项目收藏功能
- ✅ 收藏列表导出（JSON）
- ✅ 语言分布统计图表
- ✅ 响应式设计

### 后端功能

- ✅ REST API 接口
- ✅ 用户认证和授权
- ✅ AI 总结生成（调用 LLM API）
- ✅ 数据库持久化（MySQL）
- ✅ 错误处理和日志

## 🔧 开发工作流

### 后端开发

```bash
cd backend

# 编辑代码后自动重启
mvn spring-boot:run

# 运行测试
mvn test

# 检查代码质量
mvn clean verify
```

### 前端开发

```bash
cd client

# 开发模式（热重载）
pnpm dev

# 类型检查
pnpm check

# 代码格式化
pnpm format

# 运行测试
pnpm test
```

## 📦 生产部署

### 后端部署

```bash
# 构建 JAR
mvn clean package

# 运行 JAR
java -jar target/github-trending-backend-1.0.0.jar

# 或使用 Docker
docker build -t github-trending-backend ./backend
docker run -p 8080:8080 github-trending-backend
```

### 前端部署

```bash
# 构建生产版本
pnpm build

# 输出目录：dist/
# 部署 dist 目录到 CDN 或 Web 服务器
```

## 📚 文档

- **TECH_STACK.md** - 详细的技术栈说明
- **BACKEND_MIGRATION.md** - 后端迁移指南和 API 对照表
- **JAVA_COMPATIBILITY.md** - Java 8/17 兼容性指南
- **backend/README.md** - 后端详细文档
- **client/README.md** - 前端详细文档

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 📞 支持

如有问题，请查看相关文档或提交 Issue。

---

**祝你测试愉快！** 🚀
