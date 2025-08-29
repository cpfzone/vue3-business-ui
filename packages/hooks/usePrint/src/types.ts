export interface UsePrintReturn {
  printLoading: boolean
  getTemplate: (templatePath: string) => Promise<string>
  printWithData: (templateHtml: string, data: Record<string, any>, message?: any) => void
}

export interface UsePrintOptions {
  /** 打印加载状态 */
  loading?: boolean
  /** 打印模板缓存 */
  templateCache?: Record<string, string>
}