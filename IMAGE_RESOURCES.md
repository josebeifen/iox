# 图片资源整理说明

## 📁 图片存放位置

所有图片资源已复制到 `public/` 目录，这是 Vite 项目的静态资源目录。

## 📋 已复制的图片文件

```
public/
├── beijing-denglu-bai.jpg          # 登录页面背景
├── beijing-denglu-bai1242.jpg      # 登录页面背景（适配）
├── beijing-denglu3-bai.jpg         # 登录页面背景（变体）
├── beijing-zhaohuimima-bai.jpg     # 找回密码页面背景
├── beijing-zhuce-bai.jpg           # 注册页面背景
├── default-avatar.png              # 默认头像（从 xin.png 复制）
├── guojiabao.jpg                   # 国家公告图片（Team.vue）
├── image.png                       # 通用图片
├── kaiping-1.jpg                   # 开屏图片1
├── kaiping-2.jpg                   # 开屏图片2
├── kaiping.jpg                     # 开屏图片
├── kaiping.png                     # 开屏图片（PNG）
├── kaiping2.jpg                    # 开屏图片（变体）
├── xianbao.jpg                     # 线报图片（Team.vue）
├── xiangbao.png                    # 相报图片
└── xin.png                         # Logo/心形图标
```

## 🔗 在 Vue 组件中引用图片

### 1. 使用 `<img>` 标签

```vue
<!-- 正确 ✅ -->
<img src="/xin.png" alt="logo" />

<!-- 错误 ❌ -->
<img src="./public/xin.png" />
<img src="@/assets/xin.png" />
```

### 2. 使用 CSS 背景图片

```vue
<!-- 在 Tailwind 类中 -->
<div class="bg-[url('/beijing-denglu-bai.jpg')] bg-cover"></div>

<!-- 在 style 绑定中 -->
<div :style="{ backgroundImage: 'url(/beijing-denglu-bai.jpg)' }"></div>
```

### 3. 在 JavaScript 中引用

```javascript
// 在 ref 中
const avatar = ref('/default-avatar.png')

// 在数组/对象中
const splashImages = ref(['/kaiping.jpg', '/kaiping2.jpg'])
```

## ✅ 已更新的组件

以下组件中的图片路径已更新为本地路径：

1. **Login.vue**
   - 背景图片: `/beijing-denglu-bai.jpg`
   - Logo: `/xin.png`
   - 开屏图片: `/kaiping.jpg`, `/kaiping2.jpg`

2. **Register.vue**
   - 背景图片: `/beijing-zhuce-bai.jpg`
   - Logo: `/xin.png`

3. **ForgotPassword.vue**
   - 背景图片: `/beijing-zhaohuimima-bai.jpg`
   - Logo: `/xin.png`

4. **Team.vue**
   - 线报图片: `/xianbao.jpg`
   - 国家公告图片: `/guojiabao.jpg`

5. **所有组件中的头像**
   - 默认头像: `/default-avatar.png`
   - 所有外部头像占位符（pravatar.cc）已替换为本地默认头像

## 🎯 使用原则

1. **静态资源路径**: `public/` 目录下的文件可以直接通过 `/文件名` 访问
2. **不需要 import**: 不需要使用 `import` 或 `require`，直接使用路径字符串即可
3. **路径前缀**: 所有图片路径必须以 `/` 开头（相对于网站根目录）
4. **动态路径**: 如果需要动态切换图片，使用变量绑定：
   ```vue
   <img :src="imageUrl" />
   <!-- imageUrl = '/xin.png' -->
   ```

## 📝 注意事项

- ✅ 所有图片已从 `design-static/` 复制到 `public/`
- ✅ 所有外部图片 URL（pravatar.cc, unsplash.com, miqu69.com）已替换为本地路径
- ✅ 创建了默认头像文件 `/default-avatar.png` 用于占位
- ✅ 所有背景图片路径已正确更新（添加 `/` 前缀）

## 🔍 验证

访问项目后，检查浏览器 DevTools → Network，确认所有图片资源都能正常加载（状态码 200）。


