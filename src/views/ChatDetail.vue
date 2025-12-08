<template>
  <div class="bg-[#EDEDED] font-[-apple-system,BlinkMacSystemFont,SF_Pro_Text,Helvetica_Neue,Helvetica,Arial,sans-serif] h-screen flex flex-col overflow-hidden select-none [-webkit-tap-highlight-color:transparent]">
    
    <!-- 模拟状态栏 -->
    <div class="h-11 pt-[max(12px,env(safe-area-inset-top))] flex justify-between items-center px-[14px] text-xs font-semibold text-black bg-[#EDEDED] z-[60] shrink-0 fixed top-0 w-full">
      <span>{{ currentTime }}</span>
      <div class="flex items-center gap-1.5">
        <i class="fas fa-signal text-[10px]"></i>
        <i class="fas fa-wifi text-[10px]"></i>
        <i class="fas fa-battery-full text-[10px]"></i>
      </div>
    </div>
    <!-- 状态栏占位 -->
    <div class="h-11 pt-[max(12px,env(safe-area-inset-top))] shrink-0"></div>

    <!-- 顶部导航 -->
    <header class="bg-[#EDEDED] border-b border-gray-300/50 relative z-40 h-11 flex justify-between items-center px-3 shrink-0 shadow-sm">
      <button 
        @click="$router.back()"
        class="w-10 h-10 flex items-center justify-start text-gray-800 active:opacity-50"
      >
        <i class="fas fa-chevron-left text-lg"></i>
      </button>
      <div class="font-bold text-[16px] text-gray-900">{{ chatInfo.name }}</div>
      <button 
        @click="showProfile"
        class="w-10 h-10 flex items-center justify-end text-gray-800 active:opacity-50"
      >
        <i class="fas fa-ellipsis-h"></i>
      </button>
    </header>

    <!-- 防诈骗警示条 -->
    <div 
      v-if="showSafeTips"
      class="bg-[#FFEFEF] px-4 py-2.5 flex items-center justify-between shrink-0 relative z-30 border-b border-red-50"
    >
      <div class="flex items-center gap-2 text-[11px] text-red-800">
        <i class="fas fa-shield-alt text-[#c52e37]"></i>
        <span>注意保护资金安全，切勿向陌生人转账。</span>
      </div>
      <i 
        @click="showSafeTips = false"
        class="fas fa-times text-gray-400 text-xs px-2 cursor-pointer"
      ></i>
    </div>

    <!-- 聊天内容区 -->
    <main 
      ref="chatAreaRef"
      @click="closeAllPanels"
      class="flex-1 overflow-y-auto px-3 py-4 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] touch-pan-y relative"
    >
      <!-- 时间戳 -->
      <div class="text-center">
        <span class="text-[10px] text-gray-400 bg-gray-300/40 px-2 py-0.5 rounded">昨天 14:23</span>
      </div>

      <!-- 对方消息 -->
      <div class="flex items-start gap-2.5">
        <div 
          @dblclick="triggerPaiYiPai('王金主')"
          class="relative shrink-0"
        >
          <img 
            src="/default-avatar.png" 
            class="w-10 h-10 rounded-lg border border-gray-200 shadow-sm"
          >
          <!-- 身份角标 -->
          <div class="absolute -bottom-1 -right-1 bg-[#D4B06A] text-white text-[8px] px-1 rounded-sm border border-white shadow-sm">V</div>
        </div>
        <div class="relative group/bubble">
          <div 
            @contextmenu.prevent="showMenu($event)"
            class="bg-white text-gray-900 px-3.5 py-2.5 rounded-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] max-w-[260px] relative text-[15px] leading-relaxed select-none"
          >
            <!-- 气泡左侧三角 -->
            <div class="absolute top-3 -left-1.5 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[5px] border-r-white"></div>
            这是本月的团队激励政策 <span class="text-[#576b95] underline">doc.team/policy</span> 请查收。
          </div>
        </div>
      </div>

      <!-- 系统撤回提示 -->
      <div class="text-center">
        <span class="text-[10px] text-gray-400 bg-gray-300/40 px-2 py-0.5 rounded">王金主 撤回了一条消息</span>
      </div>

      <!-- 我发出的消息 -->
      <div class="flex items-start justify-end gap-2.5">
        <div class="flex flex-col items-end">
          <div class="relative group/bubble">
            <div 
              @contextmenu.prevent="showMenu($event)"
              class="bg-[#c52e37] text-white px-3.5 py-2.5 rounded-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] max-w-[260px] relative text-[15px] leading-relaxed select-none"
            >
              <!-- 气泡右侧三角 -->
              <div class="absolute top-3 -right-1.5 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[5px] border-l-[#c52e37]"></div>
              收到，谢谢老大！🙏
            </div>
          </div>
          <!-- 已读状态 -->
          <span class="text-[9px] text-gray-400 mt-1 mr-1 scale-90 origin-right">已读</span>
        </div>
        <img 
          src="/default-avatar.png" 
          class="w-10 h-10 rounded-lg border border-gray-200 shrink-0 shadow-sm"
        >
      </div>

      <!-- 转账消息 -->
      <div class="flex items-start gap-2.5">
        <img 
          src="/default-avatar.png" 
          class="w-10 h-10 rounded-lg shrink-0 shadow-sm"
        >
        <div 
          @click="showTransferDetail"
          class="bg-[#FA9D3B] w-[230px] rounded-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] overflow-hidden relative cursor-pointer active:opacity-80 transition-opacity"
        >
          <!-- 气泡左侧三角 -->
          <div class="absolute top-3 -left-1.5 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[5px] border-r-[#FA9D3B]"></div>
          <div class="p-3.5 flex items-center gap-3">
            <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white border border-white/30">
              <i class="fas fa-exchange-alt text-lg"></i>
            </div>
            <div>
              <div class="text-white text-[15px] font-medium">¥ 8,880.00</div>
              <div class="text-white/90 text-xs mt-0.5">转账给王金主</div>
            </div>
          </div>
          <div class="bg-white/10 px-3.5 py-1.5 text-[10px] text-white/80 flex justify-between items-center">
            <span>爱国心转账</span>
            <span>已收款</span>
          </div>
        </div>
      </div>

      <!-- 拍一拍提示 -->
      <div 
        v-if="paiYiPaiText"
        class="text-center mb-4"
      >
        <span class="text-[10px] text-gray-400 bg-gray-300/40 px-2 py-0.5 rounded">{{ paiYiPaiText }}</span>
      </div>

      <!-- 消息列表（动态） -->
      <template v-for="(msg, index) in messages" :key="index">
        <!-- 文本消息 -->
        <div v-if="msg.type === 'text'" class="flex items-start justify-end gap-2.5">
          <div class="bg-[#c52e37] text-white px-3.5 py-2.5 rounded-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] max-w-[75%] relative text-[15px] leading-relaxed">
            <!-- 气泡右侧三角 -->
            <div class="absolute top-3 -right-1.5 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[5px] border-l-[#c52e37]"></div>
            {{ msg.content }}
          </div>
          <img 
            src="/default-avatar.png" 
            class="w-10 h-10 rounded-lg border border-gray-200 shrink-0"
          >
        </div>

        <!-- 语音消息 -->
        <div v-else-if="msg.type === 'voice'" class="flex items-start justify-end gap-2.5">
          <div class="bg-[#c52e37] text-white px-3.5 py-2.5 rounded-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] min-w-[80px] relative flex items-center justify-end gap-2 cursor-pointer active:opacity-80">
            <!-- 气泡右侧三角 -->
            <div class="absolute top-3 -right-1.5 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[5px] border-l-[#c52e37]"></div>
            <span class="text-sm font-bold">{{ msg.duration }}"</span>
            <i class="fas fa-rss transform rotate-90 text-sm"></i>
          </div>
          <img 
            src="/default-avatar.png" 
            class="w-10 h-10 rounded-lg border border-gray-200 shrink-0"
          >
        </div>

        <!-- 红包消息 -->
        <div 
          v-else-if="msg.type === 'redpacket'"
          @click="showRedPacket('view', msg.amount)"
          class="flex items-start justify-end gap-2.5"
        >
          <div class="bg-[#FA9D3B] w-[230px] rounded-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] overflow-hidden relative cursor-pointer active:opacity-80">
            <!-- 气泡右侧三角 -->
            <div class="absolute top-3 -right-1.5 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[5px] border-l-[#FA9D3B]"></div>
            <div class="p-3.5 flex items-center justify-end gap-3 text-right">
              <div>
                <div class="text-white text-[15px] font-medium">{{ msg.blessing || '恭喜发财' }}</div>
                <div class="text-white/80 text-xs mt-0.5">查看红包</div>
              </div>
              <div class="w-10 h-10 bg-[#FFD700]/20 rounded flex items-center justify-center text-white border-2 border-white/30">
                <i class="fas fa-gift text-xl"></i>
              </div>
            </div>
            <div class="bg-white/10 px-3.5 py-1 text-[10px] text-white/70 text-right">爱国心红包</div>
          </div>
          <img 
            src="/default-avatar.png" 
            class="w-10 h-10 rounded-lg border border-gray-200 shrink-0"
          >
        </div>
      </template>
    </main>

    <!-- 回到底部按钮 -->
    <button 
      v-if="showScrollDownBtn"
      @click="scrollToBottom"
      class="fixed bottom-24 right-4 w-9 h-9 bg-white rounded-full shadow-lg flex items-center justify-center text-[#c52e37] transition-opacity duration-300 z-30 border border-gray-100"
    >
      <i class="fas fa-angle-double-down"></i>
    </button>

    <!-- 底部输入栏 -->
    <footer class="bg-[#F7F7F7] border-t border-gray-200 shrink-0 relative z-40 pb-[env(safe-area-inset-bottom)]">
      <div class="px-2.5 py-2 flex items-end gap-2 min-h-[56px]">
        <!-- 语音图标 -->
        <div 
          @click="toggleVoiceMode"
          class="w-8 h-8 mb-1.5 rounded-full flex items-center justify-center text-gray-700 active:bg-gray-200 cursor-pointer transition-colors"
        >
          <i 
            :class="isVoiceMode ? 'fas fa-keyboard text-2xl text-gray-600' : 'fas fa-circle-notch text-2xl transform rotate-90'"
          ></i>
        </div>

        <div class="flex-1 mb-1.5 relative">
          <!-- 输入框 -->
          <textarea 
            v-if="!isVoiceMode"
            v-model="inputText"
            @input="handleInput"
            ref="inputRef"
            rows="1"
            class="w-full bg-white rounded-[6px] px-3 py-2.5 text-[15px] text-black outline-none border-none resize-none max-h-24 shadow-sm caret-[#c52e37]"
            placeholder=""
          ></textarea>
          <!-- 语音按钮 -->
          <button 
            v-else
            @touchstart.prevent="startRecord"
            @touchmove.prevent="handleTouchMove"
            @touchend.prevent="stopRecord"
            :class="['w-full bg-white rounded-[6px] h-[42px] text-[15px] font-bold text-gray-800 shadow-sm select-none touch-none transition-colors', 
                     isRecording ? 'bg-gray-200' : 'active:bg-gray-200']"
          >
            {{ isRecording && isRecordingCancel ? '松开手指，取消发送' : (isRecording ? '松开 发送' : '按住 说话') }}
          </button>
        </div>

        <!-- 表情按钮 -->
        <div 
          @click="togglePanel('emoji')"
          class="w-8 h-8 mb-1.5 rounded-full flex items-center justify-center text-gray-700 active:bg-gray-200 cursor-pointer transition-colors"
        >
          <i class="far fa-smile text-2xl"></i>
        </div>

        <!-- 发送/更多按钮 -->
        <div class="mb-1.5 relative w-8 h-8 flex items-center justify-center">
          <div 
            v-if="!inputText.trim()"
            @click="togglePanel('more')"
            :class="['w-7 h-7 rounded-full flex items-center justify-center text-gray-700 active:bg-gray-200 cursor-pointer border border-gray-500/50 absolute transition-all duration-200']"
          >
            <i class="fas fa-plus text-base"></i>
          </div>
          <button 
            v-else
            @click="sendMessage"
            class="absolute w-12 h-8 bg-[#c52e37] text-white text-[13px] font-bold rounded-md shadow-sm active:opacity-80 transition-transform duration-200 flex items-center justify-center z-10 right-0"
          >
            发送
          </button>
        </div>
      </div>

      <!-- 面板容器 -->
      <div 
        :style="{ height: panelHeight + 'px' }"
        class="bg-[#F7F7F7] border-t border-gray-200 transition-[height] duration-[250ms] ease-out overflow-hidden"
      >
        <!-- 更多面板 -->
        <div 
          v-if="panelType === 'more'"
          class="h-full grid grid-cols-4 gap-y-6 pt-6 px-6"
        >
          <div 
            @click="sendImage"
            class="flex flex-col items-center gap-1.5 cursor-pointer active:opacity-60"
          >
            <div class="w-[55px] h-[55px] bg-white rounded-xl flex items-center justify-center text-gray-600 shadow-sm border border-gray-200">
              <i class="far fa-image text-2xl"></i>
            </div>
            <span class="text-[11px] text-gray-500">相册</span>
          </div>
          <div 
            @click="sendImage"
            class="flex flex-col items-center gap-1.5 cursor-pointer active:opacity-60"
          >
            <div class="w-[55px] h-[55px] bg-white rounded-xl flex items-center justify-center text-gray-600 shadow-sm border border-gray-200">
              <i class="fas fa-camera text-xl"></i>
            </div>
            <span class="text-[11px] text-gray-500">拍摄</span>
          </div>
          <div 
            @click="showToast('转账页面')"
            class="flex flex-col items-center gap-1.5 cursor-pointer active:opacity-60"
          >
            <div class="w-[55px] h-[55px] bg-white rounded-xl flex items-center justify-center text-[#c52e37] shadow-sm border border-gray-200">
              <i class="fas fa-paper-plane text-xl"></i>
            </div>
            <span class="text-[11px] text-gray-500">转账</span>
          </div>
          <div 
            @click="startRedPacketFlow"
            class="flex flex-col items-center gap-1.5 cursor-pointer active:opacity-60"
          >
            <div class="w-[55px] h-[55px] bg-white rounded-xl flex items-center justify-center text-[#FA9D3B] shadow-sm border border-gray-200">
              <i class="fas fa-envelope text-xl"></i>
            </div>
            <span class="text-[11px] text-gray-500">红包</span>
          </div>
        </div>

        <!-- 表情面板 -->
        <div 
          v-if="panelType === 'emoji'"
          class="h-full flex flex-col"
        >
          <div class="flex-1 overflow-y-auto p-4 grid grid-cols-8 gap-4 text-2xl">
            <span 
              v-for="emoji in emojis"
              :key="emoji"
              @click="addEmoji(emoji)"
              class="cursor-pointer"
            >
              {{ emoji }}
            </span>
          </div>
          <div class="h-10 border-t flex items-center px-2 bg-white shrink-0">
            <div class="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-lg text-lg">😀</div>
            <div class="w-9 h-9 flex items-center justify-center text-gray-400 text-lg ml-2">
              <i class="far fa-heart"></i>
            </div>
          </div>
        </div>
      </div>
    </footer>

    <!-- ================= 弹窗层 ================= -->

    <!-- 长按菜单 -->
    <div 
      v-if="showLongPressMenu"
      :style="{ top: menuPosition.top + 'px', left: menuPosition.left + 'px' }"
      class="fixed z-[999] transition-opacity duration-200"
    >
      <div class="bg-[#4C4C4C] text-white text-[13px] font-medium rounded-lg flex shadow-xl py-1.5 px-1 backdrop-blur-sm items-center">
        <div @click="copyMessage" class="px-4 py-1.5 active:bg-white/10 rounded cursor-pointer">复制</div>
        <div class="w-[1px] h-3 bg-white/20"></div>
        <div @click="forwardMessage" class="px-4 py-1.5 active:bg-white/10 rounded cursor-pointer">转发</div>
        <div class="w-[1px] h-3 bg-white/20"></div>
        <div @click="recallMessage" class="px-4 py-1.5 active:bg-white/10 rounded cursor-pointer">撤回</div>
        <div class="w-[1px] h-3 bg-white/20"></div>
        <div @click="deleteMessage" class="px-4 py-1.5 active:bg-white/10 rounded cursor-pointer text-red-300">删除</div>
      </div>
      <!-- 倒三角 -->
      <div class="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#4C4C4C] mx-auto mt-[-1px]"></div>
    </div>

    <!-- 录音指示器 -->
    <div 
      v-if="isRecording"
      class="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
    >
      <div 
        :class="['w-40 h-40 rounded-2xl flex flex-col items-center justify-center text-white/90 shadow-2xl transition-colors duration-200 backdrop-blur-md', 
                 isRecordingCancel ? 'bg-[#c52e37]' : 'bg-black/70']"
      >
        <div class="flex items-end gap-1.5 mb-5 h-8 justify-center">
          <i 
            :class="isRecordingCancel ? 'fas fa-undo-alt text-4xl mb-2' : 'fas fa-microphone text-4xl mr-1'"
          ></i>
          <!-- 动态音量条 -->
          <template v-if="!isRecordingCancel">
            <div class="w-1 bg-[#c52e37] h-3 animate-[bounce-wave_0.5s_infinite]"></div>
            <div class="w-1 bg-[#c52e37] h-5 animate-[bounce-wave_0.5s_infinite_0.1s]"></div>
            <div class="w-1 bg-[#c52e37] h-8 animate-[bounce-wave_0.5s_infinite_0.2s]"></div>
            <div class="w-1 bg-[#c52e37] h-4 animate-[bounce-wave_0.5s_infinite_0.3s]"></div>
          </template>
        </div>
        <span class="text-[13px] font-bold px-2 py-1 rounded tracking-wide">
          {{ isRecordingCancel ? '松开手指，取消发送' : '手指上滑 取消' }}
        </span>
      </div>
    </div>

    <!-- 图片预览 -->
    <transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="previewImage"
        @click="previewImage = ''"
        class="fixed inset-0 z-[150] bg-black flex items-center justify-center"
      >
        <img 
          :src="previewImage" 
          class="max-w-full max-h-full object-contain transition-transform duration-300"
        >
      </div>
    </transition>

    <!-- 红包输入弹窗 -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-full"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-full"
    >
      <div 
        v-if="showRedPacketInput"
        class="fixed inset-0 z-[100] flex items-end justify-center"
      >
        <div 
          @click="showRedPacketInput = false"
          class="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        ></div>
        <div class="bg-[#F2F2F2] w-full rounded-t-2xl relative z-10 h-[85vh] flex flex-col pb-[env(safe-area-inset-bottom)]">
          <header class="bg-[#c52e37] text-white p-4 text-center relative rounded-t-2xl shadow-sm">
            <span 
              @click="showRedPacketInput = false"
              class="absolute left-4 top-4 text-[15px] cursor-pointer opacity-90"
            >
              取消
            </span>
            <span class="font-bold text-[17px]">发红包</span>
          </header>
          <div class="p-5 flex-1 overflow-y-auto">
            <div class="bg-white rounded-xl p-4 flex items-center gap-3 mb-4 shadow-sm">
              <span class="text-gray-800 font-medium w-10">金额</span>
              <input 
                v-model="redPacketAmount"
                type="number" 
                class="flex-1 text-right text-[22px] font-bold outline-none caret-[#c52e37]"
                placeholder="0.00"
              >
              <span class="text-gray-800 font-medium">元</span>
            </div>
            <div class="bg-white rounded-xl p-4 flex items-center gap-3 mb-8 shadow-sm">
              <span class="text-gray-800 font-medium w-10">留言</span>
              <input 
                v-model="redPacketBlessing"
                type="text" 
                class="flex-1 text-right text-[15px] outline-none caret-[#c52e37]"
                placeholder="恭喜发财，大吉大利"
              >
            </div>
            <div class="text-center text-5xl font-bold mb-10 text-[#1A1A1A]">¥ {{ redPacketAmount || '0.00' }}</div>
            <button 
              @click="showPayPassword"
              class="w-full bg-[#c52e37] text-white py-3.5 rounded-xl font-bold shadow-lg active:scale-95 transition-transform text-[17px]"
            >
              塞钱进红包
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- 支付密码键盘 -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-full"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-full"
    >
      <div 
        v-if="showPwdKeyboard"
        class="fixed inset-0 z-[110]"
      >
        <div 
          @click="showPwdKeyboard = false"
          class="absolute inset-0 bg-black/60 backdrop-blur-[3px]"
        ></div>
        <div class="absolute bottom-0 w-full bg-[#F5F5F7] rounded-t-2xl pb-[env(safe-area-inset-bottom)]">
          <div class="bg-white p-4 text-center rounded-t-2xl border-b relative">
            <i 
              @click="showPwdKeyboard = false"
              class="fas fa-times absolute left-4 top-4 text-gray-400 cursor-pointer text-xl p-1"
            ></i>
            <h3 class="font-bold text-gray-800 text-[17px]">请输入支付密码</h3>
          </div>
          <div class="p-8 text-center bg-white">
            <div class="text-sm text-gray-500 mb-2">爱国心红包</div>
            <div class="text-[40px] font-bold mb-8 tracking-tight text-gray-900">¥ {{ redPacketAmount || '0.00' }}</div>
            <div class="flex justify-center gap-3 mb-6">
              <div 
                v-for="i in 6"
                :key="i"
                class="w-12 h-12 bg-white border border-gray-300 rounded-lg flex items-center justify-center shadow-inner"
              >
                <div 
                  :class="['w-2.5 h-2.5 bg-black rounded-full transition-all duration-100', 
                           i <= payPassword.length ? 'opacity-100 scale-100' : 'opacity-0 scale-50']"
                ></div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-px bg-[#D1D5DB]">
            <button 
              v-for="num in [1,2,3,4,5,6,7,8,9]"
              :key="num"
              @click="inputPassword(num.toString())"
              class="bg-white p-4 text-[26px] font-medium text-center active:bg-gray-200"
            >
              {{ num }}
            </button>
            <div class="bg-[#ebedf0] p-4"></div>
            <button 
              @click="inputPassword('0')"
              class="bg-white p-4 text-[26px] font-medium text-center active:bg-gray-200"
            >
              0
            </button>
            <button 
              @click="deletePassword"
              class="bg-[#ebedf0] p-4 text-center flex items-center justify-center active:bg-white"
            >
              <i class="fas fa-backspace text-2xl text-gray-600"></i>
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- 转账详情弹窗 -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div 
        v-if="showTransferDetail"
        class="fixed inset-0 z-[120] flex items-center justify-center"
      >
        <div 
          @click="showTransferDetail = false"
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
        ></div>
        <div class="bg-white w-[300px] rounded-2xl overflow-hidden relative z-10 shadow-2xl">
          <div class="bg-[#FA9D3B] h-24 flex items-center justify-center">
            <div class="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-white border-2 border-white/30">
              <i class="fas fa-check text-3xl"></i>
            </div>
          </div>
          <div class="p-6 text-center">
            <div class="text-gray-500 text-sm mb-1 font-medium">交易成功</div>
            <div class="text-[32px] font-bold mb-8 text-[#1A1A1A]">¥ 8,880.00</div>
            <div class="space-y-3 text-[13px]">
              <div class="flex justify-between text-gray-400">
                <span>转账对象</span>
                <span class="text-gray-800 font-medium">王金主 (MK99823)</span>
              </div>
              <div class="flex justify-between text-gray-400">
                <span>转账时间</span>
                <span class="text-gray-800 font-medium">2025-11-28 14:25:30</span>
              </div>
              <div class="flex justify-between text-gray-400">
                <span>支付方式</span>
                <span class="text-gray-800 font-medium">补贴钱包</span>
              </div>
            </div>
            <button 
              @click="showTransferDetail = false"
              class="w-full mt-8 py-3 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 active:bg-gray-50 transition-colors"
            >
              完成
            </button>
          </div>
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
          class="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        ></div>
        <div class="relative w-[320px] h-[480px] bg-[#B01F12] rounded-xl overflow-hidden shadow-2xl">
          <!-- 闭合状态 -->
          <div v-if="!redPacketOpened" class="absolute inset-0 flex flex-col items-center">
            <div class="absolute w-[150%] h-[400px] bg-[#CF2414] rounded-[50%] -top-[280px] -left-[25%] shadow-[0_4px_20px_rgba(0,0,0,0.2)]"></div>
            <div class="relative z-10 flex flex-col items-center mt-16">
              <img 
                src="/default-avatar.png" 
                class="w-14 h-14 rounded-full border-2 border-[#CF2414] mb-3 shadow-md"
              >
              <div class="text-[#F2D083] font-medium text-lg">我发出的红包</div>
              <div class="text-white/80 text-[15px] mt-1 tracking-wide">{{ viewingRedPacket?.blessing || '恭喜发财' }}</div>
            </div>
            <div class="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <button 
                @click="openRedPacket"
                class="w-24 h-24 rounded-full bg-[#F2D083] border-4 border-[#FDF3DC] flex items-center justify-center shadow-lg active:scale-95 transition-transform"
              >
                <span class="text-[#CF2414] font-bold text-[40px] font-serif">開</span>
              </button>
            </div>
            <div 
              @click="showRedPacketDetail = false"
              class="absolute bottom-10 text-white/50 text-2xl cursor-pointer p-4 active:opacity-70"
            >
              <i class="far fa-times-circle"></i>
            </div>
          </div>
          <!-- 开启状态 -->
          <div v-else class="absolute inset-0 bg-[#F5F5F5] flex flex-col items-center pt-20">
            <div class="absolute top-0 w-full h-16 bg-[#CF2414] rounded-b-[50%] scale-x-150 shadow-sm"></div>
            <div class="relative z-10 text-center w-full">
              <div class="flex items-center justify-center gap-2 mb-3 text-gray-500 text-xs">
                <span class="font-medium">王金主的红包</span>
                <span class="bg-[#CF2414] text-white px-1 py-0.5 rounded text-[9px] font-bold">拼</span>
              </div>
              <div class="text-[#CF2414] text-[50px] font-bold mb-1 leading-none">
                {{ viewingRedPacket?.amount || '0.00' }} <span class="text-[15px] text-gray-800 font-medium">元</span>
              </div>
              <div class="text-[#D4B06A] text-xs font-bold mb-10 active:opacity-60 cursor-pointer">已存入余额 ></div>
              
              <div class="w-full border-t border-gray-200 pt-5 px-5">
                <div class="flex justify-between items-center text-xs text-gray-400 mb-3">
                  <span>1个红包 共{{ viewingRedPacket?.amount || '0.00' }}元</span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <div class="flex items-center gap-3">
                    <img 
                      src="/default-avatar.png" 
                      class="w-10 h-10 rounded-lg bg-gray-200"
                    >
                    <div class="text-left">
                      <div class="font-bold text-sm text-gray-900">我</div>
                      <div class="text-xs text-gray-400">14:25</div>
                    </div>
                  </div>
                  <div class="text-right">
                    <div class="font-bold text-[15px] text-gray-900">{{ viewingRedPacket?.amount || '0.00' }}元</div>
                    <div class="text-[10px] text-orange-400 flex items-center gap-1 justify-end font-bold">
                      <i class="fas fa-crown"></i> 手气最佳
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div 
              @click="showRedPacketDetail = false"
              class="absolute top-3 left-3 text-white/80 text-xl cursor-pointer z-50 p-2"
            >
              <i class="fas fa-times"></i>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- 用户资料弹窗 -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-full"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-full"
    >
      <div 
        v-if="showUserProfile"
        class="fixed inset-0 z-[130]"
      >
        <div 
          @click="showUserProfile = false"
          class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        ></div>
        <div class="absolute bottom-0 w-full bg-[#EDEDED] rounded-t-2xl pb-[env(safe-area-inset-bottom)]">
          <div class="bg-white p-6 rounded-t-2xl mb-2">
            <div class="flex items-start gap-4">
              <img 
                src="/default-avatar.png" 
                @click="previewImage = '/default-avatar.png'"
                class="w-16 h-16 rounded-lg border border-gray-100 shadow-sm cursor-pointer"
              >
              <div class="flex-1">
                <div class="flex items-center gap-2">
                  <h2 class="text-[22px] font-bold text-gray-900">王金主</h2>
                  <i class="fas fa-mars text-blue-400 text-sm"></i>
                </div>
                <div class="text-xs text-gray-500 mt-1">UID: 882719</div>
                <div class="text-xs text-gray-500 mt-0.5">地区: 中国 · 北京</div>
                <div class="flex gap-2 mt-4">
                  <span class="text-[10px] border border-[#c52e37] text-[#c52e37] px-1.5 py-0.5 rounded font-medium">上级</span>
                  <span class="text-[10px] border border-gray-300 text-gray-500 px-1.5 py-0.5 rounded">实名认证</span>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-white p-4 text-center text-[#c52e37] font-bold text-[16px] border-b border-gray-50 active:bg-gray-50 cursor-pointer">发消息</div>
          <div class="bg-white p-4 text-center text-gray-900 font-bold text-[16px] active:bg-gray-50 cursor-pointer">音视频通话</div>
          <div class="h-2"></div>
          <div 
            @click="showUserProfile = false"
            class="bg-white p-4 text-center text-gray-900 text-[16px] font-bold active:bg-gray-50 cursor-pointer"
          >
            取消
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import imService from '@/services/im.js'
import { useUserStore } from '@/stores/userStore'
import { useIM } from '@/composables/useIM'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

// ========== 【用户状态管理】从 userStore 读取用户信息 ==========
const currentUserId = computed(() => userStore.userId.value || '')
const token = computed(() => userStore.token.value || '')

// ========== 【IM 连接管理】使用统一的 useIM hook ==========
const { ensureConnected } = useIM()

// ========== 【路由参数】从 route 读取会话信息 ==========
const conversationId = computed(() => route.params.conversationId || '')
// 会话类型：'PRIVATE' 或 'GROUP'，从 route.query.type 获取
// route.query.type === 'group' ? 'GROUP' : 'PRIVATE'
const conversationType = computed(() => {
  return route.query.type === 'group' || route.query.type === 'GROUP' ? 'GROUP' : 'PRIVATE'
})
const isGroupChat = computed(() => conversationType.value === 'GROUP')

// 聊天信息（会从会话列表中更新）
const chatInfo = ref({
  name: conversationId.value || '聊天'
})

// 尝试从会话列表中获取会话信息来更新标题
const updateChatInfo = async () => {
  try {
    const conversations = await imService.fetchRecentConversations(100)
    const conversation = conversations.find(c => c.id === conversationId.value)
    if (conversation) {
      chatInfo.value.name = conversation.title || conversationId.value
    }
  } catch (error) {
    console.warn('获取会话信息失败:', error)
  }
}

// 状态栏时间
const currentTime = ref('12:30')
let timeInterval = null

// 防诈骗提示
const showSafeTips = ref(true)

// ========== 【消息列表】从 imService 获取的真实数据 ==========
const messages = ref([])

// 取消监听的函数
let unsubscribeMessage = null
let unsubscribeGroupMessage = null

// 输入相关
const inputText = ref('')
const inputRef = ref(null)
const chatAreaRef = ref(null)
const isVoiceMode = ref(false)
const isRecording = ref(false)
const isRecordingCancel = ref(false)
const recordStartY = ref(0)

// 面板相关
const panelHeight = ref(0)
const panelType = ref('') // 'more' | 'emoji'

// 长按菜单
const showLongPressMenu = ref(false)
const menuPosition = ref({ top: 0, left: 0 })

// 图片预览
const previewImage = ref('')

// 红包相关
const showRedPacketInput = ref(false)
const showPwdKeyboard = ref(false)
const showRedPacketDetail = ref(false)
const redPacketOpened = ref(false)
const redPacketAmount = ref('')
const redPacketBlessing = ref('恭喜发财，大吉大利')
const payPassword = ref('')
const viewingRedPacket = ref(null)

// 转账详情
const showTransferDetail = ref(false)

// 用户资料
const showUserProfile = ref(false)

// 拍一拍
const paiYiPaiText = ref('')

// 回到底部按钮
const showScrollDownBtn = ref(false)

// 表情列表
const emojis = ref(['😀', '😂', '👍', '🌹', '🙏', '🎉', '🤝', '❤️', '👋', '👌', '💩', '🐷'])

// 处理输入
const handleInput = () => {
  if (inputRef.value) {
    inputRef.value.style.height = 'auto'
    inputRef.value.style.height = Math.min(inputRef.value.scrollHeight, 100) + 'px'
  }
}

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    if (chatAreaRef.value) {
      chatAreaRef.value.scrollTop = chatAreaRef.value.scrollHeight
    }
  })
}

