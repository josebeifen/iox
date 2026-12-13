<template>
  <div class="login-wrapper min-vh-100 d-flex flex-row align-items-center position-relative">
    <!-- 背景装饰 -->
    <div class="login-bg-decoration"></div>
    
    <CContainer class="position-relative z-1">
      <CRow class="justify-content-center">
        <CCol :md="11" :lg="10" :xl="9">
          <div class="login-card-wrapper">
            <!-- 左侧登录表单 -->
            <CCard class="login-form-card border-0 shadow-xl">
              <CCardBody class="p-5">
                <!-- Logo 区域 -->
                <div class="text-center mb-5">
                  <div class="login-logo mb-3">
                    <CIcon icon="cil-shield-alt" size="4xl" class="text-primary" />
                  </div>
                  <h1 class="login-title mb-2">欢迎回来</h1>
                  <p class="login-subtitle text-muted">请登录您的账号以继续</p>
                </div>

                <CForm @submit.prevent="handleLogin" class="login-form">
                  <CAlert 
                    v-if="errorMessage" 
                    color="danger" 
                    class="mb-4 login-alert" 
                    dismissible
                  >
                    <CIcon icon="cil-warning" class="me-2" />
                    {{ errorMessage }}
                  </CAlert>

                  <!-- 账号输入 -->
                  <div class="mb-4">
                    <CFormLabel class="form-label-custom fw-semibold mb-2">
                      <CIcon icon="cil-user" class="me-2" />
                      账号
                    </CFormLabel>
                    <CInputGroup class="input-group-custom">
                      <CInputGroupText class="input-icon-wrapper">
                        <CIcon icon="cil-user" class="input-icon" />
                      </CInputGroupText>
                      <CFormInput
                        v-model="form.account"
                        placeholder="请输入您的账号"
                        autocomplete="username"
                        size="lg"
                        required
                        class="input-custom"
                      />
                    </CInputGroup>
                  </div>

                  <!-- 密码输入 -->
                  <div class="mb-4">
                    <CFormLabel class="form-label-custom fw-semibold mb-2">
                      <CIcon icon="cil-lock-locked" class="me-2" />
                      密码
                    </CFormLabel>
                    <CInputGroup class="input-group-custom">
                      <CInputGroupText class="input-icon-wrapper">
                        <CIcon icon="cil-lock-locked" class="input-icon" />
                      </CInputGroupText>
                      <CFormInput
                        v-model="form.password"
                        type="password"
                        placeholder="请输入您的密码"
                        autocomplete="current-password"
                        size="lg"
                        required
                        class="input-custom"
                        @keyup.enter="handleLogin"
                      />
                    </CInputGroup>
                  </div>

                  <!-- 记住我和忘记密码 -->
                  <div class="d-flex justify-content-between align-items-center mb-4">
                    <CFormCheck 
                      type="checkbox" 
                      id="remember" 
                      label="记住我"
                      class="remember-checkbox"
                    />
                    <CButton 
                      color="link" 
                      class="forgot-password-link px-0"
                    >
                      忘记密码?
                    </CButton>
                  </div>

                  <!-- 登录按钮 -->
                  <CButton 
                    color="primary" 
                    class="login-button w-100 py-3 fw-semibold text-white" 
                    type="submit"
                    size="lg"
                    :disabled="loading"
                  > 
                    <CSpinner v-if="loading" size="sm" class="me-2 text-white" />
                    <CIcon v-else icon="cil-account-logout" class="me-2 text-white" />
                    <span class="text-white">{{ loading ? '登录中...' : '立即登录' }}</span>
                  </CButton>
                </CForm>
              </CCardBody>
            </CCard>

            <!-- 右侧品牌展示 -->
            <CCard class="login-brand-card text-white border-0">
              <CCardBody class="d-flex flex-column justify-content-center h-100 p-5">
                <div class="brand-content">
                  <div class="brand-icon-wrapper mb-4">
                    <div class="brand-icon-circle">
                      <CIcon icon="cil-shield-alt" size="4xl" />
                    </div>
                  </div>
                  <h2 class="brand-title fw-bold mb-3">爱国心</h2>
                  <h3 class="brand-subtitle fw-semibold mb-4">管理后台</h3>
                  <p class="brand-description mb-4">
                    安全、高效、专业的企业级<br />
                    即时通讯管理平台
                  </p>
                  <div class="brand-features">
                    <div class="feature-item mb-3">
                      <CIcon icon="cil-check-circle" class="me-2" />
                      <span>企业级安全保障</span>
                    </div>
                    <div class="feature-item mb-3">
                      <CIcon icon="cil-check-circle" class="me-2" />
                      <span>高性能稳定运行</span>
                    </div>
                    <div class="feature-item">
                      <CIcon icon="cil-check-circle" class="me-2" />
                      <span>专业团队支持</span>
                    </div>
                  </div>
                </div>
              </CCardBody>
            </CCard>
          </div>
        </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  CContainer,
  CRow,
  CCol,
  CCardGroup,
  CCard,
  CCardBody,
  CForm,
  CFormInput,
  CFormLabel,
  CFormCheck,
  CInputGroup,
  CInputGroupText,
  CButton,
  CAlert,
  CSpinner,
} from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { useAdminStore } from '@/stores/adminStore'
import { login } from '@/services/authService'

const router = useRouter()
const route = useRoute()
const adminStore = useAdminStore()

