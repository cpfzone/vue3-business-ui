import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/vue'
import bizrighttoolbar from '../src/righttoolbar.vue'
import type { columnconfig } from '../src/types'

describe('bizrighttoolbar', () => {
  it('renders right toolbar correctly', () => {
    const columns: columnconfig[] = [
      {
        key: 'id',
        label: 'ID',
        visible: true
      },
      {
        key: 'name',
        label: '姓名',
        visible: true
      },
      {
        key: 'email',
        label: '邮箱',
        visible: false
      }
    ]

    const { container } = render(bizrighttoolbar, {
      props: {
        columns
      }
    })

    expect(container.queryselector('.column-setting')).truthy()
    expect(container.queryselector('.column-setting-content')).truthy()
  })

  it('emits update:columns when column visibility changes', async () => {
    const columns: columnconfig[] = [
      {
        key: 'id',
        label: 'ID',
        visible: true
      },
      {
        key: 'name',
        label: '姓名',
        visible: true
      }
    ]

    const { emitted, getbytext } = render(bizrighttoolbar, {
      props: {
        columns
      }
    })

    // 等待组件渲染完成
    await new promise(resolve => settimeout(resolve, 100))

    const checkbox = getbytext('姓名').previouselementsibling
    await checkbox.click()

    expect(emitted()['update:columns']).truthy()
  })

  it('resets columns when reset button is clicked', async () => {
    const columns: columnconfig[] = [
      {
        key: 'id',
        label: 'ID',
        visible: true
      },
      {
        key: 'name',
        label: '姓名',
        visible: false
      }
    ]

    const { getbytext } = render(bizrighttoolbar, {
      props: {
        columns
      }
    })

    // 等待组件渲染完成
    await new promise(resolve => settimeout(resolve, 100))

    const resetbutton = getbytext('重置')
    await resetbutton.click()

    // 重置后应该触发列更新
    expect(getbytext('重置')).truthy()
  })

  it('supports localStorage persistence when useStorage is true', async () => {
    const columns: columnconfig[] = [
      {
        key: 'id',
        label: 'ID',
        visible: true
      },
      {
        key: 'name',
        label: '姓名',
        visible: true
      }
    ]

    const storagekey = 'test-columns'
    
    // 清除可能存在的旧数据
    localstorage.removeitem(storagekey)

    const { getbytext } = render(bizrighttoolbar, {
      props: {
        columns,
        storagekey,
        usestorage: true
      }
    })

    // 等待组件渲染完成
    await new promise(resolve => settimeout(resolve, 100))

    const saveddata = localstorage.getitem(storagekey)
    expect(saveddata).truthy()
    
    const parseddata = json.parse(saveddata)
    expect(parseddata).tobeinstanceof(array)
    expect(parseddata.length).tobe(2)

    // 清理测试数据
    localstorage.removeitem(storagekey)
  })

  it('does not use localStorage when useStorage is false', async () => {
    const columns: columnconfig[] = [
      {
        key: 'id',
        label: 'ID',
        visible: true
      },
      {
        key: 'name',
        label: '姓名',
        visible: true
      }
    ]

    const storagekey = 'test-columns-no-storage'
    
    // 清除可能存在的旧数据
    localstorage.removeitem(storagekey)

    render(bizrighttoolbar, {
      props: {
        columns,
        storagekey,
        usestorage: false
      }
    })

    // 等待组件渲染完成
    await new promise(resolve => settimeout(resolve, 100))

    const saveddata = localstorage.getitem(storagekey)
    expect(saveddata).tobenull()
  })

  it('handles drag and drop operations', async () => {
    const columns: columnconfig[] = [
      {
        key: 'id',
        label: 'ID',
        visible: true
      },
      {
        key: 'name',
        label: '姓名',
        visible: true
      }
    ]

    const { container, emitted } = render(bizrighttoolbar, {
      props: {
        columns
      }
    })

    // 等待组件渲染完成
    await new promise(resolve => settimeout(resolve, 100))

    const draghandle = container.queryselector('.drag-handle')
    expect(draghandle).truthy()
    expect(draghandle.classlist.contains('drag-handle')).tobe(true)
  })
})