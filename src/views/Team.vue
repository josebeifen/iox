<template>
  <div class="min-h-screen font-[-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif] [-webkit-tap-highlight-color:transparent] pb-[calc(70px+env(safe-area-inset-bottom))] w-screen text-[#333] text-[15px] relative bg-cover bg-center bg-fixed bg-no-repeat" style="background-image: url('/beijing-tuandui-bai.jpg');">
    
    <!-- 头部背景装饰（仅用于圆角遮罩） -->
    <div class="absolute top-0 left-0 w-full h-[280px] rounded-b-[40px] z-0 overflow-hidden pointer-events-none"></div>

    <header class="relative z-10 px-5 pt-[max(20px,env(safe-area-inset-top))] mb-2">
      <!-- <div class="flex justify-between items-center text-gray-800 mb-4">
        <button 
          @click="$router.back()"
          class="w-10 h-10 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full shadow-sm active:bg-gray-100 transition-colors"
        >
          <i class="fas fa-chevron-left text-lg"></i>
        </button>
        <div class="text-xl font-bold tracking-wide">我的团队</div>
        <div class="w-10"></div>
      </div> -->

      <!-- 上级推荐人卡片 -->
      <div class="bg-white/70 rounded-3xl p-6 shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex items-center justify-between mb-6 relative overflow-hidden group border border-gray-100">
        <!-- <div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gray-50 to-transparent pointer-events-none"></div> -->
        
        <div class="flex items-center gap-4 relative z-10">
          <div class="w-16 h-16 rounded-full p-0.5 bg-gradient-to-b from-gray-200 to-gray-300 shadow-md">
            <img 
              :src="inviter ? (inviter.avatar || '/nv-0.png') : '/nv-0.png'" 
              :alt="inviter ? inviter.nickname : '暂无'"
              class="w-full h-full rounded-full object-cover border-2 border-gray-200"
              @error="(e) => { e.target.src = '/nv-0.png' }"
            >
          </div>
          <div>
            <div class="text-sm text-gray-800 mb-1 font-medium">上级推荐人</div>
            <div class="flex flex-col">
              <span class="font-bold text-gray-800 text-2xl tracking-wide">
                {{ inviter ? inviter.nickname : '暂无' }}
              </span>
              <div v-if="inviter" class="flex items-center gap-2 mt-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                <span class="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md" style="font-family: 'DIN Alternate', 'Roboto', Arial, sans-serif; font-weight: 500; letter-spacing: 0.05em; border: 1px solid rgba(0,0,0,0.05);">
                  {{ formatPhone(inviter.phone) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 统计卡片 -->
      <div class="grid grid-cols-2 gap-4 mb-2">
        <!-- 团队总人数 -->
        <div class="bg-white/70 rounded-2xl p-5 shadow-[0_8px_24px_-6px_rgba(201,56,48,0.25)] relative overflow-hidden min-h-[110px] flex flex-col justify-between border border-red-50/50">
          <div class="flex items-center gap-2 text-[#C93830]">
            <i class="fas fa-users opacity-80"></i>
            <div class="text-base font-bold">团队总人数</div>
          </div>
          <div class="relative z-10 flex items-baseline gap-1 mt-3">
            <span 
              class="text-4xl font-bold font-['DIN_Alternate','Roboto',Arial,sans-serif] text-[#1A1A1A] tracking-tight leading-none"
              style="font-family: 'DIN Alternate', 'Roboto', Arial, sans-serif;"
            >
              {{ formatCount(totalTeamCount) }}
            </span>
            <span class="text-sm text-gray-500 font-medium">人</span>
          </div>
        </div>

        <!-- 当日注册 -->
        <div class="bg-white/70 rounded-2xl p-5 shadow-[0_8px_24px_-6px_rgba(212,176,106,0.25)] relative overflow-hidden min-h-[110px] flex flex-col justify-between border border-yellow-50/50">
          <div class="flex items-center gap-2 text-[#D4B06A]">
            <i class="fas fa-user-plus opacity-80"></i>
            <div class="text-base font-bold">当日注册</div>
          </div>
          <div class="relative z-10 flex items-baseline gap-1 mt-3">
            <span 
              class="text-4xl font-bold font-['DIN_Alternate','Roboto',Arial,sans-serif] text-[#1A1A1A] tracking-tight leading-none"
              style="font-family: 'DIN Alternate', 'Roboto', Arial, sans-serif;"
            >
              {{ todayRegCount > 0 ? '+' : '' }}{{ formatCount(todayRegCount) }}
            </span>
            <span class="text-sm text-gray-500 font-medium">人</span>
          </div>
        </div>
      </div>
    </header>

    <main class="relative z-10 px-4 space-y-4">
      
      <!-- 折叠面板区域 -->
      <div class="space-y-3">
        <!-- 月薪同行说明 -->
        <div class="bg-white/70 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden border border-gray-50">
          <div 
            @click="toggleAccordion('salarySection')"
            class="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50/50 transition-colors"
          >
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-[#C93830] shadow-sm">
                <i class="fas fa-gift text-lg"></i>
              </div>
              <span class="text-base font-bold text-[#1A1A1A]">月薪同行说明</span>
            </div>
            <i 
              :class="['fas fa-chevron-down text-gray-400 text-sm transition-transform duration-300', 
                       accordionStates.salarySection ? 'rotate-180' : '']"
            ></i>
          </div>
          <transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="max-h-0 opacity-0"
            enter-to-class="max-h-[2000px] opacity-100"
            leave-active-class="transition-all duration-300 ease-in"
            leave-from-class="max-h-[2000px] opacity-100"
            leave-to-class="max-h-0 opacity-0"
          >
            <div v-if="accordionStates.salarySection" class="bg-gray-50 px-6 text-base text-gray-600">
              <div class="pt-4 pb-5 space-y-4">
                <div class="w-full">
                  <img 
                    src="/xianbao.jpg" 
                    alt="月薪同行" 
                    class="w-full h-auto object-contain rounded-lg shadow"
                  >
                </div>
                <div 
                  v-for="(item, index) in salaryRules"
                  :key="index"
                  :class="['flex justify-between items-center pb-2', 
                           index < salaryRules.length - 1 ? 'border-b border-gray-200/60 border-dashed' : '']"
                >
                  <span>
                    一级直推 <b>{{ item.people }}</b> 人
                  </span>
                  <span class="text-[#C93830] font-bold text-lg" style="font-family: 'DIN Alternate', 'Roboto', Arial, sans-serif;">
                    ¥{{ item.amount }}<small class="text-sm text-gray-400 font-normal">/月</small>
                  </span>
                </div>
                <div class="flex justify-between items-center bg-white shadow-sm p-3 rounded-xl border border-[#D4B06A]/20 -mx-2">
                  <span class="font-bold text-[#b42534]">
                    一级直推 <span class="text-[#C93830]">3000</span> 人
                  </span>
                  <span class="text-[#C93830] font-bold text-xl" style="font-family: 'DIN Alternate', 'Roboto', Arial, sans-serif;">
                    ¥50,000<small class="text-sm text-gray-500 font-normal">/月</small>
                  </span>
                </div>
              </div>
            </div>
          </transition>
        </div>

        <!-- 补贴政策说明 -->
        <div class="bg-white/70 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden border border-gray-50">
          <div 
            @click="toggleAccordion('policySection')"
            class="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50/50 transition-colors"
          >
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#4B6BFB] shadow-sm">
                <i class="fas fa-file-shield text-lg"></i>
              </div>
              <span class="text-base font-bold text-[#1A1A1A]">补贴政策说明</span>
            </div>
            <i 
              :class="['fas fa-chevron-down text-gray-400 text-sm transition-transform duration-300', 
                       accordionStates.policySection ? 'rotate-180' : '']"
            ></i>
          </div>
          <transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="max-h-0 opacity-0"
            enter-to-class="max-h-[2000px] opacity-100"
            leave-active-class="transition-all duration-300 ease-in"
            leave-from-class="max-h-[2000px] opacity-100"
            leave-to-class="max-h-0 opacity-0"
          >
            <div v-if="accordionStates.policySection" class="bg-gray-50 px-6 text-base text-gray-600 leading-relaxed text-justify">
              <div class="pt-4 pb-6 space-y-3">
                <div class="w-full">
                  <img 
                    src="/guojiabao.jpg" 
                    alt="国家公告" 
                    class="w-full h-auto object-contain rounded-lg shadow"
                  >
                </div>
                <p>国家财政部陆续发布相关通知：为进一步加强对全国民间收藏文物普查工作的重点支持，由国家文物委员会统筹承担补助资金预算及文化人才专项经费预算的管理与落实。</p>
                <div class="bg-white/70 p-3 rounded-lg border-l-4 border-[#b42534] shadow-sm">
                  <p class="text-[#b42534] font-bold text-sm">原则核心：</p>
                  <p class="text-sm mt-1">规划先行、突出重点、中央补助、指定机构负责、注重绩效、规范管理。</p>
                </div>
              </div>
            </div>
          </transition>
        </div>

        <!-- 申请线下工作室 -->
        <div class="bg-white/70 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden border border-gray-50">
          <div 
            @click="toggleAccordion('gongzuoshi')"
            class="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50/50 transition-colors"
          >
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#4B6BFB] shadow-sm">
                <i class="fas fa-building text-lg"></i>
              </div>
              <span class="text-base font-bold text-[#1A1A1A]">申请线下工作室</span>
            </div>
            <i 
              :class="['fas fa-chevron-down text-gray-400 text-sm transition-transform duration-300', 
                       accordionStates.gongzuoshi ? 'rotate-180' : '']"
            ></i>
          </div>
          <transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="max-h-0 opacity-0"
            enter-to-class="max-h-[2000px] opacity-100"
            leave-active-class="transition-all duration-300 ease-in"
            leave-from-class="max-h-[2000px] opacity-100"
            leave-to-class="max-h-0 opacity-0"
          >
            <div v-if="accordionStates.gongzuoshi" class="bg-gray-50 px-6 text-base text-gray-600">
              <div class="pt-4 pb-6 space-y-3">
                <p>申请开设爱国心线下工作室，请填写基础资料并提交申请。平台将在 1–3 个工作日内完成资质审核，并由专员与您确认授权、选址、物料及运营指导等事项。通过审核后即可获得正式授权资格。</p>
                <div class="bg-white p-3 rounded-lg border-l-4 border-[#b42534] shadow-sm">
                  <p class="text-[#b42534] font-bold text-sm">温馨提示：</p>
                  <p class="text-sm mt-1">申请开设爱国心线下工作室，联系官方客服提交资料后等待审核。</p>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <!-- 团队列表卡片 -->
      <div class="bg-white rounded-3xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden min-h-[500px] border border-gray-50 relative top-2">
        
        <div class="px-5 pt-5 pb-3 flex items-center gap-2.5">
          <div class="w-1.5 h-5 bg-[#C93830] rounded-full"></div>
          <span class="font-bold text-[17px] text-[#1A1A1A] tracking-tight">团队专属补贴权益</span>
        </div>

        <!-- Tab切换 -->
        <div class="px-4 pb-2 sticky top-0 z-20 bg-white/70">
          <div class="bg-[#F5F7FA] p-1.5 rounded-2xl grid grid-cols-3 gap-1">
            <div 
              v-for="(tab, index) in teamTabs"
              :key="index"
              @click="switchTab(index + 1)"
              :class="['cursor-pointer rounded-xl transition-all duration-200 select-none flex flex-col justify-center items-center py-3 min-h-[90px]', 
                       currentTab === index + 1 
                         ? 'bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-[#D4B06A]/20 scale-[1.02] z-10' 
                         : 'text-gray-400 hover:bg-white/40']"
            >
              <div 
                :class="['text-2xl font-bold leading-none mb-1.5', 
                         currentTab === index + 1 ? 'text-[#1A1A1A]' : 'text-[#666]']"
                style="font-family: 'DIN Alternate', 'Roboto', Arial, sans-serif;"
              >
                {{ tab.count }}
              </div>
              <div 
                :class="['text-[13px] mb-2', 
                         currentTab === index + 1 ? 'font-bold text-[#333]' : 'font-medium text-[#666]']"
              >
                {{ tab.desc }}
              </div>
              <div 
                :class="['text-[11px] px-2.5 py-0.5 rounded-full font-bold', 
                         currentTab === index + 1 
                           ? 'bg-[#FFF0F0] text-[#C93830] border border-[#FFD9D9]' 
                           : 'text-[#666] underline decoration-transparent']"
              >
                {{ tab.sub }}
              </div>
              <!-- 显示汇总金额和金豆 -->
              <div 
                v-if="currentTab === index + 1 && tab.count > 0"
                :class="['text-[10px] mt-1.5 text-gray-500 font-medium', 
                         currentTab === index + 1 ? 'text-[#C93830]' : 'text-gray-400']"
                style="font-family: 'DIN Alternate', 'Roboto', Arial, sans-serif;"
              >
                合计: {{ tab.totalMoney }}元 + {{ tab.totalBean }}金豆
              </div>
            </div>
          </div>
        </div>

        <!-- 列表头部 -->
        <div class="bg-white/70 text-[#b42534] flex text-center py-3 text-[13px] font-bold border-b border-gray-100 mt-1">
          <div class="w-[30%] pl-4 text-left">姓名</div>
          <div class="w-[35%]">手机</div>
          <div class="w-[35%] pr-4 text-right">补贴明细</div>
        </div>

        <!-- 成员列表 -->
        <div class="pb-10 px-2">
          <div 
            v-for="(member, index) in currentTeamList"
            :key="index"
            class="flex items-center text-center py-5 border-b border-gray-50 group hover:bg-gray-50/30 transition-colors"
            :style="{ animationDelay: `${index * 0.05}s` }"
          >
            <div class="w-[30%] pl-2 text-left">
              <div class="text-[17px] font-bold text-[#1A1A1A] truncate group-hover:text-[#C93830] transition-colors">
                {{ member.name }}
              </div>
              <div class="text-sm text-gray-400 mt-1">{{ member.date }}</div>
            </div>
            <div class="w-[35%]">
              <div 
                class="text-lg text-gray-700 font-medium tracking-wide"
                style="font-family: 'DIN Alternate', 'Roboto', Arial, sans-serif;"
              >
                {{ member.phone }}
              </div>
            </div>
            <div class="w-[35%] pr-2 flex flex-col items-end justify-center">
              <div class="text-[#C93830] font-bold flex items-baseline gap-0.5">
                <span 
                  class="text-xl"
                  style="font-family: 'DIN Alternate', 'Roboto', Arial, sans-serif;"
                >
                  +{{ currentTab === 1 ? 3 : (currentTab === 2 ? 2 : 1) }}
                </span>
                <span class="text-sm font-medium">元</span>
              </div>
              <div class="text-xs text-[#B8860B] font-bold bg-[#D4B06A]/10 px-2 py-0.5 rounded-full mt-1 border border-[#D4B06A]/10">
                +1 金豆
              </div>
            </div>
          </div>
          <div v-if="currentTeamList.length === 0" class="py-8 text-center text-base text-gray-300 font-medium">
            暂无团队成员
          </div>
          <div v-else class="py-8 text-center text-base text-gray-300 font-medium">没有更多数据了</div>
        </div>
      </div>

    </main>

    <!-- 底部导航 -->
    <nav class="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-lg border-t border-gray-200 z-50 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
      <div class="grid grid-cols-4 h-[60px]">
        <div class="flex flex-col items-center justify-center gap-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-colors">
          <i class="far fa-comment-dots text-xl mb-0.5"></i>
          <span class="text-[10px] font-medium">对话</span>
        </div>
        <div class="flex flex-col items-center justify-center gap-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-colors">
          <i class="far fa-address-book text-xl mb-0.5"></i>
          <span class="text-[10px] font-medium">通讯录</span>
        </div>
        <div class="flex flex-col items-center justify-center gap-1 cursor-pointer text-[#C93830]">
          <i class="fas fa-users text-xl mb-0.5 transform scale-110"></i>
          <span class="text-[10px] font-bold">团队</span>
        </div>
        <div class="flex flex-col items-center justify-center gap-1 cursor-pointer text-gray-400 hover:text-gray-600 transition-colors">
          <i class="far fa-user text-xl mb-0.5"></i>
          <span class="text-[10px] font-medium">我的</span>
        </div>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getInviteRelations } from '../services/api'