// 切换语音模式
const toggleVoiceMode = () => {
  isVoiceMode.value = !isVoiceMode.value
  closeAllPanels()
  if (!isVoiceMode.value && inputRef.value) {
    nextTick(() => {
      inputRef.value.focus()
    })
  }
}

// 开始录音
const startRecord = (e) => {
  isRecording.value = true
  isRecordingCancel.value = false
  if (e.touches && e.touches[0]) {
    recordStartY.value = e.touches[0].clientY
  }
}

// 处理触摸移动
const handleTouchMove = (e) => {
  if (e.touches && e.touches[0]) {
    const currentY = e.touches[0].clientY
    if (recordStartY.value - currentY > 50) {
      isRecordingCancel.value = true
    } else {
      isRecordingCancel.value = false
    }
  }
}

// 停止录音
const stopRecord = (e) => {
  if (isRecording.value) {
    isRecording.value = false
    
    // 如果没有取消，发送语音
    if (!isRecordingCancel.value) {
      const now = new Date()
      const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
      messages.value.push({
        type: 'voice',
        duration: '3',
        time
      })
      scrollToBottom()
    }
    
    isRecordingCancel.value = false
  }
}

// ========== 【发送消息】使用乐观更新模式 ==========
const sendMessage = async () => {
  const text = inputText.value.trim()
  if (!text) return

  if (!conversationId.value) {
    showToast('会话ID不存在')
    return
  }

  // 乐观更新：先添加到 UI
  const optimisticMessage = {
    type: 'text',
    isSelf: true,
    content: text,
    timestamp: Date.now(),
    time: formatMessageTime(Date.now()),
    senderId: currentUserId.value,
    pending: true // 标记为待确认
  }
  
  const messageIndex = messages.value.length
  addMessageToList(optimisticMessage)

  // 清空输入框
  inputText.value = ''
  if (inputRef.value) {
    inputRef.value.style.height = 'auto'
  }

  try {
    // 调用 imService 发送消息
    if (isGroupChat.value) {
      await imService.sendGroupMessage(conversationId.value, text)
    } else {
      await imService.sendMessage(conversationId.value, text)
    }
    
    // 发送成功，移除 pending 标记
    if (messages.value[messageIndex] && messages.value[messageIndex].pending) {
      messages.value[messageIndex].pending = false
    }
  } catch (error) {
    console.error('发送消息失败:', error)
    
    // 发送失败，移除乐观更新的消息
    if (messages.value[messageIndex] && messages.value[messageIndex].pending) {
      messages.value.splice(messageIndex, 1)
    }
    
    showToast('发送失败: ' + (error?.message || error || '未知错误'))
  }
}

