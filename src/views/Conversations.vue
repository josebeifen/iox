<template>
  <div class="bg-white font-[-apple-system,BlinkMacSystemFont,sans-serif] h-screen w-screen overflow-hidden select-none [-webkit-tap-highlight-color:transparent]">
    
    <!-- ================== 1. 消息列表页 ================== -->
    <div 
      :class="['fixed inset-0 bg-white z-10 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]', 
               currentPage === 'list' ? 'translate-x-0' : 'translate-x-full']"
    >
      <!-- 顶部导航栏 -->
      <div class="bg-white pt-[max(10px,env(safe-area-inset-top))] px-4 pb-2 z-20 shrink-0 sticky top-0">

        <!-- 顶部标题栏 -->
<div class="flex justify-between items-center h-11 mb-1 px-2">

<!-- 左：编辑 / 取消 -->
<span
  @click="toggleEditMode"
  class="text-[17px] text-[#007AFF] cursor-pointer active:opacity-50"
>
  {{ isEditMode ? '取消' : '编辑' }}
</span>

<!-- 中：标题 -->
<span class="text-[17px] font-bold text-gray-900">
  爱国心
</span>

<!-- 右侧区域：包含 + 号 和 下拉菜单 -->
<div class="relative">

  <!-- 右：删除（编辑模式且有选中项时显示） -->
  <span
    v-if="isEditMode && selectedChats.length > 0"
    @click="handleDeleteSelected"
    class="text-[17px] text-[#FF3B30] cursor-pointer active:opacity-50"
  >
    删除({{ selectedChats.length }})
  </span>

  <!-- 编辑模式但没选中任何：占位保持对齐 -->
  <span v-else-if="isEditMode" class="w-8 block"></span>

  <!-- 非编辑模式：微信风格 + 号按钮 -->
   <div
     v-else
     @click.stop="togglePlusMenu"
     class="w-8 h-8 rounded-full bg-[#F2F2F2] flex items-center justify-center cursor-pointer active:opacity-60"
     data-plus-menu
   >
     <i class="fas fa-plus text-gray-700 text-base"></i>
   </div>

   <!-- 下拉菜单 -->
   <div
     v-if="isPlusMenuOpen"
     @click.stop
     class="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg border border-gray-200 z-50 overflow-hidden"
     data-plus-menu
   >
    <!-- 消息 -->
    <div
      class="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
      @click="onPlusAction('message')"
    >
      <i class="far fa-comment text-gray-700"></i>
      <span class="text-gray-800 text-[15px]">发起消息</span>
    </div>

    <!-- 发起群聊 -->
    <div
      class="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
      @click="onPlusAction('group')"
    >
      <i class="fas fa-users text-gray-700"></i>
      <span class="text-gray-800 text-[15px]">发起群聊</span>
    </div>

    <!-- 添加好友 -->
    <div
      class="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
      @click="onPlusAction('addFriend')"
    >
      <i class="fas fa-user-plus text-gray-700"></i>
      <span class="text-gray-800 text-[15px]">添加好友</span>
    </div>

    <!-- 扫一扫 -->
    <div
      class="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
      @click="onPlusAction('scan')"
    >
      <i class="fas fa-qrcode text-gray-700"></i>
      <span class="text-gray-800 text-[15px]"> 扫一扫</span>
    </div>
  </div>