// 统计数据
const totalTeamCount = ref(0)
const todayRegCount = ref(0)
const inviter = ref(null) // 上级推荐人

// 格式化数字显示
const formatCount = (count) => {
  return count.toLocaleString('zh-CN')
}

// 格式化手机号（137****8888格式）
const formatPhone = (phone) => {
  if (!phone || phone.length !== 11) {
    return phone || ''
  }
  return `${phone.slice(0, 3)}****${phone.slice(7)}`
}

// 当前选中的Tab
const currentTab = ref(1)

// 折叠面板状态
const accordionStates = ref({
  salarySection: false,
  policySection: false,
  gongzuoshi: false
})

// 月薪规则
const salaryRules = ref([
  { people: 30, amount: '500' },
  { people: 100, amount: '2,000' },
  { people: 200, amount: '3,000' },
  { people: 300, amount: '5,000' },
  { people: 500, amount: '10,000' },
  { people: 1000, amount: '20,000' }
])

// Tab数据（从API加载）
const teamTabs = ref([
  { count: 0, desc: '一级', sub: '3元+1金豆', totalMoney: 0, totalBean: 0 },
  { count: 0, desc: '二级', sub: '2元+1金豆', totalMoney: 0, totalBean: 0 },
  { count: 0, desc: '三级', sub: '1元+1金豆', totalMoney: 0, totalBean: 0 }
])

