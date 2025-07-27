<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Logo et titre -->
      <div class="text-center">
        <div class="mx-auto h-16 w-16 bg-primary-600 rounded-full flex items-center justify-center">
          <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
          </svg>
        </div>
        <h2 class="mt-6 text-3xl font-extrabold text-gray-900">
          FastCleaning Admin
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Gestion intelligente des déchets
        </p>
      </div>
      
      <!-- Contenu de la page -->
      <div class="bg-white rounded-lg shadow-lg p-8">
        <slot />
      </div>
      
      <!-- Footer -->
      <div class="text-center text-sm text-gray-500">
        <p>&copy; 2024 FastCleaning. Tous droits réservés.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// Layout pour les pages d'authentification
</script> 