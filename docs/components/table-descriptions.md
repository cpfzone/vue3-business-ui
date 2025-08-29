# TableDescriptions 表格描述

基于 Element Plus 的 Descriptions 组件封装的表格描述组件，支持自定义列数、必填项标记、跨列显示等功能。

<script setup>
import { ref, computed } from 'vue'

// 基础示例数据
const basicItems = ref([
  { label: '姓名', value: '张三' },
  { label: '年龄', value: 25 },
  { label: '邮箱', value: 'zhangsan@example.com', required: true },
  { label: '电话', value: '13800138000' },
  { label: '地址', value: '北京市朝阳区建国门外大街1号' }
])

// 自定义列数示例数据
const columnItems = ref([
  { label: '产品名称', value: 'iPhone 15 Pro Max' },
  { label: '价格', value: '¥9,999' },
  { label: '库存', value: 128, required: true },
  { label: '品牌', value: 'Apple' },
  { label: '颜色', value: '深空黑色' },
  { label: '存储容量', value: '256GB' }
])

// 跨列显示示例数据
const spanItems = ref([
  { label: '订单号', value: 'ORD-2024-001234', span: 2 },
  { label: '订单状态', value: '已完成', required: true },
  { label: '客户姓名', value: '李四' },
  { label: '联系电话', value: '13900139000' },
  { label: '收货地址', value: '上海市浦东新区世纪大道100号东方明珠塔', span: 2 },
  { label: '商品总价', value: '¥2,999.00' },
  { label: '运费', value: '¥10.00' },
  { label: '实付金额', value: '¥3,009.00', required: true }
])

// 垂直布局示例数据
const verticalItems = ref([
  { label: '产品信息', value: 'MacBook Pro 16英寸 M3 Max芯片' },
  { label: '详细规格', value: '36GB统一内存，1TB固态硬盘，深空黑色' },
  { label: '购买日期', value: '2024-01-15' },
  { label: '保修状态', value: '在保', required: true },
  { label: '序列号', value: 'C02ZP3QYLVCF' }
])

// 动态数据示例
const userData = ref({
  id: 1001,
  name: '王五',
  email: 'wangwu@company.com',
  phone: '13700137000',
  department: '技术部',
  position: '高级前端工程师',
  joinDate: '2022-03-15',
  salary: 25000,
  status: '在职',
  address: '深圳市南山区科技园南区'
})

const userItems = computed(() => [
  { label: '员工编号', value: userData.value.id },
  { label: '姓名', value: userData.value.name, required: true },
  { label: '邮箱', value: userData.value.email, required: true },
  { label: '电话', value: userData.value.phone },
  { label: '部门', value: userData.value.department },
  { label: '职位', value: userData.value.position },
  { label: '入职日期', value: userData.value.joinDate },
  { label: '薪资', value: `¥${userData.value.salary.toLocaleString()}` },
  { label: '状态', value: userData.value.status, required: true },
  { label: '地址', value: userData.value.address, span: 2 }
])

const updateUserData = () => {
  userData.value.name = '赵六'
  userData.value.department = '产品部'
  userData.value.position = '产品经理'
}

// 自定义展示示例数据
const customItems = ref([
  { label: '订单状态', value: 'processing', prop: 'orderStatus', required: true },
  { label: '支付状态', value: 'paid', prop: 'paymentStatus' },
  { label: '发货状态', value: 'shipped', prop: 'shippingStatus' },
  { label: '客户等级', value: 'vip', prop: 'customerLevel' },
  { label: '订单金额', value: 2999.99, prop: 'orderAmount', required: true }
])

const formatStatus = (status) => {
  const statusMap = {
    processing: { text: '处理中', type: 'warning' },
    completed: { text: '已完成', type: 'success' },
    cancelled: { text: '已取消', type: 'info' }
  }
  return statusMap[status] || { text: status, type: 'info' }
}

const formatPrice = (price) => {
  return `¥${Number(price).toFixed(2)}`
}
</script>

## 基础用法

<div class="demo-section">
  <TableDescriptions :items="basicItems" />
</div>

### 代码示例

```vue
<template>
  <TableDescriptions :items="items" />
</template>

<script>
import { ref } from 'vue'

export default {
  setup() {
    const items = ref([
      { label: '姓名', value: '张三' },
      { label: '年龄', value: 25 },
      { label: '邮箱', value: 'zhangsan@example.com', required: true },
      { label: '电话', value: '13800138000' },
      { label: '地址', value: '北京市朝阳区建国门外大街1号' }
    ])

    return {
      items
    }
  }
}
</script>
```

## 自定义列数

<div class="demo-section">
  <TableDescriptions :items="columnItems" :column="2" border />
</div>

### 代码示例

