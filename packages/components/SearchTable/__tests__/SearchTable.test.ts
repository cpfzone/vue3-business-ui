import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/vue'
import BizSearchTable from '../src/SearchTable.vue'
import type { SearchField, TableColumn } from '../src/types'

describe('BizSearchTable', () => {
  it('renders search form correctly', () => {
    const searchFields: SearchField[] = [
      {
        prop: 'name',
        label: '姓名',
        type: 'input',
        placeholder: '请输入姓名'
      }
    ]

    const tableColumns: TableColumn[] = [
      { prop: 'id', label: 'ID', width: 80 },
      { prop: 'name', label: '姓名', minWidth: 120 }
    ]

    const { container } = render(BizSearchTable, {
      props: {
        searchFields,
        tableColumns
      }
    })

    expect(container.querySelector('.search-form')).toBeTruthy()
    expect(container.querySelector('.data-table')).toBeTruthy()
  })

  it('emits search event when search button is clicked', async () => {
    const searchFields: SearchField[] = [
      {
        prop: 'name',
        label: '姓名',
        type: 'input',
        placeholder: '请输入姓名'
      }
    ]

    const tableColumns: TableColumn[] = [
      { prop: 'id', label: 'ID', width: 80 },
      { prop: 'name', label: '姓名', minWidth: 120 }
    ]

    const { getByText, emitted } = render(BizSearchTable, {
      props: {
        searchFields,
        tableColumns
      }
    })

    const searchButton = getByText('搜索')
    await searchButton.click()

    expect(emitted().search).toBeTruthy()
  })

  it('emits edit event when edit button is clicked', async () => {
    const searchFields: SearchField[] = []
    const tableColumns: TableColumn[] = [
      { prop: 'id', label: 'ID', width: 80 },
      { prop: 'name', label: '姓名', minWidth: 120 }
    ]

    const { getByText, emitted } = render(BizSearchTable, {
      props: {
        searchFields,
        tableColumns,
        showEditButton: true
      }
    })

    // 等待组件渲染完成
    await new Promise(resolve => setTimeout(resolve, 100))

    const editButton = getByText('编辑')
    await editButton.click()

    expect(emitted().edit).toBeTruthy()
  })
}) 