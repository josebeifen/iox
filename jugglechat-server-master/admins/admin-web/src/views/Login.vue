<template>
  <div class="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center cim-login-body">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-6">
          <div class="card-group d-block d-md-flex row">
            <!-- 左侧横幅 -->
            <div class="cim-login-banner d-none d-md-block col-md-5">
              <div class="cim-login-sologin">
                <div class="title">安全通信</div>
                <div class="grap">
                  <p class="content cicon cicon-book">消息安全加密</p>
                  <p class="content cicon cicon-product">产品轻量易用</p>
                </div>
                <div class="grap">
                  <p class="content cicon cicon-safe">服务可靠稳定</p>
                  <p class="content cicon cicon-rokcet">功能灵活多变</p>
                </div>
              </div>
            </div>

            <!-- 右侧登录表单 -->
            <div class="card col-md-7 p-4 mb-0 cim-login-card">
              <div class="card-body">
                <h1 class="cim-login-title">登录 IM 后台</h1>
                
                <form @submit.prevent="handleLogin">
                  <!-- 账号输入 -->
                  <div class="login-input-group mb-3">
                    <input
                      v-model="form.account"
                      type="text"
                      class="form-control"
                      :class="{ 'is-invalid': accountErrorMsg }"
                      placeholder="账号"
                      required
                      :disabled="isLoading"
                      @input="clearError('account')"
                      autocomplete="username"
                    />
                    <div v-if="accountErrorMsg" class="invalid-feedback feedback">
                      {{ accountErrorMsg }}
                    </div>
                  </div>

                  <!-- 密码输入 -->
                  <div class="login-input-group mb-3">
                    <input
                      v-model="form.password"
                      :type="showPassword ? 'text' : 'password'"
                      class="form-control"
                      :class="{ 'is-invalid': pwdErrorMsg }"
                      placeholder="密码"
                      required
                      :disabled="isLoading"
                      @input="clearError('pwd')"
                      @keydown.enter="handleLogin"
                      autocomplete="current-password"
                    />
                    <div v-if="pwdErrorMsg" class="invalid-feedback feedback">
                      {{ pwdErrorMsg }}
                    </div>
                  </div>

                  <!-- 登录按钮 -->
                  <div class="login-input-group mb-3">
                    <button
                      type="submit"
                      class="btn btn-primary cim-login-button w-100"
                      :disabled="isLoading"
                    >
                      <i v-if="isLoading" class="fas fa-spinner fa-spin me-2"></i>
                      {{ isLoading ? '登录中...' : '登录' }}
                    </button>
                  </div>

                  <!-- 登录错误提示 -->
                  <div v-if="loginErrorMsg" class="invalid-feedback feedback login-feedback">
                    {{ loginErrorMsg }}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAdminStore } from '../stores/adminStore'
import { login } from '../services/authService'

const router = useRouter()
const route = useRoute()
const adminStore = useAdminStore()

// 表单数据
const form = reactive({
  account: '',
  password: ''
})

// 状态
const isLoading = ref(false)
const showPassword = ref(false)
const accountErrorMsg = ref('')
const pwdErrorMsg = ref('')
const loginErrorMsg = ref('')

// 清除错误信息
const clearError = (type: 'account' | 'pwd') => {
  if (type === 'account') {
    accountErrorMsg.value = ''
  } else if (type === 'pwd') {
    pwdErrorMsg.value = ''
  }
  loginErrorMsg.value = ''
}

// 登录处理
const handleLogin = async () => {
  if (isLoading.value) return
  
  // 清除之前的错误信息
  accountErrorMsg.value = ''
  pwdErrorMsg.value = ''
  loginErrorMsg.value = ''
  
  // 表单验证
  if (!form.account.trim()) {
    accountErrorMsg.value = '账号不能为空'
    return
  }
  
  if (!form.password.trim()) {
    pwdErrorMsg.value = '密码不能为空'
    return
  }
  
  isLoading.value = true

  try {
    const response = await login({
      account: form.account,
      password: form.password
    })

    // 保存登录信息
    adminStore.setLoginInfo({
      account: response.account,
      authorization: response.authorization,
      roleType: response.role_type,
      env: response.env,
      isCommercial: response.is_commercial
    })

    // 跳转到首页或之前访问的页面
    const redirect = route.query.redirect as string
    router.push(redirect || '/main/dashboard')
  } catch (error: any) {
    console.error('登录失败:', error)
    loginErrorMsg.value = error.message || '登录失败，请检查账号密码'
  } finally {
    isLoading.value = false
  }
}

// 如果已登录，重定向到首页（使用 onMounted 确保在组件挂载后执行）
onMounted(() => {
  if (adminStore.isLoggedIn) {
    router.replace('/main/dashboard')
  }
})
</script>

<style scoped>
/* 样式已在全局 style.css 中定义 */
</style>

