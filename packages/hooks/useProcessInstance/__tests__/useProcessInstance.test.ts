import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useProcessInstance } from '../src/useProcessInstance'

describe('useProcessInstance', () => {
  let mockMessage: any
  let mockI18n: any
  let mockUserStore: any
  let mockGo: any
  let mockRoute: any
  
  beforeEach(() => {
    // Mock useMessage
    mockMessage = {
      error: vi.fn(),
      success: vi.fn()
    }
    vi.doMock('@/hooks/web/useMessage', () => ({
      useMessage: () => mockMessage
    }))
    
    // Mock useI18n
    mockI18n = {
      t: vi.fn((key) => key)
    }
    vi.doMock('@/hooks/web/useI18n', () => ({
      useI18n: () => mockI18n
    }))
    
    // Mock useUserStore
    mockUserStore = {}
    vi.doMock('@/store/modules/user', () => ({
      useUserStore: () => mockUserStore
    }))
    
    // Mock useGo
    mockGo = vi.fn()
    vi.doMock('@/hooks/web/usePage', () => ({
      useGo: () => mockGo
    }))
    
    // Mock useRoute
    mockRoute = {}
    vi.doMock('vue-router', () => ({
      useRoute: () => mockRoute
    }))
    
    // Mock fetch
    global.fetch = vi.fn()
  })

  it('should return loading and processInstance', () => {
    const { loading, processInstance } = useProcessInstance()
    
    expect(loading).toBeDefined()
    expect(processInstance).toBeDefined()
  })

  it('should get process instance successfully', async () => {
    const mockData = {
      id: 'instance-1',
      name: '测试流程',
      status: 'running'
    }
    
    ;(fetch as any).mockResolvedValueOnce({
      json: () => Promise.resolve({ code: 0, data: mockData })
    })
    
    const { getProcessInstance, processInstance } = useProcessInstance()
    await getProcessInstance('instance-1')
    
    expect(processInstance.value).toEqual(mockData)
    expect(fetch).toHaveBeenCalledWith('/api/process-instance/instance-1')
  })

  it('should handle error when getting process instance', async () => {
    ;(fetch as any).mockResolvedValueOnce({
      json: () => Promise.resolve({ code: 1, message: '获取失败' })
    })
    
    const { getProcessInstance } = useProcessInstance()
    
    await expect(getProcessInstance('instance-1')).rejects.toThrow('获取失败')
    expect(mockMessage.error).toHaveBeenCalledWith('获取失败')
  })

  it('should get process tasks successfully', async () => {
    const mockTasks = [
      { id: 'task-1', name: '审批任务', status: 'pending' }
    ]
    
    ;(fetch as any).mockResolvedValueOnce({
      json: () => Promise.resolve({ code: 0, data: mockTasks })
    })
    
    const { getProcessTasks, processTasks } = useProcessInstance()
    await getProcessTasks('instance-1')
    
    expect(processTasks.value).toEqual(mockTasks)
    expect(fetch).toHaveBeenCalledWith('/api/process-instance/instance-1/tasks')
  })

  it('should start process successfully', async () => {
    const mockResult = { id: 'new-instance-1' }
    
    ;(fetch as any).mockResolvedValueOnce({
      json: () => Promise.resolve({ code: 0, data: mockResult })
    })
    
    const { startProcess } = useProcessInstance()
    const result = await startProcess('process-1', 'business-1', { key: 'value' })
    
    expect(result).toEqual(mockResult)
    expect(mockMessage.success).toHaveBeenCalledWith('流程启动成功')
    expect(fetch).toHaveBeenCalledWith('/api/process-instance/start', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        processDefinitionId: 'process-1',
        businessKey: 'business-1',
        variables: { key: 'value' }
      })
    })
  })

  it('should complete task successfully', async () => {
    const mockResult = { id: 'task-1', status: 'completed' }
    
    ;(fetch as any).mockResolvedValueOnce({
      json: () => Promise.resolve({ code: 0, data: mockResult })
    })
    
    const { completeTask } = useProcessInstance()
    const result = await completeTask('task-1', { key: 'value' }, '审批通过')
    
    expect(result).toEqual(mockResult)
    expect(mockMessage.success).toHaveBeenCalledWith('任务完成成功')
    expect(fetch).toHaveBeenCalledWith('/api/task/task-1/complete', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        variables: { key: 'value' },
        comment: '审批通过'
      })
    })
  })

  it('should get status text correctly', () => {
    const { getStatusText } = useProcessInstance()
    
    expect(getStatusText('running')).toBe('common.processStatus.running')
    expect(getStatusText('completed')).toBe('common.processStatus.completed')
    expect(getStatusText('terminated')).toBe('common.processStatus.terminated')
    expect(getStatusText('unknown')).toBe('unknown')
  })

  it('should get status color correctly', () => {
    const { getStatusColor } = useProcessInstance()
    
    expect(getStatusColor('running')).toBe('warning')
    expect(getStatusColor('completed')).toBe('success')
    expect(getStatusColor('terminated')).toBe('danger')
    expect(getStatusColor('pending')).toBe('info')
    expect(getStatusColor('unknown')).toBe('')
  })

  it('should view process diagram', () => {
    const { viewProcessDiagram } = useProcessInstance()
    
    viewProcessDiagram('instance-1')
    
    expect(mockGo).toHaveBeenCalledWith('/process/diagram/instance-1')
  })

  it('should view process history', () => {
    const { viewProcessHistory } = useProcessInstance()
    
    viewProcessHistory('instance-1')
    
    expect(mockGo).toHaveBeenCalledWith('/process/history/instance-1')
  })
})