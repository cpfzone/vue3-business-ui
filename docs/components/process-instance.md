# ProcessInstance 流程实例

包含流程审批相关的组件集合，包括操作按钮、时间线和签名弹窗。

## 组件列表

- **ProcessInstanceOperationButton** - 流程操作按钮
- **ProcessInstanceTimeline** - 流程时间线

## ProcessInstanceOperationButton 流程操作按钮

一个用于处理流程审批操作的按钮组件，支持同意、拒绝、转交等操作。

<script setup>
import { ref } from 'vue'

// 操作按钮示例数据
const showOperation = ref(false)
const instanceId = ref('123456')
const taskId = ref('task-001')

const handleOperationSuccess = (result) => {
  console.log('操作成功:', result)
  showOperation.value = false
}

const handleOperationError = (error) => {
  console.error('操作失败:', error)
}

// 时间线示例数据
const timelineData = ref([
  {
    id: '1',
    name: '提交申请',
    status: 'APPROVE',
    nodeType: 'start',
    users: [{ id: '1', nickname: '张三', avatar: '' }],
    createTime: '2024-01-01 10:00:00',
    endTime: '2024-01-01 10:30:00',
    comment: '申请请假3天'
  },
  {
    id: '2',
    name: '部门经理审批',
    status: 'APPROVE',
    nodeType: 'userTask',
    users: [{ id: '2', nickname: '李四', avatar: '' }],
    createTime: '2024-01-01 11:00:00',
    endTime: '2024-01-01 11:30:00',
    comment: '同意请假申请'
  },
  {
    id: '3',
    name: '人事审批',
    status: 'PENDING',
    nodeType: 'userTask',
    users: [{ id: '3', nickname: '王五', avatar: '' }],
    createTime: '2024-01-01 14:00:00',
    comment: ''
  }
])

const handleNodeClick = (node) => {
  console.log('点击节点:', node)
}



// 完整流程示例数据
const fullProcessData = ref({
  processInstance: {
    id: 'PI-2024-001',
    name: '请假申请流程',
    status: 'RUNNING',
    startTime: '2024-01-15 09:00:00',
    starter: { id: '1', nickname: '张三', avatar: '' }
  },
  activityNodes: [
    {
      id: '1',
      name: '提交申请',
      status: 'APPROVE',
      nodeType: 'start',
      users: [{ id: '1', nickname: '张三', avatar: '' }],
      createTime: '2024-01-15 09:00:00',
      endTime: '2024-01-15 09:05:00',
      comment: '申请请假3天，从1月20日到1月22日'
    },
    {
      id: '2',
      name: '部门经理审批',
      status: 'APPROVE',
      nodeType: 'userTask',
      users: [{ id: '2', nickname: '李四', avatar: '' }],
      createTime: '2024-01-15 09:30:00',
      endTime: '2024-01-15 10:15:00',
      comment: '同意请假申请，请做好工作交接'
    },
    {
      id: '3',
      name: '人事审批',
      status: 'PENDING',
      nodeType: 'userTask',
      users: [{ id: '3', nickname: '王五', avatar: '' }],
      createTime: '2024-01-15 11:00:00',
      comment: ''
    }
  ]
})

const handleFullProcessAction = (action) => {
  console.log('流程操作:', action)
  // 这里可以处理实际的流程操作
}
</script>

### 基础用法

<div class="demo-section">
  <ProcessInstanceOperationButton
    :process-instance-id="instanceId"
    :task-id="taskId"
    :running-task="{ id: taskId, status: 'pending' }"
    @success="handleOperationSuccess"
    @error="handleOperationError"
  />
</div>

### 代码示例

```vue
<template>
  <div>
    <ProcessInstanceOperationButton
      :process-instance-id="instanceId"
      :task-id="taskId"
      :running-task="runningTask"
      @success="handleOperationSuccess"
      @error="handleOperationError"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
// 请确保已经全局注册或局部导入了 ProcessInstanceOperationButton 组件
// import ProcessInstanceOperationButton from 'your-component-library'

const instanceId = ref('123456')
const taskId = ref('task-001')
const runningTask = ref({
  id: 'task-001',
  status: 'pending',
  name: '审批任务'
})

const handleOperationSuccess = (result) => {
  console.log('操作成功:', result)
  // 可以在这里刷新流程数据
}

const handleOperationError = (error) => {
  console.error('操作失败:', error)
}
</script>
```

## ProcessInstanceTimeline 流程时间线

用于展示流程实例的审批历史和当前状态的组件。

### 基础用法

<div class="demo-section">
  <ProcessInstanceTimeline 
    :activity-nodes="timelineData" 
    :show-status-icon="true"
    @node-click="handleNodeClick"
  />
</div>

### 代码示例

```vue
<template>
  <ProcessInstanceTimeline 
    :activity-nodes="activityNodes" 
    :show-status-icon="true"
    @node-click="handleNodeClick"
  />
</template>

<script setup>
import { ref } from 'vue'
// 请确保已经全局注册或局部导入了 ProcessInstanceTimeline 组件
// import ProcessInstanceTimeline from 'your-component-library'

const activityNodes = ref([
  {
    id: '1',
    name: '提交申请',
    status: 'APPROVE',
    nodeType: 'start',
    users: [{ id: '1', nickname: '张三', avatar: '' }],
    createTime: '2024-01-01 10:00:00',
    endTime: '2024-01-01 10:30:00',
    comment: '申请请假3天'
  },
  {
    id: '2',
    name: '部门经理审批',
    status: 'APPROVE',
    nodeType: 'userTask',
    users: [{ id: '2', nickname: '李四', avatar: '' }],
    createTime: '2024-01-01 11:00:00',
    endTime: '2024-01-01 11:30:00',
    comment: '同意请假申请'
  }
])

const handleNodeClick = (node) => {
  console.log('点击节点:', node)
}
</script>
```



