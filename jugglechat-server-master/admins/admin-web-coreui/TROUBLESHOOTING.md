# 错误排查指南

## 常见错误及解决方案

### 1. 浏览器控制台错误

#### 错误：`Cannot find module 'axios'`
**解决方案：**
```bash
npm install axios
```

#### 错误：`Failed to fetch` 或网络错误
**原因：** 后端服务未启动
**解决方案：**
- 确保 Go 后端服务运行在 `http://localhost:8080`
- 检查 `vite.config.mts` 中的代理配置

#### 错误：`Cannot read property 'xxx' of undefined`
**原因：** 数据未正确加载
**解决方案：**
- 检查 API 返回的数据格式
- 添加数据存在性检查

### 2. TypeScript 类型错误

#### 错误：`Property 'value' does not exist on type 'string'`
**解决方案：** 检查变量类型，确保使用正确的类型

#### 错误：`Parameter 'xxx' implicitly has an 'any' type`
**解决方案：** 为参数添加类型注解

### 3. 路由错误

#### 错误：`Cannot GET /xxx`
**原因：** 路由未正确配置
**解决方案：**
- 检查 `src/router/index.ts` 中的路由配置
- 确保路由路径正确

#### 错误：页面空白
**原因：** 组件加载失败
**解决方案：**
- 检查浏览器控制台的错误信息
- 检查组件导入路径是否正确

### 4. 登录相关错误

#### 错误：登录后无法跳转
**检查：**
1. 登录接口返回的数据格式是否正确
2. `adminStore.setLoginInfo()` 是否被正确调用
3. 路由守卫是否正确配置

#### 错误：`401 Unauthorized`
**原因：** Token 无效或过期
**解决方案：**
- 重新登录
- 检查 Token 是否正确保存

### 5. 开发服务器错误

#### 错误：端口被占用
**解决方案：**
```bash
# 查找占用端口的进程
lsof -i :5174

# 杀死进程
kill -9 <PID>
```

#### 错误：依赖安装失败
**解决方案：**
```bash
# 清除缓存重新安装
rm -rf node_modules package-lock.json
npm install
```

## 如何报告错误

请提供以下信息：
1. **错误信息**：浏览器控制台的完整错误信息
2. **错误位置**：哪个页面或组件
3. **操作步骤**：重现错误的步骤
4. **浏览器信息**：浏览器类型和版本
5. **网络请求**：Network 标签页中的请求详情（如果有）

## 检查清单

- [ ] 依赖已安装：`npm install`
- [ ] 开发服务器已启动：`npm run dev`
- [ ] 后端服务已启动：`http://localhost:8080`
- [ ] 浏览器控制台无错误
- [ ] 网络请求正常（Network 标签页）

## 获取帮助

如果问题仍未解决，请：
1. 查看浏览器控制台的完整错误信息
2. 查看 Network 标签页的请求详情
3. 提供错误截图和操作步骤

