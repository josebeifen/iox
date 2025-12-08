<template>
  <div class="bg-white font-[-apple-system,BlinkMacSystemFont,sans-serif] h-screen w-screen overflow-hidden select-none [-webkit-tap-highlight-color:transparent]">
    
    <!-- ================== 1. 消息列表页 ================== -->
    <div 
      :class="['fixed inset-0 bg-white z-10 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]', 
               currentPage === 'list' ? 'translate-x-0' : 'translate-x-full']"
    >
      <div class="bg-white pt-[max(10px,env(safe-area-inset-top))] px-4 pb-2 z-20 shrink-0 sticky top-0 border-b border-gray-100">
        <div class="flex justify-between items-center h-11 mb-1">
          <span 
            @click="showCreateMenu"
            class="text-[17px] text-[#007AFF] cursor-pointer"
          >
            编辑
          </span>
          <span 
            @click="openCreateGroup"
            class="text-[17px] text-[#007AFF] cursor-pointer"
          >
            <i class="far fa-edit text-xl"></i>
          </span>
        </div>
        <div class="flex justify-between items-end pb-2">
          <h1 class="text-[34px] font-bold text-black tracking-tight leading-none">消息</h1>
        </div>
        <div class="relative mt-1">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <i class="fas fa-search text-gray-400 text-sm"></i>
          </div>
          <input 
            v-model="searchQuery"
            type="text" 
            class="w-full bg-[#E3E3E8] text-black placeholder-gray-500 text-[17px] rounded-xl py-2 pl-9 pr-4 outline-none focus:bg-[#d1d1d6] transition-colors" 
            placeholder="搜索"
          >
        </div>
      </div>

      <main class="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] relative pt-2 pb-[100px]">
        
        <!-- 会话: 团队群 -->
        <div 
          @click="openChat('团队群')"
          class="flex items-center px-4 py-2 cursor-pointer bg-white active:bg-[#F2F2F7] relative"
        >
          <div class="absolute bottom-0 right-0 w-[calc(100%-76px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
          <div class="mr-3 shrink-0">
            <div class="w-[60px] h-[60px] rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-2xl font-bold">
              团
            </div>
          </div>
          <div class="flex-1 min-w-0 py-2">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-[17px] font-semibold text-black truncate">核心团队交流群</h3>
              <span class="text-[14px] text-gray-400">昨天</span>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-[15px] text-gray-500 truncate pr-4">李总: 咱们这次的业绩非常不错！</p>
              <div class="bg-[#C6C6C8] text-white text-[13px] font-medium px-1.5 min-w-[20px] h-5 rounded-full flex items-center justify-center">
                12
              </div>
            </div>
          </div>
        </div>
        
        <!-- 会话: 官方客服 -->
        <div class="flex items-center px-4 py-2 cursor-pointer bg-white active:bg-[#F2F2F7]">
          <div class="mr-3 shrink-0">
            <div class="w-[60px] h-[60px] rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl">
              <i class="fas fa-headset"></i>
            </div>
          </div>
          <div class="flex-1 min-w-0 py-2">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-[17px] font-semibold text-black truncate">官方客服</h3>
              <span class="text-[14px] text-gray-400">10:00</span>
            </div>
            <p class="text-[15px] text-gray-500 truncate pr-4">您好，请问有什么可以帮您？</p>
          </div>
        </div>

      </main>
      
      <!-- 底部导航 -->
      <nav class="fixed bottom-0 left-0 w-full bg-[#F9F9F9]/90 backdrop-blur-sm border-t border-gray-200 z-40 pb-[env(safe-area-inset-bottom)]">
        <div class="grid grid-cols-4 h-[50px]">
          <div class="flex flex-col items-center justify-center text-[#c52e37]">
            <i class="fas fa-comment text-[20px] mb-[2px]"></i>
            <span class="text-[10px] font-semibold">对话</span>
          </div>
          <div class="flex flex-col items-center justify-center text-gray-400">
            <i class="far fa-address-book text-[20px] mb-[2px]"></i>
            <span class="text-[10px] font-medium">通讯录</span>
          </div>
          <div class="flex flex-col items-center justify-center text-gray-400">
            <i class="fas fa-users text-[20px] mb-[2px]"></i>
            <span class="text-[10px] font-medium">团队</span>
          </div>
          <div class="flex flex-col items-center justify-center text-gray-400">
            <i class="far fa-user text-[20px] mb-[2px]"></i>
            <span class="text-[10px] font-medium">设置</span>
          </div>
        </div>
      </nav>
    </div>

    <!-- ================== 2. 发起群聊页 ================== -->
    <div 
      :class="['fixed inset-0 bg-[#F2F2F7] z-30 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]', 
               currentPage === 'create-group' ? 'translate-x-0' : 'translate-x-full']"
    >
      <div class="bg-[#F9F9F9]/90 backdrop-blur-sm border-b border-gray-200 pt-[max(10px,env(safe-area-inset-top))] px-2 flex justify-between items-center h-[44px] shrink-0">
        <button 
          @click="closeCreateGroup"
          class="h-full px-2 text-[#007AFF] text-[17px]"
        >
          取消
        </button>
        <span class="font-bold text-[17px]">选择联系人</span>
        <button 
          @click="createGroup"
          :disabled="selectedContacts.length === 0"
          :class="['h-full px-2 text-[17px] font-bold transition-opacity', 
                   selectedContacts.length > 0 ? 'text-[#007AFF]' : 'text-gray-400 cursor-not-allowed opacity-50']"
        >
          创建
        </button>
      </div>
      <div class="flex-1 overflow-y-auto p-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div class="bg-white rounded-xl overflow-hidden mb-4 border-y border-[#C6C6C8]">
          <div 
            v-for="(contact, index) in contacts"
            :key="contact.id"
            @click="toggleSelect(contact.id)"
            class="flex items-center p-3 cursor-pointer active:bg-gray-50 relative"
          >
            <div 
              v-if="index < contacts.length - 1"
              class="absolute bottom-0 right-0 w-[calc(100%-12px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"
            ></div>
            <div 
              :class="['w-6 h-6 rounded-full mr-3 flex items-center justify-center transition-all', 
                       selectedContacts.includes(contact.id) ? 'bg-[#c52e37] border-transparent' : 'border border-gray-300']"
            >
              <i 
                v-if="selectedContacts.includes(contact.id)"
                class="fas fa-check text-xs text-white"
              ></i>
            </div>
            <img 
              :src="contact.avatar" 
              class="w-10 h-10 rounded-full mr-3"
            >
            <span class="text-[17px]">{{ contact.name }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ================== 3. 聊天详情页 ================== -->
    <div 
      :class="['fixed inset-0 bg-[#EFEFEF] z-20 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]', 
               currentPage === 'chat' ? 'translate-x-0' : 'translate-x-full']"
    >
      <div class="bg-[#F9F9F9]/90 backdrop-blur-sm border-b border-[#B2B2B2]/30 pt-[max(10px,env(safe-area-inset-top))] px-2 flex items-center justify-between h-[44px] shrink-0 z-10 relative">
        <button 
          @click="closeChat"
          class="h-full px-2 flex items-center text-[#007AFF] text-[17px] gap-1"
        >
          <i class="fas fa-chevron-left text-xl"></i> 
          <span class="font-normal -ml-1">消息</span>
        </button>
        <div 
          @click="openGroupProfile"
          class="flex flex-col items-center cursor-pointer"
        >
          <span class="text-[17px] font-semibold text-black leading-tight">{{ currentGroup?.name || '核心团队交流群' }}</span>
          <span class="text-[11px] text-gray-500 font-normal">{{ currentGroup?.memberCount || '500' }}人</span>
        </div>
        <div class="w-[70px] flex justify-end px-3">
          <i 
            @click="openGroupProfile"
            class="fas fa-ellipsis-h text-[#007AFF] text-lg cursor-pointer"
          ></i>
        </div>
      </div>
      
      <div 
        class="flex-1 bg-[#EFEFEF] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        :style="{ backgroundImage: `url('data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%239C9C9C' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E')` }"
      >
        <!-- 聊天内容区域 -->
      </div>

      <div class="bg-[#F6F6F6] border-t border-gray-300 px-2 py-2 flex items-end gap-2 pb-[env(safe-area-inset-bottom)] shrink-0">
        <div class="flex-1 bg-white rounded-2xl h-[36px] px-3 flex items-center text-gray-400">
          输入消息...
        </div>
      </div>
    </div>

    <!-- ================== 4. 群聊详情/管理页 ================== -->
    <div 
      :class="['fixed inset-0 bg-[#F2F2F7] z-30 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]', 
               currentPage === 'group-profile' ? 'translate-x-0' : 'translate-x-full']"
    >
      <!-- 导航栏 -->
      <div class="bg-[#F9F9F9]/90 backdrop-blur-sm border-b border-gray-200 pt-[max(10px,env(safe-area-inset-top))] px-2 flex items-center justify-between h-[44px] shrink-0 sticky top-0 z-10">
        <button 
          @click="closeGroupProfile"
          class="h-full px-2 flex items-center text-[#007AFF] text-[17px] gap-1"
        >
          <i class="fas fa-chevron-left text-xl"></i> 
          <span class="font-normal -ml-1">返回</span>
        </button>
        <span class="text-[17px] font-semibold">群组信息</span>
        <button 
          @click="editGroup"
          class="h-full px-2 text-[#007AFF] text-[17px]"
        >
          编辑
        </button>
      </div>

      <div class="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-10">
        
        <!-- 群头像与名称 -->
        <div class="bg-white p-4 flex flex-col items-center mb-4 border-b border-gray-200">
          <div class="w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-3xl font-bold mb-2">
            团
          </div>
          <h2 class="text-xl font-bold text-black">核心团队交流群</h2>
          <p class="text-gray-500 text-xs">{{ currentGroup?.memberCount || '500' }} 位成员</p>
        </div>

        <!-- 成员预览 -->
        <div class="bg-white p-3 mb-5 border-y border-gray-200">
          <div class="flex gap-4 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-1">
            <div class="flex flex-col items-center min-w-[50px]">
              <div class="w-12 h-12 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                <i class="fas fa-plus"></i>
              </div>
              <span class="text-[10px] text-gray-500 mt-1 truncate w-full text-center">邀请</span>
            </div>
            <!-- 成员列表 -->
            <div 
              v-for="member in groupMembers"
              :key="member.id"
              class="flex flex-col items-center min-w-[50px]"
            >
              <img 
                v-if="member.avatar"
                :src="member.avatar" 
                class="w-12 h-12 rounded-full"
              >
              <div 
                v-else
                class="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-500"
              >
                {{ member.name === '更多' ? '更多' : member.name.charAt(0) }}
              </div>
              <span class="text-[10px] text-gray-500 mt-1 truncate w-full text-center">{{ member.name }}</span>
            </div>
          </div>
        </div>

        <!-- 群管理 -->
        <div class="px-4 pb-1 text-gray-500 text-xs uppercase">群管理</div>
        <div class="mx-4 mb-5 bg-white border-y border-[#C6C6C8] rounded-none overflow-hidden">
          <div 
            @click="openGroupManage"
            class="p-3 flex justify-between items-center relative cursor-pointer active:bg-[#E5E5EA]"
          >
            <span class="text-[16px]">群管理权转让</span>
            <i class="fas fa-chevron-right text-gray-300 text-xs"></i>
            <div class="absolute bottom-0 right-0 w-[calc(100%-16px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
          </div>
          <div class="p-3 flex justify-between items-center relative cursor-pointer active:bg-[#E5E5EA]">
            <span class="text-[16px]">群聊邀请确认</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input 
                v-model="groupSettings.inviteConfirm"
                type="checkbox" 
                class="sr-only"
              >
              <div 
                :class="['w-[50px] h-[30px] rounded-full relative cursor-pointer transition-colors duration-200', 
                         groupSettings.inviteConfirm ? 'bg-[#34C759]' : 'bg-[#E5E5EA]']"
              >
                <div 
                  :class="['absolute top-[2px] left-[2px] w-[26px] h-[26px] bg-white rounded-full transition-transform duration-200 shadow-[0_2px_4px_rgba(0,0,0,0.2)]', 
                           groupSettings.inviteConfirm ? 'translate-x-[20px]' : 'translate-x-0']"
                ></div>
              </div>
            </label>
          </div>
        </div>

        <!-- 群设置 -->
        <div class="px-4 pb-1 text-gray-500 text-xs uppercase">群设置</div>
        <div class="mx-4 mb-5 bg-white border-y border-[#C6C6C8] rounded-none overflow-hidden">
          <!-- 全员禁言 -->
          <div class="p-3 flex justify-between items-center relative cursor-pointer active:bg-[#E5E5EA]">
            <div class="absolute bottom-0 right-0 w-[calc(100%-16px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <div class="flex flex-col">
              <span class="text-[16px]">全员禁言</span>
              <span class="text-[11px] text-gray-400">仅群主/管理员可发言</span>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input 
                v-model="groupSettings.muteAll"
                type="checkbox" 
                class="sr-only"
              >
              <div 
                :class="['w-[50px] h-[30px] rounded-full relative cursor-pointer transition-colors duration-200', 
                         groupSettings.muteAll ? 'bg-[#34C759]' : 'bg-[#E5E5EA]']"
              >
                <div 
                  :class="['absolute top-[2px] left-[2px] w-[26px] h-[26px] bg-white rounded-full transition-transform duration-200 shadow-[0_2px_4px_rgba(0,0,0,0.2)]', 
                           groupSettings.muteAll ? 'translate-x-[20px]' : 'translate-x-0']"
                ></div>
              </div>
            </label>
          </div>
          <!-- 禁止互加 -->
          <div class="p-3 flex justify-between items-center relative cursor-pointer active:bg-[#E5E5EA]">
            <div class="absolute bottom-0 right-0 w-[calc(100%-16px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <div class="flex flex-col">
              <span class="text-[16px]">禁止互加好友</span>
              <span class="text-[11px] text-gray-400">保护成员隐私</span>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input 
                v-model="groupSettings.blockAddFriend"
                type="checkbox" 
                class="sr-only"
              >
              <div 
                :class="['w-[50px] h-[30px] rounded-full relative cursor-pointer transition-colors duration-200', 
                         groupSettings.blockAddFriend ? 'bg-[#34C759]' : 'bg-[#E5E5EA]']"
              >
                <div 
                  :class="['absolute top-[2px] left-[2px] w-[26px] h-[26px] bg-white rounded-full transition-transform duration-200 shadow-[0_2px_4px_rgba(0,0,0,0.2)]', 
                           groupSettings.blockAddFriend ? 'translate-x-[20px]' : 'translate-x-0']"
                ></div>
              </div>
            </label>
          </div>
          <!-- 昵称保护 -->
          <div class="p-3 flex justify-between items-center relative cursor-pointer active:bg-[#E5E5EA]">
            <div class="absolute bottom-0 right-0 w-[calc(100%-16px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <span class="text-[16px]">群成员昵称保护</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input 
                v-model="groupSettings.nicknameProtect"
                type="checkbox" 
                class="sr-only"
              >
              <div 
                :class="['w-[50px] h-[30px] rounded-full relative cursor-pointer transition-colors duration-200', 
                         groupSettings.nicknameProtect ? 'bg-[#34C759]' : 'bg-[#E5E5EA]']"
              >
                <div 
                  :class="['absolute top-[2px] left-[2px] w-[26px] h-[26px] bg-white rounded-full transition-transform duration-200 shadow-[0_2px_4px_rgba(0,0,0,0.2)]', 
                           groupSettings.nicknameProtect ? 'translate-x-[20px]' : 'translate-x-0']"
                ></div>
              </div>
            </label>
          </div>
          <!-- 消息置顶 -->
          <div class="p-3 flex justify-between items-center relative cursor-pointer active:bg-[#E5E5EA]">
            <span class="text-[16px]">置顶群消息</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input 
                v-model="groupSettings.pinMessage"
                type="checkbox" 
                class="sr-only"
              >
              <div 
                :class="['w-[50px] h-[30px] rounded-full relative cursor-pointer transition-colors duration-200', 
                         groupSettings.pinMessage ? 'bg-[#34C759]' : 'bg-[#E5E5EA]']"
              >
                <div 
                  :class="['absolute top-[2px] left-[2px] w-[26px] h-[26px] bg-white rounded-full transition-transform duration-200 shadow-[0_2px_4px_rgba(0,0,0,0.2)]', 
                           groupSettings.pinMessage ? 'translate-x-[20px]' : 'translate-x-0']"
                ></div>
              </div>
            </label>
          </div>
        </div>

        <!-- 危险操作 -->
        <div class="mx-4 mb-8 bg-white border-y border-[#C6C6C8] rounded-none overflow-hidden">
          <div class="p-3 flex justify-center items-center relative cursor-pointer active:bg-[#E5E5EA]">
            <div class="absolute bottom-0 right-0 w-[calc(100%-16px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <span class="text-[16px] text-red-500">清空聊天记录</span>
          </div>
          <div class="p-3 flex justify-center items-center cursor-pointer active:bg-[#E5E5EA]">
            <span class="text-[16px] text-red-500">退出群聊</span>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 页面状态
