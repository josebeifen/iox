<script setup lang="ts">
import { RouterLink } from 'vue-router'

import { useSidebarStore } from '@/stores/sidebar.ts'
import { AppSidebarNav } from './AppSidebarNav'
import { logo } from '@/assets/brand/logo.ts'
import { sygnet } from '@/assets/brand/sygnet.ts'

const sidebar = useSidebarStore()
</script>

<template>
  <CSidebar
    class="bg-dark-gradient border-end"
    colorScheme="dark"
    position="fixed"
    :unfoldable="sidebar.unfoldable"
    :visible="sidebar.visible"
    @visible-change="
      (value: boolean) =>
      sidebar.toggleVisible(value)
    "
  >
    <CSidebarHeader class="border-bottom">
      <RouterLink custom to="/" v-slot="{ href, navigate }">
        <CSidebarBrand v-bind="$attrs" as="a" :href="href" @click="navigate">
          <CIcon custom-class-name="sidebar-brand-full" :icon="logo" :height="32" />
          <CIcon custom-class-name="sidebar-brand-narrow" :icon="sygnet" :height="32" />
        </CSidebarBrand>
      </RouterLink>
      <CCloseButton class="d-lg-none" dark @click="sidebar.toggleVisible()" />
      <CSidebarToggler @click="sidebar.toggleUnfoldable()" />
    </CSidebarHeader>
    <AppSidebarNav />
  </CSidebar>
</template>
