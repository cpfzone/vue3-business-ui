# useProcessInstance

用于流程实例管理的 Hook，提供流程启动、任务处理、状态查询等功能。

## 基本用法

```typescript
import { useProcessInstance } from '@/packages/hooks'

const { 
  loading, 
  processInstance, 
  startProcess, 
  completeTask 
} = useProcessInstance()

// 启动流程
await startProcess('process-definition-1', 'business-key-1')

// 完成任务
await completeTask('task-1', { approved: true }, '审批通过')
```

## API

### 返回值

| 参数 | 说明 | 类型 |
| --- | --- | --- |
| loading | 加载状态 | `Ref<boolean>` |
| processInstance | 流程实例信息 | `Ref<ProcessInstance \| null>` |
| processTasks | 流程任务列表 | `Ref<ProcessTask[]>` |
| processDefinitions | 流程定义列表 | `Ref<ProcessDefinition[]>` |
| getProcessInstance | 获取流程实例详情 | `(instanceId: string) => Promise<ProcessInstance>` |
| getProcessTasks | 获取流程任务列表 | `(instanceId: string) => Promise<ProcessTask[]>` |
| getProcessDefinitions | 获取流程定义列表 | `() => Promise<ProcessDefinition[]>` |
| startProcess | 启动流程实例 | `(processDefinitionId: string, businessKey: string, variables?: Record<string, any>) => Promise<any>` |
| completeTask | 完成任务 | `(taskId: string, variables?: Record<string, any>, comment?: string) => Promise<any>` |
| terminateProcess | 终止流程实例 | `(instanceId: string, reason?: string) => Promise<any>` |
| viewProcessDiagram | 查看流程图 | `(instanceId: string) => void` |
| viewProcessHistory | 查看流程历史 | `(instanceId: string) => void` |
| getStatusText | 获取流程状态文本 | `(status: string) => string` |
| getStatusColor | 获取流程状态颜色 | `(status: string) => string` |

### UseProcessInstanceOptions

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| processDefinitionId | 流程定义ID | `string` | - |
| businessKey | 业务键 | `string` | - |
| autoLoad | 自动加载流程实例 | `boolean` | `false` |

## 示例

### 基础流程管理

```vue
<template>
  <div>
    <el-button @click="handleStartProcess" :loading="loading">
      启动流程
    </el-button>
    
    <div v-if="processInstance">
      <h3>流程信息</h3>
      <p>流程名称: {{ processInstance.name }}</p>
      <p>状态: {{ getStatusText(processInstance.status) }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProcessInstance } from '@/packages/hooks'

const { loading, processInstance, startProcess, getStatusText } = useProcessInstance()

const handleStartProcess = async () => {
  try {
    await startProcess(
      'leave-request-process',
      'LEAVE-001',
      {
        applicant: '张三',
        leaveType: '年假',
        days: 3
      }
    )
  } catch (error) {
    console.error('启动流程失败:', error)
  }
}
</script>
```

### 任务审批

```vue
<template>
  <div>
    <el-card v-for="task in processTasks" :key="task.id">
      <h4>{{ task.name }}</h4>
      <p>状态: {{ getStatusText(task.status) }}</p>
      <el-button 
        v-if="task.status === 'pending'"
        @click="handleApprove(task.id)"
        :loading="loading"
      >
        审批通过
      </el-button>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useProcessInstance } from '@/packages/hooks'

const { loading, processTasks, completeTask, getProcessTasks, getStatusText } = useProcessInstance()

// 获取任务列表
const loadTasks = async () => {
  await getProcessTasks('process-instance-1')
}

// 审批任务
const handleApprove = async (taskId: string) => {
  try {
    await completeTask(
      taskId,
      { approved: true },
      '审批通过'
    )
    // 重新加载任务列表
    await loadTasks()
  } catch (error) {
    console.error('审批失败:', error)
  }
}

// 初始化
loadTasks()
</script>
```

### 流程状态展示

```vue
<template>
  <div>
    <el-tag :type="getStatusColor(processInstance?.status)">
      {{ getStatusText(processInstance?.status) }}
    </el-tag>
    
    <el-button @click="viewProcessDiagram(processInstance?.id)">
      查看流程图
    </el-button>
    
    <el-button @click="viewProcessHistory(processInstance?.id)">
      查看历史
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { useProcessInstance } from '@/packages/hooks'

const { processInstance, getStatusText, getStatusColor, viewProcessDiagram, viewProcessHistory } = useProcessInstance({
  processDefinitionId: 'leave-request-process',
  autoLoad: true
})
</script>
```

### 自动加载流程实例

```typescript
// 自动加载指定流程定义的实例
const { processInstance, loading } = useProcessInstance({
  processDefinitionId: 'leave-request-process',
  businessKey: 'LEAVE-001',
  autoLoad: true
})
```

## 注意事项

1. 所有 API 调用都需要根据实际的后端接口进行调整
2. 流程变量 (`variables`) 的结构需要与流程定义匹配
3. 建议在组件卸载时清理相关状态
4. 大量流程数据时建议添加分页和筛选功能
5. 错误处理需要根据业务需求进行定制

## 依赖

- vue-router: 用于页面跳转
- pinia/vuex: 用于状态管理
- element-plus: 用于 UI 组件（可选）

## 类型定义

详细的类型定义请参考 `types.ts` 文件，包括：
- `ProcessInstance`: 流程实例信息
- `ProcessTask`: 流程任务信息
- `ProcessDefinition`: 流程定义信息
- `UseProcessInstanceOptions`: Hook 配置选项