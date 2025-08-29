# FilterForm 过滤表单

一个灵活的过滤表单组件，支持多种输入类型，包括输入框、选择器、树形选择器、日期选择器等，并支持展开/收起功能。

## 基础用法

<!-- <script setup>
import { ref } from 'vue'
// 请确保已经全局注册或局部导入了 FilterForm 组件
// import FilterForm from 'your-component-library'

const items = ref([
  {
    searchValue: 'name',
    label: '姓名',
    searchType: 'input',
    placeholder: '请输入姓名',
    showSearch: true
  },
  {
    searchValue: 'status',
    label: '状态',
    searchType: 'select',
    placeholder: '请选择状态',
    showSearch: true,
    options: [
      { label: '激活', value: 'active' },
      { label: '禁用', value: 'inactive' }
    ]
  },
  {
    searchValue: 'dateRange',
    label: '日期范围',
    searchType: 'dateRange',
    placeholder: '请选择日期范围',
    showSearch: true
  }
])

const formData = ref({})

const handleSubmit = (data) => {
  console.log('提交数据:', data)
}

const handleReset = (data) => {
  console.log('重置数据:', data)
}
</script>

<div class="demo-section">
  <FilterForm
    :items="items"
    v-model="formData"
    @submit="handleSubmit"
    @reset="handleReset"
  />
</div> -->

### 代码示例

```vue
<template>
  <FilterForm
    :items="items"
    v-model="formData"
    @submit="handleSubmit"
    @reset="handleReset"
  />
</template>

<script setup>
import { ref } from 'vue'
// 请确保已经全局注册或局部导入了 FilterForm 组件
// import FilterForm from 'your-component-library'

const items = ref([
  {
    searchValue: 'name',
    label: '姓名',
    searchType: 'input',
    placeholder: '请输入姓名',
    showSearch: true
  },
  {
    searchValue: 'status',
    label: '状态',
    searchType: 'select',
    placeholder: '请选择状态',
    showSearch: true,
    options: [
      { label: '激活', value: 'active' },
      { label: '禁用', value: 'inactive' }
    ]
  },
  {
    searchValue: 'dateRange',
    label: '日期范围',
    searchType: 'dateRange',
    placeholder: '请选择日期范围',
    showSearch: true
  }
])

const formData = ref({})

const handleSubmit = (data) => {
  console.log('提交数据:', data)
}

const handleReset = (data) => {
  console.log('重置数据:', data)
}
</script>
```

## api

### props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| items | 表单配置项 | filteritem[] | [] |
| modelvalue | 表单数据 | filterformdata | {} |
| labelwidth | 标签宽度 | string | '80px' |
| itemsperrow | 每行显示的表单项数量 | number | 4 |
| searchname | 搜索按钮名称 | string | '查询' |
| customreset | 自定义重置函数 | function | - |

### events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelvalue | 表单数据更新时触发 | (data: filterformdata) |
| submit | 提交表单时触发 | (data: filterformdata) |
| reset | 重置表单时触发 | (data: filterformdata) |

### slots

| 插槽名 | 说明 |
|--------|------|
| extrafilter | 额外的过滤项 |
| extraactions | 额外的操作按钮 |

### methods

| 方法名 | 说明 | 参数 |
|--------|------|------|
| clearsearch | 清空搜索条件 | - |
| getsearchdata | 获取搜索数据 | (key?: string) => any |
| setsearchdata | 设置搜索数据 | (key: string | object, data?: any) => void |

### 类型定义

```typescript
interface filteritem {
  searchvalue: string
  label: string
  searchtype?: 'input' | 'select' | 'treeselect' | 'date' | 'daterange' | 'datetimerange'
  placeholder?: string
  showsearch?: boolean
  searchfill?: any
  type?: string
  min?: number
  max?: number
  step?: number
  ondatachange?: (value: any) => void
  multiple?: boolean
  options?: array<{ label: string; value: any }>
  clearable?: boolean
  valuekey?: string
}

interface filterformdata {
  [key: string]: any
}

interface filterformprops {
  items: filteritem[]
  modelvalue: filterformdata
  labelwidth?: string
  itemsperrow?: number
  searchname?: string
  customreset?: () => void
}

interface filterforminstance {
  clearsearch: () => promise<void>
  getsearchdata: (key?: string) => any
  setsearchdata: (key: string | object, data?: any) => void
}
```

## 支持的搜索类型

### input - 输入框

```typescript
{
  searchValue: 'name',
  label: '姓名',
  searchType: 'input',
  placeholder: '请输入姓名',
  showSearch: true
}
```

### select - 选择器

```typescript
{
  searchValue: 'status',
  label: '状态',
  searchType: 'select',
  placeholder: '请选择状态',
  showSearch: true,
  options: [
    { label: '激活', value: 'active' },
    { label: '禁用', value: 'inactive' }
  ]
}
```

### treeselect - 树形选择器

```typescript
{
  searchValue: 'department',
  label: '部门',
  searchType: 'treeSelect',
  placeholder: '请选择部门',
  showSearch: true,
  options: treeData
}
```

### date - 日期选择器

```typescript
{
  searchValue: 'date',
  label: '日期',
  searchType: 'date',
  placeholder: '请选择日期',
  showSearch: true
}
```

### daterange - 日期范围选择器

```typescript
{
  searchValue: 'dateRange',
  label: '日期范围',
  searchType: 'dateRange',
  placeholder: '请选择日期范围',
  showSearch: true
}
```

### datetimerange - 日期时间范围选择器

```typescript
{
  searchValue: 'dateTimeRange',
  label: '日期时间范围',
  searchType: 'dateTimeRange',
  placeholder: '请选择日期时间范围',
  showSearch: true
}
```