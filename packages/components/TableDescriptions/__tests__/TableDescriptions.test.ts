import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TableDescriptions from '../src/TableDescriptions.vue'

describe('TableDescriptions', () => {
  it('renders properly', () => {
    const wrapper = mount(TableDescriptions, {
      props: {
        items: [
          { label: '名称', value: '测试数据' },
          { label: '状态', value: '启用', required: true }
        ]
      }
    })
    
    expect(wrapper.find('.table-descriptions').exists()).toBe(true)
  })

  it('displays required indicators', () => {
    const wrapper = mount(TableDescriptions, {
      props: {
        items: [
          { label: '名称', value: '测试数据' },
          { label: '状态', value: '启用', required: true }
        ]
      }
    })
    
    expect(wrapper.find('.required').exists()).toBe(true)
  })

  it('handles empty items', () => {
    const wrapper = mount(TableDescriptions, {
      props: {
        items: []
      }
    })
    
    expect(wrapper.find('.el-descriptions').exists()).toBe(true)
  })

  it('respects column configuration', () => {
    const wrapper = mount(TableDescriptions, {
      props: {
        items: [
          { label: '名称', value: '测试数据' },
          { label: '状态', value: '启用' }
        ],
        column: 2
      }
    })
    
    expect(wrapper.find('.el-descriptions').attributes('column')).toBe('2')
  })
})