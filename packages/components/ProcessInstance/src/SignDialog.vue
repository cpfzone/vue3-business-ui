<template>
  <el-dialog
    v-model="dialogVisible"
    title="签名"
    width="600px"
    append-to-body
    @close="handleClose"
  >
    <div class="signature-container">
      <Vue3Signature
        ref="signatureRef"
        :sigOption="sigOption"
        :w="'100%'"
        :h="'400px'"
        :disabled="false"
        class="signature-canvas"
      />
    </div>
    
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="clearSignature">清除</el-button>
        <el-button type="primary" @click="submitSignature" :loading="loading">
          确认
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import Vue3Signature from 'vue3-signature'

interface Props {
  modelValue: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', signature: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const signatureRef = ref()
const loading = ref(false)

const sigOption = reactive({
  penColor: 'rgb(0, 0, 0)',
  backgroundColor: 'rgb(255,255,255)'
})

const dialogVisible = ref(props.modelValue)

const handleClose = () => {
  emit('update:modelValue', false)
}

const clearSignature = () => {
  if (signatureRef.value) {
    signatureRef.value.clear()
  }
}

const submitSignature = async () => {
  if (!signatureRef.value) return
  
  try {
    loading.value = true
    const signature = signatureRef.value.save()
    
    if (!signature || signature.length < 10) {
      ElMessage.warning('请签名后再提交')
      return
    }
    
    emit('submit', signature)
    handleClose()
  } catch (error) {
    console.error('签名保存失败:', error)
    ElMessage.error('签名保存失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.signature-container {
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
}

.signature-canvas {
  border: none;
  outline: none;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>