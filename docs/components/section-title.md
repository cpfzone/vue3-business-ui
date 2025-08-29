# SectionTitle 区块标题

一个简洁的区块标题组件，带有左侧装饰条和右侧插槽，适用于页面区块标题展示。

## 基础用法

<script setup>
// 基础用法示例数据
const title = '用户管理'
</script>

<div class="demo-section">
  <div class="flex items-center text-[15px] font-600 mb-2 justify-between">
    <div class="flex items-center">
      <div class="inline-block w-1 h-[15px] mr-2 bg-[var(--el-color-primary)] rounded-1"></div>
      <span>{{ title }}</span>
    </div>
  </div>
</div>

### 代码示例

```vue
<template>
  <SectionTitle>
    用户管理
  </SectionTitle>
</template>

<script setup>
// 请确保已经全局注册或局部导入了 SectionTitle 组件
// import SectionTitle from 'your-component-library'
</script>
```

## 带右侧内容

<div class="demo-section">
  <div class="flex items-center text-[15px] font-600 mb-2 justify-between">
    <div class="flex items-center">
      <div class="inline-block w-1 h-[15px] mr-2 bg-[var(--el-color-primary)] rounded-1"></div>
      <span>用户管理</span>
    </div>
    <el-button type="primary" size="small">新增用户</el-button>
  </div>
</div>

### 代码示例

```vue
<template>
  <SectionTitle>
    用户管理
    <template #right>
      <el-button type="primary" size="small">新增用户</el-button>
    </template>
  </SectionTitle>
</template>

<script setup>
// 请确保已经全局注册或局部导入了 SectionTitle 组件
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 标题文字（可选，也可以通过插槽传入） | string | '' |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击标题时触发 | - |

### Slots

| 插槽名 | 说明 | 参数 |
|--------|------|------|
| default | 标题内容 | - |
| right | 右侧内容区域 | - |

### 类型定义

```typescript
interface SectionTitleProps {
  title?: string
}

interface SectionTitleEmits {
  click: () => void
}
```

## 样式说明

- 左侧装饰条：使用 Element Plus 主色调 `--el-color-primary`
- 字体大小：15px，字体粗细：600
- 底部间距：8px (mb-2)
- 装饰条尺寸：宽度1px，高度15px，圆角1px
- 布局：flex布局，两端对齐，垂直居中

## 使用场景

- 页面区块标题
- 表格上方标题
- 表单分组标题
- 卡片区块标题

## 注意事项

- 组件默认使用 flex 布局，确保父容器有足够宽度
- 右侧插槽内容会右对齐显示
- 左侧装饰条颜色跟随 Element Plus 主题色变化