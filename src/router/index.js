// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router'

// 顶层页面
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import ForgotPassword from '@/views/ForgotPassword.vue'
import MainLayout from '@/views/MainLayout.vue'

// 底部 tab 对应页面
import Profile from '@/views/Profile.vue'
import Team from '@/views/Team.vue'
import CheckIn from '@/views/CheckIn.vue'
import RedPacket from '@/views/RedPacket.vue'
import Transfer from '@/views/Transfer.vue'

// 个人中心子页面
import UserInfoSub from '@/views/UserInfoSub.vue'
import InviteFriendSub from '@/views/InviteFriendSub.vue'
import BeanExchangeSub from '@/views/BeanExchangeSub.vue'
import BillDetailSub from '@/views/BillDetailSub.vue'
import WithdrawSub from '@/views/WithdrawSub.vue'
import BankCardManageSub from '@/views/BankCardManageSub.vue'
import SetTradePasswordSub from '@/views/SetTradePasswordSub.vue'
import RealNameAuthSub from '@/views/RealNameAuthSub.vue'

// 聊天相关
import Conversations from '@/views/Conversations.vue'
import ChatDetail from '@/views/ChatDetail.vue'
import Contacts from '@/views/Contacts.vue'
import GroupManage from '@/views/GroupManage.vue'

// 其他
import PaymentPassword from '@/views/PaymentPassword.vue'

// 团队签到页面
import TeamSignin from '@/pages/team/signin.vue'

const routes = [
  // 默认重定向
  { path: '/', redirect: '/login' },

  // 登录注册
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  { path: '/forgot-password', name: 'ForgotPassword', component: ForgotPassword },

  // 主页框架 + 底部 Tab
  {
    path: '/main',
    component: MainLayout,
    children: [
      { path: '', redirect: '/main/conversations' }, // 默认进对话列表
      { path: 'conversations', name: 'Conversations', component: Conversations, meta: { showBottomNav: true, bottomNavIndex: 0 } },
      { path: 'contacts', name: 'Contacts', component: Contacts, meta: { showBottomNav: true, bottomNavIndex: 1 } },
      { path: 'team', name: 'Team', component: Team, meta: { showBottomNav: true, bottomNavIndex: 2 } },
      { path: 'profile', name: 'Profile', component: Profile, meta: { showBottomNav: true, bottomNavIndex: 3 } },
      { path: 'checkin', name: 'CheckIn', component: CheckIn },
      { path: 'transfer', name: 'Transfer', component: Transfer },
    ],
  },

  // 个人中心（二级页面，统一用 /profile/...）
  { path: '/profile/user-info', name: 'UserInfoSub', component: UserInfoSub },
  { path: '/profile/invite-friend', name: 'InviteFriendSub', component: InviteFriendSub },
  { path: '/profile/bean-exchange', name: 'BeanExchangeSub', component: BeanExchangeSub },
  { path: '/profile/bill-detail', name: 'BillDetailSub', component: BillDetailSub },
  { path: '/profile/withdraw', name: 'WithdrawSub', component: WithdrawSub },
  { path: '/profile/bank-card', name: 'BankCardManageSub', component: BankCardManageSub },
  { path: '/profile/set-trade-password', name: 'SetTradePasswordSub', component: SetTradePasswordSub },
  { path: '/profile/real-name-auth', name: 'RealNameAuthSub', component: RealNameAuthSub },

  // 聊天相关（独立页面，不在底部导航中）
  { path: '/chat/:conversationId', name: 'ChatDetail', component: ChatDetail, props: true },
  { path: '/group-manage', name: 'GroupManage', component: GroupManage },

  // 其他
  { path: '/payment-password', name: 'PaymentPassword', component: PaymentPassword },

  // 团队签到页面
  { path: '/pages/team/signin', name: 'TeamSignin', component: TeamSignin },

  // 兜底
  { path: '/:pathMatch(.*)*', redirect: '/login' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由守卫
router.beforeEach((to, from, next) => {
  console.log('[Router] 导航:', { from: from.path, to: to.path, name: to.name })
  
  const userId = localStorage.getItem('juggleim_user_id')
  const token = localStorage.getItem('juggleim_token')
  const isLoggedIn = !!(userId && token)

  // 如果访问根路径，根据登录状态重定向
  if (to.path === '/') {
    if (isLoggedIn) {
      next({ name: 'Conversations' })
    } else {
      next({ name: 'Login' })
    }
    return
  }

  // 定义不需要登录的页面
  const publicPages = ['/login', '/register', '/forgot-password']
  const isPublicPage = publicPages.includes(to.path)

  // 如果访问需要认证的页面但未登录，重定向到登录页
  if (!isPublicPage && !isLoggedIn) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } 
  // 如果已登录但访问登录页，重定向到首页
  else if (to.name === 'Login' && isLoggedIn) {
    next({ name: 'Conversations' })
  } 
  // 其他情况正常导航
  else {
    next()
  }
})

router.onError((error) => {
  console.error('[Router] 路由错误:', error)
})

console.log('[Router] 路由已初始化，共', routes.length, '个路由')

export default router

