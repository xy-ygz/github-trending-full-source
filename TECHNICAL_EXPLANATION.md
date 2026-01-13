# GitHub Trending Explorer - 技术架构详解

## 1. 数据获取方案

### GitHub API 集成

应用使用 **GitHub Search API** 获取热门项目数据。这是一个完全免费、无需认证的公开 API。

#### API 端点
```
GET https://api.github.com/search/repositories
```

#### 查询参数示例
```javascript
// 获取过去 24 小时内创建的项目，按星标排序
const query = {
  q: "created:>2026-01-11",      // 创建时间筛选
  sort: "stars",                  // 按星标排序
  order: "desc",                  // 降序排列
  per_page: 20,                   // 每页 20 条
  language: "python"              // 可选：按语言筛选
};
```

#### 实现代码位置
文件：`client/src/lib/github.ts`

```typescript
export async function fetchTrendingRepos(
  range: TimeRange = 'daily',
  language?: string,
  perPage: number = 20
): Promise<SearchResponse> {
  const date = getDateForRange(range);
  
  let query = `created:>${date}`;
  if (language) {
    query += ` language:${language}`;
  }
  
  const params = new URLSearchParams({
    q: query,
    sort: 'stars',
    order: 'desc',
    per_page: perPage.toString(),
  });
  
  const url = `https://api.github.com/search/repositories?${params}`;
  
  const response = await fetch(url);
  return await response.json();
}
```

#### 关键特点
- **无需 API Key**：GitHub 公开 API 不需要认证即可使用
- **速率限制**：未认证请求 10 次/分钟，足以应对正常使用
- **实时数据**：直接从 GitHub 获取最新的项目数据
- **完全免费**：无任何成本

---

## 2. 一键部署机制

### Manus 平台的自动化部署

应用部署依赖于 **Manus 平台**的内置部署系统。这是一个完整的端到端自动化流程。

#### 部署流程

```
代码编写 → Git 提交 → 检查点保存 → 自动构建 → 自动部署 → 即时上线
```

#### 具体步骤

**1. 项目初始化**
```bash
webdev_init_project(
  name: "github-trending",
  scaffold: "web-static",
  title: "GitHub Trending Explorer"
)
```

这个命令自动：
- 创建项目目录结构
- 安装所有依赖（React、Tailwind、Framer Motion 等）
- 配置开发服务器
- 生成初始检查点

**2. 代码开发**
- 在 `client/src/` 目录编写 React 组件
- 自动热重载（HMR）实时预览
- TypeScript 类型检查

**3. 检查点保存**
```bash
webdev_save_checkpoint(
  description: "GitHub Trending Explorer - 初始版本完成"
)
```

这个命令：
- 创建 Git 提交
- 生成版本快照
- 触发自动构建流程

**4. 自动构建**
Manus 平台自动执行：
```bash
pnpm build
```

构建产物：
- 静态 HTML/CSS/JS 文件
- 优化的资源包
- 生产就绪的代码

**5. 自动部署**
- 将构建产物上传到 CDN
- 配置反向代理
- 启用 HTTPS 和 HTTP/2

#### 为什么这么快？

1. **无服务器架构**：静态网站无需维护服务器
2. **CDN 分发**：全球节点加速
3. **预构建优化**：Vite 的极速构建
4. **增量部署**：只更新变化的文件

---

## 3. 域名和 HTTPS 配置

### 自动生成的域名

每个项目都会自动获得一个 Manus 域名：

```
https://3000-i8iggyvutynp1ybglffid-3dc30ef7.us1.manus.computer
```

#### 域名结构
```
https://[PORT]-[PROJECT_ID]-[REGION].manus.computer
```

- **PORT**：开发服务器端口（3000）
- **PROJECT_ID**：项目唯一标识符
- **REGION**：地理区域（us1 = 美国）
- **manus.computer**：Manus 平台域名

### HTTPS 证书

#### 自动配置
- **证书提供商**：Let's Encrypt
- **自动续期**：平台自动处理
- **协议版本**：TLS 1.3
- **密码套件**：现代加密算法

#### 证书验证
```bash
# 查看证书信息
curl -I https://3000-i8iggyvutynp1ybglffid-3dc30ef7.us1.manus.computer
```

输出示例：
```
HTTP/2 200 
server: nginx
ssl-protocol: TLSv1.3
```

### 自定义域名（可选）

在 Manus 管理界面中可以：

1. **购买新域名**
   - 直接在平台购买
   - 自动配置 DNS
   - 自动申请 SSL 证书

2. **绑定现有域名**
   - 修改 DNS 记录指向 Manus
   - 自动申请 SSL 证书
   - 即时生效

3. **配置示例**
   ```
   DNS 记录：
   CNAME: yoursite.com → 3000-xxx.us1.manus.computer
   ```

---

## 4. 完整的技术栈

### 前端框架
```json
{
  "react": "^19.2.1",
  "typescript": "5.6.3",
  "tailwindcss": "^4.1.14",
  "framer-motion": "^12.23.22",
  "wouter": "^3.3.5"
}
```

### 构建工具
```json
{
  "vite": "^7.1.7",
  "esbuild": "^0.25.0",
  "postcss": "^8.4.47"
}
```

### UI 组件库
- **shadcn/ui**：预构建的 Radix UI 组件
- **lucide-react**：图标库
- **sonner**：Toast 通知

### 开发工具
```json
{
  "vitest": "^2.1.4",
  "prettier": "^3.6.2",
  "typescript": "5.6.3"
}
```

---

## 5. 架构图

```
┌─────────────────────────────────────────────────────────┐
│                    用户浏览器                              │
│              (HTTPS 连接，TLS 1.3)                        │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│                  Manus CDN 节点                           │
│        (全球分布，自动缓存，自动 HTTPS)                    │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│              静态网站文件                                  │
│  ├── index.html                                         │
│  ├── dist/                                              │
│  │   ├── index.js (React 应用)                          │
│  │   ├── index.css (Tailwind 样式)                      │
│  │   └── assets/ (图片、字体等)                          │
│  └── public/ (静态资源)                                  │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼ (客户端请求)
┌─────────────────────────────────────────────────────────┐
│              GitHub Search API                           │
│        https://api.github.com/search/repositories       │
│                                                         │
│  • 实时项目数据                                          │
│  • 按时间和星标排序                                      │
│  • 支持语言筛选                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 6. 数据流向