// 切换面板
const togglePanel = (type) => {
  if (panelType.value === type && panelHeight.value > 0) {
    closeAllPanels()
  } else {
    panelType.value = type
    panelHeight.value = 280
    nextTick(() => {
      scrollToBottom()
    })
  }
}

// 关闭所有面板
const closeAllPanels = () => {
  panelHeight.value = 0
  panelType.value = ''
}

// 显示菜单
const showMenu = (e) => {
  const rect = e.target.getBoundingClientRect()
  menuPosition.value = {
    top: rect.top - 45,
    left: rect.left + rect.width / 2
  }
  showLongPressMenu.value = true
  
  // 点击其他地方关闭
  setTimeout(() => {
    const closeHandler = () => {
      showLongPressMenu.value = false
      document.removeEventListener('click', closeHandler)
    }
    document.addEventListener('click', closeHandler)
  }, 100)
}

// 菜单操作
const copyMessage = () => {
  showToast('已复制')
  showLongPressMenu.value = false
}

const forwardMessage = () => {
  showToast('转发功能')
  showLongPressMenu.value = false
}

const recallMessage = () => {
  showToast('已撤回')
  showLongPressMenu.value = false
}

const deleteMessage = () => {
  showToast('已删除')
  showLongPressMenu.value = false
}

