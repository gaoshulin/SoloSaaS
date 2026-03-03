# SoloSaaS

个人订阅费用追踪工具，专为独立开发者管理 AI 工具、设计软件、开发服务等订阅支出而设计。

## 功能

- **订阅管理** — 添加、编辑、删除订阅，支持按分类筛选（AI / Design / Dev / Other）
- **多货币支持** — USD、CNY、EUR、GBP、JPY，仪表盘自动换算为人民币
- **费用统计** — 月度/年度总支出、实时汇率转换（exchangerate-api.com，1 小时缓存）
- **即将到期提醒** — 自动展示 7 天内即将扣费的订阅
- **分类图表** — 按分类展示月度支出占比（recharts 饼图）
- **深色/浅色主题** — 基于 next-themes，跟随系统或手动切换
- **用户系统** — 注册/登录基于 NextAuth.js v5 Credentials，用户数据存储 PostgreSQL

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | Next.js 16.1.6 (App Router, Server Components) |
| 语言 | TypeScript |
| 数据库 | PostgreSQL |
| ORM | Drizzle ORM + Drizzle Kit |
| 认证 | NextAuth.js v5 beta (Credentials + JWT) |
| 样式 | Tailwind CSS v4 + CSS Variables |
| 图表 | recharts |
| 图标 | lucide-react |
| 包管理器 | npm |

## 快速开始

### 前置要求

- Node.js 18+
- PostgreSQL（本地或远程均可）

### 安装

```bash
# 克隆项目
git clone <repo-url>
cd SoloSaaS

# 安装依赖
npm install
```

### 配置环境变量

复制示例文件并填写配置：

```bash
cp .env.example .env.local
```

`.env.local` 配置项说明：

```env
# PostgreSQL 连接字符串
DATABASE_URL=postgresql://postgres:password@localhost:5432/solosaas

# NextAuth 密钥（生成命令：openssl rand -base64 32）
AUTH_SECRET=your-random-secret
```

### 初始化数据库

```bash
# 创建数据库
createdb solosaas

# 推送 Schema（建表）
npm run db:push
```

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)，先注册账号再登录。

## 脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产构建 |
| `npm run start` | 启动生产服务器 |
| `npm run lint` | 代码检查 |
| `npm run db:push` | 同步 Schema 到数据库 |
| `npm run db:studio` | 打开 Drizzle Studio 可视化管理 |

## 页面路由

| 路由 | 说明 |
|------|------|
| `/register` | 注册页 |
| `/login` | 登录页 |
| `/` | 仪表盘（支出统计 + 即将到期） |
| `/subs` | 订阅列表（筛选、编辑、删除） |
| `/subs/new` | 新建订阅 |
| `/analytics` | 分类消费图表 |

## 项目结构

```
├── app/
│   ├── (auth)/register/       # 注册页
│   ├── (auth)/login/          # 登录页
│   ├── (dashboard)/           # 受保护的仪表盘页面
│   │   ├── analytics/         # 消费分析
│   │   ├── subs/              # 订阅管理
│   │   └── layout.tsx         # 导航栏 + 主题切换
│   └── api/auth/              # NextAuth + 注册 API 路由
├── components/
│   ├── ui/                    # 基础 UI 组件（Button, Card, Badge 等）
│   ├── subscription-table.tsx # 订阅列表（行内编辑）
│   ├── subscription-form.tsx  # 新建/编辑表单
│   ├── spending-chart.tsx     # 饼图
│   └── theme-toggle.tsx       # 主题切换
├── lib/
│   ├── db/
│   │   ├── schema.ts          # 数据库 Schema
│   │   └── index.ts           # Drizzle 连接
│   ├── actions/
│   │   └── subscriptions.ts   # Server Actions（CRUD）
│   ├── auth.ts                # NextAuth 配置
│   └── exchange-rate.ts       # 汇率获取与缓存
└── proxy.ts                   # 路由保护（Next.js 16 中间件）
```

## 数据模型

```typescript
users {
  id            text          // 用户 ID（UUID）
  username      varchar(50)   // 用户名（唯一）
  passwordHash  text          // 密码哈希
  createdAt     timestamp     // 创建时间
}

subscriptions {
  id              serial        // 主键
  userId          text          // 关联 users.id
  name            varchar(100)  // 订阅名称，如 "ChatGPT Plus"
  price           numeric(10,2) // 价格
  currency        varchar(3)    // 货币，如 "USD"
  billingCycle    varchar(10)   // "monthly" | "yearly"
  nextPaymentDate date          // 下次扣费日期
  category        varchar(20)   // "AI" | "Design" | "Dev" | "Other"
  createdAt       timestamp     // 创建时间
}
```
