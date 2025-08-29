// 搜索项配置
export interface filteritem {
  searchvalue: string
  label: string
  searchtype?: 'input' | 'select' | 'treeselect' | 'date' | 'daterange' | 'datetimerange'
  placeholder?: string
  showsearch?: boolean
  searchfill?: any
  type?: string
  min?: number
  max?: number
  step?: number
  ondatachange?: (value: any) => void
  multiple?: boolean
  options?: Array<{ label: string; value: any }>
  clearable?: boolean
  valuekey?: string
}

// 表单数据
export interface filterformdata {
  [key: string]: any
}

// filterform组件props
export interface filterformprops {
  items: filteritem[]
  modelvalue: filterformdata
  labelwidth?: string
  itemsperrow?: number
  searchname?: string
  customreset?: () => void
}

// 组件实例方法
export interface filterforminstance {
  clearsearch: () => Promise<void>
  getsearchdata: (key?: string) => any
  setsearchdata: (key: string | object, data?: any) => void
}