import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProcessInstanceOperationButton from '../src/ProcessInstanceOperationButton.vue'
import ProcessInstanceTimeline from '../src/ProcessInstanceTimeline.vue'
import SignDialog from '../src/SignDialog.vue'

describe('ProcessInstance Components', () => {
  describe('ProcessInstanceOperationButton', () => {
    it('renders operation buttons', () => {
      const wrapper = mount(ProcessInstanceOperationButton, {
        props: {
          modelValue: false,
          processInstanceId: '123'
        }
      })
      
      expect(wrapper.find('.operation-buttons').exists()).toBe(true)
    })
  })

  describe('ProcessInstanceTimeline', () => {
    it('renders timeline', () => {
      const wrapper = mount(ProcessInstanceTimeline, {
        props: {
          activityNodes: [
            {
              id: '1',
              name: '开始',
              status: 'APPROVE',
              nodeType: 'start'
            }
          ]
        }
      })
      
      expect(wrapper.find('.horizontal-timeline').exists()).toBe(true)
    })

    it('handles empty nodes', () => {
      const wrapper = mount(ProcessInstanceTimeline, {
        props: {
          activityNodes: []
        }
      })
      
      expect(wrapper.find('.timeline-items').exists()).toBe(true)
    })
  })

  describe('SignDialog', () => {
    it('renders signature dialog', () => {
      const wrapper = mount(SignDialog, {
        props: {
          modelValue: true
        }
      })
      
      expect(wrapper.find('.el-dialog').exists()).toBe(true)
    })

    it('emits submit event', async () => {
      const wrapper = mount(SignDialog, {
        props: {
          modelValue: true
        }
      })
      
      await wrapper.find('button[type="primary"]').trigger('click')
      expect(wrapper.emitted('submit')).toBeTruthy()
    })
  })
})