</div>
</div>



        <div class="flex justify-between items-end pb-2">
          <h1 class="text-[34px] font-bold text-black tracking-tight leading-none">消息</h1>
        </div>
        <!-- 搜索框 -->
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

      <!-- 列表内容 -->
      <main class="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] relative pt-2 pb-[100px]">
        
        <!-- 会话列表 -->
        <div 
          v-for="(chat, index) in filteredChats" 
          :key="chat.id"
          @click="openChat(chat)"
          :class="['flex items-center px-4 py-2 cursor-pointer relative transition-colors', 
                   chat.bgColor || 'bg-white',
                   isEditMode && selectedChats.includes(chat.id) ? 'bg-[#E3F2FD]' : '',
                   'active:bg-[#F2F2F7]']"
        >
          <!-- 分割线 -->
          <div 
            v-if="index < filteredChats.length - 1"
            class="absolute bottom-0 right-0 w-[calc(100%-76px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"
          ></div>
          
          <!-- 编辑模式选择框 -->
          <div 
            v-if="isEditMode"
            class="mr-3 shrink-0 flex items-center justify-center w-6 h-6"
          >
            <div 
              :class="['w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
                       selectedChats.includes(chat.id) 
                         ? 'bg-[#007AFF] border-[#007AFF]' 
                         : 'border-gray-300']"
            >
              <i 
                v-if="selectedChats.includes(chat.id)"
                class="fas fa-check text-white text-xs"
              ></i>
            </div>
          </div>
          
          <!-- 头像 -->
          <div class="relative mr-3 shrink-0">
            <img 
              v-if="chat.avatar" 
              :src="chat.avatar" 
              class="w-[60px] h-[60px] rounded-full object-cover"
            >
            <div 
              v-else
              :class="['w-[60px] h-[60px] rounded-full flex items-center justify-center text-white text-2xl font-bold', chat.avatarBg]"
            >
              {{ chat.avatarText }}
            </div>
            <!-- 状态图标 -->
            <div 
              v-if="chat.statusIcon && !isEditMode"
              class="absolute bottom-0 right-0 bg-white rounded-full p-[2px]"
            >
              <i :class="chat.statusIcon"></i>
            </div>
          </div>
          
          <!-- 内容 -->
          <div class="flex-1 min-w-0 py-2">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-[17px] font-semibold text-black truncate">{{ chat.name }}</h3>
              <span class="text-[14px] text-gray-400">{{ chat.time }}</span>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-[15px] text-gray-500 truncate pr-4">
                <span v-if="chat.lastSender" class="text-[#c52e37]">{{ chat.lastSender }}:</span>
                {{ chat.lastMessage }}
              </p>
              <!-- 未读气泡 -->
              <div 
                v-if="chat.unread"
                :class="['text-white text-[13px] font-medium px-1.5 min-w-[20px] h-5 rounded-full flex items-center justify-center', 
                         chat.unreadColor || 'bg-[#c52e37]']"
              >
                {{ chat.unread }}
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- 底部导航 -->
      <nav class="fixed bottom-0 left-0 w-full bg-[rgba(249,249,249,0.94)] backdrop-blur-[20px] [-webkit-backdrop-filter:blur(20px)] border-t border-black/30 z-40 pb-[env(safe-area-inset-bottom)]">
        <div class="grid grid-cols-4 h-[50px]">
          <div 
            @click="switchTab(0)"
            class="flex flex-col items-center justify-center cursor-pointer"
          >
            <i class="fas fa-comment text-[20px] text-[#c52e37] mb-[2px]"></i>
            <span class="text-[10px] text-[#c52e37] font-semibold">对话</span>
          </div>
          <div 
            @click="switchTab(1)"
            class="flex flex-col items-center justify-center cursor-pointer"
          >
            <i class="fas fa-address-book text-[20px] text-gray-400 mb-[2px]"></i>
            <span class="text-[10px] text-gray-500 font-medium">通讯录</span>
          </div>
          <div 
            @click="switchTab(2)"
            class="flex flex-col items-center justify-center cursor-pointer"
          >
            <i class="fas fa-users text-[20px] text-gray-400 mb-[2px]"></i>
            <span class="text-[10px] text-gray-500 font-medium">团队</span>
          </div>
          <div 
            @click="switchTab(3)"
            class="flex flex-col items-center justify-center cursor-pointer"
          >
            <i class="fas fa-cog text-[20px] text-gray-400 mb-[2px]"></i>
            <span class="text-[10px] text-gray-500 font-medium">设置</span>
          </div>
        </div>
      </nav>
    </div>

    <!-- ================== 2. 聊天详情页 ================== -->
    <div 
      v-if="currentChat"
      :class="['fixed inset-0 bg-[#EFEFEF] z-[100] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]', 
               currentPage === 'chat' ? 'translate-x-0' : 'translate-x-full']"
    >
      <!-- 顶部导航 -->
      <div class="bg-[#EDEDED] border-b border-gray-300/50 relative z-40 h-[66px] flex justify-between items-center px-3 shrink-0 shadow-sm pt-[max(12px,env(safe-area-inset-top))]">
        <button 
          @click="closeChat"
          class="w-10 h-10 flex items-center justify-start text-gray-800 active:opacity-50"
        >
          <i class="fas fa-chevron-left text-lg"></i>
        </button>
        <div 
          @click="showProfile"
          class="font-bold text-[16px] text-gray-900 cursor-pointer leading-[30px]"
        >
          {{ currentChat?.name || '聊天' }}
        </div>
        <button 
          @click="showProfile"
          class="w-10 h-10 flex items-center justify-end text-gray-800 active:opacity-50"
        >
          <i class="fas fa-ellipsis-h"></i>
        </button>
      </div>

      <!-- 聊天区域 -->
      <div 
        ref="chatAreaRef"
        @click="closePanel"
        class="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] bg-[#ececec] pb-4 min-h-0"
        :style="{ backgroundImage: `url('data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%239C9C9C' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E')` }"
      >
        <!-- 消息为空提示 -->
        <div v-if="messages.length === 0" class="text-center py-8 text-gray-400 text-sm">
          暂无消息
        </div>

        <!-- 消息列表 -->
        <template v-for="(msg, index) in messages" :key="index">
          <!-- 对方消息 - 文本 -->
          <div v-if="!msg.isSelf && msg.type === 'text'" class="flex flex-col items-start max-w-[85%] group">
            <div class="bg-white text-black rounded-[18px] rounded-bl-[4px] max-w-[75%] px-3 py-2 text-base leading-[1.4] shadow-[0_1px_1px_rgba(0,0,0,0.05)] relative">
              <!-- 气泡尾巴 -->
              <div class="absolute bottom-0 -left-1.5 w-2.5 h-5 bg-[radial-gradient(circle_at_top_left,transparent_10px,#FFFFFF_11px)]"></div>
              {{ msg.content }}
              <span class="float-right text-[11px] text-[#A1AAB3] mt-2 ml-2">{{ msg.time }}</span>
            </div>
          </div>

          <!-- 对方消息 - 图片 -->
          <div v-else-if="!msg.isSelf && msg.type === 'image'" class="flex flex-col items-start max-w-[85%] group">
            <div class="rounded-[12px] overflow-hidden max-w-[75%] shadow-sm relative">
              <img 
                :src="msg.thumbnailUrl || msg.imageUrl" 
                :alt="'图片'"
                @click="previewImage(msg.imageUrl)"
                class="max-w-full max-h-[300px] object-contain cursor-pointer active:opacity-90 transition-opacity bg-gray-100"
              />
            </div>
            <div class="flex items-center gap-1 mt-1 ml-1">
              <span class="text-[11px] text-gray-500">{{ msg.time }}</span>
            </div>
          </div>

          <!-- 已撤回的消息提示 -->
          <div v-else-if="msg.recalled" class="flex flex-col items-center w-full py-2">
            <div class="text-xs text-gray-400 italic">
              {{ msg.isSelf ? '你撤回了一条消息' : `${msg.senderName || currentChat?.name || '对方'}撤回了一条消息` }}
            </div>
          </div>

          <!-- 自己发的文本消息 -->
          <div 
            v-else-if="msg.isSelf && msg.type === 'text'" 
            @contextmenu.prevent="showMessageMenuHandler(msg, $event)"
            @touchstart="handleMessageTouchStart(msg, $event)"
            @touchend="handleMessageTouchEnd"
            class="flex flex-col items-end w-full relative"
          >
            <div class="bg-[#95ec69] text-black rounded-[18px] rounded-br-[4px] max-w-[75%] px-3 py-2 text-base leading-[1.4] shadow-[0_1px_1px_rgba(0,0,0,0.05)] relative">
              <!-- 气泡尾巴 -->
              <div class="absolute bottom-0 -right-1.5 w-2.5 h-5 bg-[radial-gradient(circle_at_top_right,transparent_10px,#95ec69_11px)] scale-x-[-1]"></div>
              {{ msg.content }}
            </div>
            <div class="flex items-center gap-1 mt-1 mr-1">
              <span class="text-[11px] text-gray-500">{{ msg.time }}</span>
              <i :class="msg.read ? 'fas fa-check-double text-[10px] text-[#c52e37]' : 'fas fa-check text-[10px] text-gray-400'"></i>
            </div>
          </div>

          <!-- 自己发的图片消息 -->
          <div 
            v-else-if="msg.isSelf && msg.type === 'image'" 
            @contextmenu.prevent="showMessageMenuHandler(msg, $event)"
            @touchstart="handleMessageTouchStart(msg, $event)"
            @touchend="handleMessageTouchEnd"
            class="flex flex-col items-end w-full relative"
          >
            <div class="rounded-[12px] overflow-hidden max-w-[75%] shadow-sm relative">
              <img 
                :src="msg.thumbnailUrl || msg.imageUrl" 
                :alt="'图片'"
                @click="previewImage(msg.imageUrl)"
                class="max-w-full max-h-[300px] object-contain cursor-pointer active:opacity-90 transition-opacity bg-gray-100"
                :class="{ 'opacity-50': msg.pending, 'opacity-70': msg.failed }"
              />
              <!-- 加载中指示器 -->
              <div v-if="msg.pending" class="absolute inset-0 flex items-center justify-center bg-black/20">
                <i class="fas fa-spinner fa-spin text-white text-lg"></i>
              </div>
              <!-- 失败重试 -->
              <div v-if="msg.failed" class="absolute inset-0 flex items-center justify-center bg-black/30">
                <button 
                  @click="retrySendImage(msg)"
                  class="text-white text-xs bg-[#c52e37] px-3 py-1 rounded-full"
                >
                  重试
                </button>
              </div>
            </div>
            <div class="flex items-center gap-1 mt-1 mr-1">
              <span class="text-[11px] text-gray-500">{{ msg.time }}</span>
              <i :class="msg.read ? 'fas fa-check-double text-[10px] text-[#c52e37]' : 'fas fa-check text-[10px] text-gray-400'"></i>
            </div>
          </div>

          <!-- 对方发的图片消息 -->
          <div v-else-if="!msg.isSelf && msg.type === 'image'" class="flex flex-col items-start max-w-[85%]">
            <div class="rounded-[12px] overflow-hidden max-w-[75%] shadow-sm relative">
              <img 
                :src="msg.thumbnailUrl || msg.imageUrl" 
                :alt="'图片'"
                @click="previewImage(msg.imageUrl)"
                class="max-w-full max-h-[300px] object-contain cursor-pointer active:opacity-90 transition-opacity bg-gray-100"
              />
            </div>
            <div class="flex items-center gap-1 mt-1 ml-1">
              <span class="text-[11px] text-gray-500">{{ msg.time }}</span>
            </div>
          </div>

          <!-- 红包消息 -->
          <div 
            v-else-if="msg.type === 'redpacket'"
            @click="showRedPacket('view', msg.amount)"
            class="flex flex-col items-end w-full"
          >
            <div class="bg-[#c52e37] w-[260px] rounded-2xl overflow-hidden shadow-sm relative active:opacity-90 transition-opacity cursor-pointer">
              <div class="p-3.5 flex items-center gap-3 text-white">
                <div class="w-10 h-10 bg-[#D4B06A] rounded-full flex items-center justify-center text-[#c52e37] text-xl">
                  <i class="fas fa-gift"></i>
                </div>
                <div class="flex-1 text-left">
                  <div class="font-medium text-[16px]">{{ msg.blessing || '恭喜发财' }}</div>
                  <div class="text-white/80 text-xs mt-0.5">查看红包</div>
                </div>
              </div>
              <div class="bg-white/10 px-3.5 py-1.5 text-[11px] text-white/80">
                爱国心红包
              </div>
            </div>
            <div class="flex items-center gap-1 mt-1 mr-1">
              <span class="text-[11px] text-gray-500">{{ msg.time }}</span>
              <i class="fas fa-check-double text-[10px] text-[#c52e37]"></i>
            </div>
          </div>

          <!-- 语音消息 -->
          <div v-else-if="msg.type === 'voice'" class="flex flex-col w-full" :class="msg.isSelf ? 'items-end' : 'items-start'">
            <div 
              @click="playVoiceMessage(msg)"
              :class="['rounded-[18px] min-w-[80px] px-3 py-2 flex items-center gap-2 cursor-pointer active:opacity-80 relative transition-all',
                       msg.isSelf 
                         ? 'bg-[#95ec69] text-black rounded-br-[4px]' 
                         : 'bg-white text-gray-800 rounded-bl-[4px] border border-gray-200']"
            >
              <!-- 气泡尾巴 -->
              <div 
                v-if="msg.isSelf"
                class="absolute bottom-0 -right-1.5 w-2.5 h-5 bg-[radial-gradient(circle_at_top_right,transparent_10px,#95ec69_11px)] scale-x-[-1]"
              ></div>
              <div 
                v-else
                class="absolute bottom-0 -left-1.5 w-2.5 h-5 bg-[radial-gradient(circle_at_top_left,transparent_10px,white_11px)]"
              ></div>
              
              <span class="text-[15px] font-medium">{{ msg.duration }}"</span>
              <!-- 播放图标，播放时有波形动画 -->
              <div 
                :class="['flex items-center gap-0.5 h-4',
                         msg.isSelf ? 'text-black' : 'text-gray-600']"
              >
                <template v-if="msg.isPlaying">
                  <!-- 播放时的波形动画 -->
                  <div class="flex items-end gap-0.5 h-4">
                    <div 
                      class="w-0.5 bg-current rounded-full voice-wave-1"
                      :class="msg.isSelf ? 'bg-white' : 'bg-gray-600'"
                    ></div>
                    <div 
                      class="w-0.5 bg-current rounded-full voice-wave-2"
                      :class="msg.isSelf ? 'bg-white' : 'bg-gray-600'"
                    ></div>
                    <div 
                      class="w-0.5 bg-current rounded-full voice-wave-3"
                      :class="msg.isSelf ? 'bg-white' : 'bg-gray-600'"
                    ></div>
                  </div>
                </template>
                <template v-else>
                  <!-- 未播放时的静态图标 -->
                  <i class="fas fa-rss transform rotate-90 text-[14px]"></i>
                </template>
              </div>
            </div>
            <div class="flex items-center gap-1 mt-1" :class="msg.isSelf ? 'mr-1' : 'ml-1'">
              <span class="text-[11px] text-gray-500">{{ msg.time }}</span>
              <i v-if="msg.isSelf" :class="['text-[10px]', msg.read ? 'text-blue-500' : 'text-gray-400', 'fas fa-check']"></i>
            </div>
          </div>
        </template>
      </div>

      <!-- 底部输入栏 -->
      <footer class="bg-[#F7F7F7] border-t border-gray-200 shrink-0 relative z-40 safe-bottom pb-[env(safe-area-inset-bottom)]">
        <div class="px-2.5 py-2 flex items-center gap-2 min-h-[56px]">
          <!-- 语音按钮（麦克风 ↔ 键盘切换） -->
          <div 
            @click="toggleVoiceMode"
            class="w-8 h-8 rounded-full flex items-center justify-center text-gray-700 active:bg-gray-200 cursor-pointer transition-colors shrink-0"
          >
            <i 
              :class="isVoiceMode ? 'fas fa-keyboard text-xl text-gray-600' : 'fas fa-microphone text-xl text-gray-600'"
            ></i>
          </div>

          <div class="flex-1 relative min-h-[42px] flex items-center">
            <!-- 文本输入框 -->
            <textarea 
              v-if="!isVoiceMode"
              v-model="inputText"
              @input="handleInput"
              ref="inputRef"
              rows="1"
              class="w-full bg-white rounded-[6px] px-3 py-2.5 text-[15px] text-black outline-none border-none resize-none h-[42px] min-h-[42px] max-h-24 shadow-sm caret-[#c52e37] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              placeholder=""
              style="line-height: 1.5; box-sizing: border-box; overflow-y: auto; overflow-x: hidden;"
            ></textarea>
            <!-- 语音按钮 -->
            <button 
              v-else
              @touchstart.prevent="startRecord"
              @touchend.prevent="stopRecord"
              :class="['w-full bg-white rounded-[6px] h-[42px] min-h-[42px] text-[15px] font-bold text-gray-800 shadow-sm select-none touch-none active:bg-gray-200 flex items-center justify-center', 
                       isRecording ? 'voice-recording' : '']"
              id="voiceBtn"
              style="box-sizing: border-box;"
            >
              {{ isRecording ? '松开 发送' : '按住 说话' }}
            </button>
          </div>




          <!-- 表情按钮 -->
          <div 
            @click="togglePanel('emoji')"
            class="w-8 h-8 rounded-full flex items-center justify-center text-gray-700 active:bg-gray-200 cursor-pointer transition-colors shrink-0"
          >
            <i class="far fa-smile text-2xl"></i>
          </div>

          <!-- 发送/更多按钮容器（+号 ↔ 键盘切换） -->
          <div class="relative w-8 h-8 flex items-center justify-center shrink-0">
            <!-- 更多按钮（+号）- 只在无输入且面板关闭时显示 -->
            <div 
              v-if="!inputText.trim() && !showAttachPanel"
              @click="togglePanel('more')"
              :class="['w-7 h-7 rounded-full flex items-center justify-center text-gray-700 active:bg-gray-200 cursor-pointer border border-gray-500/50 absolute transition-all duration-200 scale-100']"
              id="plusBtn"
            >
              <i class="fas fa-plus text-base"></i>
            </div>
            <!-- 键盘按钮 - 面板打开时显示，点击收起面板并显示键盘 -->
            <div 
              v-if="showAttachPanel && !inputText.trim()"
              @click="closePanelAndFocus"
              :class="['w-7 h-7 rounded-full flex items-center justify-center text-gray-700 active:bg-gray-200 cursor-pointer border border-gray-500/50 absolute transition-all duration-200 scale-100']"
              id="keyboardBtn"
            >
              <i class="fas fa-keyboard text-base"></i>
            </div>
            <!-- 发送按钮（红色小飞机图标） -->
            <button 
              v-if="inputText.trim()"
              @click="sendMessage"
              :class="['w-9 h-9 bg-[#c52e37] text-white rounded-full shadow-sm active:scale-95 active:opacity-90 transition-all duration-200 flex items-center justify-center']"
              id="sendBtn"
            >
              <i class="fas fa-paper-plane text-sm"></i>
            </button>
          </div>
        </div>

        <!-- 附件面板 -->
        <div 
          :class="['h-0 bg-[#F7F7F7] border-t border-gray-200 transition-[height] duration-250 ease-out overflow-hidden', 
                   showAttachPanel ? 'h-[280px]' : '']"
          id="panelContainer"
        >
          <!-- 隐藏的文件输入（用于相册和拍照） -->
          <input
            ref="imageInputRef"
            type="file"
            accept="image/*"
            class="hidden"
            @change="handleImageSelect"
          />
          <input
            ref="cameraInputRef"
            type="file"
            accept="image/*"
            capture="environment"
            class="hidden"
            @change="handleImageSelect"
          />

          <!-- 更多面板 -->
          <div class="h-full grid grid-cols-4 gap-y-6 pt-6 px-6">
            <div @click="openImagePicker" class="flex flex-col items-center gap-1.5 cursor-pointer active:opacity-60">
              <div class="w-[55px] h-[55px] bg-white rounded-xl flex items-center justify-center text-gray-600 shadow-sm border border-gray-200">
                <i class="far fa-image text-2xl"></i>
              </div>
              <span class="text-[11px] text-gray-500">相册</span>
            </div>
            <div @click="openCamera" class="flex flex-col items-center gap-1.5 cursor-pointer active:opacity-60">
              <div class="w-[55px] h-[55px] bg-white rounded-xl flex items-center justify-center text-gray-600 shadow-sm border border-gray-200">
                <i class="fas fa-camera text-xl"></i>
              </div>
              <span class="text-[11px] text-gray-500">拍摄</span>
            </div>
            <div @click="openTransfer" class="flex flex-col items-center gap-1.5 cursor-pointer active:opacity-60">
              <div class="w-[55px] h-[55px] bg-white rounded-xl flex items-center justify-center text-[#c52e37] shadow-sm border border-gray-200">
                <i class="fas fa-paper-plane text-xl"></i>
              </div>
              <span class="text-[11px] text-gray-500">转账</span>
            </div>
            <!-- 红包入口 -->
            <div @click="openRedPacketInput" class="flex flex-col items-center gap-1.5 cursor-pointer active:opacity-60">
              <div class="w-[55px] h-[55px] bg-white rounded-xl flex items-center justify-center text-[#FA9D3B] shadow-sm border border-gray-200">
                <i class="fas fa-envelope text-xl"></i>
              </div>
              <span class="text-[11px] text-gray-500">红包</span>
            </div>
          </div>
          
          <!-- 表情面板（预留，当前隐藏） -->
          <div class="hidden h-full flex flex-col">
            <div class="flex-1 overflow-y-auto p-4 grid grid-cols-8 gap-4 text-2xl">
              <span>😀</span><span>😂</span><span>👍</span><span>🌹</span>
              <span>🙏</span><span>🎉</span><span>🤝</span><span>❤️</span>
              <span>👋</span><span>👌</span><span>💩</span><span>🐷</span>
            </div>
            <div class="h-10 border-t flex items-center px-2 bg-white shrink-0">
              <div class="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-lg text-lg">😀</div>
              <div class="w-9 h-9 flex items-center justify-center text-gray-400 text-lg ml-2"><i class="far fa-heart"></i></div>
            </div>
          </div>
        </div>
      </footer>

      <!-- 录音指示器 -->
      <div 
        v-if="isRecording"
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/70 text-white rounded-2xl w-36 h-36 flex flex-col items-center justify-center z-50"
      >
        <i class="fas fa-microphone text-4xl mb-4 animate-pulse text-[#c52e37]"></i>
        <span class="text-sm font-bold">正在录音...</span>
      </div>
    </div>

    <!-- ================== 3. 用户资料页 ================== -->
    <div 
      :class="['fixed inset-0 bg-[#F2F2F7] z-[60] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]', 
               currentPage === 'profile' ? 'translate-x-0' : 'translate-x-full']"
    >
      <!-- 导航栏 -->
      <div class="bg-[#F2F2F7] pt-[max(10px,env(safe-area-inset-top))] px-2 flex justify-between items-center h-[44px] shrink-0 sticky top-0 z-10">
        <button 
          @click="closeProfile"
          class="h-full px-2 flex items-center text-[#007AFF] text-[17px] gap-1 active:opacity-50"
        >
          <i class="fas fa-chevron-left text-xl"></i> 
          <span class="font-normal -ml-1">返回</span>
        </button>
        <span class="font-bold text-[17px]">个人信息</span>
        <button class="h-full px-4 text-[#007AFF] text-[17px]">编辑</button>
      </div>

      <!-- 资料内容 -->
      <div class="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <!-- 头像区域 -->
        <div class="bg-white mb-6 py-6 flex flex-col items-center">
          <img 
            :src="currentChat?.avatar || '/default-avatar.png'" 
            class="w-24 h-24 rounded-full mb-3 shadow-sm border border-gray-100"
          >
          <h1 class="text-2xl font-bold text-black mb-1">{{ currentChat?.name || '' }}</h1>
          <p class="text-gray-400 text-sm mb-4">在线</p>
          
          <div class="flex gap-4">
            <div 
              @click="sendMessageFromProfile"
              class="flex flex-col items-center gap-1 cursor-pointer active:opacity-60"
            >
              <div class="w-10 h-10 rounded-full bg-[#007AFF] text-white flex items-center justify-center shadow-sm">
                <i class="fas fa-comment-alt"></i>
              </div>
              <span class="text-[11px] text-[#007AFF] font-medium">发消息</span>
            </div>
            <div 
              @click="startVideoCall"
              class="flex flex-col items-center gap-1 cursor-pointer active:opacity-60"
            >
              <div class="w-10 h-10 rounded-full bg-[#007AFF] text-white flex items-center justify-center shadow-sm">
                <i class="fas fa-video"></i>
              </div>
              <span class="text-[11px] text-[#007AFF] font-medium">视频</span>
            </div>
            <div 
              @click="startVoiceCall"
              class="flex flex-col items-center gap-1 cursor-pointer active:opacity-60"
            >
              <div class="w-10 h-10 rounded-full bg-[#007AFF] text-white flex items-center justify-center shadow-sm">
                <i class="fas fa-phone-alt"></i>
              </div>
              <span class="text-[11px] text-[#007AFF] font-medium">通话</span>
            </div>
          </div>
        </div>

        <!-- 信息列表 -->
        <div class="mx-4 mb-6 rounded-xl overflow-hidden bg-white border-y border-[#C6C6C8]">
          <div class="bg-white p-3 pl-4 relative">
            <div class="absolute bottom-0 right-0 w-[calc(100%-16px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <div class="flex-1">
              <div class="text-[16px] text-black">{{ currentChat?.phone || '138 0000 8888' }}</div>
              <div class="text-[12px] text-gray-400">手机</div>
            </div>
          </div>
          <div class="bg-white p-3 pl-4 relative">
            <div class="absolute bottom-0 right-0 w-[calc(100%-16px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <div class="flex-1">
              <div class="text-[16px] text-[#007AFF]">@{{ currentChat?.id || 'user' }}</div>
              <div class="text-[12px] text-gray-400">用户ID</div>
            </div>
          </div>
          <div class="bg-white p-3 pl-4">
            <div class="flex-1">
              <div class="text-[16px] text-black">{{ currentChat?.bio || '爱国心团队高级合伙人，专注公益。' }}</div>
              <div class="text-[12px] text-gray-400">个人简介</div>
            </div>
          </div>
        </div>

        <div class="mx-4 mb-6 rounded-xl overflow-hidden bg-white border-y border-[#C6C6C8]">
          <div class="bg-white p-3 pl-4 flex justify-between items-center cursor-pointer active:bg-[#E5E5EA] relative">
            <div class="absolute bottom-0 right-0 w-[calc(100%-16px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <span class="text-[16px] text-black">通知</span>
            <div class="flex items-center gap-2">
              <span class="text-[16px] text-gray-400">开</span>
              <i class="fas fa-chevron-right text-gray-300 text-xs"></i>
            </div>
          </div>
          <div class="bg-white p-3 pl-4 flex justify-between items-center cursor-pointer active:bg-[#E5E5EA]">
            <span class="text-[16px] text-black">共享媒体</span>
            <div class="flex items-center gap-2">
              <span class="text-[16px] text-gray-400">12</span>
              <i class="fas fa-chevron-right text-gray-300 text-xs"></i>
            </div>
          </div>
        </div>

        <div class="mx-4 mb-8 rounded-xl overflow-hidden bg-white border-y border-[#C6C6C8]">
          <div class="bg-white p-3 pl-4 text-[#007AFF] cursor-pointer active:bg-[#E5E5EA]">分享联系人</div>
          <div class="bg-white p-3 pl-4 text-[#FF3B30] cursor-pointer active:bg-[#E5E5EA] relative">
            <div class="absolute bottom-0 right-0 w-[calc(100%-16px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            拉黑用户
          </div>
          <div class="bg-white p-3 pl-4 text-[#FF3B30] cursor-pointer active:bg-[#E5E5EA]">删除联系人</div>
        </div>
      </div>
    </div>

    <!-- ================== 弹窗层 ================== -->
    
    <!-- 遮罩层 -->
    <transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="showModal"
        @click="closeAllModals"
        class="fixed inset-0 bg-black/40 z-[90] backdrop-blur-sm"
      ></div>
    </transition>

    <!-- 红包输入弹窗 -->
    <transition
      enter-active-class="transition-transform duration-300 ease-out"
      enter-from-class="translate-y-full"
      enter-to-class="translate-y-0"
      leave-active-class="transition-transform duration-300 ease-in"
      leave-from-class="translate-y-0"
      leave-to-class="translate-y-full"
    >
      <div 
        v-if="showRedPacketInput"
        class="fixed bottom-0 left-0 w-full bg-white h-[85vh] rounded-t-2xl z-[100] flex flex-col pb-[env(safe-area-inset-bottom)]"
      >
        <div class="flex justify-between items-center p-4 border-b">
          <span 
            @click="closeAllModals"
            class="text-gray-500 text-[16px] cursor-pointer"
          >
            取消
          </span>
          <span class="font-bold text-[17px]">发红包</span>
          <span class="w-8"></span>
        </div>
        <div class="p-6 flex-1 overflow-y-auto">
          <div class="flex items-center justify-between mb-4 bg-gray-50 p-4 rounded-xl">
            <span class="text-[16px] font-medium">金额</span>
            <input 
              v-model="redPacketAmount"
              @input="checkRpInput"
              type="number" 
              placeholder="0.00" 
              class="text-right text-2xl outline-none w-32 bg-transparent"
            >
            <span class="ml-2">元</span>
          </div>
          <div class="flex items-center justify-between mb-8 bg-gray-50 p-4 rounded-xl">
            <span class="text-[16px] font-medium">留言</span>
            <input 
              v-model="redPacketBlessing"
              type="text" 
              placeholder="恭喜发财，大吉大利" 
              class="text-right text-sm outline-none w-48 bg-transparent"
            >
          </div>
          <div class="text-5xl font-bold text-center py-4 mb-4">¥ {{ redPacketAmount || '0.00' }}</div>
          <button 
            @click="showPwdModal"
            class="w-full bg-[#c52e37] text-white py-3.5 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform"
          >
            塞钱进红包
          </button>
        </div>
      </div>
    </transition>

    <!-- 支付密码键盘 -->
    <transition
      enter-active-class="transition-transform duration-300 ease-out"
      enter-from-class="translate-y-full"
      enter-to-class="translate-y-0"
      leave-active-class="transition-transform duration-300 ease-in"
      leave-from-class="translate-y-0"
      leave-to-class="translate-y-full"
    >
      <div 
        v-if="showPwdKeyboard"
        class="fixed bottom-0 left-0 w-full bg-[#F2F2F7] z-[110] pb-[env(safe-area-inset-bottom)]"
      >
        <div class="bg-white p-4 text-center relative border-b">
          <h3 class="font-bold text-[17px]">请输入支付密码</h3>
          <i 
            @click="closeAllModals"
            class="fas fa-times absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 p-2 text-xl cursor-pointer"
          ></i>
        </div>
        <div class="p-8 flex justify-center gap-3 bg-white mb-px">
          <div 
            v-for="i in 6" 
            :key="i"
            class="w-12 h-12 border rounded-xl flex items-center justify-center bg-gray-50"
          >
            <div 
              :class="['w-3 h-3 bg-black rounded-full transition-all duration-100', 
                       i <= payPassword.length ? 'opacity-100 scale-100' : 'opacity-0 scale-50']"
            ></div>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-px bg-[#D2D5DB]">
          <button 
            v-for="num in [1,2,3,4,5,6,7,8,9]"
            :key="num"
            @click="inputPassword(num.toString())"
            class="bg-white py-3.5 text-2xl text-center active:bg-gray-200 font-medium"
          >
            {{ num }}
          </button>
          <div class="bg-[#D2D5DB] py-3.5"></div>
          <button 
            @click="inputPassword('0')"
            class="bg-white py-3.5 text-2xl text-center active:bg-gray-200 font-medium"
          >
            0
          </button>
          <button 
            @click="deletePassword"
            class="bg-[#D2D5DB] py-3.5 text-center flex items-center justify-center active:bg-white"
          >
            <i class="fas fa-backspace text-xl"></i>
          </button>
        </div>
      </div>
    </transition>

    <!-- 红包详情弹窗 -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div 
        v-if="showRedPacketDetail"
        class="fixed inset-0 z-[120] flex items-center justify-center"
      >
        <div 
          @click="showRedPacketDetail = false"
          class="absolute inset-0 bg-black/80 backdrop-blur-sm"
        ></div>
        <div class="w-[300px] h-[450px] bg-[#c52e37] rounded-2xl relative z-10 flex flex-col items-center pt-12 overflow-hidden shadow-2xl">
          <div class="w-[150%] h-[400px] bg-[#B0222A] rounded-[50%] absolute -top-[280px]"></div>
          <img 
            src="/default-avatar.png" 
            class="w-16 h-16 rounded-full border-4 border-[#B0222A] relative z-10 mb-2"
          >
          <div class="text-[#F3E5C2] relative z-10 font-medium">我发的红包</div>
          <div class="text-white/80 text-sm mt-1 relative z-10">{{ viewingRedPacket?.blessing || '恭喜发财，大吉大利' }}</div>
          <div 
            @click="openRedPacketAction"
            class="mt-20 w-24 h-24 bg-[#D4B06A] rounded-full flex items-center justify-center border-4 border-[#F3E5C2] shadow-lg cursor-pointer active:scale-95 transition-transform z-10"
          >
            <span class="text-[#c52e37] text-4xl font-bold font-serif">開</span>
          </div>
          <div class="absolute bottom-8 text-white/50 text-xs flex items-center gap-1">
            <i class="fas fa-shield-alt"></i> 资金安全保障中
          </div>
        </div>
      </div>
    </transition>

    <!-- 消息长按菜单 -->
    <transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div 
        v-if="showMessageMenu && selectedMessage"
        @click.stop
        class="fixed bg-white rounded-lg shadow-lg py-1 z-[200] min-w-[120px] border border-gray-200"
        :style="{ 
          left: menuPosition.x + 'px', 
          top: (menuPosition.y - 50) + 'px',
          transform: 'translateX(-50%)'
        }"
      >
        <button 
          @click="copyMessage"
          class="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition-colors flex items-center gap-2"
        >
          <i class="fas fa-copy text-xs"></i>
          <span>复制</span>
        </button>
        <div class="border-t border-gray-100 my-1"></div>
        <button 
          @click="recallMessage"
          class="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition-colors flex items-center gap-2"
        >
          <i class="fas fa-undo text-xs"></i>
          <span>撤回</span>
        </button>
        <button 
          @click="showMessageMenu = false"
          class="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition-colors"
        >
          取消
        </button>
      </div>
    </transition>

    <!-- 点击外部关闭菜单 -->
    <div 
      v-if="showMessageMenu"
      @click="showMessageMenu = false"
      class="fixed inset-0 z-[199]"
    ></div>

    <!-- 图片预览模态框 -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="showImagePreview"
        @click="closeImagePreview"
        class="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center"
      >
        <!-- 图片容器 -->
        <div class="relative w-full h-full flex items-center justify-center p-4">
          <img 
            :src="previewImageUrl" 
            alt="预览图片"
            @click.stop
            class="max-w-full max-h-full object-contain"
          />
          
          <!-- 关闭按钮 -->
          <button
            @click="closeImagePreview"
            class="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <i class="fas fa-times text-lg"></i>
          </button>
          
          <!-- 保存按钮 -->
          <button
            @click.stop="saveImage"
            class="absolute bottom-6 right-6 bg-[#c52e37] text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-[#a8252f] transition-colors shadow-lg"
          >
            <i class="fas fa-download text-sm"></i>
            <span class="text-sm font-medium">保存</span>
          </button>
        </div>
      </div>
    </transition>

    <!-- Toast -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div 
        v-if="toastMessage"
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-2.5 rounded-full text-sm z-[100] shadow-lg backdrop-blur-sm"
      >
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import imService from '@/services/im.js'
import { useIM } from '@/composables/useIM'
import { useUnreadStore } from '@/stores/unreadStore'
import { useUserStore } from '@/stores/userStore'

