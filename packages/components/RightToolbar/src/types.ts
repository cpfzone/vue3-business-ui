// 列配置
export interface ColumnConfig {
  key: string
  label: string
  labelName?: string
  visible?: boolean
  [key: string]: any
}

// righttoolbar组件props
export interface RightToolbarProps {
  columns: ColumnConfig[]
  storageKey?: string
  useStorage?: boolean
}

// 组件实例方法
export interface RightToolbarInstance {
  resetColumns: () => void
  handleColumnChange: (column: ColumnConfig) => void
  handleDragEnd: () => void
}