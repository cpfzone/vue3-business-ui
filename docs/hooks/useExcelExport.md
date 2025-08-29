# useExcelExport

用于 Excel 导出功能的 Hook，支持样式设置、列合并和分组导出。

## 基本用法

```typescript
import { useExcelExport } from '@/packages/hooks'

const { exportLoading, exportToExcel } = useExcelExport()

// 导出数据
await exportToExcel(data, columns)
```

## API

### 返回值

| 参数 | 说明 | 类型 |
| --- | --- | --- |
| exportLoading | 导出加载状态 | `Ref<boolean>` |
| exportToExcel | 导出 Excel 方法 | `(data: any[], columns: ColumnConfig[], options?: ExcelExportOptions) => Promise<void>` |

### ColumnConfig

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| key | 列键名 | `string` | - |
| label | 列标签 | `string` | - |
| width | 列宽 | `number` | - |
| visible | 是否可见 | `boolean` | `true` |

### ExcelExportOptions

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| fileName | 文件名称 | `string` | `导出_${YYYYMMDD}` |
| sheetName | 工作表名称 | `string` | `Sheet1` |
| mergeColumns | 需要合并的列 | `string[]` | `[]` |
| groupByKey | 分组键 | `string` | - |

## 示例

### 基础导出

```vue
<template>
  <div>
    <el-button @click="handleExport" :loading="exportLoading">
      导出 Excel
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { useExcelExport } from '@/packages/hooks'

const { exportLoading, exportToExcel } = useExcelExport()

const data = [
  { name: '张三', age: 25, gender: '男' },
  { name: '李四', age: 30, gender: '女' },
  { name: '王五', age: 28, gender: '男' }
]

const columns = [
  { key: 'name', label: '姓名' },
  { key: 'age', label: '年龄' },
  { key: 'gender', label: '性别' }
]

const handleExport = async () => {
  await exportToExcel(data, columns)
}
</script>
```

### 自定义文件名和工作表名

```typescript
const { exportToExcel } = useExcelExport()

await exportToExcel(data, columns, {
  fileName: '用户信息表',
  sheetName: '用户数据'
})
```

### 分组合并导出

```typescript
const data = [
  { department: '技术部', name: '张三', position: '前端工程师' },
  { department: '技术部', name: '李四', position: '后端工程师' },
  { department: '市场部', name: '王五', position: '市场经理' },
  { department: '市场部', name: '赵六', position: '销售代表' }
]

const columns = [
  { key: 'department', label: '部门' },
  { key: 'name', label: '姓名' },
  { key: 'position', label: '职位' }
]

// 按部门分组，合并部门列
await exportToExcel(data, columns, {
  fileName: '部门人员表',
  groupByKey: 'department',
  mergeColumns: ['department']
})
```

### 隐藏某些列

```typescript
const columns = [
  { key: 'id', label: 'ID', visible: false }, // 不导出ID列
  { key: 'name', label: '姓名' },
  { key: 'email', label: '邮箱' }
]

await exportToExcel(data, columns)
```

## 注意事项

1. 需要安装 `xlsx-js-style` 依赖
2. 导出前会显示确认对话框
3. 支持中文文件名和工作表名
4. 合并单元格时需要指定 `groupByKey` 和 `mergeColumns`
5. 大数据量导出时建议添加加载状态提示

## 依赖

- xlsx-js-style: 用于生成带样式的 Excel 文件
- dayjs: 用于生成文件名中的日期