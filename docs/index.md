# DeepCloud Business UI

基于 Vue3 + ElementPlus 的业务组件库，提供丰富的业务组件和完整的开发文档。

## 特性

- 🚀 基于 Vue 3.3 + TypeScript 4
- 🎨 基于 ElementPlus 设计系统
- 📦 支持按需引入和全量引入
- 📚 完整的文档和示例
- 🧪 完善的测试覆盖
- 🎯 专注于业务场景

## 快速开始

### 安装

```bash
npm install deepcloud-business-ui
```

### 使用

```vue
<template>
  <div>
    <biz-search-table
      :search-fields="searchFields"
      :table-columns="tableColumns"
      @search="handleSearch"
    />
  </div>
</template>

<script setup>
import { BizSearchTable } from 'deepcloud-business-ui'

const searchFields = [
  {
    prop: 'name',
    label: '姓名',
    type: 'input',
    placeholder: '请输入姓名'
  }
]

const tableColumns = [
  { prop: 'id', label: 'ID', width: 80 },
  { prop: 'name', label: '姓名', minWidth: 120 }
]

const handleSearch = (formData) => {
  console.log('搜索条件:', formData)
}
</script>
```

### 全量引入

```javascript
import { createApp } from 'vue'
import DeepCloudBusinessUI from 'deepcloud-business-ui'
import 'deepcloud-business-ui/dist/style.css'

const app = createApp(App)
app.use(DeepCloudBusinessUI)
app.mount('#app')
```

## 组件

### 业务组件

- [SearchTable](./components/search-table.md) - 搜索表格组件

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建组件库
npm run build

# 启动文档服务
npm run docs:dev

# 构建文档
npm run docs:build
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License 