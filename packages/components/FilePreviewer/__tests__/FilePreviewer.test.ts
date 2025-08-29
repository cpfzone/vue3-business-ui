import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import FilePreviewer from '../src/FilePreviewer.vue'

describe('FilePreviewer', () => {
  it('renders properly', () => {
    const wrapper = mount(FilePreviewer, {
      props: {
        url: 'https://example.com/test.pdf',
        fileName: 'test.pdf'
      }
    })
    
    expect(wrapper.find('.file-previewer').exists()).toBe(true)
  })

  it('displays loading state', () => {
    const wrapper = mount(FilePreviewer, {
      props: {
        url: 'https://example.com/test.pdf',
        fileName: 'test.pdf'
      }
    })
    
    expect(wrapper.find('.el-skeleton').exists()).toBe(true)
  })

  it('handles file type detection', () => {
    const wrapper = mount(FilePreviewer, {
      props: {
        url: 'https://example.com/test.docx',
        fileName: 'test.docx'
      }
    })
    
    // 检查是否正确识别为word文件
    expect(wrapper.vm.fileType).toBe('word')
  })

  it('handles image files', () => {
    const wrapper = mount(FilePreviewer, {
      props: {
        url: 'https://example.com/test.jpg',
        fileName: 'test.jpg'
      }
    })
    
    expect(wrapper.vm.fileType).toBe('image')
  })
})