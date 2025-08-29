<template>
  <div
    class="h-50px bottom-10 text-14px flex items-center color-#32373c dark:color-#fff font-bold btn-container"
  >
    <!-- 【通过】按钮 -->
    <el-popover
      :visible="popOverVisible.approve"
      placement="top-end"
      :width="420"
      trigger="click"
      v-if="runningTask && isHandleTaskStatus() && isShowButton(OperationButtonType.APPROVE)"
    >
      <template #reference>
        <el-button plain type="success" @click="openPopover('approve')">
          <Icon icon="ep:select" />&nbsp; {{ getButtonDisplayName(OperationButtonType.APPROVE) }}
        </el-button>
      </template>
      <!-- 审批表单 -->
      <div class="flex flex-col flex-1 pt-20px px-20px" v-loading="formLoading">
        <el-form
          label-position="top"
          class="mb-auto"
          ref="approveFormRef"
          :model="approveReasonForm"
          :rules="approveReasonRule"
          label-width="100px"
        >

          <el-form-item :label="`${nodeTypeName}意见`" prop="reason">
            <el-input
              v-model="approveReasonForm.reason"
              :placeholder="`请输入${nodeTypeName}意见`"
              type="textarea"
              :rows="4"
            />
          </el-form-item>
          <el-form-item
            label="下一个节点的审批人"
            prop="nextAssignees"
            v-if="nextAssigneesActivityNode.length > 0"
          >
            <div class="ml-10px -mt-15px -mb-35px">
              <ProcessInstanceTimeline
                :activity-nodes="nextAssigneesActivityNode"
                :show-status-icon="false"
                @select-user-confirm="selectNextAssigneesConfirm"
              />
            </div>
          </el-form-item>
          <el-form-item
            v-if="runningTask.signEnable"
            label="签名"
            prop="signPicUrl"
            ref="approveSignFormRef"
          >
            <el-button @click="signRef.open()">点击签名</el-button>
            <el-image
              class="w-90px h-40px ml-5px"
              v-if="approveReasonForm.signPicUrl"
              :src="approveReasonForm.signPicUrl"
              :preview-src-list="[approveReasonForm.signPicUrl]"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              :disabled="formLoading"
              type="success"
              @click="handleAudit(true, approveFormRef)"
            >
              {{ getButtonDisplayName(OperationButtonType.APPROVE) }}
            </el-button>
            <el-button @click="closePopover('approve', approveFormRef)"> 取消 </el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-popover>

    <!-- 【拒绝】按钮 -->
    <el-popover
      :visible="popOverVisible.reject"
      placement="top-end"
      :width="420"
      trigger="click"
      v-if="runningTask && isHandleTaskStatus() && isShowButton(OperationButtonType.REJECT)"
    >
      <template #reference>
        <el-button class="mr-20px" plain type="danger" @click="openPopover('reject')">
          <Icon icon="ep:close" />&nbsp; {{ getButtonDisplayName(OperationButtonType.REJECT) }}
        </el-button>
      </template>
      <!-- 审批表单 -->
      <div class="flex flex-col flex-1 pt-20px px-20px" v-loading="formLoading">
        <el-form
          label-position="top"
          class="mb-auto"
          ref="rejectFormRef"
          :model="rejectReasonForm"
          :rules="rejectReasonRule"
          label-width="100px"
        >
          <slot name="rejectForm"></slot>
          <el-form-item label="审批意见" prop="reason">
            <el-input
              v-model="rejectReasonForm.reason"
              placeholder="请输入审批意见"
              type="textarea"
              :rows="4"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              :disabled="formLoading"
              type="danger"
              @click="handleAudit(false, rejectFormRef)"
            >
              {{ getButtonDisplayName(OperationButtonType.REJECT) }}
            </el-button>
            <el-button @click="closePopover('reject', rejectFormRef)"> 取消 </el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-popover>

    <!-- 转办按钮 -->
    <el-popover
      :visible="popOverVisible.transfer"
      placement="top-start"
      :width="420"
      trigger="click"
      v-if="runningTask && isHandleTaskStatus() && isShowButton(OperationButtonType.TRANSFER)"
    >
      <template #reference>
        <el-button class="mr-20px" plain type="warning" @click="openPopover('transfer')">
          <Icon icon="ep:share" />&nbsp; {{ getButtonDisplayName(OperationButtonType.TRANSFER) }}
        </el-button>
      </template>
      <div class="flex flex-col flex-1 pt-20px px-20px" v-loading="formLoading">
        <el-form
          label-position="top"
          class="mb-auto"
          ref="transferFormRef"
          :model="transferForm"
          :rules="transferFormRule"
          label-width="100px"
        >
          <el-form-item label="转办人" prop="assigneeId">
            <el-select
              v-model="transferForm.assigneeId"
              clearable
              filterable
              style="width: 100%"
              placeholder="请选择转办人"
            >
              <el-option
                v-for="item in userOptions"
                :key="item.id"
                :label="item.nickname"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="转办意见" prop="reason">
            <el-input
              v-model="transferForm.reason"
              clearable
              placeholder="请输入转办意见"
              type="textarea"
              :rows="3"
            />
          </el-form-item>
          <el-form-item>
            <el-button :disabled="formLoading" type="primary" @click="handleTransfer">
              {{ getButtonDisplayName(OperationButtonType.TRANSFER) }}
            </el-button>
            <el-button @click="closePopover('transfer', transferFormRef)"> 取消 </el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-popover>

    <!-- 委派按钮 -->
    <el-popover
      :visible="popOverVisible.delegate"
      placement="top-start"
      :width="420"
      trigger="click"
      v-if="runningTask && isHandleTaskStatus() && isShowButton(OperationButtonType.DELEGATE)"
    >
      <template #reference>
        <el-button plain type="info" @click="openPopover('delegate')">
          <Icon icon="ep:user" />&nbsp; {{ getButtonDisplayName(OperationButtonType.DELEGATE) }}
        </el-button>
      </template>
      <div class="flex flex-col flex-1 pt-20px px-20px" v-loading="formLoading">
        <el-form
          label-position="top"
          class="mb-auto"
          ref="delegateFormRef"
          :model="delegateForm"
          :rules="delegateFormRule"
          label-width="100px"
        >
          <el-form-item label="委派人" prop="assigneeId">
            <el-select
              v-model="delegateForm.assigneeId"
              clearable
              filterable
              style="width: 100%"
              placeholder="请选择委派人"
            >
              <el-option
                v-for="item in userOptions"
                :key="item.id"
                :label="item.nickname"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="委派意见" prop="reason">
            <el-input
              v-model="delegateForm.reason"
              clearable
              placeholder="请输入委派意见"
              type="textarea"
              :rows="3"
            />
          </el-form-item>
          <el-form-item>
            <el-button :disabled="formLoading" type="primary" @click="handleDelegate">
              {{ getButtonDisplayName(OperationButtonType.DELEGATE) }}
            </el-button>
            <el-button @click="closePopover('delegate', delegateFormRef)"> 取消 </el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-popover>
  </div>