// 添加表情
const addEmoji = (emoji) => {
  inputText.value += emoji
  handleInput()
}

// 发送图片
const sendImage = () => {
  closeAllPanels()
  const html = `<div class="flex items-start justify-end gap-2.5"><div class="bg-white p-1 rounded-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] max-w-[40%]" @click="previewImage = '/default-avatar.png'"><img src="/default-avatar.png" class="rounded-md w-full"></div><img src="/default-avatar.png" class="w-10 h-10 rounded-lg border border-gray-200 shrink-0"></div>`
  // TODO: 添加图片消息到列表
  scrollToBottom()
}

// 拍一拍
const triggerPaiYiPai = (name) => {
  paiYiPaiText.value = `你拍了拍 "${name}"`
  scrollToBottom()
}

// 红包流程
const startRedPacketFlow = () => {
  closeAllPanels()
  showRedPacketInput.value = true
}

const showPayPassword = () => {
  if (!redPacketAmount.value) {
    showToast('请输入红包金额')
    return
  }
  showRedPacketInput.value = false
  showPwdKeyboard.value = true
  payPassword.value = ''
}

const inputPassword = (num) => {
  if (payPassword.value.length < 6) {
    payPassword.value += num
    if (payPassword.value.length === 6) {
      setTimeout(() => {
        showPwdKeyboard.value = false
        payPassword.value = ''
        
        // 发送红包消息
        messages.value.push({
          type: 'redpacket',
          amount: redPacketAmount.value,
          blessing: redPacketBlessing.value
        })
        
        redPacketAmount.value = ''
        redPacketBlessing.value = '恭喜发财，大吉大利'
        scrollToBottom()
      }, 300)
    }
  }
}

