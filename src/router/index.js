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
import Map from '@/views/admin/Map.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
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
    path: '/map',
    name: 'Map',
    component: Map,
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
  
  // Vérifier si on veut forcer la déconnexion
  if (to.query.logout === 'true') {
    console.log('🔄 Déconnexion forcée via URL')
    authStore.clearStorage()
    next('/login')
    return
  }
  
  // Vérifier l'authentification à chaque navigation (sauf sur la page de login)
  let isStillAuthenticated = false
  
  if (to.path !== '/login') {
    isStillAuthenticated = authStore.checkAuth()
  } else {
    // Sur la page de login, vérifier seulement si un token existe sans déclencher de déconnexion
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    isStillAuthenticated = !!(storedToken && storedUser)
  }
  
  console.log('Navigation vers:', to.path, 'Authentifié:', isStillAuthenticated)

  // Si la route nécessite une authentification et l'utilisateur n'est pas connecté
  if (to.meta.requiresAuth && !isStillAuthenticated) {
    console.log('Redirection vers login - authentification requise')
    next('/login')
    return
  }

  // Si l'utilisateur est connecté et essaie d'accéder aux pages d'auth
  if (to.meta.requiresGuest && isStillAuthenticated) {
    console.log('Redirection vers dashboard - utilisateur déjà connecté')
    next('/dashboard')
    return
  }

  // Vérifier les permissions admin
  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    console.log('Redirection vers dashboard - permissions admin requises')
    next('/dashboard')
    return
  }

  // Si on va vers la page d'accueil et l'utilisateur est connecté, rediriger vers dashboard
  if (to.path === '/' && isStillAuthenticated) {
    console.log('Redirection vers dashboard depuis la page d\'accueil')
    next('/dashboard')
    return
  }

  next()
})

export default router 