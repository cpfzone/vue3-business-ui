import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/vue'
import BizSectionTitle from '../src/SectionTitle.vue'

describe('BizSectionTitle', () => {
  it('renders correctly with default slot', () => {
    const { getByText } = render(BizSectionTitle, {
      slots: {
        default: '测试标题'
      }
    })

    expect(getByText('测试标题')).toBeTruthy()
  })

  it('renders right slot content', () => {
    const { getByText } = render(BizSectionTitle, {
      slots: {
        default: '主标题',
        right: '右侧内容'
      }
    })

    expect(getByText('主标题')).toBeTruthy()
    expect(getByText('右侧内容')).toBeTruthy()
  })

  it('has correct class names', () => {
    const { container } = render(BizSectionTitle, {
      slots: {
        default: '测试标题'
      }
    })

    expect(container.querySelector('.biz-section-title')).toBeTruthy()
    expect(container.querySelector('.flex')).toBeTruthy()
  })

  it('renders with title prop', () => {
    const { getByText } = render(BizSectionTitle, {
      props: {
        title: '标题文字'
      }
    })

    expect(getByText('标题文字')).toBeTruthy()
  })
})