# SearchTable 搜索表格

一个集成了搜索表单和数据表格的业务组件，支持多种搜索字段类型和自定义操作。

## 基础用法

<script setup>
import { ref } from 'vue'

const searchFields = ref([
  {
    prop: 'name',
    label: '姓名',
    type: 'input',
    placeholder: '请输入姓名'
  },
  {
    prop: 'status',
    label: '状态',
    type: 'select',
    placeholder: '请选择状态',
    options: [
      { label: '激活', value: 'active' },
      { label: '禁用', value: 'inactive' }
    ]
  }
])

const tableColumns = ref([
  { prop: 'id', label: 'ID', width: 80 },
  { prop: 'name', label: '姓名', minWidth: 120 },
  { prop: 'email', label: '邮箱', minWidth: 200 },
  { prop: 'status', label: '状态', width: 100 },
  { prop: 'createTime', label: '创建时间', width: 180 }
])

const handleSearch = (formData) => {
  console.log('搜索条件:', formData)
}

const handleEdit = (row) => {
  console.log('编辑行:', row)
}

const handleDelete = (row) => {
  console.log('删除行:', row)
}
</script>

<SearchTable
    :search-fields="searchFields"
    :table-columns="tableColumns"
    @search="handleSearch"
    @edit="handleEdit"
    @delete="handleDelete"
  />

### 代码示例

```vue
<template>
  <SearchTable
    :search-fields="searchFields"
    :table-columns="tableColumns"
    @search="handleSearch"
    @edit="handleEdit"
    @delete="handleDelete"
  />
</template>

<script setup>
import { ref } from 'vue'
// 请确保已经全局注册或局部导入了 SearchTable 组件
// import SearchTable from 'your-component-library'

const searchFields = ref([
  {
    prop: 'name',
    label: '姓名',
    type: 'input',
    placeholder: '请输入姓名'
  },
  {
    prop: 'status',
    label: '状态',
    type: 'select',
    placeholder: '请选择状态',
    options: [
      { label: '激活', value: 'active' },
      { label: '禁用', value: 'inactive' }
    ]
  }
])

const tableColumns = ref([
  { prop: 'id', label: 'ID', width: 80 },
  { prop: 'name', label: '姓名', minWidth: 120 },
  { prop: 'email', label: '邮箱', minWidth: 200 },
  { prop: 'status', label: '状态', width: 100 },
  { prop: 'createTime', label: '创建时间', width: 180 }
])

const handleSearch = (formData) => {
  console.log('搜索条件:', formData)
}

const handleEdit = (row) => {
  console.log('编辑行:', row)
}

const handleDelete = (row) => {
  console.log('删除行:', row)
}
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| apiUrl | API接口地址 | string | - |
| searchFields | 搜索字段配置 | SearchField[] | [] |
| tableColumns | 表格列配置 | TableColumn[] | [] |
| showActionColumn | 是否显示操作列 | boolean | true |
| showEditButton | 是否显示编辑按钮 | boolean | true |
| showDeleteButton | 是否显示删除按钮 | boolean | true |
| actionColumnWidth | 操作列宽度 | number \| string | 150 |
| tableHeight | 表格高度 | number \| string | 400 |
| showPagination | 是否显示分页 | boolean | true |
| pagination | 分页配置 | PaginationConfig | - |
| autoLoad | 是否自动加载数据 | boolean | true |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| search | 搜索时触发 | (formData: Record<string, any>) |
| edit | 点击编辑按钮时触发 | (row: any) |
| delete | 点击删除按钮时触发 | (row: any) |
| update:pagination | 分页配置更新时触发 | (pagination: PaginationConfig) |

### Slots

| 插槽名 | 说明 | 参数 |
|--------|------|------|
| column-{prop} | 自定义列内容 | `row`、`column`、`$index` |
| action-column | 自定义操作列 | `row`、`$index` |

### 类型定义

```typescript
interface SearchField {
  prop: string
  label: string
  type: 'input' | 'select' | 'date'
  placeholder?: string
  defaultValue?: any
  options?: Array<{ label: string; value: any }>
  dateType?: 'date' | 'datetime' | 'daterange' | 'datetimerange'
}

interface TableColumn {
  prop: string
  label: string
  width?: number | string
  minWidth?: number | string
  align?: 'left' | 'center' | 'right'
}

interface PaginationConfig {
  currentPage: number
  pageSize: number
  total: number
  pageSizes: number[]
  layout: string
}
``` 