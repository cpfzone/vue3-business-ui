import { ref, unref } from 'vue'
import { useMessage } from '@/hooks/web/useMessage'
import { useI18n } from '@/hooks/web/useI18n'
import { useUserStore } from '@/store/modules/user'
import { useGo } from '@/hooks/web/usePage'
import { useRoute } from 'vue-router'

export interface ProcessInstance {
  id: string
  processDefinitionId: string
  processDefinitionName: string
  processDefinitionKey: string
  name: string
  businessKey: string
  startTime: string
  endTime?: string
  duration?: number
  status: 'running' | 'completed' | 'terminated'
  startUserId: string
  startUserName: string
  variables?: Record<string, any>
  tasks?: ProcessTask[]
}

export interface ProcessTask {
  id: string
  name: string
  assignee?: string
  assigneeName?: string
  createTime: string
  endTime?: string
  duration?: number
  status: 'pending' | 'completed' | 'terminated'
  comment?: string
}

export interface ProcessDefinition {
  id: string
  key: string
  name: string
  version: number
  description?: string
  deploymentId: string
  resourceName: string
  diagramResourceName?: string
  suspended: boolean
}

export interface UseProcessInstanceOptions {
  /** 流程定义ID */
  processDefinitionId?: string
  /** 业务键 */
  businessKey?: string
  /** 自动加载流程实例 */
  autoLoad?: boolean
}

export function useProcessInstance(options: UseProcessInstanceOptions = {}) {
  const { t } = useI18n()
  const message = useMessage()
  const userStore = useUserStore()
  const go = useGo()
  const route = useRoute()

  const loading = ref(false)
  const processInstance = ref<ProcessInstance | null>(null)
  const processTasks = ref<ProcessTask[]>([])
  const processDefinitions = ref<ProcessDefinition[]>([])

  const { processDefinitionId, businessKey, autoLoad = false } = options

  /**
   * 获取流程实例详情
   * @param instanceId 流程实例ID
   */
  const getProcessInstance = async (instanceId: string) => {
    try {
      loading.value = true
      // TODO: 替换为实际的API调用
      const response = await fetch(`/api/process-instance/${instanceId}`)
      const data = await response.json()
      
      if (data.code === 0) {
        processInstance.value = data.data
        return data.data
      } else {
        throw new Error(data.message || '获取流程实例失败')
      }
    } catch (error: any) {
      console.error('获取流程实例失败:', error)
      message.error(error.message || '获取流程实例失败')
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取流程任务列表
   * @param instanceId 流程实例ID
   */
  const getProcessTasks = async (instanceId: string) => {
    try {
      loading.value = true
      // TODO: 替换为实际的API调用
      const response = await fetch(`/api/process-instance/${instanceId}/tasks`)
      const data = await response.json()
      
      if (data.code === 0) {
        processTasks.value = data.data
        return data.data
      } else {
        throw new Error(data.message || '获取流程任务失败')
      }
    } catch (error: any) {
      console.error('获取流程任务失败:', error)
      message.error(error.message || '获取流程任务失败')
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取流程定义列表
   */
  const getProcessDefinitions = async () => {
    try {
      loading.value = true
      // TODO: 替换为实际的API调用
      const response = await fetch('/api/process-definitions')
      const data = await response.json()
      
      if (data.code === 0) {
        processDefinitions.value = data.data
        return data.data
      } else {
        throw new Error(data.message || '获取流程定义失败')
      }
    } catch (error: any) {
      console.error('获取流程定义失败:', error)
      message.error(error.message || '获取流程定义失败')
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * 启动流程实例
   * @param processDefinitionId 流程定义ID
   * @param businessKey 业务键
   * @param variables 流程变量
   */
  const startProcess = async (
    processDefinitionId: string,
    businessKey: string,
    variables: Record<string, any> = {}
  ) => {
    try {
      loading.value = true
      // TODO: 替换为实际的API调用
      const response = await fetch('/api/process-instance/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          processDefinitionId,
          businessKey,
          variables
        })
      })
      const data = await response.json()
      
      if (data.code === 0) {
        message.success('流程启动成功')
        return data.data
      } else {
        throw new Error(data.message || '启动流程失败')
      }
    } catch (error: any) {
      console.error('启动流程失败:', error)
      message.error(error.message || '启动流程失败')
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * 完成任务
   * @param taskId 任务ID
   * @param variables 流程变量
   * @param comment 审批意见
   */
  const completeTask = async (
    taskId: string,
    variables: Record<string, any> = {},
    comment?: string
  ) => {
    try {
      loading.value = true
      // TODO: 替换为实际的API调用
      const response = await fetch(`/api/task/${taskId}/complete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          variables,
          comment
        })
      })
      const data = await response.json()
      
      if (data.code === 0) {
        message.success('任务完成成功')
        return data.data
      } else {
        throw new Error(data.message || '完成任务失败')
      }
    } catch (error: any) {
      console.error('完成任务失败:', error)
      message.error(error.message || '完成任务失败')
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * 终止流程实例
   * @param instanceId 流程实例ID
   * @param reason 终止原因
   */
  const terminateProcess = async (instanceId: string, reason?: string) => {
    try {
      loading.value = true
      // TODO: 替换为实际的API调用
      const response = await fetch(`/api/process-instance/${instanceId}/terminate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          reason
        })
      })
      const data = await response.json()
      
      if (data.code === 0) {
        message.success('流程终止成功')
        return data.data
      } else {
        throw new Error(data.message || '终止流程失败')
      }
    } catch (error: any) {
      console.error('终止流程失败:', error)
      message.error(error.message || '终止流程失败')
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * 查看流程图
   * @param instanceId 流程实例ID
   */
  const viewProcessDiagram = (instanceId: string) => {
    go(`/process/diagram/${instanceId}`)
  }

  /**
   * 查看流程历史
   * @param instanceId 流程实例ID
   */
  const viewProcessHistory = (instanceId: string) => {
    go(`/process/history/${instanceId}`)
  }

  /**
   * 获取流程状态文本
   * @param status 流程状态
   */
  const getStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      running: t('common.processStatus.running'),
      completed: t('common.processStatus.completed'),
      terminated: t('common.processStatus.terminated'),
      pending: t('common.processStatus.pending')
    }
    return statusMap[status] || status
  }

  /**
   * 获取流程状态颜色
   * @param status 流程状态
   */
  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = {
      running: 'warning',
      completed: 'success',
      terminated: 'danger',
      pending: 'info'
    }
    return colorMap[status] || ''
  }

  // 自动加载流程实例
  if (autoLoad && processDefinitionId) {
    getProcessInstance(processDefinitionId)
  }

  return {
    loading,
    processInstance,
    processTasks,
    processDefinitions,
    getProcessInstance,
    getProcessTasks,
    getProcessDefinitions,
    startProcess,
    completeTask,
    terminateProcess,
    viewProcessDiagram,
    viewProcessHistory,
    getStatusText,
    getStatusColor
  }
}