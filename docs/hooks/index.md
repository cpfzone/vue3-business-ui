# Hooks

本项目的 Hooks 提供了常用的业务功能封装，包括打印、Excel 导出、流程实例管理等。

## 可用 Hooks

### usePrint
用于打印功能的 Hook，支持模板缓存和动态数据渲染。

- [文档](./usePrint.md)
- 功能：获取打印模板、渲染并打印数据
- 特点：支持模板缓存、变量替换、远程模板获取

### useExcelExport
用于 Excel 导出功能的 Hook，支持样式设置、列合并和分组导出。

- [文档](./useExcelExport.md)
- 功能：导出数据到 Excel 文件
- 特点：支持样式设置、列合并、分组导出、自定义文件名

### useProcessInstance
用于流程实例管理的 Hook，提供流程启动、任务处理、状态查询等功能。

- [文档](./useProcessInstance.md)
- 功能：流程实例管理、任务处理、状态查询
- 特点：支持流程启动、任务审批、状态管理、流程图查看

## 使用方法

### 单个导入

```typescript
import { usePrint } from '@/packages/hooks'

const { printLoading, printWithData } = usePrint()
```

### 批量导入

```typescript
import { usePrint, useExcelExport, useProcessInstance } from '@/packages/hooks'

const print = usePrint()
const excel = useExcelExport()
const process = useProcessInstance()
```

## 目录结构

```
packages/hooks/
├── usePrint/              # 打印功能 Hook
│   ├── src/
│   │   ├── usePrint.ts   # 主实现文件
│   │   └── types.ts      # 类型定义
│   ├── __tests__/         # 测试文件
│   └── index.ts          # 导出文件
├── useExcelExport/        # Excel 导出 Hook
│   ├── src/
│   │   ├── useExcelExport.ts
│   │   └── types.ts
│   ├── __tests__/
│   └── index.ts
├── useProcessInstance/    # 流程实例管理 Hook
│   ├── src/
│   │   ├── useProcessInstance.ts
│   │   └── types.ts
│   ├── __tests__/
│   └── index.ts
└── index.ts              # 统一导出
```

## 开发指南

### 创建新 Hook

1. 在 `packages/hooks/` 下创建新的目录
2. 按照现有结构创建 `src/`、`__tests__/` 和 `index.ts` 文件
3. 在 `src/` 目录下实现 Hook 功能和类型定义
4. 在 `__tests__/` 目录下编写测试用例
5. 在根目录的 `index.ts` 中添加导出
6. 在 `docs/hooks/` 下创建对应的文档

### 测试

```bash
# 运行所有 Hook 测试
npm test packages/hooks

# 运行特定 Hook 测试
npm test packages/hooks/usePrint
```

### 最佳实践

1. **类型安全**：为所有 Hook 提供完整的 TypeScript 类型定义
2. **错误处理**：在 Hook 内部处理错误，提供统一的错误处理机制
3. **测试覆盖**：为主要功能编写单元测试
4. **文档完善**：提供详细的使用文档和示例代码
5. **性能优化**：避免不必要的重新渲染，合理使用响应式数据

## 依赖管理

各 Hook 的依赖关系：

- `usePrint`: 依赖浏览器 `window.print()` API
- `useExcelExport`: 依赖 `xlsx-js-style` 和 `dayjs`
- `useProcessInstance`: 依赖 `vue-router`、`pinia/vuex` 和国际化

确保在使用前安装相应的依赖包。