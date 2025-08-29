<template>
  <div class="vis-table-container" :class="className" :style="style">
    <!-- 加载状态 -->
    <el-skeleton v-if="loading" :rows="10" animated />
    
    <!-- 空数据状态 -->
    <el-empty v-else-if="data.length === 0" :description="emptyText" />
    
    <!-- 表格主体 -->
    <vxe-table
      v-else
      v-bind="tableProps"
      v-on="tableEvents"
    >
      <!-- 列分组 -->
      <template v-if="groups && groups.length > 0">
        <vxe-colgroup
          v-for="group in groups"
          :key="group.title"
          :title="group.title"
          :align="group.align"
          :height="group.height"
          :header-class-name="group.headerClassName"
        >
          <!-- 分组内的列 -->
          <vxe-column
            v-for="column in group.columns"
            :key="column.field || column.title"
            v-bind="getColumnProps(column)"
          >
            <!-- 自定义表头插槽 -->
            <template v-if="column.field" #[`header-${column.field}`]="params">
              <slot :name="`header-${column.field}`" v-bind="params">
                {{ column.title }}
              </slot>
            </template>
            
            <!-- 自定义单元格插槽 -->
            <template v-if="column.field" #[`default-${column.field}`]="params">
              <slot :name="`default-${column.field}`" v-bind="params">
                {{ getCellValue(params.row, column.field) }}
              </slot>
            </template>
          </vxe-column>
        </vxe-colgroup>
      </template>
      
      <!-- 普通列 -->
      <template v-else>
        <vxe-column
          v-for="column in columns"
          :key="column.field || column.title"
          v-bind="getColumnProps(column)"
        >
          <!-- 自定义表头插槽 -->
          <template v-if="column.field" #[`header-${column.field}`]="params">
            <slot :name="`header-${column.field}`" v-bind="params">
              {{ column.title }}
            </slot>
          </template>
          
          <!-- 自定义单元格插槽 -->
          <template v-if="column.field" #[`default-${column.field}`]="params">
            <slot :name="`default-${column.field}`" v-bind="params">
              {{ getCellValue(params.row, column.field) }}
            </slot>
          </template>
        </vxe-column>
      </template>
      
      <!-- 默认插槽 -->
    <template>
        <slot />
      </template>
      
      <!-- 空数据插槽 -->
      <template v-if="$slots.empty" #empty>
        <slot name="empty" />
      </template>
      
      <!-- 加载中插槽 -->
      <template v-if="$slots.loading" #loading>
        <slot name="loading" />
      </template>
      
      <!-- 表头插槽 -->
    <template>
        <slot name="header" />
      </template>
      
      <!-- 表尾插槽 -->
        <template>
        <slot name="footer" />
      </template>
    </vxe-table>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { VxeTable, VxeColumn, VxeColgroup } from 'vxe-table'
import 'vxe-table/styles/cssvar.scss'
import type { VisTableProps, VisTableEmits } from './types'

// 定义 props
const props = withDefaults(defineProps<VisTableProps>(), {
  data: () => [],
  columns: () => [],
  groups: () => [],
  height: 'auto',
  width: '100%',
  border: true,
  showOverflow: true,
  showHeaderOverflow: true,
  showFooterOverflow: true,
  align: 'center',
  columnConfig: () => ({ resizable: true }),
  virtualYConfig: () => ({ enabled: true, gt: 0 }),
  virtualXConfig: () => ({ enabled: true, gt: 0 }),
  loading: false,
  emptyText: '暂无数据',
  stripe: false,
  showHeader: true,
  showFooter: false
})

// 定义 emits
const emit = defineEmits<VisTableEmits>()

// 获取插槽
const slots = useSlots()

// 计算表格属性
const tableProps = computed(() => {
  const {
    data,
    height,
    width,
    border,
    showOverflow,
    showHeaderOverflow,
    showFooterOverflow,
    align,
    columnConfig,
    virtualYConfig,
    virtualXConfig,
    stripe,
    showHeader,
    showFooter,
    rowConfig,
    cellConfig,
    headerConfig,
    footerConfig,
    toolbarConfig,
    pagerConfig,
    editConfig,
    editRules,
    menuConfig,
    exportConfig,
    importConfig,
    printConfig,
    checkboxConfig,
    radioConfig,
    expandConfig,
    treeConfig,
    sortConfig,
    filterConfig
  } = props

  return {
    data,
    height,
    width,
    border,
    showOverflow,
    showHeaderOverflow,
    showFooterOverflow,
    align,
    columnConfig,
    virtualYConfig,
    virtualXConfig,
    stripe,
    showHeader,
    showFooter,
    rowConfig,
    cellConfig,
    headerConfig,
    footerConfig,
    toolbarConfig,
    pagerConfig,
    editConfig,
    editRules,
    menuConfig,
    exportConfig,
    importConfig,
    printConfig,
    checkboxConfig,
    radioConfig,
    expandConfig,
    treeConfig,
    sortConfig,
    filterConfig
  }
})

