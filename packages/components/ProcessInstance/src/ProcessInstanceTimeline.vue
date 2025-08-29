<template>
  <div class="horizontal-timeline">
    <div class="timeline-items">
      <div class="timeline-item" v-for="(activity, index) in activityNodes" :key="index">
        <!-- 时间线点 -->
        <div class="dot">
          <img class="w-full h-full" :src="getApprovalNodeImg(activity.nodeType)" alt="" />
          <div
            v-if="showStatusIcon"
            class="status-icon"
            :style="{ backgroundColor: getApprovalNodeColor(activity.status) }"
          >
            <el-icon :size="11" color="#fff">
              <component :is="getApprovalNodeIcon(activity.status, activity.nodeType)" />
            </el-icon>
          </div>
        </div>
        <!-- 节点内容 -->
        <div class="content" :id="`activity-task-${activity.id}-${index}`">
          <div class="font-bold">{{ activity.name }}</div>
          <div
            v-if="['APPROVE', 'REJECT'].includes(activity.status)"
            class="text-#a5a5a5 text-13px mt-1"
          >
            {{ getApprovalNodeTime(activity) }}
          </div>

          <div class="flex items-center flex-wrap mt-1 gap2">
            <div v-for="(user, idx) in activity.users" :key="idx" class="flex flex-col pr-2 gap2">
              <div class="position-relative flex flex-wrap gap2">
                <div class="bg-gray-100 h-35px rounded-3xl flex items-center pr-8px">
                  <el-avatar class="!m-5px" :size="28" v-if="user.avatar" :src="user.avatar" />
                  <el-avatar class="!m-5px" :size="28" v-else>
                    {{ user.nickname?.substring(0, 1) }}
                  </el-avatar>
                  {{ user.nickname }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- 横线，最后一个不显示 -->
        <div v-if="index < activityNodes.length - 1" class="line"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ActivityNode {
  id: string
  name: string
  status: string
  nodeType: string
  users?: Array<{
    id: string
    nickname: string
    avatar?: string
  }>
  createTime?: string
  endTime?: string
}

interface Props {
  activityNodes: ActivityNode[]
  showStatusIcon?: boolean
}

withDefaults(defineProps<Props>(), {
  showStatusIcon: true
})

// 简化的方法
const getApprovalNodeImg = (nodeType: string) => {
  const imgMap: Record<string, string> = {
    'start': '/assets/start.svg',
    'userTask': '/assets/user.svg',
    'end': '/assets/end.svg'
  }
  return imgMap[nodeType] || '/assets/default.svg'
}

const getApprovalNodeColor = (status: string) => {
  const colorMap: Record<string, string> = {
    'APPROVE': '#67C23A',
    'REJECT': '#F56C6C',
    'PENDING': '#E6A23C'
  }
  return colorMap[status] || '#909399'
}

const getApprovalNodeIcon = (status: string, nodeType: string) => {
  const iconMap: Record<string, any> = {
    'APPROVE': 'Check',
    'REJECT': 'Close',
    'PENDING': 'Clock'
  }
  return iconMap[status] || 'Minus'
}

const getApprovalNodeTime = (activity: ActivityNode) => {
  if (activity.createTime && activity.endTime) {
    return `${activity.createTime} - ${activity.endTime}`
  }
  return activity.createTime || ''
}
</script>

<style scoped>
.horizontal-timeline {
  display: flex;
  align-items: center;
  padding: 20px 0;
}

.timeline-items {
  display: flex;
  align-items: center;
  position: relative;
}

.timeline-item {
  display: flex;
  align-items: center;
  position: relative;
}

.dot {
  width: 32px;
  height: 32px;
  position: relative;
  margin-right: 16px;
}

.status-icon {
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.content {
  margin-right: 32px;
}

.line {
  width: 80px;
  height: 2px;
  background-color: #e4e7ed;
  margin: 0 16px;
}
</style>