const deletePassword = () => {
  payPassword.value = payPassword.value.slice(0, -1)
}

const showRedPacket = (mode, amount) => {
  viewingRedPacket.value = { amount, blessing: redPacketBlessing.value }
  showRedPacketDetail.value = true
  redPacketOpened.value = false
}

const openRedPacket = () => {
  setTimeout(() => {
    redPacketOpened.value = true
    showToast('红包已领取 (模拟)')
  }, 800)
}

// 显示用户资料
const showProfile = () => {
  showUserProfile.value = true
}

// Toast
const showToast = (msg) => {
  alert(msg) // 简化实现，后续可以替换为真正的 Toast 组件
}

// 监听滚动
watch(() => chatAreaRef.value?.scrollTop, (newVal, oldVal) => {
  if (chatAreaRef.value) {
    const { scrollTop, scrollHeight, clientHeight } = chatAreaRef.value
    showScrollDownBtn.value = scrollHeight - scrollTop - clientHeight > 200
  }
})

/**
 * 格式化时间显示
 * @param {number} timestamp - 时间戳（毫秒）
 * @returns {string} 格式化后的时间字符串
 */
const formatMessageTime = (timestamp) => {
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
    return `${hours}:${minutes}`
  } else if (diffDays === 1) {
    return `昨天 ${hours}:${minutes}`
  } else if (diffDays < 7) {
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    return `${weekdays[msgDate.getDay()]} ${hours}:${minutes}`
  } else {
    const month = (msgDate.getMonth() + 1).toString().padStart(2, '0')
    const day = msgDate.getDate().toString().padStart(2, '0')
    return `${month}-${day} ${hours}:${minutes}`
  }
}

