import DefaultTheme from 'vitepress/theme'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'virtual:uno.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import SearchTable from '../../../packages/components/SearchTable/src/SearchTable.vue'
import SectionTitle from '../../../packages/components/SectionTitle/src/SectionTitle.vue'
import FilePreviewer from '../../../packages/components/FilePreviewer/src/FilePreviewer.vue'
import TableDescriptions from '../../../packages/components/TableDescriptions/src/TableDescriptions.vue'
import ProcessInstanceOperationButton from '../../../packages/components/ProcessInstance/src/ProcessInstanceOperationButton.vue'
import ProcessInstanceTimeline from '../../../packages/components/ProcessInstance/src/ProcessInstanceTimeline.vue'
import SignDialog from '../../../packages/components/ProcessInstance/src/SignDialog.vue'

export default {
  ...DefaultTheme,
  enhanceApp({ app }) {
    app.use(ElementPlus)
    for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
      app.component(key, component)
    }
    app.component('SearchTable', SearchTable)
    app.component('SectionTitle', SectionTitle)
    app.component('FilePreviewer', FilePreviewer)
    app.component('TableDescriptions', TableDescriptions)
    app.component('ProcessInstanceOperationButton', ProcessInstanceOperationButton)
    app.component('ProcessInstanceTimeline', ProcessInstanceTimeline)
    app.component('SignDialog', SignDialog)
  }
}