## 完整流程协同使用示例

展示如何将三个组件结合使用，构建完整的流程审批界面。

<div class="demo-section">
  <div class="process-container">
    <h3>{{ fullProcessData.processInstance.name }}</h3>
    <p>流程编号: {{ fullProcessData.processInstance.id }}</p>
    <p>发起人: {{ fullProcessData.processInstance.starter.nickname }}</p>
    <p>发起时间: {{ fullProcessData.processInstance.startTime }}</p>
    
    <ProcessInstanceTimeline 
      :activity-nodes="fullProcessData.activityNodes" 
      :show-status-icon="true"
      @node-click="handleNodeClick"
    />
    
    <div class="action-buttons">
      <el-button type="success" @click="handleFullProcessAction('approve')">
        同意
      </el-button>
      <el-button type="danger" @click="handleFullProcessAction('reject')">
        拒绝
      </el-button>
    </div>
  </div>
</div>

### 代码示例

```vue
<template>
  <div class="process-container">
    <h3>{{ processData.processInstance.name }}</h3>
    <p>流程编号: {{ processData.processInstance.id }}</p>
    <p>发起人: {{ processData.processInstance.starter.nickname }}</p>
    <p>发起时间: {{ processData.processInstance.startTime }}</p>
    
    <ProcessInstanceTimeline 
      :activity-nodes="processData.activityNodes" 
      :show-status-icon="true"
      @node-click="handleNodeClick"
    />
    
    <div class="action-buttons">
      <el-button type="success" @click="handleAction('approve')">
        同意
      </el-button>
      <el-button type="danger" @click="handleAction('reject')">
        拒绝
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const processData = ref({
  processInstance: {
    id: 'PI-2024-001',
    name: '请假申请流程',
    status: 'RUNNING',
    startTime: '2024-01-15 09:00:00',
    starter: { id: '1', nickname: '张三', avatar: '' }
  },
  activityNodes: [
    // 流程节点数据...
  ]
})

const handleNodeClick = (node) => {
  console.log('点击节点:', node)
}

const handleAction = (action) => {
  console.log('流程操作:', action)
}
</script>
```

## API

### ProcessInstanceOperationButton Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| processInstanceId | 流程实例ID | string | - |
| taskId | 任务ID | string | - |
| runningTask | 运行中的任务对象 | object | - |
| actions | 操作类型列表 | string[] | ['approve', 'reject', 'transfer'] |
| buttonText | 按钮文本 | string | '流程操作' |
| buttonType | 按钮类型 | string | 'primary' |

### ProcessInstanceTimeline Props

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| activityNodes | 活动节点数组 | ActivityNode[] | [] |
| showStatusIcon | 是否显示状态图标 | boolean | true |
| showUserInfo | 是否显示用户信息 | boolean | true |
| collapsible | 是否可折叠 | boolean | false |



### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| success | 操作成功 | (result: any) |
| error | 操作失败 | (error: Error) |
| node-click | 节点点击 | (node: ActivityNode) |

### 类型定义

```typescript
interface ActivityNode {
  id: string
  name: string
  status: 'PENDING' | 'APPROVE' | 'REJECT' | 'CANCEL'
  nodeType: 'start' | 'end' | 'userTask' | 'serviceTask' | 'exclusiveGateway'
  users?: UserInfo[]
  createTime?: string
  endTime?: string
  comment?: string
  duration?: string
}

interface UserInfo {
  id: string
  nickname: string
  avatar?: string
}

interface ProcessInstance {
  id: string
  name: string
  status: 'RUNNING' | 'COMPLETED' | 'CANCELLED' | 'SUSPENDED'
  startTime: string
  starter: UserInfo
  endTime?: string
  duration?: string
}

interface RunningTask {
  id: string
  status: string
  name?: string
  [key: string]: any
}

interface ProcessInstanceOperationButtonProps {
  processInstanceId: string
  taskId: string
  runningTask?: RunningTask
  actions?: string[]
  buttonText?: string
  buttonType?: string
}

```

## 使用场景

- **请假审批** - 员工请假申请流程
- **采购审批** - 采购申请和预算审批
- **合同审批** - 合同签署和审批流程
- **财务审批** - 费用报销和预算审批
- **人事审批** - 入职、离职、调岗等人事流程

## 样式自定义

### 自定义主题色

```vue
<template>
  <ProcessInstanceTimeline
    :activity-nodes="nodes"
    :show-status-icon="true"
    style="--process-primary-color: #1890ff;"
  />
</template>
```

### 响应式布局

```vue
<template>
  <div class="process-wrapper">
    <ProcessInstanceTimeline
      :activity-nodes="nodes"
      :direction="isMobile ? 'vertical' : 'horizontal'"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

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
</script>
```

## 注意事项

- 流程实例ID和任务ID为必填参数
- **runningTask** 是控制按钮显示的关键属性，必须提供有效的任务对象
- 时间线数据需要按时间顺序排列
- 签名数据为base64格式的图片数据
- 建议为流程操作添加loading状态
- 按钮的显示状态取决于 runningTask、任务状态和按钮类型权限
- 复杂流程建议分页加载历史记录