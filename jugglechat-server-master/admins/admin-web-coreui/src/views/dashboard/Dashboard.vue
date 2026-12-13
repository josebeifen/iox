<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { CChart, CChartPie } from '@coreui/vue-chartjs'
import { getStyle } from '@coreui/utils'
import { useRouter } from 'vue-router'
import CIcon from '@coreui/icons-vue'

const router = useRouter()

// 图表引用
const userGrowthChartRef = ref()
const transactionChartRef = ref()
const checkinChartRef = ref()
const teamPieChartRef = ref()

// Widget 图表引用
const widgetChartRefs = {
  totalUsers: ref(),
  todayNewUsers: ref(),
  todayActiveUsers: ref(),
  totalTransaction: ref(),
  todayTransaction: ref(),
  pendingWithdraw: ref(),
  pendingKyc: ref(),
}

// 时间范围选择（7天/30天）
const userGrowthPeriod = ref<'7days' | '30days'>('7days')
const transactionPeriod = ref<'7days' | '30days'>('7days')

// 统计数据（模拟数据，后续替换为API调用）
const stats = ref({
  totalUsers: 12580,
  todayNewUsers: 156,
  todayActiveUsers: 2340,
  totalTransactionAmount: 1256800.50,
  todayTransactionAmount: 45600.00,
  pendingWithdrawCount: 23,
  pendingKycCount: 18,
})

// 用户增长数据
const userGrowthData = computed(() => {
  if (userGrowthPeriod.value === '7days') {
    return {
      labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      data: [120, 145, 132, 168, 156, 189, 156],
    }
  } else {
    return {
      labels: Array.from({ length: 30 }, (_, i) => `${i + 1}日`),
      data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 200) + 100),
    }
  }
})

// 交易金额数据
const transactionData = computed(() => {
  if (transactionPeriod.value === '7days') {
    return {
      labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      data: [45000, 52000, 48000, 56000, 51000, 49000, 45600],
    }
  } else {
    return {
      labels: Array.from({ length: 30 }, (_, i) => `${i + 1}日`),
      data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 60000) + 40000),
    }
  }
})

// 签到数据
const checkinData = computed(() => {
  return {
    labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    data: [2100, 2250, 2180, 2340, 2280, 2150, 2340],
  }
})

// 团队层级分布数据
const teamDistributionData = computed(() => {
  return {
    labels: ['1级团队', '2级团队', '3级团队'],
    data: [4560, 3200, 1820],
    backgroundColor: [
      getStyle('--cui-primary'),
      getStyle('--cui-info'),
      getStyle('--cui-success'),
    ],
  }
})

// Widget 图表数据
const widgetChartData = {
  totalUsers: [68, 59, 84, 84, 51, 55, 40, 65, 70, 75, 80, 85],
  todayNewUsers: [12, 15, 18, 14, 16, 19, 15, 20, 18, 16, 19, 20],
  todayActiveUsers: [2100, 2150, 2200, 2180, 2250, 2300, 2340, 2280, 2320, 2300, 2350, 2340],
  totalTransaction: [45000, 48000, 52000, 50000, 55000, 53000, 56000, 54000, 58000, 56000, 60000, 62000],
  todayTransaction: [42000, 44000, 45000, 46000, 48000, 47000, 45600, 45000, 46000, 47000, 48000, 49000],
  pendingWithdraw: [20, 22, 21, 23, 22, 24, 23, 22, 24, 23, 25, 23],
  pendingKyc: [15, 16, 17, 18, 17, 19, 18, 17, 19, 18, 20, 18],
}

// 待处理事项
const pendingTasks = ref([
  { id: 1, type: 'withdraw', title: '待审核提现', count: 23, route: '/admin/finance-review', color: 'warning', icon: 'cil-bank' },
  { id: 2, type: 'kyc', title: '待审核实名认证', count: 18, route: '/admin/kyc-review', color: 'info', icon: 'cil-shield-alt' },
])

