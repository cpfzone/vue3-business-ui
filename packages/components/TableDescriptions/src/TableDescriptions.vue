<template>
  <el-descriptions
    class="mb-4 border rounded bg-white p-4 text-sm beautify-desc"
    :column="realColumn"
    border
    size="small"
    :label-style="{ width: labelWidth }"
  >
    <template v-for="(row, rowIndex) in chunkedItems" :key="rowIndex">
      <el-descriptions-item
        v-for="(item, index) in row"
        :key="index"
        :span="item.span"
        :class-name="item.cellClass"
      >
        <template #label>
          <span v-if="item.required">
            <span style="margin-right: 4px; color: var(--el-color-danger)">*</span
            >{{ typeof item.label === 'function' ? item.label() : item.label }}
          </span>
          <component v-else-if="typeof item.label === 'function'" :is="item.label" />
          <span v-else v-html="item.label"></span>
        </template>
        <template v-if="item.slot">
          <slot :name="item.slot"></slot>
        </template>
        <span
          v-else-if="typeof item.value === 'string' && item.value.includes('<span')"
          v-html="item.value"
        ></span>
        <template v-else>{{ item.value ?? '-' }}</template>
      </el-descriptions-item>
    </template>
  </el-descriptions>
</template>

<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'TableDescriptions' })

interface DescriptionItem {
  label: string | (() => {})
  value?: string | number | null | undefined
  span?: number
  slot?: string
  cellClass?: string
  required?: boolean
}

interface Props {
  items: DescriptionItem[]
  labelWidth?: string
  itemsPerRow?: number
}

const props = withDefaults(defineProps<Props>(), {
  labelWidth: '90px',
  itemsPerRow: 2
})

const realColumn = computed(() => props.itemsPerRow)

const chunkedItems = computed(() => {
  const result: DescriptionItem[][] = []
  const items = [...props.items]
  const perRow = realColumn.value
  while (items.length > 0) {
    const row: DescriptionItem[] = []
    let currentSpan = 0
    while (items.length > 0 && currentSpan < perRow) {
      const item = items[0]
      const itemSpan = item.span || 1
      if (currentSpan + itemSpan <= perRow) {
        row.push(items.shift()!)
        currentSpan += itemSpan
      } else {
        break
      }
    }
    result.push(row)
  }
  return result
})
</script>

<style scoped>
.beautify-desc {
  margin-bottom: 18px;
  overflow: auto;
  font-size: var(--el-font-size-base);
  background: #fafbfc;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
}

/* 滚动条美化，Element Plus 风格 */
.beautify-desc::-webkit-scrollbar {
  width: 8px;
  height: 8px;
  background: #f5f7fa;
  border-radius: 4px;
}

.beautify-desc::-webkit-scrollbar-thumb {
  background: #d4d7de;
  border-radius: 4px;
}

.beautify-desc::-webkit-scrollbar-thumb:hover {
  background: #bfc4cc;
}

.beautify-desc :deep(.el-descriptions__label) {
  width: 90px !important;
  min-width: 90px !important;
  padding-right: 8px;
  font-weight: 500;
  color: #606266;
  text-align: left;
  background: #f5f7fa;
}

.beautify-desc :deep(.el-descriptions__content) {
  width: 120px;
  min-width: 120px;
  font-weight: 400;
  color: #303133;
  text-align: left;
  background: #fff;
}

.beautify-desc :deep(.el-descriptions__body) {
  background: transparent;
}

.beautify-desc :deep(.el-descriptions__table) {
  margin: 0;
  border-collapse: collapse;
}

.beautify-desc :deep(.el-descriptions__cell) {
  padding: 12px 16px;
  border: 1px solid #ebeef5;
}

.beautify-desc :deep(.el-descriptions__label.is-bordered-label) {
  background: #f5f7fa;
  border-right: 1px solid #ebeef5;
}

.beautify-desc :deep(.el-descriptions__content.is-bordered-content) {
  border-right: 1px solid #ebeef5;
}

.desc-bg-light-yellow {
  background: #fffbe6 !important;
}

.desc-bg-deep-yellow {
  background: #ffe58f !important;
}

:deep(.desc-bg-light-yellow) {
  background: #fffbe6 !important;
}

:deep(.desc-bg-deep-yellow) {
  background: #ffe58f !important;
}
</style>