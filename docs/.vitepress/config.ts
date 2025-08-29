import { defineConfig } from 'vitepress'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  title: 'DeepCloud Business UI',
  description: '基于 Vue3 + ElementPlus 的业务组件库',
  vite: {
    plugins: [
      // @ts-ignore
      UnoCSS()
    ]
  },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '组件', link: '/components/search-table' },
      { text: 'Hooks', link: '/hooks/' }
    ],

    sidebar: {
      '/components/': [
        {
          text: '组件',
          items: [
            { text: 'SearchTable 搜索表格', link: '/components/search-table' },
            { text: 'SectionTitle 区块标题', link: '/components/section-title' },
            { text: 'FilePreviewer 文件预览器', link: '/components/file-previewer' },
            { text: 'TableDescriptions 表格描述', link: '/components/table-descriptions' },
            { text: 'ProcessInstance 流程实例', link: '/components/process-instance' },
            { text: 'FilterForm 过滤表单', link: '/components/filter-form' },
            { text: 'RightToolbar 右侧工具栏', link: '/components/right-toolbar' },
            { text: 'VisTable 虚拟滚动表格', link: '/components/vis-table' },
          ]
        }
      ],
      '/hooks/': [
        {
          text: 'Hooks',
          items: [
            { text: '概览', link: '/hooks/' },
            { text: 'usePrint 打印功能', link: '/hooks/usePrint' },
            { text: 'useExcelExport Excel导出', link: '/hooks/useExcelExport' },
            { text: 'useProcessInstance 流程实例管理', link: '/hooks/useProcessInstance' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-username/deepcloud-business-ui' }
    ]
  }
})