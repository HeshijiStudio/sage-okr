// =============================================================
// App 入口
// =============================================================

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from './router'
import { useSettingStore } from './stores/setting'
import { maybeSeed } from './utils/seed'
import './styles/main.css'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)

// 在 pinia 安装后再初始化主题（因为 store 需要可用）
const setting = useSettingStore()
setting.init()

// 首次启动播种示例数据
maybeSeed()

app.use(router)
app.mount('#app')