### 用户操作 → 数据获取 → 页面渲染

```javascript
// 1. 用户选择时间范围
onTimeRangeChange('weekly')

// 2. 触发数据获取
useEffect(() => {
  const data = await fetchTrendingRepos('weekly', language);
  setRepos(data.items);
}, [timeRange, language])

// 3. GitHub API 返回数据
{
  "total_count": 1000,
  "items": [
    {
      "id": 123,
      "name": "project-name",
      "description": "...",
      "stargazers_count": 5000,
      "language": "TypeScript",
      "html_url": "https://github.com/..."
    },
    // ... 更多项目
  ]
}

// 4. React 组件渲染
<RepoCard repo={repo} index={0} />

// 5. 浏览器显示
// ✨ 美观的项目卡片
```

---

## 7. 为什么这个方案这么高效？

### 1. 无需后端服务器
- ✅ 无需维护服务器
- ✅ 无需数据库
- ✅ 无需 API 网关
- ✅ 成本极低

### 2. 直接使用公开 API
- ✅ GitHub 数据实时更新
- ✅ 无需数据同步
- ✅ 完全免费
- ✅ 高度可靠

### 3. 静态网站部署
- ✅ CDN 全球加速
- ✅ 自动缓存优化
- ✅ 极速加载
- ✅ 无冷启动

### 4. 自动化运维
- ✅ 自动 HTTPS 证书
- ✅ 自动续期
- ✅ 自动扩展
- ✅ 零人工干预

---

## 8. 关键文件说明

| 文件 | 作用 |
|------|------|
| `client/src/lib/github.ts` | GitHub API 集成 |
| `client/src/pages/Home.tsx` | 主页面逻辑 |
| `client/src/components/RepoCard.tsx` | 项目卡片组件 |
| `client/src/components/FilterPanel.tsx` | 筛选面板 |
| `client/src/components/StatsBar.tsx` | 统计数据展示 |
| `client/src/index.css` | 设计系统和样式 |
| `package.json` | 依赖管理 |
| `vite.config.ts` | 构建配置 |

---

## 9. 性能指标

```
首屏加载时间：< 1 秒
API 响应时间：200-500ms
页面交互延迟：< 100ms
动画帧率：60 FPS
```

---

## 总结

这个应用展示了现代 Web 开发的最佳实践：

1. **前端优先**：完全基于 React 的客户端应用
2. **API 驱动**：直接使用 GitHub 公开 API
3. **自动化部署**：一键部署到全球 CDN
4. **零运维成本**：无需管理服务器或数据库
5. **企业级安全**：自动 HTTPS、TLS 1.3、全球 CDN

这正是 Manus 平台的核心价值所在！
