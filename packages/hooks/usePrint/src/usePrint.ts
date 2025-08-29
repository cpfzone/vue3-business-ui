import { ref } from 'vue'
import ejs from 'ejs'

// 模板缓存
const templateCache: Record<string, string> = {}

async function getTemplate(templatePath: string): Promise<string> {
  if (templateCache[templatePath]) {
    return templateCache[templatePath]
  }
  const response = await fetch(templatePath)
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
  const templateHtml = await response.text()
  templateCache[templatePath] = templateHtml
  return templateHtml
}

function printWithData(templateHtml: string, data: Record<string, any>, message?: any) {
  try {
    const iframe = document.createElement('iframe')
    iframe.style.display = 'none'
    iframe.style.position = 'absolute'
    iframe.style.left = '-9999px'
    document.body.appendChild(iframe)
    let filledHtml: string
    if (Array.isArray(data)) {
      filledHtml = ejs.render(templateHtml, { data })
    } else {
      filledHtml = ejs.render(templateHtml, { data })
    }
    if (iframe.contentDocument) {
      iframe.contentDocument.write(filledHtml)
      iframe.contentDocument.close()
    }
    iframe.onload = function () {
      const contentWindow = iframe.contentWindow
      const contentDocument = iframe.contentDocument
      if (contentWindow && contentDocument) {
        try {
          if (contentWindow.print) {
            setTimeout(() => {
              contentWindow.print()
            }, 100)
          }
        } catch (error) {
          contentWindow.print()
        }
      }
      setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe)
        }
      }, 2000)
    }
  } catch (error) {
    if (message) message.error('打印失败，请重试')
  }
}

export function usePrint() {
  const printLoading = ref(false)
  return {
    printLoading,
    getTemplate,
    printWithData
  }
}