import { ref } from 'vue'
import * as XLSX from 'xlsx-js-style'
import dayjs from 'dayjs'
import { useMessage } from '@/hooks/web/useMessage'

export interface ExcelExportOptions {
  fileName?: string
  sheetName?: string
  mergeColumns?: string[]
  groupByKey?: string
}

export interface ColumnConfig {
  key: string
  label: string
  width?: number
  visible?: boolean
}

export function useExcelExport() {
  const message = useMessage()
  const exportLoading = ref(false)

  /**
   * 导出Excel文件
   * @param data 导出的数据
   * @param columns 列配置
   * @param options 导出选项
   */
  const exportToExcel = async (
    data: any[],
    columns: ColumnConfig[],
    options: ExcelExportOptions = {}
  ) => {
    try {
      await message.exportConfirm()
      exportLoading.value = true

      if (!data || data.length === 0) {
        ElMessage.warning('暂无数据可导出')
        return
      }

      const {
        fileName = `导出_${dayjs().format('YYYYMMDD')}`,
        sheetName = 'Sheet1',
        mergeColumns = [],
        groupByKey = ''
      } = options

      // 过滤可见列
      const exportColumns = columns.filter((col) => col.visible !== false)

      // 创建表头
      const headers = exportColumns.map((col) => col.label)

      // 构建表头样式数据
      const headerRow = headers.map((header) => ({
        v: header,
        t: 's',
        s: {
          alignment: {
            horizontal: 'center',
            vertical: 'center'
          },
          font: {
            name: '宋体',
            sz: 10,
            bold: true
          },
          fill: {
            patternType: 'solid',
            fgColor: { rgb: 'D3D3D3' } // 灰色背景
          }
        }
      }))

      // 按分组键分组数据（如果需要合并）
      const groupedData: Record<string, any[]> = {}
      let dataRows: any[][] = []

      if (groupByKey && mergeColumns.length > 0) {
        // 按分组键分组
        data.forEach((row) => {
          const key = row[groupByKey]
          if (!groupedData[key]) {
            groupedData[key] = []
          }
          groupedData[key].push(row)
        })

        // 构建数据行，处理合并逻辑
        Object.values(groupedData).forEach((group) => {
          group.forEach((row, rowIndex) => {
            const rowData = exportColumns.map((col) => {
              const value = row[col.key]
              // 处理合并列：只在第一行显示值，其余行留空
              if (mergeColumns.includes(col.key) && rowIndex > 0) {
                return ''
              }
              return value ?? ''
            })
            dataRows.push(rowData)
          })
        })
      } else {
        // 不合并，直接构建数据行
        dataRows = data.map((row) => exportColumns.map((col) => row[col.key] ?? ''))
      }

      // 创建工作表 - 使用包含样式信息的数据
      const excelData = [headerRow, ...dataRows]
      const ws = XLSX.utils.aoa_to_sheet(excelData)

      // 计算合并范围（如果需要）
      if (groupByKey && mergeColumns.length > 0) {
        const merges: any[] = []
        let currentRow = 1 // 跳过表头

        Object.values(groupedData).forEach((group) => {
          const groupSize = group.length
          if (groupSize > 1) {
            // 需要合并的列索引
            const mergeColIndices = exportColumns
              .map((col, index) => ({ key: col.key, index }))
              .filter((item) => mergeColumns.includes(item.key))
              .map((item) => item.index)

            // 为每个需要合并的列添加合并范围
            mergeColIndices.forEach((colIndex) => {
              merges.push({
                s: { r: currentRow, c: colIndex },
                e: { r: currentRow + groupSize - 1, c: colIndex }
              })
            })
          }
          currentRow += groupSize
        })

        if (merges.length > 0) {
          ws['!merges'] = merges
        }
      }

      // 设置列宽
      const colWidths = exportColumns.map((col) => ({
        wch: Math.max(col.label.length, 15)
      }))
      ws['!cols'] = colWidths

      // 设置所有单元格样式（包括数据行）
      const range = XLSX.utils.decode_range(ws['!ref'] || 'A1')
      for (let row = range.s.r; row <= range.e.r; row++) {
        for (let col = range.s.c; col <= range.e.c; col++) {
          const cellAddress = XLSX.utils.encode_cell({ r: row, c: col })
          if (ws[cellAddress] && row > 0) {
            // 只为数据行设置样式，表头已经有样式了
            ws[cellAddress].s = {
              alignment: {
                horizontal: 'center',
                vertical: 'center'
              }
            }
          }
        }
      }

      // 创建工作簿并添加工作表
      const wb = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(wb, ws, sheetName)

      // 导出文件
      XLSX.writeFile(wb, `${fileName}.xlsx`)

      ElMessage.success('导出成功')
    } catch (error: any) {
      console.error('导出失败:', error)
      ElMessage.error('导出失败')
    } finally {
      exportLoading.value = false
    }
  }

  return {
    exportLoading,
    exportToExcel
  }
}