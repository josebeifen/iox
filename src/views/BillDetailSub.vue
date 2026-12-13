<template>
  <div class="bg-[#F9FAFB] min-h-screen">
    <!-- 顶部背景 -->
    <div class="header-bg absolute top-0 left-0 w-full h-[200px] bg-gradient-to-b from-white to-[#F9FAFB] z-0"></div>

    <!-- 顶部导航 -->
    <header class="relative z-10 px-5 safe-top flex items-center justify-between mb-4 shrink-0 h-11">
      <button @click="$router.back()" class="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-sm active:bg-gray-50 transition-colors border border-gray-100 text-gray-600">
        <i class="fas fa-chevron-left text-sm"></i>
      </button>
      <div class="text-[17px] font-bold text-[#1F2937] tracking-wide">账单明细</div>
      <!-- 筛选按钮 -->
      <button @click="toggleFilter" class="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-sm active:bg-gray-50 transition-colors border border-gray-100 text-gray-600">
        <i class="fas fa-filter text-xs"></i>
      </button>
    </header>

    <!-- 钱包选择器 (Tab - 胶囊式) -->
    <div class="relative z-10 px-4 mb-4 shrink-0">
      <div class="bg-white rounded-[18px] p-1.5 flex shadow-sm border border-gray-100">
        <!-- Tab 1: 补贴钱包 -->
        <div 
          @click="switchWallet('subsidy')" 
          :class="[
            'flex-1 py-2.5 rounded-[14px] flex flex-col items-center justify-center cursor-pointer transition-all duration-300 transform',
            currentWallet === 'subsidy' ? 'tab-active scale-[1.02]' : 'tab-inactive'
          ]"
        >
          <span class="text-[11px] font-medium mb-0.5" :class="currentWallet === 'subsidy' ? 'opacity-90' : 'opacity-70'">补贴钱包</span>
          <span class="text-[15px] font-bold font-din">{{ formatBalance(walletBalances.subsidy) }}</span>
        </div>
        <!-- Tab 2: 金豆 -->
        <div 
          @click="switchWallet('bean')" 
          :class="[
            'flex-1 py-2.5 rounded-[14px] flex flex-col items-center justify-center cursor-pointer transition-all duration-300',
            currentWallet === 'bean' ? 'tab-active scale-[1.02]' : 'tab-inactive'
          ]"
        >
          <span class="text-[11px] font-medium mb-0.5" :class="currentWallet === 'bean' ? 'opacity-90' : 'opacity-70'">金豆</span>
          <span class="text-[15px] font-bold font-din">{{ formatNumber(walletBalances.bean) }}</span>
        </div>
        <!-- Tab 3: 薪资钱包 -->
        <div 
          @click="switchWallet('salary')" 
          :class="[
            'flex-1 py-2.5 rounded-[14px] flex flex-col items-center justify-center cursor-pointer transition-all duration-300',
            currentWallet === 'salary' ? 'tab-active scale-[1.02]' : 'tab-inactive'
          ]"
        >
          <span class="text-[11px] font-medium mb-0.5" :class="currentWallet === 'salary' ? 'opacity-90' : 'opacity-70'">薪资钱包</span>
          <span class="text-[15px] font-bold font-din">{{ formatBalance(walletBalances.salary) }}</span>
        </div>
      </div>
    </div>

    <!-- 列表区域 -->
    <main class="relative z-10 flex-1 overflow-y-auto px-4 pb-8">
      <!-- 统计概览 -->
      <div class="flex items-center justify-between px-2 mb-3">
        <div 
          @click="toggleFilter"
          class="bg-white px-3 py-1.5 rounded-full border border-gray-100 shadow-sm flex items-center gap-2 cursor-pointer active:bg-gray-50 transition-colors"
        >
          <span class="text-xs font-bold text-gray-700">{{ filterLabel }}</span>
          <i class="fas fa-caret-down text-[10px] text-gray-400"></i>
        </div>
        <div class="text-[11px] text-gray-400 space-x-2">
          <span>支 <span class="font-din">{{ formatBalance(totalExpense) }}</span></span>
          <span>收 <span class="font-din">{{ formatBalance(totalIncome) }}</span></span>
        </div>
      </div>

      <!-- 列表内容 -->
      <div class="space-y-3">
        <div v-if="billRecords.length === 0" class="flex flex-col items-center justify-center py-20 opacity-40">
          <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
            <i class="fas fa-receipt text-2xl text-gray-400"></i>
          </div>
          <span class="text-xs text-gray-400">暂无相关记录</span>
        </div>
        
        <div 
          v-for="(item, index) in billRecords" 
          :key="item.id || index"
          class="bg-white rounded-2xl p-4 shadow-sm list-item active:scale-[0.99] transition-transform"
          :style="{ animationDelay: `${index * 0.05}s` }"
        >
          <div class="flex justify-between items-start mb-3">
            <div class="flex items-start gap-3">
              <div 
                :class="[
                  'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                  item.amount > 0 ? 'bg-[#FFF8E1] text-[#D4B06A]' : 'bg-[#E0F2F1] text-[#2A9D8F]'
                ]"
              >
                <i :class="['fas text-sm', item.amount > 0 ? 'fa-arrow-down' : 'fa-arrow-up']"></i>
              </div>
              <div>
                <div class="text-[15px] font-bold text-[#1F2937] leading-tight mb-1 line-clamp-1">{{ item.title }}</div>
                <div class="text-[11px] text-[#9CA3AF]">{{ item.date }}</div>
              </div>
            </div>
            <div 
              :class="[
                'font-din font-bold text-[19px] tracking-tight',
                item.amount > 0 ? 'text-[#D4B06A]' : 'text-[#2A9D8F]'
              ]"
            >
              {{ item.amount > 0 ? '+' : '' }}{{ formatAmount(item.amount, item.walletType) }}
            </div>
          </div>
          
          <div class="flex justify-between items-end border-t border-gray-50 pt-3 mt-1">
            <div class="text-[11px] text-gray-400">
              <p class="mb-0.5">{{ item.description || '账单记录' }}</p>
              <p>余额: <span class="font-din text-gray-500">{{ formatAmount(item.balanceAfter, item.walletType) }}</span></p>
            </div>
            <div v-if="item.status" class="text-[10px] text-[#b43340] bg-[#FCECEC] px-2 py-0.5 rounded font-medium">{{ item.status }}</div>
          </div>
        </div>
      </div>

      <!-- 底部提示 -->
      <div v-if="billRecords.length > 0" class="py-8 text-center">
        <span class="text-[11px] text-gray-300 tracking-wide">— 没有更多了 —</span>
      </div>
    </main>

    <!-- 筛选弹窗 (Filter Sheet) -->
    <div 
      v-if="showFilterSheet"
      class="fixed inset-0 z-[100]"
    >
      <!-- 磨砂玻璃背景 -->
      <div 
        @click="toggleFilter"
        class="filter-mask fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        :class="showFilterSheet ? 'opacity-100' : 'opacity-0 pointer-events-none'"
      ></div>
      <!-- 弹窗内容 -->
      <div 
        :class="[
          'filter-sheet fixed bottom-0 left-0 w-full bg-white border-t-2 border-gray-100 rounded-t-[24px] transform transition-transform duration-300 relative z-[101]',
          showFilterSheet ? 'translate-y-0' : 'translate-y-full'
        ]"
      >
      <!-- 弹窗标题 -->
      <div class="p-5 border-b border-gray-100 flex justify-between items-center bg-white rounded-t-[24px]">
        <span class="font-bold text-[17px] text-[#1F2937]">选择时间</span>
        <div 
          @click="toggleFilter"
          class="w-8 h-8 flex items-center justify-center bg-gray-50 rounded-full cursor-pointer active:bg-gray-100 transition-colors"
        >
          <i class="fas fa-times text-gray-400 text-sm"></i>
        </div>
      </div>
      
      <!-- 筛选选项 -->
      <div class="p-6 pb-8">
        <div class="grid grid-cols-3 gap-4">
          <div 
            @click="applyFilter('all')"
            :class="[
              'filter-item border rounded-xl py-3.5 text-center text-[14px] cursor-pointer transition-all duration-200 active:scale-95',
              currentFilter === 'all' 
                ? 'active border-[#b43340] bg-[#FCECEC] text-[#b43340] font-bold shadow-sm' 
                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            ]"
          >
            全部
          </div>
          <div 
            @click="applyFilter('week')"
            :class="[
              'filter-item border rounded-xl py-3.5 text-center text-[14px] cursor-pointer transition-all duration-200 active:scale-95',
              currentFilter === 'week' 
                ? 'active border-[#b43340] bg-[#FCECEC] text-[#b43340] font-bold shadow-sm' 
                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            ]"
          >
            本周
          </div>
          <div 
            @click="applyFilter('month')"
            :class="[
              'filter-item border rounded-xl py-3.5 text-center text-[14px] cursor-pointer transition-all duration-200 active:scale-95',
              currentFilter === 'month' 
                ? 'active border-[#b43340] bg-[#FCECEC] text-[#b43340] font-bold shadow-sm' 
                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            ]"
          >
            本月
          </div>
        </div>
        
        <div class="mt-8">
          <button 
            @click="toggleFilter"
            class="w-full bg-[#b43340] text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-95 transition-transform text-[16px]"
          >
            确认筛选
          </button>
        </div>
      </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { getBillRecords } from '../services/api'