</template>

<script setup lang="ts">
// 简化的版本，移除了特定依赖
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import ProcessInstanceTimeline from './ProcessInstanceTimeline.vue'
import { Icon } from '@iconify/vue'


interface Props {
  runningTask?: any
  bindForm?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  bindForm: false
})

const emits = defineEmits(['success'])

// 简化的状态管理
const formLoading = ref(false)
const popOverVisible = reactive({
  approve: false,
  reject: false,
  transfer: false,
  delegate: false,
  copy: false
})

// 简化的表单数据
const approveReasonForm = reactive({
  reason: '',
  nextAssignees: [],
  signPicUrl: ''
})

const rejectReasonForm = reactive({
  reason: ''
})

const transferForm = reactive({
  assigneeId: '',
  reason: ''
})

const delegateForm = reactive({
  assigneeId: '',
  reason: ''
})

// 用户选项数据
const userOptions = ref([
  { id: 'user1', nickname: '张三' },
  { id: 'user2', nickname: '李四' },
  { id: 'user3', nickname: '王五' }
])

// 缺失的变量定义
const nodeTypeName = ref('审批')
const nextAssigneesActivityNode = ref([])
const signRef = ref()

// 表单验证规则
const approveReasonRule = reactive({
  reason: [{ required: true, message: '请输入审批意见', trigger: 'blur' }]
})

const rejectReasonRule = reactive({
  reason: [{ required: true, message: '请输入审批意见', trigger: 'blur' }]
})

const transferFormRule = reactive({
  assigneeId: [{ required: true, message: '请选择转办人', trigger: 'change' }],
  reason: [{ required: true, message: '请输入转办意见', trigger: 'blur' }]
})

const delegateFormRule = reactive({
  assigneeId: [{ required: true, message: '请选择委派人', trigger: 'change' }],
  reason: [{ required: true, message: '请输入委派意见', trigger: 'blur' }]
})

// 选择下一个审批人确认
const selectNextAssigneesConfirm = (users: any[]) => {
  approveReasonForm.nextAssignees = users
}

// 简化的方法
const openPopover = (type: keyof typeof popOverVisible) => {
  popOverVisible[type] = true
}

const closePopover = (type: keyof typeof popOverVisible, formRef?: any) => {
  popOverVisible[type] = false
  if (formRef) {
    formRef.resetFields()
  }
}

const handleAudit = async (pass: boolean, formRef: any) => {
  formLoading.value = true
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success(pass ? '审批通过' : '审批拒绝')
    emits('success')
    closePopover(pass ? 'approve' : 'reject', formRef)
  } finally {
    formLoading.value = false
  }
}

const handleTransfer = async () => {
  formLoading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('转办成功')
    emits('success')
    closePopover('transfer')
  } finally {
    formLoading.value = false
  }
}

const handleDelegate = async () => {
  formLoading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    ElMessage.success('委派成功')
    emits('success')
    closePopover('delegate')
  } finally {
    formLoading.value = false
  }
}

// 定义操作按钮类型枚举
enum OperationButtonType {
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
  TRANSFER = 'TRANSFER',
  DELEGATE = 'DELEGATE'
}

// 简化的工具方法
const isHandleTaskStatus = () => true
const isShowButton = (type: string) => true
const getButtonDisplayName = (type: string) => {
  const map = {
    APPROVE: '通过',
    REJECT: '拒绝',
    TRANSFER: '转办',
    DELEGATE: '委派'
  }
  return map[type] || type
}
</script>

<style scoped>
.btn-container {
  gap: 12px;
}
</style>