const form = ref({
  account: '',
  password: ''
})

const loading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  // 表单验证
  if (!form.value.account || !form.value.password) {
    errorMessage.value = '请输入账号和密码'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    // 调用 service 层的登录方法
    const result = await login({
      account: form.value.account,
      password: form.value.password,
    })

    // 登录成功，保存登录信息
    // 注意：后端返回的字段名是 role_type 和 is_commercial（下划线），需要转换为驼峰命名
    adminStore.setLoginInfo({
      account: result.account,
      authorization: result.authorization,
      roleType: result.role_type,
      env: result.env,
      isCommercial: result.is_commercial || false,
    })

    // 跳转到目标页面或首页
    const redirect = (route.query.redirect as string) || '/dashboard'
    router.push(redirect)
  } catch (error: unknown) {
    console.error('登录错误:', error)
    // 错误处理：axios 拦截器已经处理了错误，这里直接显示错误消息
    if (error instanceof Error) {
      errorMessage.value = error.message || '登录失败，请检查账号密码'
    } else {
      errorMessage.value = '登录失败，请检查网络连接'
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* 主背景 */
.login-wrapper {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  min-height: 100vh;
  overflow: hidden;
  position: relative;
}

/* 背景装饰动画 */
.login-bg-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 20%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
  animation: backgroundMove 20s ease-in-out infinite;
  z-index: 0;
}

@keyframes backgroundMove {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-20px, -20px) scale(1.1);
  }
}

/* 卡片容器 */
.login-card-wrapper {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 0;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  background: white;
}

/* 左侧登录表单卡片 */
.login-form-card {
  background: white;
  border-radius: 0;
}

.login-form-card .card-body {
  max-width: 500px;
  margin: 0 auto;
}

/* Logo 区域 */
.login-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
  animation: logoFloat 3s ease-in-out infinite;
}

@keyframes logoFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.login-logo .icon {
  color: white !important;
}

.login-title {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
}

.login-subtitle {
  font-size: 1rem;
  color: #6c757d;
}

/* 表单样式 */
.form-label-custom {
  color: #495057;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
}

.input-group-custom {
  margin-bottom: 0;
}

.input-icon-wrapper {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
  padding: 0.75rem 1rem;
  border-radius: 12px 0 0 12px;
}

.input-icon {
  font-size: 1.2rem;
}

.input-custom {
  border: 2px solid #e9ecef;
  border-left: none;
  border-radius: 0 12px 12px 0;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.input-custom:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
  outline: none;
}

.input-group-custom:focus-within .input-icon-wrapper {
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
}

/* 记住我复选框 */
.remember-checkbox {
  font-size: 0.9rem;
}

.forgot-password-link {
  color: #667eea !important;
  font-size: 0.9rem;
  text-decoration: none;
  transition: all 0.3s ease;
}

.forgot-password-link:hover {
  color: #764ba2 !important;
  text-decoration: underline;
}

/* 登录按钮 */
.login-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  position: relative;
  overflow: hidden;
  color: white !important;
}

.login-button * {
  color: white !important;
}

.login-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.login-button:hover::before {
  left: 100%;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
}

.login-button:active {
  transform: translateY(0);
}

.login-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* 右侧品牌卡片 */
.login-brand-card {
  background: linear-gradient(135deg, #321fdb 0%, #1f1498 50%, #0d0a5a 100%);
  position: relative;
  overflow: hidden;
}

.login-brand-card::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  animation: brandGlow 8s ease-in-out infinite;
}

@keyframes brandGlow {
  0%, 100% {
    transform: rotate(0deg);
    opacity: 0.3;
  }
  50% {
    transform: rotate(180deg);
    opacity: 0.6;
  }
}

.brand-content {
  position: relative;
  z-index: 1;
}

.brand-icon-wrapper {
  display: flex;
  justify-content: center;
}

.brand-icon-circle {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(255, 255, 255, 0.2);
  animation: iconPulse 2s ease-in-out infinite;
}

@keyframes iconPulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 0 0 20px rgba(255, 255, 255, 0);
  }
}

.brand-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 0.5rem;
}

.brand-subtitle {
  font-size: 1.5rem;
  text-align: center;
  opacity: 0.9;
}

.brand-description {
  font-size: 1rem;
  text-align: center;
  line-height: 1.8;
  opacity: 0.85;
}

.brand-features {
  margin-top: 2rem;
}

.feature-item {
  display: flex;
  align-items: center;
  font-size: 0.95rem;
  opacity: 0.9;
  transition: all 0.3s ease;
}

.feature-item:hover {
  opacity: 1;
  transform: translateX(5px);
}

.feature-item .icon {
  font-size: 1.2rem;
}

/* 响应式设计 */
@media (max-width: 992px) {
  .login-card-wrapper {
    grid-template-columns: 1fr;
  }
  
  .login-brand-card {
    display: none;
  }
  
  .login-form-card .card-body {
    padding: 2rem !important;
  }
}

@media (max-width: 768px) {
  .login-wrapper {
    padding: 1rem;
  }
  
  .login-card-wrapper {
    border-radius: 15px;
  }
  
  .login-title {
    font-size: 1.5rem;
  }
  
  .login-form-card .card-body {
    padding: 1.5rem !important;
  }
}

/* 阴影效果 */
.shadow-xl {
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3) !important;
}

/* 警告框样式 */
.login-alert {
  border-radius: 12px;
  border: none;
}
</style>
