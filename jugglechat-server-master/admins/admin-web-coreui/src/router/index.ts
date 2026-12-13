import { h, resolveComponent } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'

import i18next from '@/i18n'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useAdminStore } from '@/stores/adminStore'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const routes: any = [
  {
    path: '/',
    redirect: '/pages/login'
  },
  {
    path: '/pages/login',
    name: 'Login',
    meta: { requiresAuth: false },
    component: () => import('@/views/pages/Login.vue'),
  },
  {
    path: '/main',
    name: () => i18next.t('home'),
    component: DefaultLayout,
    meta: { requiresAuth: true },
    redirect: '/dashboard',
    children: [
      {
        path: '/dashboard',
        name: 'Dashboard',
        meta: { requiresAuth: true },
        component: () =>
          import(/* webpackChunkName: "dashboard" */ '@/views/dashboard/Dashboard.vue'),
      },
      {
        path: '/admin/users',
        name: 'Users',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/Users.vue'),
      },
      {
        path: '/admin/users/:id',
        name: 'UserDetail',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/UserDetail.vue'),
      },
      {
        path: '/admin/users/:id/wallets',
        name: 'UserWallets',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/UserWallets.vue'),
      },
      {
        path: '/admin/finance-review',
        name: 'FinanceReview',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/FinanceReview.vue'),
      },
      {
        path: '/admin/kyc-review',
        name: 'KycReview',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/KycReview.vue'),
      },
      {
        path: '/admin/checkin',
        name: 'Checkin',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/Checkin.vue'),
      },
      {
        path: '/admin/team',
        name: 'Team',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/Team.vue'),
      },
      {
        path: '/admin/bill',
        name: 'Bill',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/Bill.vue'),
      },
      {
        path: '/admin/settings',
        name: 'Settings',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/Settings.vue'),
      },
      {
        path: '/admin/admins',
        name: 'Admins',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/Admins.vue'),
      },
      {
        path: '/admin/reports',
        name: 'Reports',
        meta: { requiresAuth: true },
        component: () => import('@/views/admin/Reports.vue'),
      },
      {
        path: '/theme',
        name: () => i18next.t('theme'),
        redirect: '/theme/typography',
      },
      {
        path: '/theme/colors',
        name: () => i18next.t('colors'),
        component: () => import('@/views/theme/Colors.vue'),
      },
      {
        path: '/theme/typography',
        name: () => i18next.t('typography'),
        component: () => import('@/views/theme/Typography.vue'),
      },
      {
        path: '/base',
        name: () => i18next.t('base'),
        component: {
          render() {
            return h(resolveComponent('router-view'))
          },
        },
        redirect: '/base/breadcrumbs',
        children: [
          {
            path: '/base/accordion',
            name: 'Accordion',
            component: () => import('@/views/base/Accordion.vue'),
          },
          {
            path: '/base/breadcrumbs',
            name: 'Breadcrumbs',
            component: () => import('@/views/base/Breadcrumbs.vue'),
          },
          {
            path: '/base/calendar',
            name: 'Calendar',
            component: () => import('@/views/base/Calendar.vue'),
          },
          {
            path: '/base/cards',
            name: 'Cards',
            component: () => import('@/views/base/Cards.vue'),
          },
          {
            path: '/base/carousels',
            name: 'Carousels',
            component: () => import('@/views/base/Carousels.vue'),
          },
          {
            path: '/base/collapses',
            name: 'Collapses',
            component: () => import('@/views/base/Collapses.vue'),
          },
          {
            path: '/base/list-groups',
            name: 'List Groups',
            component: () => import('@/views/base/ListGroups.vue'),
          },
          {
            path: '/base/navs',
            name: 'Navs',
            component: () => import('@/views/base/Navs.vue'),
          },
          {
            path: '/base/paginations',
            name: 'Paginations',
            component: () => import('@/views/base/Paginations.vue'),
          },
          {
            path: '/base/placeholders',
            name: 'Placeholders',
            component: () => import('@/views/base/Placeholders.vue'),
          },
          {
            path: '/base/popovers',
            name: 'Popovers',
            component: () => import('@/views/base/Popovers.vue'),
          },
          {
            path: '/base/progress',
            name: 'Progress',
            component: () => import('@/views/base/Progress.vue'),
          },
          {
            path: '/base/spinners',
            name: 'Spinners',
            component: () => import('@/views/base/Spinners.vue'),
          },
          {
            path: '/base/tables',
            name: 'Tables',
            component: () => import('@/views/base/Tables.vue'),
          },
          {
            path: '/base/tabs',
            name: 'Tabs',
            component: () => import('@/views/base/Tabs.vue'),
          },
          {
            path: '/base/tooltips',
            name: 'Tooltips',
            component: () => import('@/views/base/Tooltips.vue'),
          },
          {
            path: '/base/virtual-scroller',
            name: 'VirtualScroller',
            component: () => import('@/views/base/VirtualScroller.vue'),
          },
        ],
      },
      {
        path: '/buttons',
        name: () => i18next.t('buttons'),
        component: {
          render() {
            return h(resolveComponent('router-view'))
          },
        },
        redirect: '/buttons/standard-buttons',
        children: [
          {
            path: '/buttons/standard-buttons',
            name: 'Button Component',
            component: () => import('@/views/buttons/Buttons.vue'),
          },
          {
            path: '/buttons/dropdowns',
            name: 'Dropdowns',
            component: () => import('@/views/buttons/Dropdowns.vue'),
          },
          {
            path: '/buttons/button-groups',
            name: 'Button Groups',
            component: () => import('@/views/buttons/ButtonGroups.vue'),
          },
          {
            path: '/buttons/loading-buttons',
            name: 'Loading Buttons',
            component: () => import('@/views/buttons/LoadingButtons.vue'),
          },
        ],
      },
      {
        path: '/forms',
        name: () => i18next.t('forms'),
        component: {
          render() {
            return h(resolveComponent('router-view'))
          },
        },
        redirect: '/forms/form-control',
        children: [
          {
            path: '/forms/autocomplete',
            name: 'Autocomplete',
            component: () => import('@/views/forms/Autocomplete.vue'),
          },
          {
            path: '/forms/checks-radios',
            name: 'Checks & Radios',
            component: () => import('@/views/forms/ChecksRadios.vue'),
          },
          {
            path: '/forms/date-picker',
            name: 'Date Picker',
            component: () => import('@/views/forms/DatePicker.vue'),
          },
          {
            path: '/forms/date-range-picker',
            name: 'Date Range Picker',
            component: () => import('@/views/forms/DateRangePicker.vue'),
          },
          {
            path: '/forms/floating-labels',
            name: 'Floating Labels',
            component: () => import('@/views/forms/FloatingLabels.vue'),
          },
          {
            path: '/forms/form-control',
            name: 'Form Control',
            component: () => import('@/views/forms/FormControl.vue'),
          },
          {
            path: '/forms/input-group',
            name: 'Input Group',
            component: () => import('@/views/forms/InputGroup.vue'),
          },
          {
            path: '/forms/layout',
            name: 'Layout',
            component: () => import('@/views/forms/Layout.vue'),
          },
          {
            path: '/forms/multi-select',
            name: 'Multi Select',
            component: () => import('@/views/forms/MultiSelect.vue'),
          },
          {
            path: '/forms/password-input',
            name: 'Password Input',
            component: () => import('@/views/forms/PasswordInput.vue'),
          },
          {
            path: '/forms/range',
            name: 'Range',
            component: () => import('@/views/forms/Range.vue'),
          },
          {
            path: '/forms/range-slider',
            name: 'Range Slider',
            component: () => import('@/views/forms/RangeSlider.vue'),
          },
          {
            path: '/forms/rating',
            name: 'Rating',
            component: () => import('@/views/forms/Rating.vue'),
          },
          {
            path: '/forms/select',
            name: 'Select',
            component: () => import('@/views/forms/Select.vue'),
          },
          {
            path: '/forms/stepper',
            name: 'Stepper',
            component: () => import('@/views/forms/stepper/Stepper.vue'),
          },
          {
            path: '/forms/time-picker',
            name: 'Time Picker',
            component: () => import('@/views/forms/TimePicker.vue'),
          },
          {
            path: '/forms/validation',
            name: 'Validation',
            component: () => import('@/views/forms/Validation.vue'),
          },
        ],
      },
      {
        path: '/charts',
        name: () => i18next.t('charts'),
        component: () => import('@/views/charts/Charts.vue'),
      },
      {
        path: '/icons',
        name: () => i18next.t('icons'),
        component: {
          render() {
            return h(resolveComponent('router-view'))
          },
        },
        redirect: '/icons/coreui-icons',
        children: [
          {
            path: '/icons/coreui-icons',
            name: 'CoreUI Icons',
            component: () => import('@/views/icons/CoreUIIcons.vue'),
          },
          {
            path: '/icons/brands',
            name: 'Brands',
            component: () => import('@/views/icons/Brands.vue'),
          },
          {
            path: '/icons/flags',
            name: 'Flags',
            component: () => import('@/views/icons/Flags.vue'),
          },
        ],
      },
      {
        path: '/notifications',
        name: () => i18next.t('notifications'),
        component: {
          render() {
            return h(resolveComponent('router-view'))
          },
        },
        redirect: '/notifications/alerts',
        children: [
          {
            path: '/notifications/alerts',
            name: 'Alerts',
            component: () => import('@/views/notifications/Alerts.vue'),
          },
          {
            path: '/notifications/badges',
            name: 'Badges',
            component: () => import('@/views/notifications/Badges.vue'),
          },
          {
            path: '/notifications/modals',
            name: 'Modals',
            component: () => import('@/views/notifications/Modals.vue'),
          },
          {
            path: '/notifications/toasts',
            name: 'Toasts',
            component: () => import('@/views/notifications/Toasts.vue'),
          },
        ],
      },
      {
        path: '/widgets',
        name: () => i18next.t('widgets'),
        component: () => import('@/views/widgets/Widgets.vue'),
      },
      {
        path: '/smart-table',
        name: 'Smart Table',
        component: () => import('@/views/smart-table/SmartTable.vue'),
      },
      {
        path: '/full-calendar',
        name: 'FullCalendar',
        component: () => import('@/views/plugins/FullCalendar.vue'),
      },
      {
        path: 'apps',
        name: () => i18next.t('apps'),
        redirect: '/apps/invoicing/invoice',
        component: {
          render() {
            return h(resolveComponent('router-view'))
          },
        },
        children: [
          {
            path: 'invoicing',
            redirect: '/apps/invoicing/invoice',
            name: 'Invoicing',
            component: {
              render() {
                return h(resolveComponent('router-view'))
              },
            },
            children: [
              {
                path: 'invoice',
                name: 'Invoice',
                component: () => import('@/views/apps/invoicing/Invoice.vue'),
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '/pages',
    redirect: '/pages/404',
    name: 'Pages',
    component: {
      render() {
        return h(resolveComponent('router-view'))
      },
    },
    children: [
      {
        path: '404',
        name: 'Page404',
        component: () => import('@/views/pages/Page404.vue'),
      },
      {
        path: '500',
        name: 'Page500',
        component: () => import('@/views/pages/Page500.vue'),
      },
      {
        path: 'login',
        name: 'Login',
        component: () => import('@/views/pages/Login.vue'),
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('@/views/pages/Register.vue'),
      },
    ],
  },
  {
    path: '/apps/email',
    redirect: '/apps/email/inbox',
    name: 'Email',
    component: () => import('@/views/apps/email/EmailApp.vue'),
    children: [
      {
        path: 'compose',
        name: 'Compose',
        component: () => import('@/views/apps/email/Compose.vue'),
      },
      {
        path: 'inbox',
        name: 'Inbox',
        component: () => import('@/views/apps/email/Inbox.vue'),
      },
      {
        path: 'message',
        name: 'Message',
        component: () => import('@/views/apps/email/Message.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    // always scroll to top
    return { top: 0 }
  },
})

// 路由守卫
router.beforeEach((to, _from, next) => {
  const adminStore = useAdminStore()
  
  // 如果访问登录页且已登录，跳转到首页
  if (to.path === '/pages/login' && adminStore.isLoggedIn) {
    next('/dashboard')
    return
  }
  
  // 如果访问根路径，根据登录状态跳转
  if (to.path === '/') {
    if (adminStore.isLoggedIn) {
      next('/dashboard')
    } else {
      next('/pages/login')
    }
    return
  }
  
  // 如果访问需要认证的页面但未登录，跳转到登录页
  if (to.meta.requiresAuth && !adminStore.isLoggedIn) {
    // 保存目标路径，登录后可以跳转回来
    next({
      path: '/pages/login',
      query: { redirect: to.fullPath }
    })
    return
  }
  
  // 其他情况正常导航
  next()
})

export default router