// 最新操作日志
const recentLogs = ref([
  { id: 1, admin: '管理员A', action: '审核通过提现申请', target: '用户ID: 12345', time: '2分钟前', icon: 'cil-check-circle', color: 'success' },
  { id: 2, admin: '管理员B', action: '通过实名认证', target: '用户ID: 12346', time: '15分钟前', icon: 'cil-check-circle', color: 'success' },
  { id: 3, admin: '管理员A', action: '禁用用户账户', target: '用户ID: 12347', time: '1小时前', icon: 'cil-ban', color: 'danger' },
  { id: 4, admin: '管理员C', action: '修改系统参数', target: '签到奖励金额', time: '2小时前', icon: 'cil-settings', color: 'info' },
  { id: 5, admin: '管理员B', action: '审核拒绝提现', target: '用户ID: 12348', time: '3小时前', icon: 'cil-x-circle', color: 'warning' },
])

// 格式化金额
const formatAmount = (amount: number) => {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 2,
  }).format(amount)
}

// 格式化数字
const formatNumber = (num: number) => {
  return new Intl.NumberFormat('zh-CN').format(num)
}

// 生成 Widget 图表配置
const getWidgetChartOptions = () => ({
  plugins: {
    legend: {
      display: false,
    },
  },
  maintainAspectRatio: false,
  scales: {
    x: {
      border: {
        display: false,
      },
      grid: {
        display: false,
      },
      ticks: {
        display: false,
      },
    },
    y: {
      display: false,
      grid: {
        display: false,
      },
      ticks: {
        display: false,
      },
    },
  },
  elements: {
    line: {
      borderWidth: 1,
      tension: 0.4,
    },
    point: {
      radius: 0,
      hitRadius: 10,
      hoverRadius: 4,
    },
  },
})

onMounted(() => {
  // 监听主题切换
  document.documentElement.addEventListener('ColorSchemeChange', () => {
    updateChartColors()
  })
  
  // 初始化图表颜色
  updateChartColors()
})

const updateChartColors = () => {
  // 更新图表颜色以适应主题
  const charts = [
    userGrowthChartRef.value,
    transactionChartRef.value,
    checkinChartRef.value,
  ]
  
  charts.forEach((chart) => {
    if (chart) {
      chart.chart.options.scales.x.grid.color = getStyle('--cui-border-color-translucent')
      chart.chart.options.scales.x.ticks.color = getStyle('--cui-body-color')
      chart.chart.options.scales.y.grid.color = getStyle('--cui-border-color-translucent')
      chart.chart.options.scales.y.ticks.color = getStyle('--cui-body-color')
      chart.chart.update()
    }
  })
}
</script>