const router = useRouter()
const userStore = useUserStore()

// ========== 【登录检查】确保用户已登录 ==========
// 在组件加载时立即检查登录状态
const checkLogin = () => {
  const userId = localStorage.getItem('juggleim_user_id')
  const token = localStorage.getItem('juggleim_token')
  const isLoggedIn = !!(userId && token)
  
  if (!isLoggedIn) {
    console.log('[Conversations] 未登录，重定向到登录页')
    router.replace({ name: 'Login' })
    return false
  }
  return true
}

// 立即检查登录状态
if (!checkLogin()) {
  // 如果未登录，停止后续初始化
}

// ========== 【IM 连接管理】使用统一的 useIM hook ==========
const { ensureConnected } = useIM()

// ========== 【未读消息管理】使用 unreadStore ==========
const unreadStore = useUnreadStore()

// 页面状态
const currentPage = ref('list') // 'list' | 'chat' | 'profile'
const searchQuery = ref('')
const showAttachPanel = ref(false)
const showModal = ref(false)

// 编辑模式
const isEditMode = ref(false)
const selectedChats = ref([])

// + 号菜单
const isPlusMenuOpen = ref(false)

// 当前聊天
const currentChat = ref(null)




// ========== 【会话列表】从 imService 获取的真实数据 ==========
const conversations = ref([])

