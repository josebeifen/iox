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

  // 兜底
  { path: '/:pathMatch(.*)*', redirect: '/login' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由调试
router.beforeEach((to, from, next) => {
  console.log('[Router] 导航:', { from: from.path, to: to.path, name: to.name })
  next()
})

router.onError((error) => {
  console.error('[Router] 路由错误:', error)
})

console.log('[Router] 路由已初始化，共', routes.length, '个路由')

export default router