<template>
  <div>
    <!-- 数据统计卡片 - 使用 CWidgetStatsA -->
    <CRow :xs="{ gutter: 4 }" class="mb-4">
      <CCol :sm="6" :xl="4" :xxl="3">
        <CWidgetStatsA color="primary-gradient" class="mb-3">
          <template #value>
            {{ formatNumber(stats.totalUsers) }}
            <span class="fs-6 fw-normal text-white-50"> 用户</span>
          </template>
          <template #title>总用户数</template>
          <template #chart>
            <CChart
              type="line"
              class="mt-3 mx-3"
              style="height: 70px"
              :ref="(el) => widgetChartRefs.totalUsers = el"
              :data="{
                labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                datasets: [
                  {
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255,255,255,.55)',
                    pointBackgroundColor: getStyle('--cui-primary'),
                    data: widgetChartData.totalUsers,
                  },
                ],
              }"
              :options="getWidgetChartOptions()"
            />
          </template>
        </CWidgetStatsA>
                </CCol>

      <CCol :sm="6" :xl="4" :xxl="3">
        <CWidgetStatsA color="success-gradient" class="mb-3">
          <template #value>
            {{ formatNumber(stats.todayNewUsers) }}
            <span class="fs-6 fw-normal text-white-50"> 人</span>
          </template>
          <template #title>今日新增用户</template>
          <template #chart>
            <CChart
              type="line"
              class="mt-3 mx-3"
              style="height: 70px"
              :ref="(el) => widgetChartRefs.todayNewUsers = el"
              :data="{
                labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                datasets: [
                  {
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255,255,255,.55)',
                    pointBackgroundColor: getStyle('--cui-success'),
                    data: widgetChartData.todayNewUsers,
                  },
                ],
              }"
              :options="getWidgetChartOptions()"
            />
          </template>
        </CWidgetStatsA>
      </CCol>

      <CCol :sm="6" :xl="4" :xxl="3">
        <CWidgetStatsA color="info-gradient" class="mb-3">
          <template #value>
            {{ formatNumber(stats.todayActiveUsers) }}
            <span class="fs-6 fw-normal text-white-50"> 人</span>
          </template>
          <template #title>今日活跃用户</template>
          <template #chart>
            <CChart
              type="line"
              class="mt-3 mx-3"
              style="height: 70px"
              :ref="(el) => widgetChartRefs.todayActiveUsers = el"
              :data="{
                labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                datasets: [
                  {
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255,255,255,.55)',
                    pointBackgroundColor: getStyle('--cui-info'),
                    data: widgetChartData.todayActiveUsers,
                  },
                ],
              }"
              :options="getWidgetChartOptions()"
            />
          </template>
        </CWidgetStatsA>
      </CCol>

      <CCol :sm="6" :xl="4" :xxl="3">
        <CWidgetStatsA color="warning-gradient" class="mb-3">
          <template #value>
            {{ formatAmount(stats.totalTransactionAmount) }}
          </template>
          <template #title>总交易金额</template>
          <template #chart>
            <CChart
              type="line"
              class="mt-3 mx-3"
              style="height: 70px"
              :ref="(el) => widgetChartRefs.totalTransaction = el"
              :data="{
                labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                datasets: [
                  {
                    backgroundColor: 'rgba(255,255,255,.2)',
                    borderColor: 'rgba(255,255,255,.55)',
                    data: widgetChartData.totalTransaction,
                    fill: true,
                  },
                ],
              }"
              :options="getWidgetChartOptions()"
            />
          </template>
        </CWidgetStatsA>
      </CCol>

      <CCol :sm="6" :xl="4" :xxl="3">
        <CWidgetStatsA color="danger-gradient" class="mb-3">
          <template #value>
            {{ formatAmount(stats.todayTransactionAmount) }}
          </template>
          <template #title>今日交易金额</template>
          <template #chart>
            <CChart
              type="bar"
              class="mt-3 mx-3"
              style="height: 70px"
              :ref="(el) => widgetChartRefs.todayTransaction = el"
              :data="{
                labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                datasets: [
                  {
                    backgroundColor: 'rgba(255,255,255,.2)',
                    borderColor: 'rgba(255,255,255,.55)',
                    data: widgetChartData.todayTransaction,
                    barPercentage: 0.6,
                  },
                ],
              }"
              :options="{
                ...getWidgetChartOptions(),
                scales: {
                  ...getWidgetChartOptions().scales,
                  x: {
                    ...getWidgetChartOptions().scales.x,
                    grid: {
                    display: false,
                      drawTicks: false,
                    },
                  },
                },
              }"
            />
          </template>
        </CWidgetStatsA>
      </CCol>

      <CCol :sm="6" :xl="4" :xxl="3">
        <CWidgetStatsA color="warning-gradient" class="mb-3">
          <template #value>
            {{ stats.pendingWithdrawCount }}
            <span class="fs-6 fw-normal text-white-50"> 项</span>
          </template>
          <template #title>待审核提现</template>
          <template #action>
            <CButton
              color="transparent"
              class="p-0 text-white"
              size="sm"
              @click="router.push('/admin/finance-review')"
            >
              <CIcon icon="cil-arrow-right" class="text-white" />
            </CButton>
          </template>
          <template #chart>
            <CChart
              type="line"
              class="mt-3 mx-3"
              style="height: 70px"
              :ref="(el) => widgetChartRefs.pendingWithdraw = el"
              :data="{
                labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                datasets: [
                  {
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255,255,255,.55)',
                    pointBackgroundColor: getStyle('--cui-warning'),
                    data: widgetChartData.pendingWithdraw,
                  },
                ],
              }"
              :options="getWidgetChartOptions()"
            />
          </template>
        </CWidgetStatsA>
      </CCol>

      <CCol :sm="6" :xl="4" :xxl="3">
        <CWidgetStatsA color="info-gradient" class="mb-3">
          <template #value>
            {{ stats.pendingKycCount }}
            <span class="fs-6 fw-normal text-white-50"> 项</span>
          </template>
          <template #title>待审核实名认证</template>
          <template #action>
            <CButton
              color="transparent"
              class="p-0 text-white"
              size="sm"
              @click="router.push('/admin/kyc-review')"
            >
              <CIcon icon="cil-arrow-right" class="text-white" />
            </CButton>
          </template>
          <template #chart>
            <CChart
              type="line"
              class="mt-3 mx-3"
              style="height: 70px"
              :ref="(el) => widgetChartRefs.pendingKyc = el"
              :data="{
                labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                datasets: [
                  {
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255,255,255,.55)',
                    pointBackgroundColor: getStyle('--cui-info'),
                    data: widgetChartData.pendingKyc,
                  },
                ],
              }"
              :options="getWidgetChartOptions()"
            />
          </template>
        </CWidgetStatsA>
        </CCol>
    </CRow>

    <!-- 图表区域 -->
    <CRow class="mb-4">
      <!-- 用户增长趋势图 -->
      <CCol :xl="6" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <div class="d-flex justify-content-between align-items-center">
              <CCardTitle class="mb-0 fw-semibold">
                <CIcon icon="cil-chart-line" class="me-2 text-primary" />
                用户增长趋势
              </CCardTitle>
              <CButtonGroup size="sm">
                <CButton
                  :color="userGrowthPeriod === '7days' ? 'primary' : 'secondary'"
                  @click="userGrowthPeriod = '7days'"
                >
                  7天
                </CButton>
                <CButton
                  :color="userGrowthPeriod === '30days' ? 'primary' : 'secondary'"
                  @click="userGrowthPeriod = '30days'"
                >
                  30天
                </CButton>
              </CButtonGroup>
                </div>
          </CCardHeader>
            <CCardBody>
          <CChart
              ref="userGrowthChartRef"
              type="line"
              style="height: 300px"
            :data="{
                labels: userGrowthData.labels,
              datasets: [
                {
                    label: '新增用户',
                    backgroundColor: `rgba(${getStyle('--cui-primary-rgb')}, .1)`,
                    borderColor: getStyle('--cui-primary'),
                    borderWidth: 3,
                    data: userGrowthData.data,
                    fill: true,
                    tension: 0.4,
                },
              ],
            }"
            :options="{
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  display: false,
                },
                  tooltip: {
                    backgroundColor: getStyle('--cui-body-bg'),
                    titleColor: getStyle('--cui-body-color'),
                    borderColor: getStyle('--cui-border-color'),
                    borderWidth: 1,
                  },
              },
              scales: {
                x: {
                  grid: {
                    color: getStyle('--cui-border-color-translucent'),
                  },
                  ticks: {
                    color: getStyle('--cui-body-color'),
                  },
                },
                y: {
                  beginAtZero: true,
                  grid: {
                    color: getStyle('--cui-border-color-translucent'),
                  },
                  ticks: {
                    color: getStyle('--cui-body-color'),
                  },
                },
              },
            }"
          />
        </CCardBody>
      </CCard>
    </CCol>

      <!-- 交易金额趋势图 -->
      <CCol :xl="6" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <div class="d-flex justify-content-between align-items-center">
              <CCardTitle class="mb-0 fw-semibold">
                <CIcon icon="cil-dollar" class="me-2 text-success" />
                交易金额趋势
              </CCardTitle>
              <CButtonGroup size="sm">
                <CButton
                  :color="transactionPeriod === '7days' ? 'primary' : 'secondary'"
                  @click="transactionPeriod = '7days'"
                >
                  7天
              </CButton>
                <CButton
                  :color="transactionPeriod === '30days' ? 'primary' : 'secondary'"
                  @click="transactionPeriod = '30days'"
                >
                  30天
                </CButton>
              </CButtonGroup>
                  </div>
          </CCardHeader>
          <CCardBody>
              <CChart
              ref="transactionChartRef"
              type="bar"
              style="height: 300px"
                :data="{
                labels: transactionData.labels,
                  datasets: [
                    {
                    label: '交易金额',
                    backgroundColor: getStyle('--cui-success'),
                    borderRadius: 8,
                    borderSkipped: false,
                    data: transactionData.data,
                    },
                  ],
                }"
                :options="{
                maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  tooltip: {
                    backgroundColor: getStyle('--cui-body-bg'),
                    titleColor: getStyle('--cui-body-color'),
                    borderColor: getStyle('--cui-border-color'),
                    borderWidth: 1,
                    callbacks: {
                      label: function(context) {
                        return '金额: ' + formatAmount(context.parsed.y)
                      },
                    },
                  },
                },
                  scales: {
                    x: {
                      grid: {
                      color: getStyle('--cui-border-color-translucent'),
                        display: false,
                      },
                      ticks: {
                      color: getStyle('--cui-body-color'),
                      },
                    },
                    y: {
                    beginAtZero: true,
                      grid: {
                      color: getStyle('--cui-border-color-translucent'),
                      },
                      ticks: {
                      color: getStyle('--cui-body-color'),
                      callback: function(value) {
                        return '¥' + (value / 1000).toFixed(0) + 'k'
                      },
                    },
                    },
                  },
                }"
              />
          </CCardBody>
        </CCard>
        </CCol>

      <!-- 签到数据统计图 -->
      <CCol :xl="6" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-calendar-check" class="me-2 text-info" />
              签到数据统计
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
              <CChart
              ref="checkinChartRef"
                type="line"
              style="height: 300px"
                :data="{
                labels: checkinData.labels,
                  datasets: [
                    {
                    label: '签到人数',
                    backgroundColor: `rgba(${getStyle('--cui-info-rgb')}, .1)`,
                    borderColor: getStyle('--cui-info'),
                    borderWidth: 3,
                    data: checkinData.data,
                      fill: true,
                    tension: 0.4,
                    },
                  ],
                }"
                :options="{
                maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  tooltip: {
                    backgroundColor: getStyle('--cui-body-bg'),
                    titleColor: getStyle('--cui-body-color'),
                    borderColor: getStyle('--cui-border-color'),
                    borderWidth: 1,
                  },
                },
                  scales: {
                    x: {
                    grid: {
                      color: getStyle('--cui-border-color-translucent'),
                    },
                    ticks: {
                      color: getStyle('--cui-body-color'),
                    },
                  },
                  y: {
                    beginAtZero: true,
                    grid: {
                      color: getStyle('--cui-border-color-translucent'),
                    },
                    ticks: {
                      color: getStyle('--cui-body-color'),
                    },
                    },
                  },
                }"
              />
          </CCardBody>
        </CCard>
        </CCol>

      <!-- 团队层级分布饼图 -->
      <CCol :xl="6" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-people" class="me-2 text-warning" />
              团队层级分布
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <div class="d-flex justify-content-center align-items-center" style="height: 300px">
              <CChartPie
                ref="teamPieChartRef"
                :data="{
                  labels: teamDistributionData.labels,
                  datasets: [
                    {
                      backgroundColor: teamDistributionData.backgroundColor,
                      data: teamDistributionData.data,
                      borderWidth: 0,
                    },
                  ],
                }"
                :options="{
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'bottom',
                      labels: {
                        color: getStyle('--cui-body-color'),
                        padding: 20,
                        font: {
                          size: 14,
                        },
                      },
                    },
                    tooltip: {
                      backgroundColor: getStyle('--cui-body-bg'),
                      titleColor: getStyle('--cui-body-color'),
                      borderColor: getStyle('--cui-border-color'),
                      borderWidth: 1,
                    },
                  },
                }"
              />
            </div>
            <CRow class="mt-3">
              <CCol :xs="4" class="text-center">
                <div class="fw-bold fs-5 text-primary">{{ formatNumber(teamDistributionData.data[0]) }}</div>
                <div class="small text-body-secondary">{{ teamDistributionData.labels[0] }}</div>
              </CCol>
              <CCol :xs="4" class="text-center">
                <div class="fw-bold fs-5 text-info">{{ formatNumber(teamDistributionData.data[1]) }}</div>
                <div class="small text-body-secondary">{{ teamDistributionData.labels[1] }}</div>
              </CCol>
              <CCol :xs="4" class="text-center">
                <div class="fw-bold fs-5 text-success">{{ formatNumber(teamDistributionData.data[2]) }}</div>
                <div class="small text-body-secondary">{{ teamDistributionData.labels[2] }}</div>
        </CCol>
      </CRow>
          </CCardBody>
        </CCard>
    </CCol>
  </CRow>

    <!-- 快捷操作区域 -->
    <CRow>
      <!-- 待处理事项提醒 -->
      <CCol :xl="6" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-bell" class="me-2 text-warning" />
              待处理事项
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <div v-for="task in pendingTasks" :key="task.id" class="mb-3">
              <div class="d-flex justify-content-between align-items-center p-3 border rounded hover-shadow transition-all">
                <div class="d-flex align-items-center">
                  <div :class="`bg-${task.color} bg-opacity-10 text-${task.color} rounded-circle p-3 me-3`">
                    <CIcon :icon="task.icon" size="xl" />
                      </div>
                  <div>
                    <div class="fw-semibold fs-6">{{ task.title }}</div>
                    <div class="small text-body-secondary">共 <span class="fw-bold text-danger">{{ task.count }}</span> 项待处理</div>
                    </div>
                      </div>
                <CButton
                  :color="task.color"
                  size="sm"
                  @click="router.push(task.route)"
                >
                  去处理
                  <CIcon icon="cil-arrow-right" class="ms-1" />
                </CButton>
                    </div>
            </div>
          </CCardBody>
        </CCard>
                  </CCol>

      <!-- 最新操作日志 -->
      <CCol :xl="6" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-list" class="me-2 text-info" />
              最新操作日志
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <div class="list-group list-group-flush">
              <div
                v-for="log in recentLogs"
                :key="log.id"
                class="list-group-item px-0 py-3 border-bottom d-flex align-items-start"
              >
                <div :class="`bg-${log.color} bg-opacity-10 text-${log.color} rounded-circle p-2 me-3 mt-1`">
                  <CIcon :icon="log.icon" size="sm" />
                  </div>
                <div class="flex-grow-1">
                  <div class="d-flex justify-content-between align-items-start mb-1">
                    <div class="fw-semibold">{{ log.admin }}</div>
                    <div class="small text-body-secondary">{{ log.time }}</div>
                  </div>
                  <div class="small text-body-secondary mb-1">{{ log.action }}</div>
                  <div class="small text-muted">
                    <CIcon icon="cil-tag" size="sm" class="me-1" />
                    {{ log.target }}
                </div>
                      </div>
                    </div>
                    </div>
            <div class="text-center mt-3 pt-2 border-top">
              <CButton color="link" size="sm" @click="router.push('/admin/settings/logs')">
                查看全部日志
                <CIcon icon="cil-arrow-right" class="ms-1" />
              </CButton>
                  </div>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </div>
</template>

<style scoped>
.hover-shadow {
  transition: all 0.3s ease;
}

.hover-shadow:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.transition-all {
  transition: all 0.3s ease;
}
</style>