/**
 * 将 SDK 消息转换为 UI 消息格式
 * @param {Object} sdkMessage - SDK 消息对象
 * @returns {Object} UI 消息对象
 */
const convertSDKMessageToUI = (sdkMessage) => {
  const senderId = sdkMessage.sender?.id || sdkMessage.senderUserId || ''
  const isSelf = senderId === currentUserId.value
  const timestamp = sdkMessage.sentTime || sdkMessage.timestamp || Date.now()
  
  // 获取消息内容
  const content = sdkMessage.content?.content || sdkMessage.content || ''
  const contentText = typeof content === 'string' ? content : JSON.stringify(content)
  
  // 获取发送者信息（群聊时需要）
  const senderName = sdkMessage.sender?.name || sdkMessage.sender?.nickname || sdkMessage.sender?.id || ''
  
  return {
    type: 'text',
    isSelf,
    content: contentText,
    timestamp,
    time: formatMessageTime(timestamp),
    senderId,
    senderName,
    sdkMessage // 保留原始 SDK 消息对象
  }
}

/**
 * 添加消息到列表
 * @param {Object} uiMessage - UI 格式的消息对象
 */
const addMessageToList = (uiMessage) => {
  // 检查是否已存在相同消息（避免重复添加）
  const existingIndex = messages.value.findIndex(msg => {
    if (msg.type === 'time' || uiMessage.type === 'time') return false
    return msg.sdkMessage?.messageId === uiMessage.sdkMessage?.messageId ||
           (msg.timestamp === uiMessage.timestamp && msg.content === uiMessage.content && msg.senderId === uiMessage.senderId)
  })

  if (existingIndex >= 0) {
    // 如果消息已存在，更新它（可能是从 pending 状态变为已发送）
    messages.value[existingIndex] = uiMessage
  } else {
    // 添加新消息
    messages.value.push(uiMessage)
  }
  
  scrollToBottom()
}