// 取消监听的函数
let unsubscribeConversationUpdated = null
let unsubscribeMessageRecalled = null

// 消息菜单相关
const showMessageMenu = ref(false)
const selectedMessage = ref(null)
const menuPosition = ref({ x: 0, y: 0 })
const longPressTimer = ref(null)
let unsubscribeMessage = null
let unsubscribeGroupMessage = null

/**
 * 格式化时间显示
 * @param {number} timestamp - 时间戳（毫秒）
 * @returns {string} 格式化后的时间字符串
 */
const formatTime = (timestamp) => {
  if (!timestamp) return ''
  
  const now = Date.now()
  const msgDate = new Date(timestamp)
  const nowDate = new Date(now)
  
  const today = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate())
  const msgDay = new Date(msgDate.getFullYear(), msgDate.getMonth(), msgDate.getDate())
  
  const diffDays = Math.floor((today - msgDay) / (1000 * 60 * 60 * 24))
  
  const hours = msgDate.getHours().toString().padStart(2, '0')
  const minutes = msgDate.getMinutes().toString().padStart(2, '0')
  
  if (diffDays === 0) {
    // 今天
    return `${hours}:${minutes}`
  } else if (diffDays === 1) {
    // 昨天
    return '昨天'
  } else if (diffDays < 7) {
    // 一周内
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    return weekdays[msgDate.getDay()]
  } else {
    // 更早
    const month = (msgDate.getMonth() + 1).toString().padStart(2, '0')
    const day = msgDate.getDate().toString().padStart(2, '0')
    return `${month}-${day}`
  }
}

/**
 * 将 imService 的会话格式转换为 UI 格式
 * @param {Object} conv - imService 返回的会话对象
 * @returns {Object} UI 格式的会话对象
 */
