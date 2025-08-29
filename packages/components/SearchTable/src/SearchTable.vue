<template>
  <div class="biz-search-table">
    <!-- 搜索表单区域 -->
    <el-form
      ref="searchFormRef"
      :model="searchForm"
      :inline="true"
      class="search-form"
      @submit.prevent="handleSearch"
    >
      <el-form-item
        v-for="field in searchFields"
        :key="field.prop"
        :label="field.label"
        :prop="field.prop"
      >
        <el-input
          v-if="field.type === 'input'"
          v-model="searchForm[field.prop]"
          :placeholder="field.placeholder"
          clearable
        />
        <el-select
          v-else-if="field.type === 'select'"
          v-model="searchForm[field.prop]"
          :placeholder="field.placeholder"
          clearable
        >
          <el-option
            v-for="option in field.options"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
        <el-date-picker
          v-else-if="field.type === 'date'"
          v-model="searchForm[field.prop]"
          :type="field.dateType || 'date'"
          :placeholder="field.placeholder"
          clearable
        />
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" @click="handleSearch">
          <el-icon><Search /></el-icon>
          搜索
        </el-button>
        <el-button @click="handleReset">
          <el-icon><Refresh /></el-icon>
          重置
        </el-button>
      </el-form-item>
    </el-form>

    <!-- 数据表格区域 -->
    <el-table
      v-loading="loading"
      :data="tableData"
      :height="tableHeight"
      border
      stripe
      class="data-table"
    >
      <el-table-column
        v-for="column in tableColumns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
        :width="column.width"
        :min-width="column.minWidth"
        :align="column.align || 'left'"
      >
        <template #default="scope">
            {{ scope.row[column.prop] }}
        </template>
      </el-table-column>

      <!-- 操作列 -->
      <el-table-column
        v-if="showActionColumn"
        label="操作"
        :width="actionColumnWidth"
        align="center"
        fixed="right"
      >
        <template #default="scope">
            <el-button
              v-if="showEditButton"
              type="primary"
              size="small"
              @click="handleEdit(scope.row)"
            >
              编辑
            </el-button>
            <el-button
              v-if="showDeleteButton"
              type="danger"
              size="small"
              @click="handleDelete(scope.row)"
            >
              删除
            </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <el-pagination
      v-if="showPagination"
      v-model:current-page="pagination.currentPage"
      v-model:page-size="pagination.pageSize"
      :total="pagination.total"
      :page-sizes="pagination.pageSizes"
      :layout="pagination.layout"
      class="pagination"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Refresh } from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import type { SearchTableProps, SearchField, TableColumn, PaginationConfig } from './types'

// Props定义
const props = withDefaults(defineProps<SearchTableProps>(), {
  apiUrl: '',
  searchFields: () => [],
  tableColumns: () => [],
  showActionColumn: true,
  showEditButton: true,
  showDeleteButton: true,
  actionColumnWidth: 150,
  tableHeight: 400,
  showPagination: true,
  pagination: () => ({
    currentPage: 1,
    pageSize: 10,
    total: 0,
    pageSizes: [10, 20, 50, 100],
    layout: 'total, sizes, prev, pager, next, jumper'
  }),
  autoLoad: true
})

// Emits定义
const emit = defineEmits<{
  search: [formData: Record<string, any>]
  edit: [row: any]
  delete: [row: any]
  'update:pagination': [pagination: PaginationConfig]
}>()

// 响应式数据
const loading = ref(false)
const searchFormRef = ref<FormInstance>()
const searchForm = reactive<Record<string, any>>({})
const tableData = ref<any[]>([])

// 计算属性
const pagination = computed({
  get: () => props.pagination,
  set: (value) => emit('update:pagination', value)
})

// 初始化搜索表单
const initSearchForm = () => {
  props.searchFields.forEach(field => {
    searchForm[field.prop] = field.defaultValue || ''
  })
}

// 搜索处理
const handleSearch = async () => {
  try {
    loading.value = true
    emit('search', { ...searchForm })
    
    if (props.apiUrl) {
      // 模拟API调用
      await mockApiCall()
    }
  } catch (error) {
    ElMessage.error('搜索失败')
    console.error('Search error:', error)
  } finally {
    loading.value = false
  }
}

// 重置处理
const handleReset = () => {
  searchFormRef.value?.resetFields()
  initSearchForm()
  handleSearch()
}

// 编辑处理
const handleEdit = (row: any) => {
  emit('edit', row)
}

// 删除处理
const handleDelete = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要删除这条记录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    emit('delete', row)
    ElMessage.success('删除成功')
    handleSearch()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 分页处理
const handleSizeChange = (size: number) => {
  pagination.value.pageSize = size
  pagination.value.currentPage = 1
  handleSearch()
}

const handleCurrentChange = (page: number) => {
  pagination.value.currentPage = page
  handleSearch()
}

// 模拟API调用
const mockApiCall = async () => {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      // 模拟数据
      const mockData = Array.from({ length: 20 }, (_, index) => ({
        id: index + 1,
        name: `用户${index + 1}`,
        email: `user${index + 1}@example.com`,
        status: index % 2 === 0 ? 'active' : 'inactive',
        createTime: new Date().toISOString()
      }))
      
      tableData.value = mockData
      pagination.value.total = 100
      resolve()
    }, 1000)
  })
}

// 生命周期
onMounted(() => {
  initSearchForm()
  if (props.autoLoad) {
    handleSearch()
  }
})

// 监听搜索字段变化
watch(() => props.searchFields, initSearchForm, { deep: true })
</script>

<style scoped>
.biz-search-table {
  padding: 20px;
}

.search-form {
  background: #f5f7fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.data-table {
  margin-bottom: 20px;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

:deep(.el-form-item) {
  margin-bottom: 16px;
}

:deep(.el-table) {
  border-radius: 8px;
  overflow: hidden;
}
</style> 