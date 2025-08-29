import { describe, it, expect, vi, beforeEach } from 'vitest'
import { usePrint } from '../src/usePrint'

describe('usePrint', () => {
  let mockFetch: any
  let mockDocument: any
  
  beforeEach(() => {
    // Mock fetch API
    mockFetch = vi.fn()
    global.fetch = mockFetch
    
    // Mock document methods
    mockDocument = {
      createElement: vi.fn(),
      body: { appendChild: vi.fn(), removeChild: vi.fn() }
    }
    global.document = mockDocument
  })

  it('should return printLoading, getTemplate and printWithData', () => {
    const { printLoading, getTemplate, printWithData } = usePrint()
    
    expect(printLoading).toBeDefined()
    expect(typeof getTemplate).toBe('function')
    expect(typeof printWithData).toBe('function')
  })

  it('should get template from cache if available', async () => {
    const { getTemplate } = usePrint()
    const templatePath = '/test/template.html'
    const cachedTemplate = '<div>cached template</div>'
    
    // Set cache manually for testing
    ;(global as any).templateCache = { [templatePath]: cachedTemplate }
    
    const result = await getTemplate(templatePath)
    expect(result).toBe(cachedTemplate)
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('should fetch template if not in cache', async () => {
    const { getTemplate } = usePrint()
    const templatePath = '/test/template.html'
    const templateHtml = '<div>test template</div>'
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      text: () => Promise.resolve(templateHtml)
    })
    
    const result = await getTemplate(templatePath)
    expect(result).toBe(templateHtml)
    expect(mockFetch).toHaveBeenCalledWith(templatePath)
  })

  it('should throw error if fetch fails', async () => {
    const { getTemplate } = usePrint()
    const templatePath = '/test/template.html'
    
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404
    })
    
    await expect(getTemplate(templatePath)).rejects.toThrow('HTTP error! status: 404')
  })
})