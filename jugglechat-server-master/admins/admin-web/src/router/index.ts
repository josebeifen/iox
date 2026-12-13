import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { useAdminStore } from '../stores/adminStore'
import MainLayout from '../layouts/MainLayout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/main',
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/main/dashboard'
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue')
      },
      {
        path: 'users',
        name: 'Users',
        component: () => import('../views/Users.vue')
      },
      {
        path: 'groups',
        name: 'Groups',
        component: () => import('../views/Groups.vue')
      },
      {
        path: 'conversations',
        name: 'Conversations',
        component: () => import('../views/ConversationsList.vue')
      },
      {
        path: 'applications',
        name: 'Applications',
        component: () => import('../views/Applications.vue')
      },
      {
        path: 'applications/create',
        name: 'CreateApplication',
        component: () => import('../views/CreateApplication.vue')
      },
      {
        path: 'applications/:appKey',
        name: 'ApplicationDetail',
        component: () => import('../views/ApplicationDetail.vue'),
        props: true
      }
    ]
  },
  // 兼容旧路径，直接访问 /dashboard 等
  {
    path: '/dashboard',
    redirect: '/main/dashboard'
  },
  {
    path: '/users',
    redirect: '/main/users'
  },
  {
    path: '/groups',
    redirect: '/main/groups'
  },
  {
    path: '/conversations',
    redirect: '/main/conversations'
  },
  {
    path: '/applications',
    redirect: '/main/applications'
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const adminStore = useAdminStore()
  
  // 严格检查登录状态：确保 account 和 authorization 都存在且不为空
  const account = adminStore.account?.value || adminStore.account
  const authorization = adminStore.authorization?.value || adminStore.authorization
  const isLoggedIn = !!(
    account && 
    authorization && 
    account.trim && account.trim() !== '' && 
    authorization.trim && authorization.trim() !== ''
  )
  
  // 如果访问登录页且已登录，跳转到首页
  if (to.path === '/login' && isLoggedIn) {
    next('/main/dashboard')
    return
  }
  
  // 如果访问根路径，根据登录状态跳转
  if (to.path === '/') {
    if (isLoggedIn) {
      next('/main/dashboard')
    } else {
      next('/login')
    }
    return
  }
  
  // 如果访问需要认证的页面但未登录，跳转到登录页
  if (to.meta.requiresAuth && !isLoggedIn) {
    // 清除可能存在的无效 token
    if (account || authorization) {
      adminStore.logout()
    }
    // 保存目标路径，登录后可以跳转回来
    next({
      path: '/login',
      query: { redirect: to.fullPath }
    })
    return
  }
  
  // 其他情况正常导航
  next()
})

export default router

