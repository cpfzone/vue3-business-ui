<template>
  <div class="inline-filter-form">
    <el-form
      ref="formRef"
      :model="formData"
      inline
      :label-width="labelWidth"
      class="-mb-15px filter-form"
      :class="{ 'is-collapsed': isCollapsed }"
    >
      <slot name="extraFilter"></slot>
      <el-form-item
        v-for="item in visibleItems"
        :key="item.searchValue"
        :label="item.label"
        :prop="item.searchValue"
      >
        <!-- 输入框 -->
        <el-input
          v-if="item.searchType === 'input'"
          v-model.trim="formData[item.searchValue]"
          :placeholder="item.placeholder || `请输入${item.label}`"
          clearable
          class="!w-240px"
          :type="item.type"
          :min="item.min"
          :max="item.max"
          :step="item.step"
          @change="item.onDataChange"
        />

        <!-- 选择器 -->
        <el-select
          filterable
          v-else-if="item.searchType === 'select'"
          v-model="formData[item.searchValue]"
          :placeholder="item.placeholder || `请选择${item.label}`"
          clearable
          :multiple="item.multiple || false"
          class="!w-240px"
        >
          <el-option
            v-for="option in item.options"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
        <!-- 树形选择器 -->
        <el-tree-select
          filterable
          clearable
          class="!w-240px"
          v-else-if="item.searchType === 'treeSelect'"
          v-model="formData[item.searchValue]"
          :data="item.options"
          :props="defaultProps"
          check-strictly
          :placeholder="item.placeholder || `请选择${item.label}`"
          :value-key="formData[item.valueKey]"
        />
        <!-- 日期选择器 -->
        <el-date-picker
          v-else-if="item.searchType === 'date'"
          v-model="formData[item.searchValue]"
          type="date"
          :placeholder="item.placeholder || `请选择${item.label}`"
          value-format="YYYY-MM-DD"
          :clearable="item.clearable"
          class="!w-240px"
        />
        <el-date-picker
          v-else-if="item.searchType === 'dateRange'"
          v-model="formData[item.searchValue]"
          type="daterange"
          :placeholder="item.placeholder || `请选择${item.label}`"
          value-format="YYYY-MM-DD"
          class="!w-240px"
        />
        <el-date-picker
          v-else-if="item.searchType === 'dateTimeRange'"
          v-model="formData[item.searchValue]"
          type="datetimerange"
          :placeholder="item.placeholder || `请选择${item.label}`"
          value-format="YYYY-MM-DD HH:mm:ss"
          class="!w-240px"
        />

        <!-- 默认显示输入框 -->
        <el-input
          v-else
          v-model="formData[item.searchValue]"
          :placeholder="item.placeholder || `请输入${item.label}`"
          clearable
          class="!w-240px"
        />
      </el-form-item>
    </el-form>
    <div class="form-btns">
      <slot name="extraActions"></slot>
      <div class="form-actions">
        <el-button type="primary" @click="handleSubmit">{{ searchName }}</el-button>
        <el-button @click="handleReset">重置</el-button>

        <el-button v-if="showExpandBtn" type="text" class="expand-btn" @click="toggleExpand">
          {{ isCollapsed ? '展开' : '收起' }}
          <el-icon :class="{ 'rotate-icon': !isCollapsed }">
            <ArrowDown />
          </el-icon>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { ArrowDown } from '@element-plus/icons-vue'

const props = defineProps({
  // 表单配置项
  items: {
    type: Array,
    required: true,
    default: () => [],
    validator: (value) => {
      return value.every((item) => {
        return item.searchValue && item.label
      })
    }
  },
  // 表单数据
  modelValue: {
    type: Object,
    required: true
  },
  // 标签宽度
  labelWidth: {
    type: String,
    default: '80px'
  },
  // 每行显示的表单项数量
  itemsPerRow: {
    type: Number,
    default: 4
  },

  searchName: {
    type: String,
    default: '查询'
  },
  customReset: {
    type: Function
  }
})

const emit = defineEmits(['update:modelValue', 'submit', 'reset'])

const formRef = ref(null)
const formData = ref({})

const getFormData = () => {
  // 筛选showSearch为true的项
  const filteredItems = props.items?.filter((item) => item.showSearch === true)

  filteredItems?.forEach((item) => {
    if (item.showSearch) {
      formData.value[item.searchValue] = item.searchFill || ''
    }
  })
}
onMounted(() => {
  // 初始化表单数据
  getFormData()
})

const isCollapsed = ref(true)
const showExpandBtn = ref(false)
const formEl = ref(null)

// 计算当前可见的表单项
const visibleItems = computed(() => {
  const newItems = JSON.parse(JSON.stringify(props.items))
  const filteredItems = newItems.filter((item) => item.showSearch === true)

  if (!showExpandBtn.value || !isCollapsed.value) {
    return filteredItems
  }
  return filteredItems.slice(0, props.itemsPerRow)
})

// 监听外部传入的modelValue变化
watch(
  () => props.modelValue,
  (newVal) => {
    getFormData()
  },
  { deep: true }
)

// 检查是否需要显示展开按钮
const checkShowExpandBtn = () => {
  nextTick(() => {
    const showItems = props.items.filter((item) => item.showSearch)
    if (showItems.length <= props.itemsPerRow) {
      showExpandBtn.value = false
      // isCollapsed.value = false
    } else {
      showExpandBtn.value = true
      // isCollapsed.value = true
    }
  })
}

// 切换展开/收起状态
const toggleExpand = () => {
  isCollapsed.value = !isCollapsed.value
}

// 提交表单
const handleSubmit = () => {
  emit('submit', formData.value)
}

// 重置表单
const handleReset = () => {
  if (props.customReset) {
    props.customReset()
    return
  }
  formRef.value.resetFields()
  formData.value = {}
  getFormData()
  emit('reset', formData.value)
}

onMounted(() => {
  checkShowExpandBtn()
})

watch(() => props.items, checkShowExpandBtn, { deep: true, immediate: true })

const clearSearch = async () => {
  formRef.value.resetFields()
  formData.value = {}
  getFormData()
}

const setSearchData = (key, data) => {
  if (typeof key === 'object') {
    formData.value = {
      ...formData.value,
      ...key
    }
    return
  }

  formData.value[key] = data
}
const getSearchData = (key) => {
  if (key) return formData.value[key]
  return formData.value
}

defineExpose({
  clearSearch,
  getSearchData,
  setSearchData
})
</script>

<style scoped>
.inline-filter-form {
  position: relative;
  padding-bottom: 10px;
}

.filter-form {
  /* display: flex;
  flex-wrap: wrap; */

  /* gap: 16px 0; */
  margin-bottom: 1px;
}

.filter-form.is-collapsed {
  height: 50px;
  overflow: hidden;
}

.form-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-right: 50px;
}

.expand-btn {
  margin-left: 10px;
}

.rotate-icon {
  transform: rotate(180deg);
  transition: transform 0.3s;
}

.form-btns {
  display: flex;
  justify-content: space-between;
}
</style>