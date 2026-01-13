# GitHub Trending Backend - Spring Boot

这是 GitHub Trending Explorer 的 Spring Boot 后端实现，提供 REST API 接口。

## 📋 技术栈

- **框架**: Spring Boot 3.2.0
- **数据库**: MySQL 8.0
- **ORM**: JPA + Hibernate
- **HTTP 客户端**: Spring WebFlux
- **认证**: JWT
- **构建工具**: Maven
- **Java 版本**: 17

## 🚀 快速开始

### 前置条件

- Java 17 或更高版本
- Maven 3.8.0 或更高版本
- MySQL 8.0 或更高版本

### 安装步骤

1. **克隆项目**
```bash
cd backend
```

2. **配置数据库**

编辑 `src/main/resources/application.yml`，配置 MySQL 连接：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/github_trending?useSSL=false&serverTimezone=UTC
    username: root
    password: your_password
```

3. **安装依赖**
```bash
mvn clean install
```

4. **运行应用**
```bash
mvn spring-boot:run
```

应用将在 `http://localhost:8080` 启动。

## 📚 API 文档

### 认证相关

#### 获取当前用户信息
```
GET /api/auth/me
```

#### 用户登出
```
POST /api/auth/logout
```

#### 用户登录
```
POST /api/auth/login
Content-Type: application/json

{
  "openId": "user-open-id",
  "name": "User Name",
  "email": "user@example.com",
  "loginMethod": "oauth"
}
```

### 项目相关

#### 生成项目 AI 总结
```
POST /api/repo/summarize
Content-Type: application/json

{
  "repoName": "repository-name",
  "owner": "owner-name",
  "description": "Project description"
}
```

**响应示例**:
```json
{
  "repositoryName": "repository-name",
  "owner": "owner-name",
  "url": "https://github.com/owner-name/repository-name",
  "summary": "项目简介...",
  "highlights": "核心亮点...",
  "useCases": "适用场景..."
}
```

## 🏗️ 项目结构

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/githubtrendings/
│   │   │   ├── controller/       # REST 控制器
│   │   │   ├── service/          # 业务逻辑服务
│   │   │   ├── entity/           # JPA 实体
│   │   │   ├── repository/       # 数据访问层
│   │   │   ├── dto/              # 数据传输对象
│   │   │   ├── config/           # Spring 配置
│   │   │   └── util/             # 工具类
│   │   └── resources/
│   │       └── application.yml   # 应用配置
│   └── test/
│       └── java/                 # 测试代码
├── pom.xml                        # Maven 配置
└── README.md                      # 本文件
```

## 🔧 环境变量配置

创建 `.env` 文件或在系统环境变量中配置：

```bash
# 数据库配置
DB_USERNAME=root
DB_PASSWORD=your_password

# JWT 配置
JWT_SECRET=your-secret-key-change-in-production

# LLM 配置（用于 AI 总结）
LLM_API_URL=https://api.openai.com/v1
LLM_API_KEY=your-openai-api-key
```

## 🧪 测试

运行单元测试：
```bash
mvn test
```

## 📦 构建

构建生产版本：
```bash
mvn clean package
```

生成的 JAR 文件将在 `target/` 目录中。

## 🚀 部署

### 使用 JAR 运行

```bash
java -jar github-trending-backend-1.0.0.jar
```

### 使用 Docker

创建 `Dockerfile`：

```dockerfile
FROM openjdk:17-jdk-slim
COPY target/github-trending-backend-1.0.0.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

构建和运行：
```bash
docker build -t github-trending-backend .
docker run -p 8080:8080 github-trending-backend
```

## 🔐 安全性

- 所有 API 端点都应该在生产环境中启用 HTTPS
- 更改 `JWT_SECRET` 为强密钥
- 定期更新依赖包
- 使用数据库用户权限最小化原则

## 📝 日志

日志配置在 `application.yml` 中：

```yaml
logging:
  level:
    root: INFO
    com.githubtrendings: DEBUG
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License
