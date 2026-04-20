
## 1. 架构设计
纯前端静态网站，使用React + Tailwind CSS构建，不涉及后端服务。

```mermaid
graph LR
    A[用户浏览器] --> B[React前端应用]
    B --> C[页面组件]
    C --> D[首页]
    C --> E[课程详情页]
    C --> F[关于我们页]
```

## 2. 技术描述
- 前端: React@18 + TypeScript + Tailwind CSS@3 + Vite
- 初始化工具: vite-init
- 后端: 无（纯静态网站）
- 数据库: 无
- 部署: 可部署到任意静态托管服务（Vercel、Netlify、GitHub Pages等）

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 首页 |
| /courses | 课程详情页 |
| /about | 关于我们页 |

## 4. 项目结构
```
/workspace
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── CourseCard.tsx
│   │   ├── Testimonial.tsx
│   │   ├── Timeline.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Courses.tsx
│   │   └── About.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 5. 核心组件设计
### 5.1 组件列表
- Navbar: 导航栏组件
- Hero: 英雄区域组件
- CourseCard: 课程卡片组件
- Testimonial: 学员评价组件
- Timeline: 课程大纲时间线组件
- Footer: 页脚组件

### 5.2 页面组件
- Home: 首页，集成Hero、CourseCard、Testimonial等组件
- Courses: 课程详情页，展示完整课程信息
- About: 关于我们页，展示团队和成功案例
