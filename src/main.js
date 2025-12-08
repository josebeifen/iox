import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

// 错误处理
window.addEventListener('error', (event) => {
  console.error('全局错误:', event.error)
})

window.addEventListener('unhandledrejection', (event) => {
  console.error('未处理的 Promise 拒绝:', event.reason)
})

try {
  const app = createApp(App)
  app.use(router)
  app.mount('#app')
  console.log('应用已成功挂载')
} catch (error) {
  console.error('应用挂载失败:', error)
  document.getElementById('app').innerHTML = `
    <div style="padding: 20px; color: red;">
      <h1>应用启动失败</h1>
      <pre>${error.message}</pre>
      <pre>${error.stack}</pre>
    </div>
  `
}