const convertConversationToUI = (conv) => {
  const isGroup = conv.type === 'GROUP'
  const lastMessageTime = conv.lastMessage?.time || 0
  
  // 格式化最后一条消息显示内容
  let lastMessageDisplay = conv.lastMessage?.content || ''
  const lastMessageType = conv.lastMessage?.messageType || 'text'
  
  // 如果是图片消息，显示友好的提示
  if (lastMessageType === 'image') {
    if (isGroup) {
      // 群聊：显示发送者 + "发送了一张图片"
      const senderName = conv.lastMessage?.senderName
      lastMessageDisplay = senderName ? `${senderName}发送了一张图片` : '[图片]'
    } else {
      // 单聊：显示"对方发送了一张图片"
      lastMessageDisplay = '对方发送了一张图片'
    }
  }
  
  // 构建 UI 对象
  const uiConv = {
    id: conv.id,
    type: conv.type, // 保留会话类型，用于跳转时传递
    name: conv.title || conv.id,
    avatar: conv.avatar || null,
    time: formatTime(lastMessageTime),
    lastMessage: lastMessageDisplay,
    unread: conv.unreadCount || 0,
    unreadCount: conv.unreadCount || 0, // 保留原始 unreadCount，供 unreadStore 使用
    unreadColor: conv.unreadCount > 0 ? 'bg-[#c52e37]' : undefined,
    // 群聊显示发送者，单聊不显示
    lastSender: isGroup && conv.lastMessage?.senderName && lastMessageType !== 'image' ? conv.lastMessage.senderName + ':' : undefined,
    // 群聊没有头像时显示群名首字
    avatarText: isGroup && !conv.avatar ? (conv.title?.[0] || '群') : undefined,
    avatarBg: isGroup && !conv.avatar ? 'bg-gradient-to-br from-orange-400 to-red-500' : undefined,
  }
  
  return uiConv
}

/**
 * 加载会话列表
 */
const loadConversations = async () => {
  try {
    const list = await imService.fetchRecentConversations(50)
    conversations.value = list.map(convertConversationToUI)
    
    // 同步未读消息总数到 unreadStore
    unreadStore.syncFromConversations(conversations.value)
  } catch (error) {
    console.error('加载会话列表失败:', error)
    showToast('加载会话列表失败')
  }
}

/**
 * 处理会话更新（通过 onConversationUpdated 触发）
 * @param {Object} conv - 更新后的会话对象（标准格式）
 */
const handleConversationUpdated = (conv) => {
  // 转换为 UI 格式
  const uiConv = convertConversationToUI(conv)
  
  // 查找是否已存在
  const existingIndex = conversations.value.findIndex(c => c.id === uiConv.id)
  
  if (existingIndex >= 0) {
    // 会话已存在：更新并移到顶部
    conversations.value[existingIndex] = uiConv
    if (existingIndex > 0) {
      const [updatedConv] = conversations.value.splice(existingIndex, 1)
      conversations.value.unshift(updatedConv)
    }
  } else {
    // 会话不存在：插入到顶部
    conversations.value.unshift(uiConv)
  }
  
  // 同步未读消息总数到 unreadStore
  unreadStore.syncFromConversations(conversations.value)
}

// 过滤后的会话列表（支持搜索）
const filteredChats = computed(() => {
  if (!searchQuery.value) return conversations.value
  return conversations.value.filter(chat => 
    chat.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// 消息列表
const messages = ref([])

// 加载聊天消息
const loadChatMessages = async (conversationId, conversationType) => {
  if (!conversationId) return
  
  try {
    // 加载历史消息（会优先从 SDK 获取，如果为空则从本地缓存获取）
    const historyMessages = await imService.getHistoryMessages(
      conversationId,
      conversationType,
      { count: 200, time: 0, order: 'backward' } // 增加到 200 条，加载更多消息
    )
    
    if (historyMessages && historyMessages.length > 0) {
      // 转换为 UI 格式
      const uiMessages = historyMessages.map(msg => {
        const senderId = msg.sender?.id || msg.senderUserId || ''
        const isSelf = senderId === userStore.userId.value
        const timestamp = msg.sentTime || msg.timestamp || Date.now()
        const content = msg.content?.content || msg.content || ''
        
        // 判断消息类型
        const messageType = msg.name || msg.messageType || msg.content?.contentType || 'text'
        const messageContent = msg.content || {}
        
        let messageData = {
          isSelf,
          time: formatMessageTime(timestamp),
          timestamp,
          read: isSelf ? false : true,
          sdkMessage: msg // 保留原始消息对象，用于去重
        }
        
        // 处理不同类型的消息
        if (messageType === 'IMAGE' || messageContent.contentType === 'image' || messageContent.imageUrl) {
          messageData.type = 'image'
          messageData.imageUrl = messageContent.imageUrl || messageContent.url || msg.imageUrl
          messageData.thumbnailUrl = messageContent.thumbnailUrl || messageContent.thumbUrl || messageData.imageUrl
        } else if (messageType === 'VOICE' || messageContent.contentType === 'voice' || messageContent.voiceUrl || messageContent.duration) {
          messageData.type = 'voice'
          messageData.duration = messageContent.duration || 0
          messageData.audioUrl = messageContent.url || messageContent.voiceUrl || messageContent.voicePath || ''
          messageData.isPlaying = false
        } else {
          messageData.type = 'text'
          messageData.content = typeof content === 'string' ? content : JSON.stringify(content)
        }
        
        return messageData
      }).sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
      
      // 去重（通过 messageId 或 timestamp + senderId）
      const uniqueMessages = []
      const seenIds = new Set()
      uiMessages.forEach(msg => {
        const msgId = msg.sdkMessage?.messageId
        const key = msgId || `${msg.timestamp}_${msg.sdkMessage?.sender?.id || msg.sdkMessage?.senderUserId || ''}`
        if (!seenIds.has(key)) {
          seenIds.add(key)
          uniqueMessages.push(msg)
        }
      })
      
      messages.value = uniqueMessages
    } else {
      // 如果没有历史消息，保持空数组
      messages.value = []
    }
    
    // 设置消息监听
    setupChatMessageListeners(conversationId, conversationType)
    
    // 滚动到底部
    scrollToBottom()
  } catch (error) {
    console.error('加载聊天消息失败:', error)
    // 出错时保持当前消息列表，不清空
    if (messages.value.length === 0) {
      messages.value = []
    }
  }
}

// 设置聊天消息监听
const setupChatMessageListeners = (conversationId, conversationType) => {
  // 先取消之前的监听
  if (unsubscribeMessage) {
    unsubscribeMessage()
  }
  if (unsubscribeGroupMessage) {
    unsubscribeGroupMessage()
  }
  
  if (conversationType === 'GROUP') {
    unsubscribeGroupMessage = imService.onGroupMessage((message) => {
      const msgConversationId = message.conversationId || message.conversation?.conversationId || message.targetId
      if (msgConversationId === conversationId) {
        const senderId = message.sender?.id || message.senderUserId || ''
        const isSelf = senderId === userStore.userId.value
        const timestamp = message.sentTime || message.timestamp || Date.now()
        const content = message.content?.content || message.content || ''
        
        // 检查是否已存在（避免重复添加）
        const messageId = message.messageId
        const exists = messages.value.some(msg => {
          if (messageId && msg.sdkMessage?.messageId === messageId) return true
          if (msg.timestamp === timestamp && msg.sdkMessage?.sender?.id === senderId) return true
          return false
        })
        
        if (!exists) {
          // 判断消息类型
          const messageType = message.name || message.messageType || message.content?.contentType || 'text'
          const messageContent = message.content || {}
          
          let messageData = {
            isSelf,
            time: formatMessageTime(timestamp),
            timestamp,
            read: isSelf ? false : true,
            sdkMessage: message
          }
          
          // 处理不同类型的消息
          if (messageType === 'IMAGE' || messageContent.contentType === 'image' || messageContent.imageUrl) {
            messageData.type = 'image'
            messageData.imageUrl = messageContent.imageUrl || messageContent.url || message.imageUrl
            messageData.thumbnailUrl = messageContent.thumbnailUrl || messageContent.thumbUrl || messageData.imageUrl
          } else {
            messageData.type = 'text'
            messageData.content = typeof content === 'string' ? content : JSON.stringify(content)
          }
          
          messages.value.push(messageData)
          
          // 按时间排序
          messages.value.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
          scrollToBottom()
        }
      }
    })
  } else {
    unsubscribeMessage = imService.onMessage((message) => {
      const msgConversationId = message.conversationId || message.conversation?.conversationId || message.targetId
      const senderId = message.sender?.id || message.senderUserId || ''
      
      if (msgConversationId === conversationId || senderId === conversationId) {
        const isSelf = senderId === userStore.userId.value
        const timestamp = message.sentTime || message.timestamp || Date.now()
        const content = message.content?.content || message.content || ''
        
        // 检查是否已存在（避免重复添加）
        const messageId = message.messageId
        const exists = messages.value.some(msg => {
          if (messageId && msg.sdkMessage?.messageId === messageId) return true
          if (msg.timestamp === timestamp && msg.sdkMessage?.sender?.id === senderId) return true
          return false
        })
        
        if (!exists) {
          // 判断消息类型
          const messageType = message.name || message.messageType || message.content?.contentType || 'text'
          const messageContent = message.content || {}
          
          let messageData = {
            isSelf,
            time: formatMessageTime(timestamp),
            timestamp,
            read: isSelf ? false : true,
            sdkMessage: message
          }
          
          // 处理不同类型的消息
          if (messageType === 'IMAGE' || messageContent.contentType === 'image' || messageContent.imageUrl) {
            messageData.type = 'image'
            messageData.imageUrl = messageContent.imageUrl || messageContent.url || message.imageUrl
            messageData.thumbnailUrl = messageContent.thumbnailUrl || messageContent.thumbUrl || messageData.imageUrl
          } else {
            messageData.type = 'text'
            messageData.content = typeof content === 'string' ? content : JSON.stringify(content)
          }
          
          messages.value.push(messageData)
          
          // 按时间排序
          messages.value.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
          scrollToBottom()
        }
      }
    })
  }
}


// 输入相关
const inputText = ref('')
const inputRef = ref(null)
const chatAreaRef = ref(null)
const imageInputRef = ref(null)
const cameraInputRef = ref(null)
const isVoiceMode = ref(false)
const isRecording = ref(false)

// 录音相关状态
const mediaRecorder = ref(null)
const audioStream = ref(null)
const audioChunks = ref([])
const recordingDuration = ref(0)
const recordingTimer = ref(null)

// 语音播放相关
const audioPlayer = ref(null)
const playingMessageId = ref(null)

// 红包相关
const showRedPacketInput = ref(false)
const showPwdKeyboard = ref(false)
const showRedPacketDetail = ref(false)
const redPacketAmount = ref('')
const redPacketBlessing = ref('恭喜发财，大吉大利')
const payPassword = ref('')
const viewingRedPacket = ref(null)

// Toast
const toastMessage = ref('')

// 切换标签
const switchTab = (index) => {
  const routes = ['/main/chat', '/main/contacts', '/main/team', '/main/profile']
  if (routes[index] && routes[index] !== router.currentRoute.value.path) {
    router.push(routes[index])
  }
}

// 打开聊天（跳转到聊天详情页）
const openChat = (chat) => {
  // 如果处于编辑模式，则选择/取消选择会话
  if (isEditMode.value) {
    toggleSelectChat(chat.id)
    return
  }
  
  // 如果是同一个会话，直接切换页面（保留已有消息）
  const isSameChat = currentChat.value && currentChat.value.id === chat.id
  if (isSameChat && messages.value.length > 0) {
    currentPage.value = 'chat'
    nextTick(() => {
      scrollToBottom()
    })
    return
  }
  
  // 设置当前聊天并切换到聊天详情页
  currentChat.value = chat
  currentPage.value = 'chat'
  
  // 加载该会话的历史消息（会从缓存或 SDK 加载）
  loadChatMessages(chat.id, chat.type || 'PRIVATE')
  
  // 确保输入框可见
  nextTick(() => {
    scrollToBottom()
    // 延迟一下确保 DOM 更新完成后再滚动
    setTimeout(() => {
      scrollToBottom()
    }, 200)
  })
}

// 关闭聊天
const closeChat = () => {
  currentPage.value = 'list'
  // 注意：不要清空 currentChat 和 messages，保留状态以便下次进入时能快速显示
  // 但如果需要完全重置，可以清空
  // currentChat.value = null
  // messages.value = []
  
  // 取消消息监听
  if (unsubscribeMessage) {
    unsubscribeMessage()
    unsubscribeMessage = null
  }
  if (unsubscribeGroupMessage) {
    unsubscribeGroupMessage()
    unsubscribeGroupMessage = null
  }
}

// 显示资料页
const showProfile = () => {
  if (!currentChat.value) return
  currentPage.value = 'profile'
}

// 关闭资料页
const closeProfile = () => {
  if (currentChat.value) {
    currentPage.value = 'chat'
    // 确保输入框可见
    nextTick(() => {
      scrollToBottom()
    })
  } else {
    currentPage.value = 'list'
  }
}

// 从资料页发消息
const sendMessageFromProfile = () => {
  // 确保 currentChat 存在
  if (!currentChat.value) {
    showToast('会话信息不存在')
    return
  }
  
  // 关闭资料页，返回聊天页
  currentPage.value = 'chat'
  
  // 确保聊天消息已加载
  if (messages.value.length === 0 && currentChat.value) {
    loadChatMessages(currentChat.value.id, currentChat.value.type || 'PRIVATE')
  }
  
  // 滚动到底部并聚焦输入框
  nextTick(() => {
    scrollToBottom()
    if (inputRef.value) {
      inputRef.value.focus()
    }
  })
}

// 视频通话（模拟）
const startVideoCall = () => {
  showToast('视频通话功能开发中')
}

// 语音通话（模拟）
const startVoiceCall = () => {
  showToast('语音通话功能开发中')
}

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    if (chatAreaRef.value) {
      chatAreaRef.value.scrollTop = chatAreaRef.value.scrollHeight
    }
  })
}

