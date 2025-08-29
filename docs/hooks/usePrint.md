# usePrint

用于打印功能的 Hook，支持模板缓存和动态数据渲染。

## 基本用法

```typescript
import { usePrint } from '@/packages/hooks'

const { printLoading, getTemplate, printWithData } = usePrint()

// 获取打印模板
const template = await getTemplate('/api/print/template/1')

// 打印数据
await printWithData(template, { name: '张三', age: 25 })
```

## API

### 返回值

| 参数 | 说明 | 类型 |
| --- | --- | --- |
| printLoading | 打印加载状态 | `Ref<boolean>` |
| getTemplate | 获取打印模板 | `(url: string) => Promise<string>` |
| printWithData | 渲染并打印 | `(template: string, data: any) => Promise<void>` |

### Options

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| loading | 是否显示加载状态 | `boolean` | `true` |
| templateCache | 是否启用模板缓存 | `boolean` | `true` |

## 示例

### 基础打印

```vue
<template>
  <div>
    <el-button @click="handlePrint" :loading="printLoading">
      打印
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { usePrint } from '@/packages/hooks'

const { printLoading, printWithData } = usePrint()

const handlePrint = async () => {
  const template = `
    <div>
      <h1>{{ name }}</h1>
      <p>年龄: {{ age }}</p>
    </div>
  `
  
  await printWithData(template, {
    name: '张三',
    age: 25
  })
}
</script>
```

### 使用远程模板

```vue
<template>
  <div>
    <el-button @click="handlePrint" :loading="printLoading">
      打印订单
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { usePrint } from '@/packages/hooks'

const { printLoading, getTemplate, printWithData } = usePrint()

const handlePrint = async () => {
  try {
    // 获取远程模板
    const template = await getTemplate('/api/print/order-template')
    
    // 打印数据
    await printWithData(template, {
      orderNo: 'ORDER001',
      customerName: '李四',
      amount: 1000,
      date: new Date().toLocaleDateString()
    })
  } catch (error) {
    console.error('打印失败:', error)
  }
}
</script>
```

### 禁用模板缓存

```typescript
import { usePrint } from '@/packages/hooks'

const { getTemplate } = usePrint({
  templateCache: false // 每次都重新获取模板
})
```

## 注意事项

1. 打印功能需要浏览器支持 `window.print()` API
2. 模板中使用 `{{ variable }}` 语法进行变量替换
3. 建议在打印前预览模板效果
4. 大量数据打印时建议分批处理