<template>
  <div class="column-setting">
    <el-popover placement="bottom-end" trigger="click" :width="300">
      <template #reference>
        <el-button type="primary" size="small" plain>
          <el-icon><Setting /></el-icon>
          <span>列设置</span>
        </el-button>
      </template>

      <div class="column-setting-content">
        <div class="column-setting-header">
          <h4>列显示设置</h4>
          <el-button link type="primary" @click="resetcolumns">重置</el-button>
        </div>

        <el-divider style="margin: 15px 0 0 0;" />

        <draggable
          class="column-list"
          v-model="localcolumns"
          handle=".drag-handle"
          item-key="prop"
          @end="handledragend"
        >
          <template #item="{ element }">
            <div class="column-item" :key="element.key">
              <el-icon class="drag-handle"><Rank /></el-icon>
              <el-checkbox v-model="element.visible" @change="handlecolumnchange(element)">
                {{ element.labelname || element.label }}
              </el-checkbox>
            </div>
          </template>
        </draggable>
      </div>
    </el-popover>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import draggable from 'vuedraggable'
import { Setting, Rank } from '@element-plus/icons-vue'
import type { columnConfig, rightToolbarProps } from './types'

const props = defineProps<rightToolbarProps>()

const emit = defineEmits(['update:columns'])

// 本地副本，用于操作
const localColumns = ref([])
// 从 localStorage 读取已保存的列设置
const loadFromLocalStorage = () => {
  if (!props.useStorage) {
    // 不使用 localStorage，直接返回原始列配置
    return props.columns.map(col => ({
      ...col,
      visible: col.visible !== undefined ? col.visible : true
    }))
  }

  const saved = localStorage.getItem(props.storageKey)
  if (saved && props.storageKey) {
    const parsed = JSON.parse(saved)

    return parsed.map(savedCol => {
      const originCol = props.columns.find(col => col.key === savedCol.key)
      return {
        ...originCol,
        key: savedCol.key,
        label: originCol?.label || savedCol.label,
        visible: savedCol.visible !== undefined ? savedCol.visible : (originCol?.visible !== false)
      }
    })
  }

  return props.columns.map(col => ({
    ...col,
    visible: col.visible !== undefined ? col.visible : true
  }))
}

// 初始化本地列数据（优先从 localStorage 读取）
const initLocalColumns = () => {
  localColumns.value = loadFromLocalStorage()  
  emit('update:columns', [...localColumns.value])
}

// 将当前列设置保存到 localStorage
const saveToLocalStorage = (cols) => {
  if (!props.useStorage || !props.storageKey) return
  localStorage.setItem(props.storageKey, JSON.stringify(cols))
}

// 重置列设置（恢复默认 + 存储更新）
const resetColumns = () => {
  initLocalColumns()
  emit('update:columns', [...localColumns.value])
  saveToLocalStorage(localColumns.value)
}

// 列显示状态变化 + 排序结束触发保存
const handleColumnChange = (column) => {
  emit('update:columns', [...localColumns.value])
  saveToLocalStorage(localColumns.value)
}

const handleDragEnd = () => {
  emit('update:columns', [...localColumns.value])
  saveToLocalStorage(localColumns.value)
}

// 监听props变化，仅更新可见性
watch(() => props.columns, () => {
  const keyMap = Object.fromEntries(props.columns.map(col => [col.key, col]))

  const newCols = localcolumns.value.map(col => {
    const originCol = keyMap[col.key]
    return {
      ...col,
      visible: col.visible, // 保留用户设置
      label: originCol?.label || col.label
    }
  })

  localcolumns.value = newCols
}, { deep: true, immediate: true })

// 页面加载时初始化
onMounted(() => {
  initlocalcolumns()
})
</script>

<style scoped>
.column-setting {
  display: inline-block;
}

.column-setting-content {
  padding: 5px;
}

.column-setting-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.column-list {
  max-height: 550px;
  overflow: auto;
}
.column-item {
  display: flex;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.drag-handle {
  margin-right: 8px;
  cursor: move;
  color: #999;
}

.drag-handle:hover {
  color: #409eff;
}
</style>