const currentPage = ref('list') // 'list' | 'create-group' | 'chat' | 'group-profile'
const searchQuery = ref('')

// 当前群组
const currentGroup = ref({
  name: '核心团队交流群',
  memberCount: 500
})

// 联系人列表
const contacts = ref([
  {
    id: 1,
    name: '阿强',
    avatar: '/default-avatar.png'
  },
  {
    id: 2,
    name: '李财务',
    avatar: '/default-avatar.png'
  }
])

// 选中的联系人
const selectedContacts = ref([])

// 群成员列表
const groupMembers = ref([
  {
    id: 1,
    name: '王金主',
    avatar: '/default-avatar.png'
  },
  {
    id: 2,
    name: '我',
    avatar: '/default-avatar.png'
  },
  {
    id: 3,
    name: '李财务',
    avatar: '/default-avatar.png'
  },
  {
    id: 4,
    name: '更多'
  }
])

// 群设置
const groupSettings = ref({
  inviteConfirm: false,
  muteAll: false,
  blockAddFriend: true,
  nicknameProtect: false,
  pinMessage: true
})

// 显示创建菜单
const showCreateMenu = () => {
  // TODO: 显示编辑菜单
  console.log('显示创建菜单')
}

// 打开创建群聊页
const openCreateGroup = () => {
  currentPage.value = 'create-group'
  selectedContacts.value = []
}

