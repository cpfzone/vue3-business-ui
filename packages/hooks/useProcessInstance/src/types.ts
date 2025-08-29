export interface ProcessInstance {
  /** 流程实例ID */
  id: string
  /** 流程定义ID */
  processDefinitionId: string
  /** 流程定义名称 */
  processDefinitionName: string
  /** 流程定义键 */
  processDefinitionKey: string
  /** 流程实例名称 */
  name: string
  /** 业务键 */
  businessKey: string
  /** 开始时间 */
  startTime: string
  /** 结束时间 */
  endTime?: string
  /** 持续时间（毫秒） */
  duration?: number
  /** 流程状态 */
  status: 'running' | 'completed' | 'terminated'
  /** 启动人ID */
  startUserId: string
  /** 启动人姓名 */
  startUserName: string
  /** 流程变量 */
  variables?: Record<string, any>
  /** 任务列表 */
  tasks?: ProcessTask[]
}

export interface ProcessTask {
  /** 任务ID */
  id: string
  /** 任务名称 */
  name: string
  /** 处理人ID */
  assignee?: string
  /** 处理人姓名 */
  assigneeName?: string
  /** 创建时间 */
  createTime: string
  /** 结束时间 */
  endTime?: string
  /** 持续时间（毫秒） */
  duration?: number
  /** 任务状态 */
  status: 'pending' | 'completed' | 'terminated'
  /** 审批意见 */
  comment?: string
}

export interface ProcessDefinition {
  /** 流程定义ID */
  id: string
  /** 流程定义键 */
  key: string
  /** 流程定义名称 */
  name: string
  /** 版本号 */
  version: number
  /** 描述 */
  description?: string
  /** 部署ID */
  deploymentId: string
  /** 资源名称 */
  resourceName: string
  /** 流程图资源名称 */
  diagramResourceName?: string
  /** 是否挂起 */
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

export interface UseProcessInstanceReturn {
  /** 加载状态 */
  loading: boolean
  /** 流程实例 */
  processInstance: ProcessInstance | null
  /** 流程任务列表 */
  processTasks: ProcessTask[]
  /** 流程定义列表 */
  processDefinitions: ProcessDefinition[]
  /** 获取流程实例详情 */
  getProcessInstance: (instanceId: string) => Promise<ProcessInstance>
  /** 获取流程任务列表 */
  getProcessTasks: (instanceId: string) => Promise<ProcessTask[]>
  /** 获取流程定义列表 */
  getProcessDefinitions: () => Promise<ProcessDefinition[]>
  /** 启动流程实例 */
  startProcess: (processDefinitionId: string, businessKey: string, variables?: Record<string, any>) => Promise<any>
  /** 完成任务 */
  completeTask: (taskId: string, variables?: Record<string, any>, comment?: string) => Promise<any>
  /** 终止流程实例 */
  terminateProcess: (instanceId: string, reason?: string) => Promise<any>
  /** 查看流程图 */
  viewProcessDiagram: (instanceId: string) => void
  /** 查看流程历史 */
  viewProcessHistory: (instanceId: string) => void
  /** 获取流程状态文本 */
  getStatusText: (status: string) => string
  /** 获取流程状态颜色 */
  getStatusColor: (status: string) => string
}