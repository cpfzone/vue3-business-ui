<script setup lang="ts">
import { ref } from 'vue'
import BizSearchTable from '../packages/components/SearchTable/src/SearchTable.vue'

const searchFields = ref([
  {
    prop: 'name',
    label: '姓名',
    type: 'input' as const,
    placeholder: '请输入姓名'
  },
  {
    prop: 'status',
    label: '状态',
    type: 'select' as const,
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

const handleSearch = (formData: any) => {
  console.log('搜索条件:', formData)
}

const handleEdit = (row: any) => {
  console.log('编辑行:', row)
}

const handleDelete = (row: any) => {
  console.log('删除行:', row)
}
</script>

<template>
  <div class="app-container">
    <header class="app-header bg-white border-b border-gray-200 px-5 flex items-center h-15">
      <h1 class="text-xl font-bold text-gray-800">DeepCloud Business UI</h1>
      <nav class="ml-10 flex items-center space-x-5">
        <a href="#" class="nav-item px-3 py-2 rounded text-gray-600 hover:text-blue-500 hover:bg-blue-50 transition-all">首页</a>
        <div class="flex items-center space-x-3">
          <span class="text-sm text-gray-500">组件</span>
          <a href="#" class="nav-item px-3 py-2 rounded text-blue-500 bg-blue-50">SearchTable 搜索表格</a>
        </div>
      </nav>
    </header>
    
    <main class="flex-1 p-5 bg-gray-50">
      <div class="component-demo bg-white rounded-lg p-5 shadow-lg">
        <h2 class="text-lg font-semibold text-gray-800 mb-5">SearchTable 搜索表格组件</h2>
        <div class="mb-4">
          <button class="btn mr-2">测试按钮</button>
          <button class="icon-btn text-blue-500">图标按钮</button>
        </div>
        <BizSearchTable
          :search-fields="searchFields"
          :table-columns="tableColumns"
          @search="handleSearch"
          @edit="handleEdit"
          @delete="handleDelete"
        />
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  padding: 0 20px;
  display: flex;
  align-items: center;
  height: 60px;
}

.app-header h1 {
  margin: 0;
  font-size: 20px;
  color: #303133;
}

.app-nav {
  margin-left: 40px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-group-title {
  color: #909399;
  font-size: 14px;
}

.nav-item {
  color: #606266;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 4px;
  transition: all 0.3s;
}

.nav-item:hover,
.nav-item.active {
  color: #409eff;
  background: #ecf5ff;
}

.app-main {
  flex: 1;
  padding: 20px;
  background: #f5f7fa;
}

.component-demo {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.component-demo h2 {
  margin: 0 0 20px 0;
  color: #303133;
  font-size: 18px;
}
</style>
