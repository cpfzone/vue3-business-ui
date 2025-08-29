import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/vue'
import bizfilterform from '../src/filterform.vue'
import type { filteritem } from '../src/types'

describe('bizfilterform', () => {
  it('renders filter form correctly', () => {
    const items: filteritem[] = [
      {
        searchvalue: 'name',
        label: '姓名',
        searchtype: 'input',
        placeholder: '请输入姓名',
        showsearch: true
      },
      {
        searchvalue: 'status',
        label: '状态',
        searchtype: 'select',
        placeholder: '请选择状态',
        showsearch: true,
        options: [
          { label: '激活', value: 'active' },
          { label: '禁用', value: 'inactive' }
        ]
      }
    ]

    const modelvalue = {}

    const { container } = render(bizfilterform, {
      props: {
        items,
        modelvalue
      }
    })

    expect(container.queryselector('.inline-filter-form')).truthy()
    expect(container.queryselector('.filter-form')).truthy()
  })

  it('emits submit event when search button is clicked', async () => {
    const items: filteritem[] = [
      {
        searchvalue: 'name',
        label: '姓名',
        searchtype: 'input',
        placeholder: '请输入姓名',
        showsearch: true
      }
    ]

    const modelvalue = {}

    const { getbytext, emitted } = render(bizfilterform, {
      props: {
        items,
        modelvalue
      }
    })

    const searchbutton = getbytext('查询')
    await searchbutton.click()

    expect(emitted().submit).truthy()
  })

  it('emits reset event when reset button is clicked', async () => {
    const items: filteritem[] = [
      {
        searchvalue: 'name',
        label: '姓名',
        searchtype: 'input',
        placeholder: '请输入姓名',
        showsearch: true
      }
    ]

    const modelvalue = {}

    const { getbytext, emitted } = render(bizfilterform, {
      props: {
        items,
        modelvalue
      }
    })

    const resetbutton = getbytext('重置')
    await resetbutton.click()

    expect(emitted().reset).truthy()
  })

  it('shows expand button when items exceed itemsperrow', async () => {
    const items: filteritem[] = [
      {
        searchvalue: 'name1',
        label: '姓名1',
        searchtype: 'input',
        showsearch: true
      },
      {
        searchvalue: 'name2',
        label: '姓名2',
        searchtype: 'input',
        showsearch: true
      },
      {
        searchvalue: 'name3',
        label: '姓名3',
        searchtype: 'input',
        showsearch: true
      },
      {
        searchvalue: 'name4',
        label: '姓名4',
        searchtype: 'input',
        showsearch: true
      },
      {
        searchvalue: 'name5',
        label: '姓名5',
        searchtype: 'input',
        showsearch: true
      }
    ]

    const modelvalue = {}

    const { getbytext } = render(bizfilterform, {
      props: {
        items,
        modelvalue,
        itemsperrow: 4
      }
    })

    // 等待组件渲染完成
    await new promise(resolve => settimeout(resolve, 100))

    expect(getbytext('展开')).truthy()
  })

  it('exposes methods correctly', async () => {
    const items: filteritem[] = [
      {
        searchvalue: 'name',
        label: '姓名',
        searchtype: 'input',
        showsearch: true
      }
    ]

    const modelvalue = {}

    const { vm } = render(bizfilterform, {
      props: {
        items,
        modelvalue
      }
    })

    // 等待组件渲染完成
    await new promise(resolve => settimeout(resolve, 100))

    const component = vm.component.refs.formref?.$parent
    expect(component).truthy()
    expect(typeof component.clearsearch).tobe('function')
    expect(typeof component.getsearchdata).tobe('function')
    expect(typeof component.setsearchdata).tobe('function')
  })
})