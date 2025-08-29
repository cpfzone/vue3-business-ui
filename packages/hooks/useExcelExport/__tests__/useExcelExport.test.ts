import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useExcelExport } from '../src/useExcelExport'
import * as XLSX from 'xlsx-js-style'

describe('useExcelExport', () => {
  let mockMessage: any
  let mockXLSX: any
  
  beforeEach(() => {
    // Mock useMessage
    mockMessage = {
      exportConfirm: vi.fn()
    }
    vi.doMock('@/hooks/web/useMessage', () => ({
      useMessage: () => mockMessage
    }))
    
    // Mock XLSX
    mockXLSX = {
      utils: {
        aoa_to_sheet: vi.fn(),
        book_new: vi.fn(),
        book_append_sheet: vi.fn(),
        decode_range: vi.fn(),
        encode_cell: vi.fn()
      },
      writeFile: vi.fn()
    }
    vi.doMock('xlsx-js-style', () => mockXLSX)
    
    // Mock ElMessage
    global.ElMessage = {
      warning: vi.fn(),
      success: vi.fn(),
      error: vi.fn()
    }
  })

  it('should return exportLoading and exportToExcel', () => {
    const { exportLoading, exportToExcel } = useExcelExport()
    
    expect(exportLoading).toBeDefined()
    expect(typeof exportToExcel).toBe('function')
  })

  it('should show warning when data is empty', async () => {
    const { exportToExcel } = useExcelExport()
    const columns = [{ key: 'name', label: '姓名' }]
    
    await exportToExcel([], columns)
    
    expect(ElMessage.warning).toHaveBeenCalledWith('暂无数据可导出')
  })

  it('should call exportConfirm before exporting', async () => {
    const { exportToExcel } = useExcelExport()
    const data = [{ name: '张三' }]
    const columns = [{ key: 'name', label: '姓名' }]
    
    mockMessage.exportConfirm.mockResolvedValueOnce(undefined)
    mockXLSX.utils.aoa_to_sheet.mockReturnValue({})
    mockXLSX.utils.book_new.mockReturnValue({})
    mockXLSX.utils.decode_range.mockReturnValue({ s: { r: 0, c: 0 }, e: { r: 0, c: 0 } })
    mockXLSX.utils.encode_cell.mockReturnValue('A1')
    
    await exportToExcel(data, columns)
    
    expect(mockMessage.exportConfirm).toHaveBeenCalled()
  })

  it('should filter visible columns only', async () => {
    const { exportToExcel } = useExcelExport()
    const data = [{ name: '张三', age: 25 }]
    const columns = [
      { key: 'name', label: '姓名', visible: true },
      { key: 'age', label: '年龄', visible: false }
    ]
    
    mockMessage.exportConfirm.mockResolvedValueOnce(undefined)
    mockXLSX.utils.aoa_to_sheet.mockReturnValue({})
    mockXLSX.utils.book_new.mockReturnValue({})
    mockXLSX.utils.decode_range.mockReturnValue({ s: { r: 0, c: 0 }, e: { r: 0, c: 0 } })
    mockXLSX.utils.encode_cell.mockReturnValue('A1')
    
    await exportToExcel(data, columns)
    
    // Should only include visible columns
    expect(mockXLSX.utils.aoa_to_sheet).toHaveBeenCalledWith(
      expect.arrayContaining([['姓名']])
    )
  })
})