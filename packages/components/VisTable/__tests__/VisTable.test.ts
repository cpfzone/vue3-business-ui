import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createApp } from 'vue'
import VisTable from '../src/VisTable.vue'

// 模拟 vxe-table 组件
const mockVxeTable = {
  name: 'VxeTable',
  template: '<div class="mock-vxe-table"><slot></slot></div>'
}

const mockVxeColumn = {
  name: 'VxeColumn',
  template: '<div class="mock-vxe-column"><slot name="header"></slot><slot name="default"></slot></div>'
}

const mockVxeColgroup = {
  name: 'VxeColgroup',
  template: '<div class="mock-vxe-colgroup"><slot></slot></div>'
}

describe('VisTable.vue', () => {
  let wrapper: any

  beforeEach(() => {
    // 创建 Vue 应用并注册全局组件
    const app = createApp({})
    app.component('VxeTable', mockVxeTable)
    app.component('VxeColumn', mockVxeColumn)
    app.component('VxeColgroup', mockVxeColgroup)
    app.mount(document.createElement('div'))

    wrapper = mount(VisTable, {
      global: {
        components: {
          VxeTable: mockVxeTable,
          VxeColumn: mockVxeColumn,
          VxeColgroup: mockVxeColgroup
        },
        stubs: {
          'el-skeleton': true,
          'el-empty': true
        }
      },
      props: {
        data: [],
        columns: []
      }
    })
  })

  it('应该正确渲染组件', () => {
    expect(wrapper.exists()).toBe(true)
    expect(wrapper.find('.vis-table-container').exists()).toBe(true)
  })

  it('应该显示加载状态', async () => {
    await wrapper.setProps({ loading: true })
    expect(wrapper.find('.el-skeleton').exists()).toBe(true)
  })

  it('应该显示空数据状态', async () => {
    await wrapper.setProps({ 
      data: [],
      loading: false 
    })
    expect(wrapper.find('.el-empty').exists()).toBe(true)
  })

  it('应该正确渲染表格数据', async () => {
    const testData = [
      { id: 1, name: '测试1', value: 100 },
      { id: 2, name: '测试2', value: 200 }
    ]
    
    const testColumns = [
      { field: 'id', title: 'ID', width: 80 },
      { field: 'name', title: '名称', width: 120 },
      { field: 'value', title: '数值', width: 100 }
    ]
    
    await wrapper.setProps({ 
      data: testData,
      columns: testColumns,
      loading: false 
    })
    
    expect(wrapper.find('.mock-vxe-table').exists()).toBe(true)
    expect(wrapper.findAll('.mock-vxe-column').length).toBe(3)
  })

  it('应该正确处理嵌套字段值', async () => {
    const testData = [
      { 
        id: 1, 
        name: '测试1', 
        values: [100, 200, 300] 
      }
    ]
    
    const testColumns = [
      { field: 'id', title: 'ID', width: 80 },
      { field: 'name', title: '名称', width: 120 },
      { field: 'values[0]', title: '数值1', width: 100 },
      { field: 'values[1]', title: '数值2', width: 100 }
    ]
    
    await wrapper.setProps({ 
      data: testData,
      columns: testColumns,
      loading: false 
    })
    
    const vm = wrapper.vm as any
    expect(vm.getCellValue(testData[0], 'values[0]')).toBe(100)
    expect(vm.getCellValue(testData[0], 'values[1]')).toBe(200)
    expect(vm.getCellValue(testData[0], 'values[2]')).toBe('')
  })

  it('应该正确渲染列分组', async () => {
    const testData = [
      { id: 1, name: '测试1', value1: 100, value2: 200 }
    ]
    
    const testGroups = [
      {
        title: '测试分组',
        columns: [
          { field: 'value1', title: '数值1', width: 100 },
          { field: 'value2', title: '数值2', width: 100 }
        ]
      }
    ]
    
    await wrapper.setProps({ 
      data: testData,
      groups: testGroups,
      loading: false 
    })
    
    expect(wrapper.find('.mock-vxe-colgroup').exists()).toBe(true)
  })

  it('应该正确处理默认属性值', () => {
    const vm = wrapper.vm as any
    
    expect(vm.tableProps.value.border).toBe(true)
    expect(vm.tableProps.value.showOverflow).toBe(true)
    expect(vm.tableProps.value.align).toBe('center')
    expect(vm.tableProps.value.emptyText).toBe('暂无数据')
  })

  it('应该正确处理自定义样式', async () => {
    const customStyle = {
      backgroundColor: '#f5f5f5',
      borderRadius: '8px'
    }
    
    await wrapper.setProps({ 
      style: customStyle,
      className: 'custom-table'
    })
    
    const container = wrapper.find('.vis-table-container')
    expect(container.classes()).toContain('custom-table')
  })

  it('应该正确处理表格事件', async () => {
    const cellClickSpy = vi.fn()
    
    wrapper = mount(VisTable, {
      global: {
        components: {
          VxeTable: mockVxeTable,
          VxeColumn: mockVxeColumn,
          VxeColgroup: mockVxeColgroup
        },
        stubs: {
          'el-skeleton': true,
          'el-empty': true
        }
      },
      props: {
        data: [{ id: 1, name: '测试' }],
        columns: [{ field: 'id', title: 'ID' }],
        loading: false
      },
      attrs: {
        onCellClick: cellClickSpy
      }
    })
    
    const vm = wrapper.vm as any
    const mockParams = { row: { id: 1 }, column: { field: 'id' } }
    
    // 模拟触发事件
    vm.tableEvents.value['cell-click'](mockParams)
    
    expect(cellClickSpy).toHaveBeenCalledWith(mockParams)
  })
})