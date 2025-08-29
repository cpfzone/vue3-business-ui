import type { VxeTablePropTypes, VxeColumnPropTypes } from 'vxe-table'

export interface TableColumn {
  /** 列字段名 */
  field?: string
  /** 列标题 */
  title?: string
  /** 列宽度 */
  width?: number | string
  /** 列对齐方式 */
  align?: VxeColumnPropTypes['align']
  /** 是否固定列 */
  fixed?: 'left' | 'right'
  /** 是否可调整列宽 */
  resizable?: boolean
  /** 是否显示溢出内容 */
  showOverflow?: boolean
  /** 是否显示表头溢出内容 */
  showHeaderOverflow?: boolean
  /** 是否显示表尾溢出内容 */
  showFooterOverflow?: boolean
  /** 自定义列类名 */
  className?: string
  /** 自定义表头类名 */
  headerClassName?: string
  /** 自定义表尾类名 */
  footerClassName?: string
  /** 子列配置 */
  children?: TableColumn[]
  /** 列分组标题 */
  groupTitle?: string
  /** 列分组对齐方式 */
  groupAlign?: VxeColumnPropTypes['align']
  /** 列分组高度 */
  groupHeight?: number | string
  /** 列分组类名 */
  groupClassName?: string
}

export interface TableGroup {
  /** 分组标题 */
  title?: string
  /** 分组对齐方式 */
  align?: VxeColumnPropTypes['align']
  /** 分组高度 */
  height?: number | string
  /** 分组类名 */
  headerClassName?: string
  /** 分组中的列 */
  columns: TableColumn[]
}

export interface VisTableProps {
  /** 表格数据 */
  data: any[]
  /** 列配置 */
  columns: TableColumn[]
  /** 列分组配置 */
  groups?: TableGroup[]
  /** 表格高度 */
  height?: number | string
  /** 表格宽度 */
  width?: number | string
  /** 是否显示边框 */
  border?: boolean
  /** 是否显示溢出内容 */
  showOverflow?: boolean
  /** 是否显示表头溢出内容 */
  showHeaderOverflow?: boolean
  /** 是否显示表尾溢出内容 */
  showFooterOverflow?: boolean
  /** 表格对齐方式 */
  align?: VxeTablePropTypes['align']
  /** 列配置 */
  columnConfig?: VxeTablePropTypes['columnConfig']
  /** 虚拟滚动Y轴配置 */
  virtualYConfig?: VxeTablePropTypes['virtualYConfig']
  /** 虚拟滚动X轴配置 */
  virtualXConfig?: VxeTablePropTypes['virtualXConfig']
  /** 是否显示加载状态 */
  loading?: boolean
  /** 空数据提示文本 */
  emptyText?: string
  /** 是否显示斑马纹 */
  stripe?: boolean
  /** 是否显示表头 */
  showHeader?: boolean
  /** 是否显示表尾 */
  showFooter?: boolean
  /** 行配置 */
  rowConfig?: VxeTablePropTypes['rowConfig']
  /** 单元格配置 */
  cellConfig?: VxeTablePropTypes['cellConfig']
  /** 表头配置 */
  headerConfig?: VxeTablePropTypes['headerConfig']
  /** 表尾配置 */
  footerConfig?: VxeTablePropTypes['footerConfig']
  /** 工具栏配置 */
  toolbarConfig?: VxeTablePropTypes['toolbarConfig']
  /** 分页配置 */
  pagerConfig?: VxeTablePropTypes['pagerConfig']
  /** 校验配置 */
  editConfig?: VxeTablePropTypes['editConfig']
  /** 校验规则 */
  editRules?: VxeTablePropTypes['editRules']
  /** 菜单配置 */
  menuConfig?: VxeTablePropTypes['menuConfig']
  /** 导出配置 */
  exportConfig?: VxeTablePropTypes['exportConfig']
  /** 导入配置 */
  importConfig?: VxeTablePropTypes['importConfig']
  /** 打印配置 */
  printConfig?: VxeTablePropTypes['printConfig']
  /** 复选框配置 */
  checkboxConfig?: VxeTablePropTypes['checkboxConfig']
  /** 单选框配置 */
  radioConfig?: VxeTablePropTypes['radioConfig']
  /** 展开行配置 */
  expandConfig?: VxeTablePropTypes['expandConfig']
  /** 树形配置 */
  treeConfig?: VxeTablePropTypes['treeConfig']
  /** 排序配置 */
  sortConfig?: VxeTablePropTypes['sortConfig']
  /** 筛选配置 */
  filterConfig?: VxeTablePropTypes['filterConfig']
  /** 自定义类名 */
  className?: string
  /** 自定义样式 */
  style?: string | Record<string, any>
}

export interface VisTableEmits {
  /** 单元格点击事件 */
  'cell-click': [params: any]
  /** 单元格双击事件 */
  'cell-dblclick': [params: any]
  /** 单元格右键事件 */
  'cell-menu': [params: any]
  /** 行点击事件 */
  'row-click': [params: any]
  /** 行双击事件 */
  'row-dblclick': [params: any]
  /** 行右键事件 */
  'row-menu': [params: any]
  /** 表头点击事件 */
  'header-click': [params: any]
  /** 表头右键事件 */
  'header-menu': [params: any]
  /** 表尾点击事件 */
  'footer-click': [params: any]
  /** 表尾右键事件 */
  'footer-menu': [params: any]
  /** 复选框改变事件 */
  'checkbox-change': [params: any]
  /** 复选框全选事件 */
  'checkbox-all': [params: any]
  /** 单选框改变事件 */
  'radio-change': [params: any]
  /** 排序改变事件 */
  'sort-change': [params: any]
  /** 筛选改变事件 */
  'filter-change': [params: any]
  /** 展开行改变事件 */
  'toggle-expand': [params: any]
  /** 展开树形节点事件 */
  'toggle-tree-expand': [params: any]
  /** 当前行改变事件 */
  'current-change': [params: any]
  /** 数据源改变事件 */
  'data-change': [params: any]
  /** 滚动事件 */
  'scroll': [params: any]
  /** 自定义事件 */
  [key: string]: any[]
}

export interface VisTableSlots {
  /** 默认插槽 */
  default: any
  /** 空数据插槽 */
  empty: any
  /** 加载中插槽 */
  loading: any
  /** 表头插槽 */
  header: any
  /** 表尾插槽 */
  footer: any
  /** 自定义列插槽 */
  [key: string]: any
}