// 关闭创建群聊页
const closeCreateGroup = () => {
  currentPage.value = 'list'
}

// 切换选择联系人
const toggleSelect = (contactId) => {
  const index = selectedContacts.value.indexOf(contactId)
  if (index > -1) {
    selectedContacts.value.splice(index, 1)
  } else {
    selectedContacts.value.push(contactId)
  }
}

// 创建群组
const createGroup = () => {
  if (selectedContacts.value.length === 0) return
  
  // TODO: 调用API创建群组
  console.log('创建群组，选中成员:', selectedContacts.value)
  
  // 创建成功后跳转到聊天页
  currentPage.value = 'chat'
}

// 打开聊天
const openChat = (name) => {
  currentPage.value = 'chat'
}

// 关闭聊天
const closeChat = () => {
  currentPage.value = 'list'
}

// 打开群资料页
const openGroupProfile = () => {
  currentPage.value = 'group-profile'
}

// 关闭群资料页
const closeGroupProfile = () => {
  currentPage.value = 'chat'
}

// 打开群管理
const openGroupManage = () => {
  // TODO: 打开群管理权转让页面
  console.log('打开群管理权转让')
}

// 编辑群组
const editGroup = () => {
  // TODO: 编辑群组资料
  console.log('编辑群组资料')
}
</script>