// 计算表格事件
const tableEvents = computed(() => {
  const events: Record<string, Function> = {}
  
  // 遍历所有可能的事件
  const eventNames = [
    'cell-click',
    'cell-dblclick',
    'cell-menu',
    'row-click',
    'row-dblclick',
    'row-menu',
    'header-click',
    'header-menu',
    'footer-click',
    'footer-menu',
    'checkbox-change',
    'checkbox-all',
    'radio-change',
    'sort-change',
    'filter-change',
    'toggle-expand',
    'toggle-tree-expand',
    'current-change',
    'data-change',
    'scroll'
  ]
  
  eventNames.forEach(eventName => {
    if (slots[`on-${eventName}`]) {
      events[eventName] = (params: any) => emit(eventName, params)
    }
  })
  
  return events
})

// 获取列属性
const getColumnProps = (column: any) => {
  const {
    field,
    title,
    width,
    align,
    fixed,
    resizable,
    showOverflow,
    showHeaderOverflow,
    showFooterOverflow,
    className,
    headerClassName,
    footerClassName,
    children
  } = column

  return {
    field,
    title,
    width,
    align,
    fixed,
    resizable,
    showOverflow,
    showHeaderOverflow,
    showFooterOverflow,
    className,
    headerClassName,
    footerClassName,
    children
  }
}

// 获取单元格值
const getCellValue = (row: any, field: string) => {
  if (!field) return ''
  
  // 支持嵌套字段，如 values[0]
  if (field.includes('[') && field.includes(']')) {
    const match = field.match(/^(.+?)\[(\d+)\]$/)
    if (match) {
      const [, parentField, index] = match
      const parentValue = row[parentField]
      return parentValue && parentValue[parseInt(index)] !== undefined 
        ? parentValue[parseInt(index)] 
        : ''
    }
  }
  
  return row[field] || ''
}
</script>

<style scoped>
.vis-table-container {
  width: 100%;
  height: 100%;
}

/* VXE Table 样式优化 */
:deep(.vxe-table--render-default .vxe-table--header) {
  color: rgb(144 147 153);
  background: var(--el-fill-color-light) !important;
}

:deep(.vxe-table--render-default .vxe-header--column) {
  font-weight: 600;
}

:deep(.vxe-table--render-default .vxe-body--column) {
  transition: background-color 0.25s ease;
}

:deep(.vxe-table--render-default .vxe-body--row:hover .vxe-body--column) {
  background-color: var(--el-table-row-hover-bg-color);
}

:deep(.vxe-table--render-default .vxe-body--row.row--stripe .vxe-body--column) {
  background-color: var(--el-table-row-stripe-bg-color);
}

:deep(.vxe-table--render-default .vxe-body--row.row--stripe:hover .vxe-body--column) {
  background-color: var(--el-table-row-hover-bg-color);
}

:deep(.vxe-table--render-default .vxe-table--border-line) {
  border-color: var(--el-table-border-color);
}

:deep(.vxe-table--render-default .vxe-header--column.col--fixed) {
  background-color: var(--el-fill-color-light);
}

:deep(.vxe-table--render-default .vxe-body--column.col--fixed) {
  background-color: #fff;
}

/* 固定列阴影效果 */
:deep(.vxe-table--render-default .vxe-table--fixed-left-wrapper::after) {
  box-shadow: 6px 0 6px -4px rgba(0, 0, 0, 0.12);
}

:deep(.vxe-table--render-default .vxe-table--fixed-right-wrapper::before) {
  box-shadow: -6px 0 6px -4px rgba(0, 0, 0, 0.12);
}

/* 虚拟滚动优化 */
:deep(.vxe-table--render-default .vxe-table--body-wrapper) {
  overflow-x: auto;
  overflow-y: auto;
}

:deep(.vxe-table--render-default .vxe-table--header-wrapper) {
  overflow-x: hidden;
}

/* 响应式优化 */
@media (max-width: 768px) {
  .vis-table-container {
    font-size: 12px;
  }
  
  :deep(.vxe-table--render-default .vxe-header--column),
  :deep(.vxe-table--render-default .vxe-body--column) {
    padding: 4px 8px;
  }
}
</style>