// 处理输入
const handleInput = () => {
  if (inputRef.value) {
    inputRef.value.style.height = 'auto'
    inputRef.value.style.height = Math.min(inputRef.value.scrollHeight, 100) + 'px'
  }
}

// 播放语音消息
const playVoiceMessage = async (msg) => {
  if (!msg.audioUrl) {
    showToast('语音文件不存在')
    return
  }
  
  try {
    // 如果正在播放其他语音，先停止
    if (audioPlayer.value && playingMessageId.value && playingMessageId.value !== (msg.messageId || msg.timestamp)) {
      stopVoiceMessage()
    }
    
    // 如果点击的是当前正在播放的语音，停止播放
    const currentMsgId = msg.messageId || msg.timestamp
    if (playingMessageId.value === currentMsgId && audioPlayer.value && !audioPlayer.value.paused) {
      stopVoiceMessage()
      return
    }
    
    // 创建音频播放器
    if (!audioPlayer.value || playingMessageId.value !== currentMsgId) {
      if (audioPlayer.value) {
        audioPlayer.value.pause()
        audioPlayer.value = null
      }
      
      audioPlayer.value = new Audio(msg.audioUrl)
      playingMessageId.value = currentMsgId
      
      // 播放结束事件
      audioPlayer.value.onended = () => {
        if (messages.value) {
          const message = messages.value.find(m => (m.messageId || m.timestamp) === currentMsgId)
          if (message) {
            message.isPlaying = false
          }
        }
        playingMessageId.value = null
        audioPlayer.value = null
      }
      
      // 播放错误事件
      audioPlayer.value.onerror = (error) => {
        console.error('播放语音失败:', error)
        showToast('播放语音失败')
        stopVoiceMessage()
      }
    }
    
    // 更新消息播放状态
    if (messages.value) {
      const message = messages.value.find(m => (m.messageId || m.timestamp) === currentMsgId)
      if (message) {
        message.isPlaying = true
      }
    }
    
    // 播放
    await audioPlayer.value.play()
    
  } catch (error) {
    console.error('播放语音失败:', error)
    showToast('播放语音失败')
    stopVoiceMessage()
  }
}

// 停止播放语音
const stopVoiceMessage = () => {
  if (audioPlayer.value) {
    audioPlayer.value.pause()
    audioPlayer.value.currentTime = 0
    audioPlayer.value = null
  }
  
  if (playingMessageId.value && messages.value) {
    const message = messages.value.find(m => (m.messageId || m.timestamp) === playingMessageId.value)
    if (message) {
      message.isPlaying = false
    }
  }
  
  playingMessageId.value = null
}

// 切换语音模式
const toggleVoiceMode = () => {
  isVoiceMode.value = !isVoiceMode.value
  if (!isVoiceMode.value && inputRef.value) {
    nextTick(() => {
      inputRef.value.focus()
    })
  }
}

// 开始录音
// 开始录音
const startRecord = async () => {
  try {
    // 请求麦克风权限
    const stream = await navigator.mediaDevices.getUserMedia({ 
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
      } 
    })
    
    audioStream.value = stream
    
    // 检测浏览器支持的音频格式
    let mimeType = 'audio/webm'
    if (!MediaRecorder.isTypeSupported('audio/webm')) {
      if (MediaRecorder.isTypeSupported('audio/mp4')) {
        mimeType = 'audio/mp4'
      } else if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
        mimeType = 'audio/webm;codecs=opus'
      } else {
        // 使用默认格式
        mimeType = ''
      }
    }
    
    // 创建 MediaRecorder
    const recorder = new MediaRecorder(stream, {
      mimeType: mimeType || undefined
    })
    
    mediaRecorder.value = recorder
    audioChunks.value = []
    recordingDuration.value = 0
    isRecording.value = true
    
    // 录音数据收集
    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        audioChunks.value.push(event.data)
      }
    }
    
    // 录音结束处理
    recorder.onstop = async () => {
      // 停止所有音频轨道
      if (audioStream.value) {
        audioStream.value.getTracks().forEach(track => track.stop())
        audioStream.value = null
      }
      
      // 如果有录音数据，发送语音消息
      if (audioChunks.value.length > 0 && recordingDuration.value >= 1) {
        // 合并音频片段
        const audioBlob = new Blob(audioChunks.value, { 
          type: mimeType || 'audio/webm' 
        })
        
        // 发送语音消息
        await sendVoiceMessage(audioBlob, recordingDuration.value)
      } else if (recordingDuration.value < 1) {
        showToast('录音时间太短')
      }
      
      // 清理
      audioChunks.value = []
      recordingDuration.value = 0
      mediaRecorder.value = null
    }
    
    // 错误处理
    recorder.onerror = (event) => {
      console.error('录音错误:', event.error)
      showToast('录音出错，请重试')
      stopRecord()
    }
    
    // 开始录音
    recorder.start(100) // 每 100ms 收集一次数据
    
    // 开始计时
    recordingDuration.value = 0
    recordingTimer.value = setInterval(() => {
      recordingDuration.value++
    }, 1000)
    
    // 最长录音 60 秒
    setTimeout(() => {
      if (isRecording.value) {
        stopRecord()
      }
    }, 60000)
    
  } catch (error) {
    console.error('开始录音失败:', error)
    showToast('录音失败，请检查麦克风权限')
    isRecording.value = false
    if (audioStream.value) {
      audioStream.value.getTracks().forEach(track => track.stop())
      audioStream.value = null
    }
  }
}

// 停止录音
const stopRecord = () => {
  if (mediaRecorder.value && isRecording.value) {
    try {
      mediaRecorder.value.stop()
    } catch (error) {
      console.error('停止录音失败:', error)
    }
    
    if (recordingTimer.value) {
      clearInterval(recordingTimer.value)
      recordingTimer.value = null
    }
    
    isRecording.value = false
  } else if (audioStream.value) {
    // 如果还没有开始录音就停止，清理资源
    audioStream.value.getTracks().forEach(track => track.stop())
    audioStream.value = null
  }
}

// 发送语音消息
const sendVoiceMessage = async (audioBlob, duration) => {
  if (!currentChat.value || duration < 1) {
    return
  }
  
  try {
    // 乐观更新：先添加到 UI
    const now = Date.now()
    const audioUrl = URL.createObjectURL(audioBlob) // 临时 URL 用于播放
    
    const optimisticMessage = {
      type: 'voice',
      isSelf: true,
      duration: Math.ceil(duration),
      time: formatMessageTime(now),
      timestamp: now,
      read: false,
      pending: true,
      audioUrl: audioUrl,
      messageId: null,
      isPlaying: false
    }
    
    const messageIndex = messages.value.length
    messages.value.push(optimisticMessage)
    scrollToBottom()
    
    // 发送到服务器
    const isGroup = currentChat.value.type === 'GROUP'
    let sdkMessage
    
    if (isGroup) {
      sdkMessage = await imService.sendGroupVoiceMessage(
        currentChat.value.id,
        audioBlob,
        Math.ceil(duration)
      )
    } else {
      sdkMessage = await imService.sendVoiceMessage(
        currentChat.value.id,
        audioBlob,
        Math.ceil(duration)
      )
    }
    
    // 更新消息状态
    if (messages.value[messageIndex]) {
      messages.value[messageIndex].pending = false
      messages.value[messageIndex].messageId = sdkMessage?.messageId || sdkMessage?.id
      messages.value[messageIndex].sdkMessage = sdkMessage
      
      // 更新音频 URL（使用服务器返回的 URL）
      if (sdkMessage?.content?.url || sdkMessage?.content?.voiceUrl) {
        // 释放临时 URL
        URL.revokeObjectURL(messages.value[messageIndex].audioUrl)
        messages.value[messageIndex].audioUrl = sdkMessage.content.url || sdkMessage.content.voiceUrl
      }
    }
    
  } catch (error) {
    console.error('发送语音失败:', error)
    showToast('发送语音失败')
    
    // 移除失败的消息
    const index = messages.value.findIndex(msg => msg.pending && msg.type === 'voice' && Math.abs(msg.timestamp - Date.now()) < 2000)
    if (index !== -1) {
      // 释放临时 URL
      if (messages.value[index].audioUrl && messages.value[index].audioUrl.startsWith('blob:')) {
        URL.revokeObjectURL(messages.value[index].audioUrl)
      }
      messages.value.splice(index, 1)
    }
  }
}

