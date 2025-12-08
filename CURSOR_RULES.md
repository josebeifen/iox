项目前端规则（Cursor 必须遵守）

【框架】
	•	本项目使用 Vue3 + Vite。
	•	所有页面必须用 .vue 单文件组件 + <script setup>。

【样式规范】
	•	样式 全部使用 Tailwind CSS 工具类。
	•	不允许写 <style> 标签里的自定义 CSS。
	•	不允许使用 cdn.tailwindcss.com。
	•	不允许修改已经写好的 Tailwind class（除非必须调整）。

【静态页面迁移要求】
	•	所有静态 HTML 位于 /Users/aiax/Downloads/aiguoxin/*.html。
	•	请保持页面的布局、颜色、样式 一比一还原。
	•	HTML 中的 <script> <style> 全部删除，用 Vue + Tailwind 重写逻辑。

【IM 功能要求】
	•	项目使用 juggleim 作为 IM SDK。
	•	需要实现功能：
	•	登录、注册
	•	消息收发
	•	群聊消息
	•	会话列表
	•	未读消息数
	•	头像、昵称、状态
	•	红包/转账 等 UI 页面由静态 HTML 迁移
	•	Vue 组件中必须使用：
	•	onMounted 初始化 SDK
	•	ref 管理消息数据
	•	WebSocket 事件绑定

【文件放置规范】
	•	页面：src/views/*.vue
	•	组件：src/components/*.vue
	•	路由：src/router/index.js
	•	IM SDK 封装：src/services/im.js