```vue
<template>
  <TableDescriptions 
    :items="items"
    :column="2"
    border
  />
</template>

<script>
import { ref } from 'vue'

export default {
  setup() {
    const items = ref([
      { label: '产品名称', value: 'iPhone 15 Pro Max' },
      { label: '价格', value: '¥9,999' },
      { label: '库存', value: 128, required: true },
      { label: '品牌', value: 'Apple' },
      { label: '颜色', value: '深空黑色' },
      { label: '存储容量', value: '256GB' }
    ])

    return {
      items
    }
  }
}
</script>
```

## 跨列显示

<div class="demo-section">
  <TableDescriptions 
    :items="spanItems" 
    :column="3" 
    border 
    direction="horizontal"
  />
</div>

### 代码示例

```vue
<template>
  <TableDescriptions 
    :items="items" 
    :column="3" 
    border 
    direction="horizontal"
  />
</template>

<script>
import { ref } from 'vue'

export default {
  setup() {
    const items = ref([
      { label: '订单号', value: 'ORD-2024-001234', span: 2 },
      { label: '订单状态', value: '已完成', required: true },
      { label: '客户姓名', value: '李四' },
      { label: '联系电话', value: '13900139000' },
      { label: '收货地址', value: '上海市浦东新区世纪大道100号东方明珠塔', span: 2 },
      { label: '商品总价', value: '¥2,999.00' },
      { label: '运费', value: '¥10.00' },
      { label: '实付金额', value: '¥3,009.00', required: true }
    ])

    return {
      items
    }
  }
}
</script>
```

## 垂直布局

<div class="demo-section">
  <TableDescriptions 
    :items="verticalItems" 
    :column="1" 
    border 
    direction="vertical"
  />
</div>

### 代码示例

```vue
<template>
  <TableDescriptions 
    :items="items" 
    :column="1" 
    border 
    direction="vertical"
  />
</template>

<script>
import { ref } from 'vue'

export default {
  setup() {
    const items = ref([
      { label: '产品信息', value: 'MacBook Pro 16英寸 M3 Max芯片' },
      { label: '详细规格', value: '36GB统一内存，1TB固态硬盘，深空黑色' },
      { label: '购买日期', value: '2024-01-15' },
      { label: '保修状态', value: '在保', required: true },
      { label: '序列号', value: 'C02ZP3QYLVCF' }
    ])

    return {
      items
    }
  }
}
</script>
```

## 动态数据展示

<div class="demo-section">
  <TableDescriptions :items="userItems" :column="2" border />
  <el-button type="primary" @click="updateUserData" class="mt-4">
    更新用户数据
  </el-button>
</div>

### 代码示例

```vue
<template>
  <div>
    <TableDescriptions :items="userItems" :column="2" border />
    <el-button type="primary" @click="updateUserData" class="mt-4">
      更新用户数据
    </el-button>
  </div>
</template>

<script>
import { ref, computed } from 'vue'

export default {
  setup() {
    const userData = ref({
      id: 1001,
      name: '王五',
      email: 'wangwu@company.com',
      phone: '13700137000',
      department: '技术部',
      position: '高级前端工程师',
      joinDate: '2022-03-15',
      salary: 25000,
      status: '在职',
      address: '深圳市南山区科技园南区'
    })

    const userItems = computed(() => [
      { label: '员工编号', value: userData.value.id },
      { label: '姓名', value: userData.value.name, required: true },
      { label: '邮箱', value: userData.value.email, required: true },
      { label: '电话', value: userData.value.phone },
      { label: '部门', value: userData.value.department },
      { label: '职位', value: userData.value.position },
      { label: '入职日期', value: userData.value.joinDate },
      { label: '薪资', value: `¥${userData.value.salary.toLocaleString()}` },
      { label: '状态', value: userData.value.status, required: true },
      { label: '地址', value: userData.value.address, span: 2 }
    ])

    const updateUserData = () => {
      userData.value.name = '赵六'
      userData.value.department = '产品部'
      userData.value.position = '产品经理'
    }

    return {
      userItems,
      updateUserData
    }
  }
}
</script>
```

## 带插槽的自定义展示

<div class="demo-section">
  <TableDescriptions :items="customItems" :column="2" border>
    <template #orderStatus="{ item }">
      <el-tag :type="formatStatus(item.value).type">
        {{ formatStatus(item.value).text }}
      </el-tag>
    </template>
    <template #paymentStatus="{ item }">
      <el-tag type="success">{{ item.value === 'paid' ? '已支付' : '未支付' }}</el-tag>
    </template>
    <template #shippingStatus="{ item }">
      <el-tag type="warning">{{ item.value === 'shipped' ? '已发货' : '待发货' }}</el-tag>
    </template>
    <template #customerLevel="{ item }">
      <el-tag type="danger">VIP用户</el-tag>
    </template>
    <template #orderAmount="{ item }">
      <span style="color: #f56c6c; font-weight: bold;">
        {{ formatPrice(item.value) }}
      </span>
    </template>
  </TableDescriptions>
