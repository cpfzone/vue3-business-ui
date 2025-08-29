import type { App } from 'vue'
import BizSearchTable from './SearchTable'
import BizSectionTitle from './SectionTitle'
import BizFilePreviewer from './FilePreviewer'
import BizTableDescriptions from './TableDescriptions'
import BizFilterForm from './FilterForm'
import BizRightToolbar from './RightToolbar'
import BizVisTable from './VisTable'
import * as BizProcessInstance from './ProcessInstance'

// 导出所有组件
export { BizSearchTable, BizSectionTitle, BizFilePreviewer, BizTableDescriptions, BizFilterForm, BizRightToolbar, BizVisTable, BizProcessInstance }

// 导出类型
export type * from './SearchTable/src/types'
export type * from './SectionTitle/src/types'
export type * from './FilterForm/src/types'
export type * from './RightToolbar/src/types'
export type * from './VisTable/src/types'

// 全量注册插件
const install = (app: App) => {
  app.component('BizSearchTable', BizSearchTable)
  app.component('BizSectionTitle', BizSectionTitle)
  app.component('BizFilePreviewer', BizFilePreviewer)
  app.component('BizTableDescriptions', BizTableDescriptions)
  app.component('BizFilterForm', BizFilterForm)
  app.component('BizRightToolbar', BizRightToolbar)
  app.component('BizVisTable', BizVisTable)
  app.component('BizProcessInstanceOperationButton', BizProcessInstance.ProcessInstanceOperationButton)
  app.component('BizProcessInstanceTimeline', BizProcessInstance.ProcessInstanceTimeline)
  app.component('BizSignDialog', BizProcessInstance.SignDialog)
}

// 默认导出插件
export default {
  install
}