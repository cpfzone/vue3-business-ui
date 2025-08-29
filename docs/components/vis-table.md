# VisTable 虚拟滚动表格

基于 vxe-table 封装的高性能虚拟滚动表格组件，支持大数据量渲染、列分组、固定列等功能。

## 基础用法

```vue
<template>
  <BizVisTable
    :data="tableData"
    :columns="columns"
    :loading="loading"
    height="500"
    @cell-click="handleCellClick"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tableData = ref([
  { id: 1, name: '张三', age: 25, address: '北京市朝阳区' },
  { id: 2, name: '李四', age: 30, address: '上海市浦东新区' },
  // 更多数据...
])

const columns = ref([
  { field: 'id', title: 'ID', width: 80 },
  { field: 'name', title: '姓名', width: 120 },
  { field: 'age', title: '年龄', width: 100 },
  { field: 'address', title: '地址', width: 200 }
])

const loading = ref(false)

const handleCellClick = (params) => {
  console.log('单元格点击:', params)
}
</script>
```

## 列分组

支持将多列组织成一个分组，显示合并的表头。

```vue
<template>
  <BizVisTable
    :data="tableData"
    :groups="groups"
    :loading="loading"
    height="500"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tableData = ref([
  { id: 1, name: '张三', math: 90, english: 85, physics: 88 },
  { id: 2, name: '李四', math: 85, english: 90, physics: 92 },
])

const groups = ref([
  {
    title: '基本信息',
    columns: [
      { field: 'id', title: 'ID', width: 80 },
      { field: 'name', title: '姓名', width: 120 }
    ]
  },
  {
    title: '成绩信息',
    columns: [
      { field: 'math', title: '数学', width: 100 },
      { field: 'english', title: '英语', width: 100 },
      { field: 'physics', title: '物理', width: 100 }
    ]
  }
])
</script>
```

## 自定义单元格

通过插槽自定义单元格内容。

```vue
<template>
  <BizVisTable
    :data="tableData"
    :columns="columns"
    :loading="loading"
    height="500"
  >
    <template #name_cell="{ row, column }">
      <el-tag type="success">{{ row.name }}</el-tag>
    </template>
    
    <template #age_cell="{ row, column }">
      <span :style="{ color: row.age > 30 ? 'red' : 'green' }">
        {{ row.age }}岁
      </span>
    </template>
  </BizVisTable>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const tableData = ref([
  { id: 1, name: '张三', age: 25 },
  { id: 2, name: '李四', age: 35 },
])

const columns = ref([
  { field: 'id', title: 'ID', width: 80 },
  { field: 'name', title: '姓名', width: 120 },
  { field: 'age', title: '年龄', width: 100 }
])
</script>
```

## API

### Props

| 参数名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| data | `any[]` | `[]` | 表格数据 |
| columns | `TableColumn[]` | `[]` | 列配置（与 groups 二选一） |
| groups | `TableGroup[]` | `[]` | 列分组配置（与 columns 二选一） |
| loading | `boolean` | `false` | 加载状态 |
| height | `string \| number` | `'100%'` | 表格高度 |
| maxHeight | `string \| number` | - | 表格最大高度 |
| virtualX | `boolean` | `true` | 是否启用横向虚拟滚动 |
| virtualY | `boolean` | `true` | 是否启用纵向虚拟滚动 |
| style | `Record<string, any>` | - | 自定义样式 |
| className | `string` | - | 自定义类名 |
| emptyText | `string` | `'暂无数据'` | 空数据提示文本 |
| skeletonRows | `number` | `5` | 骨架屏行数 |
| tableProps | `any` | - | vxe-table 的其他属性 |

### TableColumn 类型

```typescript
interface TableColumn {
  field: string           // 字段名
  title: string           // 列标题
  width?: number          // 列宽
  fixed?: 'left' \| 'right' // 固定列位置
  align?: 'left' \| 'center' \| 'right' // 对齐方式
  sortable?: boolean      // 是否可排序
  resizable?: boolean     // 是否可调整列宽
  [key: string]: any      // 其他自定义属性
}
```

### TableGroup 类型

```typescript
interface TableGroup {
  title: string           // 分组标题
  columns: TableColumn[]  // 分组内的列配置
}
```

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| cell-click | `{ row, column, $event }` | 单元格点击事件 |
| cell-dblclick | `{ row, column, $event }` | 单元格双击事件 |
| sort-change | `{ property, order }` | 排序变化事件 |
| resize-column | `{ column, width }` | 列宽调整事件 |
| scroll | `{ type, scrollTop, scrollLeft }` | 滚动事件 |

### Slots

| 插槽名 | 参数 | 说明 |
|--------|------|------|
| [field]_cell | `{ row, column, rowIndex, columnIndex }` | 自定义单元格内容 |
| [field]_header | `{ column, columnIndex }` | 自定义表头内容 |
| empty | - | 自定义空数据内容 |
| loading | - | 自定义加载状态内容 |

## 特性说明

### 1. 虚拟滚动

- 支持横向和纵向虚拟滚动，可处理大量数据
- 通过 `virtualX` 和 `virtualY` 控制是否启用
- 自动计算可视区域，只渲染可见的行和列

### 2. 列分组

- 支持多级表头分组
- 分组内的列可以单独设置属性
- 支持嵌套分组结构

### 3. 固定列

- 支持左右固定列
- 固定列会随着滚动保持可见
- 通过 `fixed` 属性设置

### 4. 自定义渲染

- 支持通过插槽自定义单元格和表头内容
- 支持嵌套字段访问（如 `user.name`）
- 支持数组索引访问（如 `scores[0]`）

### 5. 性能优化

- 使用虚拟滚动减少 DOM 节点数量
- 支持数据懒加载
- 优化的重渲染逻辑

## 注意事项

1. **数据格式**：确保数据格式与列配置匹配，支持嵌套对象和数组访问
2. **性能考虑**：对于超大数据量（10万+），建议启用虚拟滚动
3. **列宽设置**：建议为每列设置合适的宽度，避免内容溢出
4. **固定列**：固定列会影响虚拟滚动的性能，请合理使用
5. **浏览器兼容性**：虚拟滚动需要现代浏览器支持

## 示例代码

### 复杂数据结构

```vue
<template>
  <BizVisTable
    :data="complexData"
    :columns="complexColumns"
    height="600"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'

const complexData = ref([
  {
    id: 1,
    user: {
      name: '张三',
      profile: {
        age: 25,
        gender: '男'
      }
    },
    scores: [90, 85, 88, 92],
    address: {
      city: '北京',
      district: '朝阳区'
    }
  }
])

const complexColumns = ref([
  { field: 'id', title: 'ID', width: 80 },
  { field: 'user.name', title: '姓名', width: 120 },
  { field: 'user.profile.age', title: '年龄', width: 100 },
  { field: 'scores[0]', title: '语文', width: 100 },
  { field: 'scores[1]', title: '数学', width: 100 },
  { field: 'address.city', title: '城市', width: 120 }
])
</script>
```

### 响应式表格

```vue
<template>
  <div class="responsive-table-container">
    <BizVisTable
      :data="tableData"
      :columns="columns"
      height="calc(100vh - 200px)"
      :virtual-x="false"
      :virtual-y="true"
    />
  </div>
</template>

<style scoped>
.responsive-table-container {
  width: 100%;
  height: 100%;
}
</style>
```