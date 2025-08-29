# FilePreviewer 文件预览器

用于预览各种类型的文件，包括PDF、Word、Excel、PPT、图片等。

## 基础用法

### WORD预览

<script setup>
import { ref } from 'vue'

const docUrl = ref("http://192.168.5.56:48080/admin-api/infra/file/4/get/20250815/冷记介绍_1755226330804.docx")


const handlePreviewSuccess = (fileInfo) => {
  console.log('预览成功:', fileInfo)
}

const handlePreviewError = (error) => {
  console.error('预览失败:', error)
}
</script>

<div class="demo-section">
  <FilePreviewer 
    :src="docUrl" 
    file-name="冷记介绍_1755226330804.docx"
    height="400"
    @success="handlePreviewSuccess"
    @error="handlePreviewError"
  />
</div>

### 代码示例

```vue
<template>
  <FilePreviewer 
    :src="src" 
    height="500"
    @success="handlePreviewSuccess"
    @error="handlePreviewError"
  />
</template>

<script setup>
import { ref } from 'vue'
// 请确保已经全局注册或局部导入了 FilePreviewer 组件
// import FilePreviewer from 'your-component-library'

const src = ref('https://example.com/document.pdf')

const handlePreviewSuccess = (fileInfo) => {
  console.log('预览成功:', fileInfo)
}

const handlePreviewError = (error) => {
  console.error('预览失败:', error)
}
</script>
```



### Excel预览

<div class="demo-section">
  <FilePreviewer 
    src="http://192.168.5.56:48080/admin-api/infra/file/4/get/20250815/早配盒子数量预估 (8)_1755226974751.xlsx" 
    width="100%"
    height="400"
  />
</div>

### 代码示例

```vue
<template>
  <FilePreviewer 
    src="/data/report.xlsx" 
    width="800"
    height="500"
  />
</template>
```

### PPT预览

<div class="demo-section">
  <FilePreviewer 
    src="http://192.168.5.56:48080/admin-api/infra/file/4/get/20250815/中国风淡雅工作汇报PPT模板_1755226727891.pptx"
    width="100%"
    height="400"
  />
</div>

### 代码示例

```vue
<template>
  <FilePreviewer 
    src="http://192.168.5.56:48080/admin-api/infra/file/4/get/20250815/中国风淡雅工作汇报PPT模板_1755226727891.pptx"
    width="800"
    height="500"
  />
</template>
```

### PDF文件预览

<div class="demo-section">
  <FilePreviewer 
    src="http://192.168.5.56:48080/admin-api/infra/file/4/get/20250814/全渠道线上商城项目介绍_1755140987676.pdf" 
    height="400"
    width="100%"
  />
</div>

### 代码示例

```vue
<template>
  <FilePreviewer 
    src="/files/sample.pdf" 
    height="600"
    width="800"
  />
</template>
```


## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| src | 文件URL地址（必填） | string | - |
| height | 预览容器高度 | string \| number | 500 |
| width | 预览容器宽度 | string \| number | '100%' |
| fileType | 文件类型（可选，自动识别） | string | - |
| showToolbar | 是否显示工具栏 | boolean | true |
| showDownload | 是否显示下载按钮 | boolean | false |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| success | 文件预览成功 | (fileInfo: FileInfo) |
| error | 文件预览失败 | (error: Error) |
| download | 点击下载按钮 | (fileInfo: FileInfo) |

### Slots

| 插槽名 | 说明 | 参数 |
|--------|------|------|
| toolbar | 自定义工具栏内容 | - |
| loading | 自定义加载状态 | - |
| error | 自定义错误状态 | error |

### 类型定义

```typescript
interface FilePreviewerProps {
  src: string
  height?: string | number
  width?: string | number
  fileType?: string
  showToolbar?: boolean
  showDownload?: boolean
}

interface FileInfo {
  src: string
  fileName: string
  fileType: string
  size?: number
}

interface FilePreviewerEmits {
  success: [fileInfo: FileInfo]
  error: [error: Error]
  download: [fileInfo: FileInfo]
}
```

## 支持的文件类型

| 文件类型 | 扩展名 | 说明 |
|----------|--------|------|
| PDF文档 | .pdf | 完整支持，支持缩放、翻页等功能 |
| Word文档 | .docx | 支持预览，保留格式 |
| Excel表格 | .xlsx, .xls | 支持预览，支持多工作表 |
| PowerPoint | .pptx | 支持预览，支持幻灯片切换 |

## 使用场景

- 合同文档预览
- 报表文件查看
- 图片预览
- 附件查看
- 文件管理系统

## 注意事项

- 需要确保文件URL可访问
- 大文件可能需要较长的加载时间
- 某些文件类型需要特定的查看权限
- 建议使用HTTPS协议的文件URL