<template>
  <div class="file-previewer-scroll">
    <el-skeleton :loading="loading" animated>
      <template #template>
        <div style="padding: 20px">
          <el-skeleton-item variant="image" style="width: 100%; height: 80vh" />
        </div>
      </template>
      <template #default>
        <component
          :is="previewComponent"
          v-if="previewComponent"
          :src="src"
          style="width: 100%; height: 80vh"
          @error="onError"
        />
        <div v-else class="text-center" style="padding: 40px 0"> 暂不支持该文件类型的在线预览 </div>
      </template>
    </el-skeleton>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, ref, shallowRef, watch } from 'vue'
import { ElMessage } from 'element-plus'

// 类型声明
type PreviewComponent = any // 由于 @vue-office 包没有类型声明，暂时使用 any

const props = defineProps<{
  src: string // 文件url
  fileName?: string // 文件名
}>()

const loading = ref(true)

const getFileType = (src: string) => {
  const ext = src.split('.').pop()?.toLowerCase()
  if (ext === 'pdf') return 'pdf'
  if (ext === 'docx') return 'docx'
  if (ext === 'xlsx' || ext === 'xls') return 'xlsx'
  if (ext === 'pptx') return 'pptx'
  return ''
}

const fileType = computed(() => getFileType(props.src))

const previewComponent = shallowRef<PreviewComponent | null>(null)

// 动态加载预览组件
const loadPreviewComponent = async () => {
  loading.value = true
  const type = fileType.value
  if (!type) {
    previewComponent.value = null
    loading.value = false
    return
  }

  try {
    let component: any
    switch (type) {
      case 'pdf':
        component = (await import('@vue-office/pdf/lib/v3')).default
        break
      case 'docx':
        component = (await import('@vue-office/docx/lib/v3')).default
        break
      case 'xlsx':
        component = (await import('@vue-office/excel/lib/v3')).default
        break
      case 'pptx':
        component = (await import('@vue-office/pptx/lib/v3')).default
        break
      default:
        component = null
    }
    previewComponent.value = component
      ? defineAsyncComponent(() => Promise.resolve(component))
      : null
  } catch (error) {
    console.error('Failed to load preview component:', error)
    previewComponent.value = null
  } finally {
    loading.value = false
  }
}

// 监听文件类型变化
watch(
  fileType,
  () => {
    loadPreviewComponent()
  },
  { immediate: true }
)

const onError = () => {
  loading.value = false
  ElMessage.error('文件预览失败，请检查文件格式或网络！')
}
</script>

<style scoped>
.file-previewer-scroll {
  max-height: 80vh;
  overflow: auto;
}
</style>