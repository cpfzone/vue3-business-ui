// 搜索字段配置
export interface SearchField {
  prop: string
  label: string
  type: 'input' | 'select' | 'date'
  placeholder?: string
  defaultValue?: any
  options?: Array<{ label: string; value: any }>
  dateType?: 'date' | 'datetime' | 'daterange' | 'datetimerange'
}

// 表格列配置
export interface TableColumn {
  prop: string
  label: string
  width?: number | string
  minWidth?: number | string
  align?: 'left' | 'center' | 'right'
}

// 分页配置
export interface PaginationConfig {
  currentPage: number
  pageSize: number
  total: number
  pageSizes: number[]
  layout: string
}

// SearchTable组件Props
export interface SearchTableProps {
  apiUrl?: string
  searchFields: SearchField[]
  tableColumns: TableColumn[]
  showActionColumn?: boolean
  showEditButton?: boolean
  showDeleteButton?: boolean
  actionColumnWidth?: number | string
  tableHeight?: number | string
  showPagination?: boolean
  pagination?: PaginationConfig
  autoLoad?: boolean
}

// 表格行数据
export interface TableRow {
  [key: string]: any
}

// 搜索表单数据
export interface SearchFormData {
  [key: string]: any
} 