/**
 * 加载历史消息
 */
const loadHistoryMessages = async () => {
  if (!conversationId.value) return

  try {
    // 从 imService 获取历史消息
    const historyMessages = await imService.getHistoryMessages(
      conversationId.value,
      conversationType.value,
      {
        count: 50, // 加载最近 50 条
        time: 0, // 0 表示从最新开始
        order: 'backward' // 从新到旧
      }
    )

    if (historyMessages && historyMessages.length > 0) {
      // 转换为 UI 格式并按时间排序（旧的在前）
      const uiMessages = historyMessages
        .map(msg => convertSDKMessageToUI(msg))
        .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))

      // 添加时间分隔符
      const messagesWithSeparators = []
      let lastTime = null

      uiMessages.forEach(msg => {
        const msgTime = msg.timestamp || 0
        const msgDate = new Date(msgTime)
        const msgDay = new Date(msgDate.getFullYear(), msgDate.getMonth(), msgDate.getDate())
        
        // 如果与前一条消息不是同一天，添加时间分隔符
        if (!lastTime || msgDay.getTime() !== lastTime.getTime()) {
          const separatorTime = formatMessageTime(msgTime)
          messagesWithSeparators.push({
            type: 'time',
            content: separatorTime.includes('昨天') 
              ? '昨天' 
              : separatorTime.includes('周') 
                ? separatorTime.split(' ')[0]
                : msgDate.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
          })
          lastTime = msgDay
        }
        
        messagesWithSeparators.push(msg)
      })

      // 更新消息列表
      messages.value = messagesWithSeparators
    }
  } catch (error) {
    console.warn('加载历史消息失败:', error)
    // 加载失败不影响功能，使用空列表
    messages.value = []
  }
}

