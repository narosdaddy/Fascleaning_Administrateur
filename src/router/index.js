import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Layouts
import AuthLayout from '@/layouts/AuthLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'

// Pages d'authentification
import Login from '@/views/auth/Login.vue'
import Register from '@/views/auth/Register.vue'

// Pages d'administration
import Dashboard from '@/views/admin/Dashboard.vue'
import Users from '@/views/admin/Users.vue'
import PointsCollecte from '@/views/admin/PointsCollecte.vue'
import Tournees from '@/views/admin/Tournees.vue'
import Collectes from '@/views/admin/Collectes.vue'
import Statistics from '@/views/admin/Statistics.vue'
import Notifications from '@/views/admin/Notifications.vue'
import Profile from '@/views/admin/Profile.vue'

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      layout: 'auth',
      requiresGuest: true
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: {
      layout: 'auth',
      requiresGuest: true
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: {
      layout: 'admin',
      requiresAuth: true,
      requiresAdmin: true
    }
  },
  {
    path: '/users',
    name: 'Users',
    component: Users,
    meta: {
      layout: 'admin',
      requiresAuth: true,
      requiresAdmin: true
    }
  },
  {
    path: '/points-collecte',
    name: 'PointsCollecte',
    component: PointsCollecte,
    meta: {
      layout: 'admin',
      requiresAuth: true,
      requiresAdmin: true
    }
  },
  {
    path: '/tournees',
    name: 'Tournees',
    component: Tournees,
    meta: {
      layout: 'admin',
      requiresAuth: true,
      requiresAdmin: true
    }
  },
  {
    path: '/collectes',
    name: 'Collectes',
    component: Collectes,
    meta: {
      layout: 'admin',
      requiresAuth: true,
      requiresAdmin: true
    }
  },
  {
    path: '/statistics',
    name: 'Statistics',
    component: Statistics,
    meta: {
      layout: 'admin',
      requiresAuth: true,
      requiresAdmin: true
    }
  },
  {
    path: '/notifications',
    name: 'Notifications',
    component: Notifications,
    meta: {
      layout: 'admin',
      requiresAuth: true,
      requiresAdmin: true
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: {
      layout: 'admin',
      requiresAuth: true
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation Guards
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  // Vérifier l'authentification si nécessaire
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
    return
  }
  
  // Rediriger les utilisateurs connectés depuis les pages d'auth
  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    next('/dashboard')
    return
  }
  
  // Vérifier les permissions admin
  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next('/dashboard')
    return
  }
  
  next()
})

export default router 