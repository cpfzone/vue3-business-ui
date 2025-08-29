# deepcloud-business-ui - 项目分析文档

## 项目概述

**deepcloud-business-ui** 是一个基于 Vue3 + ElementPlus + TypeScript 的业务组件库，专注于提供高质量的企业级业务组件。

### 核心信息
- **名称**: deepcloud-business-ui
- **版本**: 0.1.0
- **技术栈**: Vue3 + TypeScript + ElementPlus + Vite
- **许可证**: MIT
- **作者**: DeepCloud Team

## 项目结构

```
deepcloud-business-ui/
├── src/                          # 开发示例和演示
│   ├── App.vue                   # 开发演示应用
│   ├── components/               # 演示组件
│   ├── main.ts                   # 开发环境入口
│   └── style.css                 # 演示样式
├── packages/                     # 组件库源码
│   ├── components/               # 业务组件
│   │   ├── SearchTable/          # 搜索表格组件
│   │   │   ├── src/
│   │   │   │   ├── SearchTable.vue
│   │   │   │   └── types.ts
│   │   │   ├── __tests__/        # 单元测试
│   │   │   └── index.ts
│   │   ├── FilePreviewer/        # 文件预览组件
│   │   └── index.ts              # 组件库统一导出
│   └── theme/                    # 主题样式
├── docs/                         # 文档站点 (VitePress)
├── build/                        # 构建配置
├── dist/                         # 构建输出
├── vitest.config.ts             # 测试配置
└── vite.config.ts               # 开发配置
```

## 技术栈详情

### 核心依赖
- **Vue 3.3+**: 渐进式JavaScript框架
- **ElementPlus 2.4+**: Vue3 UI组件库
- **TypeScript ~5.8**: 类型安全的JavaScript超集

### 开发工具
- **Vite 6.3+**: 现代化构建工具
- **Vue-tsc 2.2+**: Vue TypeScript编译器
- **Vitest 3.2+**: 单元测试框架
- **Vitepress 1.6+**: 文档站点生成器

### UI和图标
- **@element-plus/icons-vue 2.3+**: ElementPlus图标库

### 测试工具
- **@testing-library/vue 8.1+**: Vue测试工具库
- **Happy-dom 18.0+**: DOM模拟环境
- **JSDOM 26.1+**: DOM测试环境

## 可用命令

### 开发命令
```bash
npm run dev          # 启动开发服务器
npm run build        # 构建组件库
npm run build:lib    # 构建组件库(别名)
npm run preview      # 预览构建结果
```

### 文档命令
```bash
npm run docs:dev     # 启动文档开发服务器
npm run docs:build   # 构建文档站点
npm run docs:preview # 预览文档构建结果
```

### 测试命令
```bash
npm run test         # 运行单元测试
npm run test:coverage # 运行测试并生成覆盖率报告
npm run type-check   # TypeScript类型检查
```

## 构建配置

### 库构建配置 (`build/vite.config.ts`)
- **入口**: `packages/components/index.ts`
- **输出格式**: UMD + ES模块
- **外部依赖**: Vue, ElementPlus, ElementPlus图标
- **类型定义**: 自动生成到 `dist/types/`
- **样式**: 独立CSS文件 `dist/style.css`

### 产物结构
```
dist/
├── deepcloud-business-ui.es.js     # ES模块格式
├── deepcloud-business-ui.umd.js   # UMD模块格式
├── style.css                      # 组件样式
└── types/                         # TypeScript类型定义
    └── index.d.ts
```

## 组件架构

### 现有组件

#### 1. BizSearchTable (搜索表格)
- **路径**: `packages/components/SearchTable/`
- **功能**: 带搜索条件的业务表格组件
- **特性**: 
  - 搜索表单集成
  - 分页处理
  - 数据加载状态管理
  - 操作列支持

#### 2. FilePreviewer (文件预览)
- **路径**: `packages/components/FilePreviewer/`
- **功能**: 多格式文件预览组件

### 组件开发规范

#### 文件结构
```
ComponentName/
├── src/
│   ├── ComponentName.vue    # 组件主文件
│   └── types.ts            # 类型定义
├── __tests__/              # 单元测试
│   └── ComponentName.test.ts
└── index.ts               # 组件导出
```

#### 类型定义
- 所有组件类型定义在 `types.ts` 中
- 支持TypeScript智能提示
- 提供完整的API文档

#### 样式规范
- 使用ElementPlus设计规范
- 支持主题定制
- CSS变量支持

## 使用方法

### 安装
```bash
npm install deepcloud-business-ui
```

### 完整引入
```typescript
import { createApp } from 'vue'
import DeepCloudBusinessUI from 'deepcloud-business-ui'
import 'deepcloud-business-ui/dist/style.css'

const app = createApp(App)
app.use(DeepCloudBusinessUI)
```

### 按需引入
```typescript
import { BizSearchTable } from 'deepcloud-business-ui'
import 'deepcloud-business-ui/dist/style.css'
```

## 开发指南

### 添加新组件
1. 在 `packages/components/` 下创建新组件目录
2. 遵循标准文件结构
3. 在 `packages/components/index.ts` 中导出组件
4. 编写单元测试
5. 更新文档

### 本地开发
1. 启动开发服务器: `npm run dev`
2. 查看组件演示: 访问 `http://localhost:5173`
3. 运行测试: `npm run test`
4. 构建检查: `npm run build`

### 文档编写
1. 在 `docs/components/` 下添加组件文档
2. 使用VitePress格式编写
3. 确保包含使用示例和API说明

## 项目配置

### TypeScript配置
- **主配置**: `tsconfig.json` (项目引用)
- **应用配置**: `tsconfig.app.json` (组件库)
- **构建配置**: `tsconfig.build.json` (构建专用)
- **Node配置**: `tsconfig.node.json` (构建脚本)

### 别名配置
- `@` → `src/` (开发环境)
- 构建时使用相对路径

## 测试策略

### 测试框架
- **Vitest**: 快速单元测试
- **@testing-library/vue**: Vue组件测试
- **Happy-dom**: DOM环境模拟

### 测试目录
- 每个组件拥有独立的 `__tests__` 目录
- 测试文件命名: `ComponentName.test.ts`
- 覆盖率目标: 80%+

## 发布配置

### package.json关键字段
- **main**: UMD格式入口
- **module**: ES格式入口
- **types**: TypeScript类型定义
- **files**: 发布包含的文件
- **exports**: 模块导出映射

### 发布前检查清单
- [ ] 所有测试通过
- [ ] 类型检查通过
- [ ] 构建成功
- [ ] 版本号更新
- [ ] 文档更新完成

## 最佳实践

### 代码规范
- 使用TypeScript严格模式
- 遵循Vue3组合式API风格
- 组件命名使用PascalCase
- 文件名使用kebab-case

### 性能优化
- 使用Tree-shaking支持
- 按需加载样式
- 避免全局样式污染
- 合理使用组件缓存

### 文档标准
- 每个组件必须包含完整文档
- 提供使用示例
- 说明所有props和事件
- 包含TypeScript类型定义

## 相关链接

- [Vue 3 官方文档](https://vuejs.org/)
- [ElementPlus 文档](https://element-plus.org/)
- [Vite 文档](https://vitejs.dev/)
- [Vitest 文档](https://vitest.dev/)
- [VitePress 文档](https://vitepress.dev/)