/**
 * 设置消息监听
 * 根据会话类型注册对应的监听器，只接收当前会话的消息
 */
const setupMessageListeners = () => {
  if (isGroupChat.value) {
    // 群聊消息监听：只接收当前 groupId = conversationId 的消息
    unsubscribeGroupMessage = imService.onGroupMessage((message) => {
      const msgConversationId = message.conversationId || message.conversation?.conversationId || message.targetId
      // 只处理当前会话的消息
      if (msgConversationId === conversationId.value) {
        console.log('收到群聊消息:', message)
        const uiMessage = convertSDKMessageToUI(message)
        addMessageToList(uiMessage)
      }
    })
  } else {
    // 单聊消息监听：只接收当前 conversationId（对方 userId）的消息
    unsubscribeMessage = imService.onMessage((message) => {
      const msgConversationId = message.conversationId || message.conversation?.conversationId || message.targetId
      const senderId = message.sender?.id || message.senderUserId
      // 只处理当前会话的消息（conversationId 匹配或发送者是当前会话对象）
      if (msgConversationId === conversationId.value || senderId === conversationId.value) {
        console.log('收到单聊消息:', message)
        const uiMessage = convertSDKMessageToUI(message)
        addMessageToList(uiMessage)
      }
    })
  }
}

// ========== 【组件生命周期】初始化 ==========
onMounted(async () => {
  // 检查会话ID
  if (!conversationId.value) {
    console.error('会话ID不存在')
    router.back()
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

  // 2. 更新聊天信息（标题等）
  await updateChatInfo()

  // 3. 加载历史消息
  await loadHistoryMessages()

  // 4. 设置消息监听
  setupMessageListeners()

  // 5. 清除当前会话的未读消息数
  try {
    imService.clearConversationUnread(conversationId.value)
  } catch (error) {
    console.warn('清除未读数失败:', error)
  }

  // 6. 更新时间显示
  const updateTime = () => {
    const now = new Date()
    currentTime.value = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  }
  updateTime()
  timeInterval = setInterval(updateTime, 1000)
  
  // 7. 滚动到底部
  scrollToBottom()
})

onUnmounted(() => {
  // 清理时间定时器
  if (timeInterval) {
    clearInterval(timeInterval)
  }
  
  // 清理消息监听
  if (unsubscribeMessage) unsubscribeMessage()
  if (unsubscribeGroupMessage) unsubscribeGroupMessage()
})
</script>