</div>

### 代码示例

```vue
<template>
  <TableDescriptions :items="customItems" :column="2" border>
    <template #orderStatus="{ item }">
      <el-tag :type="formatStatus(item.value).type">
        {{ formatStatus(item.value).text }}
      </el-tag>
    </template>
    <template #paymentStatus="{ item }">
      <el-tag type="success">{{ item.value === 'paid' ? '已支付' : '未支付' }}</el-tag>
    </template>
    <template #shippingStatus="{ item }">
      <el-tag type="warning">{{ item.value === 'shipped' ? '已发货' : '待发货' }}</el-tag>
    </template>
    <template #customerLevel="{ item }">
      <el-tag type="danger">VIP用户</el-tag>
    </template>
    <template #orderAmount="{ item }">
      <span style="color: #f56c6c; font-weight: bold;">
        {{ formatPrice(item.value) }}
      </span>
    </template>
  </TableDescriptions>
</template>

<script>
import { ref } from 'vue'

export default {
  setup() {
    const customItems = ref([
      { label: '订单状态', value: 'processing', prop: 'orderStatus', required: true },
      { label: '支付状态', value: 'paid', prop: 'paymentStatus' },
      { label: '发货状态', value: 'shipped', prop: 'shippingStatus' },
      { label: '客户等级', value: 'vip', prop: 'customerLevel' },
      { label: '订单金额', value: 2999.99, prop: 'orderAmount', required: true }
    ])

    const formatStatus = (status) => {
      const statusMap = {
        processing: { text: '处理中', type: 'warning' },
        completed: { text: '已完成', type: 'success' },
        cancelled: { text: '已取消', type: 'info' }
      }
      return statusMap[status] || { text: status, type: 'info' }
    }

    const formatPrice = (price) => {
      return `¥${Number(price).toFixed(2)}`
    }

    return {
      customItems,
      formatStatus,
      formatPrice
    }
  }
}
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| items | 描述项数组 | DescriptionItem[] | [] |
| column | 列数 | number | 3 |
| border | 是否显示边框 | boolean | false |
| direction | 排列方向 | 'horizontal' \| 'vertical' | 'horizontal' |
| size | 尺寸 | 'large' \| 'default' \| 'small' | 'default' |
| title | 标题 | string | - |
| extra | 额外内容 | string | - |
| labelClassName | 标签类名 | string | - |
| contentClassName | 内容类名 | string | - |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| item-click | 点击描述项 | (item: DescriptionItem index: number) |

### Slots

| 插槽名 | 说明 | 参数 |
|--------|------|------|
| title | 自定义标题 | - |
| extra | 自定义额外内容 | - |
| [prop] | 自定义内容插槽，prop为item.prop | { item: DescriptionItem index: number } |

### 类型定义

```typescript
interface DescriptionItem {
  label: string
  value: any
  span?: number
  required?: boolean
  prop?: string
  labelClassName?: string
  contentClassName?: string
}

interface TableDescriptionsProps {
  items: DescriptionItem[]
  column?: number
  border?: boolean
  direction?: 'horizontal' | 'vertical'
  size?: 'large' | 'default' | 'small'
  title?: string
  extra?: string
  labelClassName?: string
  contentClassName?: string
}

interface TableDescriptionsEmits {
  itemClick: [item: DescriptionItem index: number]
}
```

## 使用场景

- **详情页展示** - 用户、订单、商品等详情信息展示
- **表单预览** - 提交前的表单数据确认
- **审批流程** - 审批节点信息展示
- **配置信息** - 系统配置参数展示
- **报表数据** - 关键数据指标展示

## 样式自定义

### 自定义主题色

```vue
<template>
  <TableDescriptions 
    :items="items" 
    :column="2" 
    border 
    class="custom-table-descriptions"
  />
</template>

<style>
.custom-table-descriptions {
  --el-descriptions-item-label-color: #409eff;
  --el-descriptions-item-content-color: #303133;
}
</style>
```

### 响应式布局

```vue
<template>
  <TableDescriptions 
    :items="items" 
    :column="isMobile ? 1 : 3" 
    border
  />
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'

export default {
  setup() {
    const isMobile = ref(false)
    
    const checkScreenSize = () => {
      isMobile.value = window.innerWidth < 768
    }
    
    onMounted(() => {
      checkScreenSize()
      window.addEventListener('resize', checkScreenSize)
    })
    
    onUnmounted(() => {
      window.removeEventListener('resize', checkScreenSize)
    })

    return {
      isMobile
    }
  }
}
</script>
```

## 注意事项

- items 数组不能为空，至少包含一个描述项
- span 属性值不能超过 column 设置的总列数
- 使用插槽自定义内容时，prop 属性为必填项
- 建议为必填项添加 required 标记，提高用户体验
- 响应式布局建议监听窗口大小变化，动态调整 column 值