import { useUserStore } from '../stores/userStore'
import { getUserWallets } from '../services/api'

const router = useRouter()
const userStore = useUserStore()

// 状态
const currentWallet = ref('subsidy') // subsidy, bean, salary
const currentFilter = ref('all') // all, week, month
const showFilterSheet = ref(false)
const billRecords = ref([])
const walletBalances = ref({
  subsidy: 0,
  bean: 0,
  salary: 0
})

// 筛选标签
const filterLabel = computed(() => {
  const labels = { 'all': '全部时间', 'week': '本周', 'month': '本月' }
  return labels[currentFilter.value] || '全部时间'
})

// 统计
const totalIncome = computed(() => {
  return billRecords.value
    .filter(item => item.amount > 0)
    .reduce((sum, item) => sum + Math.abs(item.amount), 0)
})

const totalExpense = computed(() => {
  return billRecords.value
    .filter(item => item.amount < 0)
    .reduce((sum, item) => sum + Math.abs(item.amount), 0)
})

// 切换钱包
const switchWallet = (type) => {
  currentWallet.value = type
  currentFilter.value = 'all' // 重置筛选
  loadBillRecords()
}

// 切换筛选弹窗
const toggleFilter = () => {
  showFilterSheet.value = !showFilterSheet.value
}

// 应用筛选
const applyFilter = (type) => {
  currentFilter.value = type
  loadBillRecords()
}