// 格式化消息时间
const formatMessageTime = (timestamp) => {
  if (!timestamp) return ''
  
  const now = Date.now()
  const msgDate = new Date(timestamp)
  const hours = msgDate.getHours().toString().padStart(2, '0')
  const minutes = msgDate.getMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

// 发送消息（连接到真实 IM SDK）
const sendMessage = async () => {
  const text = inputText.value.trim()
  if (!text || !currentChat.value) return

  // 乐观更新：先添加到 UI
  const now = Date.now()
  const optimisticMessage = {
    type: 'text',
    isSelf: true,
    content: text,
    time: formatMessageTime(now),
    timestamp: now,
    read: false,
    pending: true
  }
  
  const messageIndex = messages.value.length
  messages.value.push(optimisticMessage)
  
  inputText.value = ''
  if (inputRef.value) {
    inputRef.value.style.height = 'auto'
  }
  
  scrollToBottom()

  // 尝试通过 imService 发送消息
  try {
    const chatType = currentChat.value.type || 'PRIVATE'
    let sdkMessage = null
    if (chatType === 'GROUP') {
      sdkMessage = await imService.sendGroupMessage(currentChat.value.id, text)
    } else {
      sdkMessage = await imService.sendMessage(currentChat.value.id, text)
    }
    
    // 发送成功，移除 pending 标记并保存 SDK 消息对象（包含 messageId）
    if (messages.value[messageIndex]) {
      messages.value[messageIndex].pending = false
      if (sdkMessage) {
        messages.value[messageIndex].sdkMessage = sdkMessage
        // 如果没有 messageId，尝试从 sdkMessage 中获取
        if (!messages.value[messageIndex].messageId && sdkMessage.messageId) {
          messages.value[messageIndex].messageId = sdkMessage.messageId
        }
      }
    }
  } catch (error) {
    console.error('发送消息失败:', error)
    // 发送失败，移除乐观更新的消息或标记为失败
    if (messages.value[messageIndex] && messages.value[messageIndex].pending) {
      messages.value[messageIndex].pending = false
      messages.value[messageIndex].failed = true
      showToast('发送失败，请重试')
    }
  }
}

// 切换附件面板
const togglePanel = (type = 'more') => {
  if (showAttachPanel.value && type === 'more') {
    // 如果当前显示的是更多面板，则关闭
    showAttachPanel.value = false
    showModal.value = false
  } else {
    // 否则打开对应的面板
    showAttachPanel.value = true
    showModal.value = true
    // 可以在这里处理不同类型的面板切换（emoji/more）
    nextTick(() => {
      scrollToBottom()
    })
  }
}

// 关闭面板
const closePanel = () => {
  showAttachPanel.value = false
  showModal.value = false
}

// 关闭面板并聚焦输入框
const closePanelAndFocus = () => {
  closePanel()
  // 如果是语音模式，先切换到文本模式
  if (isVoiceMode.value) {
    isVoiceMode.value = false
  }
  nextTick(() => {
    if (inputRef.value) {
      inputRef.value.focus()
    }
  })
}

// 打开相册选择图片
const openImagePicker = () => {
  closePanel()
  if (imageInputRef.value) {
    imageInputRef.value.click()
  }
}

// 打开相机拍照
const openCamera = () => {
  closePanel()
  if (cameraInputRef.value) {
    cameraInputRef.value.click()
  }
}

// 处理图片选择
const handleImageSelect = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  // 检查文件类型
  if (!file.type.startsWith('image/')) {
    showToast('请选择图片文件')
    return
  }

  // 检查文件大小（限制 10MB）
  if (file.size > 10 * 1024 * 1024) {
    showToast('图片大小不能超过 10MB')
    return
  }

  // 检查是否有当前聊天
  if (!currentChat.value) {
    showToast('请先选择一个会话')
    return
  }

  try {
    // 将图片转换为 base64
    const base64 = await fileToBase64(file)
    
    // 生成缩略图（压缩版本）
    const thumbnail = await generateThumbnail(file, 200, 200)

    // 发送图片消息
    await sendImageMessage(base64, thumbnail)
    
    // 重置文件输入
    if (imageInputRef.value) {
      imageInputRef.value.value = ''
    }
    if (cameraInputRef.value) {
      cameraInputRef.value.value = ''
    }
  } catch (error) {
    console.error('处理图片失败:', error)
    showToast('图片处理失败，请重试')
  }
}

// 将文件转换为 base64
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// 生成缩略图
const generateThumbnail = (file, maxWidth, maxHeight) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        // 计算缩放比例
        if (width > height) {
          if (width > maxWidth) {
            height = (height * maxWidth) / width
            width = maxWidth
          }
        } else {
          if (height > maxHeight) {
            width = (width * maxHeight) / height
            height = maxHeight
          }
        }

        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, width, height)

        resolve(canvas.toDataURL('image/jpeg', 0.7))
      }
      img.onerror = reject
      img.src = e.target.result
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// 发送图片消息
const sendImageMessage = async (imageUrl, thumbnailUrl) => {
  if (!currentChat.value) return

  const now = Date.now()
  
  // 乐观更新：先添加到 UI
  const optimisticMessage = {
    type: 'image',
    isSelf: true,
    imageUrl: imageUrl,
    thumbnailUrl: thumbnailUrl || imageUrl,
    time: formatMessageTime(now),
    timestamp: now,
    read: false,
    pending: true
  }
  
  const messageIndex = messages.value.length
  messages.value.push(optimisticMessage)
  scrollToBottom()

  try {
    const chatType = currentChat.value.type || 'PRIVATE'
    let sdkMessage = null
    if (chatType === 'GROUP') {
      sdkMessage = await imService.sendGroupImageMessage(currentChat.value.id, imageUrl, thumbnailUrl)
    } else {
      sdkMessage = await imService.sendImageMessage(currentChat.value.id, imageUrl, thumbnailUrl)
    }
    
    // 发送成功，移除 pending 标记并保存 SDK 消息对象（包含 messageId）
    if (messages.value[messageIndex]) {
      messages.value[messageIndex].pending = false
      if (sdkMessage) {
        messages.value[messageIndex].sdkMessage = sdkMessage
        // 如果没有 messageId，尝试从 sdkMessage 中获取
        if (!messages.value[messageIndex].messageId && sdkMessage.messageId) {
          messages.value[messageIndex].messageId = sdkMessage.messageId
        }
      }
    }
    
    showToast('图片已发送')
  } catch (error) {
    console.error('发送图片失败:', error)
    // 发送失败，移除乐观更新的消息或标记为失败
    if (messages.value[messageIndex] && messages.value[messageIndex].pending) {
      messages.value[messageIndex].pending = false
      messages.value[messageIndex].failed = true
      showToast('发送失败，请重试')
    }
  }
}

// 图片预览相关
const showImagePreview = ref(false)
const previewImageUrl = ref('')

// 预览图片（全屏预览）
const previewImage = (imageUrl) => {
  previewImageUrl.value = imageUrl
  showImagePreview.value = true
}

// 关闭图片预览
const closeImagePreview = () => {
  showImagePreview.value = false
  previewImageUrl.value = ''
}

// 保存图片
const saveImage = async () => {
  if (!previewImageUrl.value) return
  
  try {
    // 如果是 base64 图片
    if (previewImageUrl.value.startsWith('data:image')) {
      const link = document.createElement('a')
      link.href = previewImageUrl.value
      link.download = `image_${Date.now()}.jpg`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      showToast('图片已保存')
    } else {
      // 如果是 URL，先下载
      const response = await fetch(previewImageUrl.value)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `image_${Date.now()}.jpg`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      showToast('图片已保存')
    }
  } catch (error) {
    console.error('保存图片失败:', error)
    showToast('保存失败，请重试')
  }
}

// 重试发送图片
const retrySendImage = async (msg) => {
  if (!msg.imageUrl) return
  
  // 找到消息索引
  const messageIndex = messages.value.findIndex(m => m === msg)
  if (messageIndex === -1) return
  
  // 标记为发送中
  messages.value[messageIndex].pending = true
  messages.value[messageIndex].failed = false
  
  try {
    const chatType = currentChat.value.type || 'PRIVATE'
    if (chatType === 'GROUP') {
      await imService.sendGroupImageMessage(currentChat.value.id, msg.imageUrl, msg.thumbnailUrl)
    } else {
      await imService.sendImageMessage(currentChat.value.id, msg.imageUrl, msg.thumbnailUrl)
    }
    
    // 发送成功
    messages.value[messageIndex].pending = false
    showToast('图片已发送')
  } catch (error) {
    console.error('重试发送图片失败:', error)
    messages.value[messageIndex].pending = false
    messages.value[messageIndex].failed = true
    showToast('发送失败，请重试')
  }
}

// 打开红包输入
const openRedPacketInput = () => {
  closePanel()
  showRedPacketInput.value = true
  showModal.value = true
}

// 检查红包输入
const checkRpInput = () => {
  // 实时更新显示
}

// 显示密码键盘
const showPwdModal = () => {
  if (!redPacketAmount.value) {
    showToast('请输入红包金额')
    return
  }
  showRedPacketInput.value = false
  showPwdKeyboard.value = true
}

// 输入密码
const inputPassword = (num) => {
  if (payPassword.value.length < 6) {
    payPassword.value += num
    if (payPassword.value.length === 6) {
      // 密码输入完成
      setTimeout(() => {
        closeAllModals()
        payPassword.value = ''
        
        // 添加红包消息
        const now = new Date()
        const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
        messages.value.push({
          type: 'redpacket',
          isSelf: true,
          amount: redPacketAmount.value,
          blessing: redPacketBlessing.value,
          time,
          read: true
        })
        
        redPacketAmount.value = ''
        redPacketBlessing.value = '恭喜发财，大吉大利'
        scrollToBottom()
      }, 300)
    }
  }
}

// 删除密码
const deletePassword = () => {
  payPassword.value = payPassword.value.slice(0, -1)
}

// 显示红包详情
const showRedPacket = (action, amount) => {
  viewingRedPacket.value = { amount, blessing: '恭喜发财，大吉大利' }
  showRedPacketDetail.value = true
}

// 打开红包
const openRedPacketAction = () => {
  showToast('红包已领取 (模拟)')
  setTimeout(() => {
    showRedPacketDetail.value = false
  }, 1000)
}

// 打开转账页面
const openTransfer = () => {
  closePanel()
  // 跳转到转账页面，传递对方用户信息
  if (currentChat.value) {
    router.push({
      path: '/transfer',
      query: {
        userId: currentChat.value.id,
        userName: currentChat.value.name,
        userAvatar: currentChat.value.avatar || ''
      }
    })
  } else {
    showToast('会话信息不存在')
  }
}

// 关闭所有弹窗
const closeAllModals = () => {
  showModal.value = false
  showRedPacketInput.value = false
  showPwdKeyboard.value = false
  showRedPacketDetail.value = false
  showAttachPanel.value = false
  payPassword.value = ''
}

// 显示 Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 1500)
}

