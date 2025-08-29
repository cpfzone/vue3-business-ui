# RightToolbar 右侧工具栏

一个用于表格列设置的右侧工具栏组件，支持列的显示/隐藏、拖拽排序，并可选择性地将配置保存到本地存储。

## 基础用法

```vue
<template>
  <RightToolbar
    :columns="columns"
    @update:columns="handleColumnsUpdate"
  />
</template>

<script setup>
import { ref } from 'vue'
// 请确保已经全局注册或局部导入了 RightToolbar 组件
// import RightToolbar from 'your-component-library'

const columns = ref([
  {
    key: 'id',
    label: 'ID',
    visible: true
  },
  {
    key: 'name',
    label: '姓名',
    visible: true
  },
  {
    key: 'email',
    label: '邮箱',
    visible: true
  },
  {
    key: 'phone',
    label: '电话',
    visible: false
  },
  {
    key: 'status',
    label: '状态',
    visible: true
  }
])

const handleColumnsUpdate = (newColumns) => {
  console.log('列配置更新:', newColumns)
  columns.value = newColumns
}
</script>
```

## 带本地存储的用法

```vue
<template>
  <RightToolbar
    :columns="columns"
    storage-key="user-table-columns"
    :use-storage="true"
    @update:columns="handleColumnsUpdate"
  />
</template>

<script setup>
import { ref } from 'vue'

const columns = ref([
  {
    key: 'id',
    label: 'ID',
    visible: true
  },
  {
    key: 'name',
    label: '姓名',
    visible: true
  },
  {
    key: 'email',
    label: '邮箱',
    visible: true
  },
  {
    key: 'phone',
    label: '电话',
    visible: false
  },
  {
    key: 'status',
    label: '状态',
    visible: true
  }
])

const handleColumnsUpdate = (newColumns) => {
  console.log('列配置更新（带存储）:', newColumns)
  columns.value = newColumns
}
</script>
```

## api

### props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| columns | 列配置数组 | columnconfig[] | [] |
| storagekey | 本地存储的键名 | string | - |
| usestorage | 是否使用本地存储 | boolean | false |

### events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:columns | 列配置更新时触发 | (columns: columnconfig[]) |

### methods

| 方法名 | 说明 |
|--------|------|
| resetcolumns | 重置列配置到默认状态 |
| handlecolumnchange | 处理列显示状态变化 |
| handledragend | 处理拖拽排序结束 |

### 类型定义

```typescript
interface columnconfig {
  key: string
  label: string
  labelname?: string
  visible?: boolean
  [key: string]: any
}

interface righttoolbarprops {
  columns: columnconfig[]
  storagekey?: string
  usestorage?: boolean
}

interface righttoolbarinstance {
  resetcolumns: () => void
  handlecolumnchange: (column: columnconfig) => void
  handledragend: () => void
}
```

## 功能特性

### 1. 列显示/隐藏
- 通过复选框控制列的显示和隐藏
- 支持批量设置列的可见性
- 实时更新表格显示

### 2. 拖拽排序
- 支持通过拖拽调整列的显示顺序
- 拖拽手柄具有视觉反馈
- 排序结果实时生效

### 3. 本地存储
- 可选择性地将列配置保存到 localStorage
- 支持自定义存储键名
- 页面刷新后自动恢复上次的配置

### 4. 重置功能
- 一键恢复默认列配置
- 重置时同时清除本地存储（如果启用）

## 注意事项

1. **列配置要求**：每个列配置必须包含 `key` 和 `label` 属性
2. **本地存储**：使用本地存储时需要提供唯一的 `storageKey`
3. **响应式更新**：列配置的变更会通过 `update:columns` 事件通知父组件
4. **拖拽依赖**：组件依赖 `vuedraggable` 库实现拖拽功能
5. **图标依赖**：组件使用了 Element Plus 的图标，需要确保相关依赖已安装

## 最佳实践

### 基本配置
```typescript
const columns = ref([
  {
    key: 'id',          // 必需：列的唯一标识
    label: 'ID',        // 必需：列的显示名称
    visible: true       // 可选：是否显示，默认为 true
  },
  {
    key: 'name',
    label: '姓名',
    visible: true
  }
])
```

### 带持久化的配置
```typescript
const columns = ref([
  {
    key: 'id',
    label: 'ID',
    visible: true
  },
  {
    key: 'name',
    label: '姓名',
    visible: true
  }
])

// 使用本地存储保存用户的列配置偏好
const storageKey = 'user-table-columns-config'
```

### 事件处理
```typescript
const handleColumnsUpdate = (newColumns) => {
  // 更新本地数据
  columns.value = newColumns
  
  // 可以在这里触发表格重新渲染
  // tableRef.value?.refreshColumns()
}
```