// 加载钱包余额
const loadWallets = async () => {
  try {
    const wallets = await getUserWallets()
    if (wallets.success && wallets.data) {
      walletBalances.value = {
        subsidy: wallets.data.subsidyWallet ?? 0,
        bean: wallets.data.beanWallet ?? 0,
        salary: wallets.data.salaryWallet ?? 0
      }
    }
  } catch (error) {
    console.error('加载钱包数据失败:', error)
  }
}

// 加载账单记录
const loadBillRecords = async () => {
  try {
    const walletTypeMap = {
      'subsidy': 'subsidy',
      'bean': 'bean',
      'salary': 'salary'
    }
    
    const result = await getBillRecords({
      walletType: walletTypeMap[currentWallet.value],
      filter: currentFilter.value,
      limit: 100
    })
    
    if (result.success && result.data) {
      billRecords.value = result.data.map(record => ({
        ...record,
        balanceAfter: record.balanceAfter ?? record.balanceAfter ?? 0
      }))
    } else {
      billRecords.value = []
    }
  } catch (error) {
    console.error('加载账单记录失败:', error)
    billRecords.value = []
  }
}

// 格式化余额（带小数点）
const formatBalance = (val) => {
  return val.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// 格式化数字（不带小数点）
const formatNumber = (val) => {
  return val.toLocaleString('zh-CN')
}

// 格式化金额（根据钱包类型）
const formatAmount = (amount, walletType) => {
  const absAmount = Math.abs(amount)
  if (walletType === 'bean') {
    return `${absAmount.toLocaleString('zh-CN')}`
  } else {
    return `¥${absAmount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }
}

// 监听钱包切换和筛选变化
watch([currentWallet, currentFilter], () => {
  loadBillRecords()
})

// 组件挂载
onMounted(async () => {
  await loadWallets()
  await loadBillRecords()
})
</script>

<style scoped>
.safe-top {
  padding-top: max(12px, env(safe-area-inset-top));
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 200px;
  background: linear-gradient(to bottom, #FFFFFF 0%, #F9FAFB 100%);
  z-index: 0;
}

.tab-active {
  background: #b43340;
  color: white;
  box-shadow: 0 4px 12px rgba(180, 51, 64, 0.2);
}

.tab-inactive {
  background: transparent;
  color: #6B7280;
}

.tab-inactive:active {
  background: rgba(0, 0, 0, 0.03);
}

.filter-mask {
  backdrop-filter: blur(2px);
}

@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.list-item {
  animation: fadeSlideUp 0.4s ease-out forwards;
  opacity: 0;
}
</style>