// ========== 【消息撤回相关】 ==========
// 显示消息菜单（长按触发）
const showMessageMenuHandler = (msg, event) => {
  // 只对自己发送的消息且未撤回的消息显示菜单
  if (!msg.isSelf || msg.recalled) return
  
  // 检查是否有 messageId（用于撤回）
  const messageId = msg.messageId || msg.sdkMessage?.messageId || msg.sdkMessage?.id
  if (!messageId) {
    console.warn('消息没有 messageId，可能无法撤回:', msg)
  }
  
  showMessageMenu.value = true
  selectedMessage.value = msg
  
  // 计算菜单位置（避免超出屏幕）
  const x = event.clientX || event.touches?.[0]?.clientX || window.innerWidth / 2
  const y = event.clientY || event.touches?.[0]?.clientY || window.innerHeight / 2
  
  menuPosition.value = { x, y }
}

// 长按消息开始
const handleMessageTouchStart = (msg, event) => {
  // 只对自己发送的消息且未撤回的消息启用长按
  if (!msg.isSelf || msg.recalled) return
  
  longPressTimer.value = setTimeout(() => {
    showMessageMenuHandler(msg, event)
    // 触觉反馈（如果支持）
    if (navigator.vibrate) {
      navigator.vibrate(10)
    }
  }, 500) // 长按 500ms
}

// 长按消息结束
const handleMessageTouchEnd = () => {
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value)
    longPressTimer.value = null
  }
}

// 复制消息
const copyMessage = async () => {
  if (!selectedMessage.value) return
  
  const msg = selectedMessage.value
  let textToCopy = ''
  
  // 根据消息类型获取要复制的文本
  if (msg.type === 'text') {
    textToCopy = msg.content || ''
  } else if (msg.type === 'image') {
    textToCopy = '[图片]'
  } else if (msg.type === 'voice') {
    textToCopy = '[语音]'
  } else if (msg.type === 'redpacket') {
    textToCopy = `[红包] ${msg.blessing || '恭喜发财，大吉大利'}`
  } else {
    textToCopy = msg.content || ''
  }
  
  if (!textToCopy) {
    showToast('无法复制：消息内容为空')
    return
  }
  
  try {
    // 使用 Clipboard API 复制文本
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(textToCopy)
      showToast('已复制')
    } else {
      // 降级方案：使用传统的 execCommand
      const textArea = document.createElement('textarea')
      textArea.value = textToCopy
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      
      try {
        const successful = document.execCommand('copy')
        if (successful) {
          showToast('已复制')
        } else {
          showToast('复制失败')
        }
      } catch (err) {
        console.error('复制失败:', err)
        showToast('复制失败')
      } finally {
        document.body.removeChild(textArea)
      }
    }
    
    showMessageMenu.value = false
    selectedMessage.value = null
  } catch (error) {
    console.error('复制消息失败:', error)
    showToast('复制失败，请重试')
  }
}

// 撤回消息
const recallMessage = async () => {
  if (!selectedMessage.value) return
  
  const msg = selectedMessage.value
  // 尝试从多个路径获取 messageId
  const messageId = msg.messageId || msg.sdkMessage?.messageId || msg.sdkMessage?.id
  
  if (!messageId) {
    // 输出调试信息
    console.error('无法获取消息 ID，消息对象:', msg)
    showToast('无法撤回：消息 ID 不存在')
    showMessageMenu.value = false
    selectedMessage.value = null
    return
  }
  
  // 检查消息是否超过撤回时限（通常 2 分钟）
  const now = Date.now()
  const messageTime = msg.timestamp || 0
  const timeDiff = now - messageTime
  const recallTimeLimit = 2 * 60 * 1000 // 2 分钟
  
  if (timeDiff > recallTimeLimit) {
    showToast('消息超过2分钟撤回')
    showMessageMenu.value = false
    selectedMessage.value = null
    return
  }
  
  try {
    // 获取会话信息
    if (!currentChat.value) {
      showToast('会话信息不存在')
      showMessageMenu.value = false
      selectedMessage.value = null
      return
    }

    const conversationId = currentChat.value.id
    const conversationType = currentChat.value.type || 'PRIVATE'
    const sentTime = msg.timestamp || msg.sdkMessage?.sentTime || Date.now()

    // 乐观更新：立即标记为已撤回
    const msgIndex = messages.value.findIndex(m => m === msg)
    if (msgIndex !== -1) {
      messages.value[msgIndex].recalled = true
      // 保存原始内容用于失败恢复
      messages.value[msgIndex]._originalContent = messages.value[msgIndex].content
      messages.value[msgIndex].content = '已撤回'
    }
    
    // 调用 SDK 撤回（传入完整的参数）
    await imService.recallMessage(messageId, conversationId, conversationType, sentTime)
    
    showToast('已撤回')
    showMessageMenu.value = false
    selectedMessage.value = null
  } catch (error) {
    console.error('撤回消息失败:', error)
    // 撤回失败，恢复消息显示
    const msgIndex = messages.value.findIndex(m => m === msg)
    if (msgIndex !== -1 && messages.value[msgIndex]._originalContent) {
      messages.value[msgIndex].recalled = false
      messages.value[msgIndex].content = messages.value[msgIndex]._originalContent
      delete messages.value[msgIndex]._originalContent
    }
    showToast('撤回失败，请重试')
  }
}

// 设置消息撤回事件监听
const setupMessageRecalledListener = () => {
  unsubscribeMessageRecalled = imService.onMessageRecalled((data) => {
    const { conversationId, content, sender } = data
    const messageId = content?.messageId
    
    // 检查是否是当前会话的消息
    if (!currentChat.value) return
    const currentConversationId = currentChat.value.id
    const currentConversationType = currentChat.value.type || 'PRIVATE'
    
    // 检查会话 ID 是否匹配（需要考虑单聊时的 senderId 匹配）
    const isCurrentConversation = 
      conversationId === currentConversationId ||
      (currentConversationType === 'PRIVATE' && sender?.id === currentConversationId)
    
    if (!isCurrentConversation) return
    
    // 找到对应的消息并标记为已撤回
    const msgIndex = messages.value.findIndex(msg => {
      return msg.sdkMessage?.messageId === messageId
    })
    
    if (msgIndex !== -1) {
      messages.value[msgIndex].recalled = true
      messages.value[msgIndex].content = '已撤回'
      messages.value[msgIndex].senderName = sender?.name || sender?.id || currentChat.value.name
      
      // 更新会话列表的最后一条消息
      const conversationIndex = conversations.value.findIndex(c => c.id === currentConversationId)
      if (conversationIndex !== -1) {
        conversations.value[conversationIndex].lastMessage = {
          content: '已撤回',
          time: Date.now()
        }
      }
    }
  })
}

// 切换编辑模式
const toggleEditMode = () => {
  isEditMode.value = !isEditMode.value
  if (isEditMode.value) {
    isPlusMenuOpen.value = false
  }
  if (!isEditMode.value) {
    selectedChats.value = []
  }
}

// 切换 + 号菜单
const togglePlusMenu = () => {
  isPlusMenuOpen.value = !isPlusMenuOpen.value
}

// + 号菜单操作
const onPlusAction = (type) => {
  isPlusMenuOpen.value = false
  
  if (type === 'message') {
    showToast('发起消息')
  } else if (type === 'group') {
    showToast('发起群聊')
  } else if (type === 'addFriend') {
    showToast('添加好友')
  } else if (type === 'scan') {
    showToast('扫一扫')
  }
}

// 点击外部关闭菜单
const handleClickOutside = (e) => {
  // 检查点击是否在菜单外部
  const menuElement = e.target.closest('[data-plus-menu]')
  if (!menuElement && isPlusMenuOpen.value) {
    isPlusMenuOpen.value = false
  }
}

// 切换选择会话
const toggleSelectChat = (chatId) => {
  const index = selectedChats.value.indexOf(chatId)
  if (index >= 0) {
    selectedChats.value.splice(index, 1)
  } else {
    selectedChats.value.push(chatId)
  }
}

// 删除选中的会话
const handleDeleteSelected = () => {
  if (selectedChats.value.length === 0) {
    showToast('请选择要删除的会话')
    return
  }
  
  const deleteCount = selectedChats.value.length
  
  // 从会话列表中移除选中的会话
  conversations.value = conversations.value.filter(chat => !selectedChats.value.includes(chat.id))
  
  // 同步未读数
  unreadStore.syncFromConversations(conversations.value)
  
  // 清空选择并退出编辑模式
  selectedChats.value = []
  isEditMode.value = false
  
  showToast(`已删除 ${deleteCount} 个会话`)
}

/**
 * 设置会话更新监听
 */
const setupConversationListener = () => {
  // 监听会话更新事件
  unsubscribeConversationUpdated = imService.onConversationUpdated((conv) => {
    console.log('会话已更新:', conv)
    handleConversationUpdated(conv)
  })
}

// ========== 【组件生命周期】初始化 ==========
// 组件挂载时初始化
onMounted(async () => {
  // 0. 再次检查登录状态（双重保障）
  if (!checkLogin()) {
    return
  }
  
  // 1. 确保 IM 已连接
  try {
    await ensureConnected()
  } catch (error) {
    console.error('IM 连接失败:', error)
    // 如果连接失败（例如未登录），跳转到登录页
    router.replace('/login')
    return
  }

  // 2. 加载会话列表
  await loadConversations()

  // 3. 设置会话更新监听
  setupConversationListener()
  
  // 4. 设置消息撤回监听
  setupMessageRecalledListener()
  
  // 5. 添加点击外部关闭菜单的监听
  document.addEventListener('click', handleClickOutside)
})

// 组件卸载时清理
onUnmounted(() => {
  // 移除点击外部关闭菜单的监听
  document.removeEventListener('click', handleClickOutside)
  
  if (unsubscribeConversationUpdated) {
    unsubscribeConversationUpdated()
  }
  if (unsubscribeMessage) {
    unsubscribeMessage()
  }
  if (unsubscribeGroupMessage) {
    unsubscribeGroupMessage()
  }
  if (unsubscribeMessageRecalled) {
    unsubscribeMessageRecalled()
  }
  // 清理长按定时器
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value)
    longPressTimer.value = null
  }
  // 停止播放语音
  stopVoiceMessage()
  // 清理录音资源
  if (mediaRecorder.value) {
    try {
      mediaRecorder.value.stop()
    } catch (e) {}
  }
  if (audioStream.value) {
    audioStream.value.getTracks().forEach(track => track.stop())
    audioStream.value = null
  }
})

// 监听面板状态
watch([showAttachPanel, showRedPacketInput, showPwdKeyboard], () => {
  showModal.value = showAttachPanel.value || showRedPacketInput.value || showPwdKeyboard.value
})
</script>

<style scoped>
/* 语音播放波形动画 */
.voice-wave-1 {
  height: 8px;
  animation: wave 1s ease-in-out infinite;
  animation-delay: 0s;
}

.voice-wave-2 {
  height: 12px;
  animation: wave 1s ease-in-out infinite;
  animation-delay: 0.2s;
}

.voice-wave-3 {
  height: 8px;
  animation: wave 1s ease-in-out infinite;
  animation-delay: 0.4s;
}

@keyframes wave {
  0%, 100% {
    height: 4px;
    opacity: 0.5;
  }
  50% {
    height: 14px;
    opacity: 1;
  }
}
</style>