// 生成成员数据
const generateMemberData = (count, level) => {
  const surnames = '赵钱孙李周吴郑王冯陈褚卫蒋沈韩杨'
  const names = ['建国', '伟', '芳', '秀英', '敏', '静', '丽', '强', '军', '磊']
  const prefixes = ['138', '139', '150', '188', '136']
  
  const data = []
  for (let i = 0; i < count; i++) {
    const surname = surnames[Math.floor(Math.random() * surnames.length)]
    const name = names[Math.floor(Math.random() * names.length)]
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)]
    const suffix = Math.floor(1000 + Math.random() * 9000)
    const isToday = Math.random() > 0.8
    const d = new Date()
    if (!isToday) d.setDate(d.getDate() - Math.floor(Math.random() * 20))
    const dateStr = d.toISOString().split('T')[0]
    
    data.push({
      name: surname + name,
      phone: `${prefix}****${suffix}`,
      date: dateStr,
      money: level === 1 ? 3 : (level === 2 ? 2 : 1),
      bean: 1
    })
  }
  return data
}

// 团队数据（从API加载）
const teamData = ref({
  1: [],
  2: [],
  3: []
})

// 当前团队列表
const currentTeamList = computed(() => {
  return teamData.value[currentTab.value] || []
})

// 加载团队数据
const loadTeamData = async () => {
  try {
    const result = await getInviteRelations()
    if (result.success && result.data) {
      // 更新上级推荐人
      inviter.value = result.data.inviter || null
      
      // 更新Tab数据
      teamTabs.value[0].count = result.data.level1?.count || 0
      teamTabs.value[0].totalMoney = result.data.level1?.totalMoney || 0
      teamTabs.value[0].totalBean = result.data.level1?.totalBean || 0
      
      teamTabs.value[1].count = result.data.level2?.count || 0
      teamTabs.value[1].totalMoney = result.data.level2?.totalMoney || 0
      teamTabs.value[1].totalBean = result.data.level2?.totalBean || 0
      
      teamTabs.value[2].count = result.data.level3?.count || 0
      teamTabs.value[2].totalMoney = result.data.level3?.totalMoney || 0
      teamTabs.value[2].totalBean = result.data.level3?.totalBean || 0
      
      // 更新总人数
      totalTeamCount.value = result.data.total || 0
      
      // 更新当日注册人数
      todayRegCount.value = result.data.todayRegCount || 0
      
      // 更新团队列表数据
      teamData.value[1] = formatTeamMembers(result.data.level1?.members || [], 1)
      teamData.value[2] = formatTeamMembers(result.data.level2?.members || [], 2)
      teamData.value[3] = formatTeamMembers(result.data.level3?.members || [], 3)
    }
  } catch (error) {
    console.error('加载团队数据失败:', error)
  }
}

// 格式化团队成员数据
const formatTeamMembers = (members, level) => {
  if (!members || members.length === 0) {
    return []
  }
  
  return members.map(member => {
    const date = new Date(member.createdTime || Date.now())
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const dateStr = `${month}-${day}`
    
    // 从邀请关系中获取用户信息
    const userId = member.userId || member.phone || ''
    const phone = userId.length === 11 ? userId : ''
    const maskedPhone = formatPhone(phone)
    
    // 补贴金额：1级3元，2级2元，3级1元
    const subsidyAmount = level === 1 ? 3 : (level === 2 ? 2 : 1)
    // 金豆：都是1金豆
    const beanAmount = 1
    
    return {
      name: member.realName || member.nickname || `用户${userId}`,
      phone: maskedPhone,
      date: dateStr,
      money: subsidyAmount,
      bean: beanAmount
    }
  })
}

// 切换Tab
const switchTab = (level) => {
  currentTab.value = level
}

// 切换折叠面板
const toggleAccordion = (section) => {
  accordionStates.value[section] = !accordionStates.value[section]
}

onMounted(() => {
  loadTeamData()
})
</script>

