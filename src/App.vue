<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <component :is="layout" v-if="layout">
      <router-view />
    </component>
    <router-view v-else />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AdminLayout from '@/layouts/AdminLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'

const route = useRoute()
const authStore = useAuthStore()

// Déterminer le layout à utiliser selon la route
const layout = computed(() => {
  const layoutName = route.meta?.layout
  switch (layoutName) {
    case 'admin':
      return AdminLayout
    case 'auth':
      return AuthLayout
    default:
      return null
  }
})

onMounted(() => {
  // Vérifier si l'utilisateur est connecté au démarrage
  authStore.checkAuth()
})
</script> 