<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTranslation } from 'i18next-vue'
import { useAdminStore } from '@/stores/adminStore'
import avatar from '@/assets/images/avatars/8.jpg'

const { t } = useTranslation()
const router = useRouter()
const adminStore = useAdminStore()
const itemsCount = 42

// 获取当前登录账号
const currentAccount = computed(() => adminStore.account || '管理员')

// 退出登录
const handleLogout = () => {
  adminStore.logout()
  router.push('/pages/login')
}
</script>

<template>
  <CDropdown placement="bottom-end" variant="nav-item">
    <CDropdownToggle class="py-0" :caret="false">
      <CAvatar :src="avatar" size="md" status="success"/>
    </CDropdownToggle>
    <CDropdownMenu class="pt-0">
      <CDropdownHeader
        as="h6"
        class="bg-body-secondary text-body-secondary fw-semibold rounded-top mb-2"
      >
        {{ t('account') }}
      </CDropdownHeader>
      <CDropdownItem>
        <CIcon icon="cil-user" /> {{ currentAccount }}
      </CDropdownItem>
      <CDropdownItem>
        <CIcon icon="cil-bell" /> {{ t('updates') }}
        <CBadge color="info-gradient" class="ms-auto">{{ itemsCount }}</CBadge>
      </CDropdownItem>
      <CDropdownItem>
        <CIcon icon="cil-envelope-open" /> {{ t('messages') }}
        <CBadge color="success-gradient" class="ms-auto">{{ itemsCount }}</CBadge>
      </CDropdownItem>
      <CDropdownItem>
        <CIcon icon="cil-task" /> {{ t('tasks') }}
        <CBadge color="danger-gradient" class="ms-auto">{{ itemsCount }}</CBadge>
      </CDropdownItem>
      <CDropdownItem>
        <CIcon icon="cil-comment-square" /> {{ t('comments') }}
        <CBadge color="warning-gradient" class="ms-auto">{{ itemsCount }}</CBadge>
      </CDropdownItem>
      <CDropdownHeader
        as="h6"
        class="bg-body-secondary text-body-secondary fw-semibold my-2"
      >
        {{ t('settings') }}
      </CDropdownHeader>
      <CDropdownItem> <CIcon icon="cil-user" /> {{ t('profile') }} </CDropdownItem>
      <CDropdownItem> <CIcon icon="cil-settings" /> {{ t('settings') }} </CDropdownItem>
      <CDropdownItem>
        <CIcon icon="cil-dollar" /> {{ t('payments') }}
        <CBadge color="secondary" class="ms-auto">{{ itemsCount }}</CBadge>
      </CDropdownItem>
      <CDropdownItem>
        <CIcon icon="cil-file" /> {{ t('projects') }}
        <CBadge color="primary-gradient" class="ms-auto">{{ itemsCount }}</CBadge>
      </CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem> <CIcon icon="cil-shield-alt" /> {{ t('lockAccount') }} </CDropdownItem>
      <CDropdownItem @click="handleLogout" style="cursor: pointer;">
        <CIcon icon="cil-lock-locked" /> {{ t('logout') }}
      </CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>
