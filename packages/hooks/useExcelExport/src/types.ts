export interface ExcelExportOptions {
  /** 文件名称 */
  fileName?: string
  /** 工作表名称 */
  sheetName?: string
  /** 需要合并的列 */
  mergeColumns?: string[]
  /** 分组键 */
  groupByKey?: string
}

export interface ColumnConfig {
  /** 列键名 */
  key: string
  /** 列标签 */
  label: string
  /** 列宽 */
  width?: number
  /** 是否可见 */
  visible?: boolean
}

export interface UseExcelExportReturn {
  /** 导出加载状态 */
  exportLoading: boolean
  /** 导出Excel方法 */
  exportToExcel: (data: any[], columns: ColumnConfig[], options?: ExcelExportOptions) => Promise<void>
}

export interface UseExcelExportOptions {
  /** 默认文件名 */
  defaultFileName?: string
  /** 默认工作表名 */
  defaultSheetName?: string
}