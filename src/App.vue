<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import authService from './services/authService'
import AppIcon from './components/ui/AppIcon.vue'
import { useCart } from './composables/useCart'
import { useSearch } from './composables/useSearch'

const router = useRouter()
const route = useRoute()
const themeMode = ref('default')
const mobileNavOpen = ref(false)
const isAuthenticated = ref(authService.isAuthenticated())
const currentUser = ref(authService.getUser())

const cart = useCart()
const cartCount = computed(() => cart.itemCount.value)
const { query: searchQuery } = useSearch()

const themeLabel = computed(() =>
  themeMode.value === 'sobrio' ? 'Modo claro' : 'Modo oscuro'
)

function applyTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode)
}

function toggleTheme() {
  themeMode.value = themeMode.value === 'sobrio' ? 'default' : 'sobrio'
}

function refreshAuthState() {
  isAuthenticated.value = authService.isAuthenticated()
  currentUser.value = authService.getUser()
}

onMounted(() => {
  const savedTheme = localStorage.getItem('ui-theme')
  if (savedTheme === 'sobrio') {
    themeMode.value = 'sobrio'
  }
  applyTheme(themeMode.value)
  refreshAuthState()
})

watch(themeMode, (value) => {
  applyTheme(value)
  localStorage.setItem('ui-theme', value)
})

function logout() {
  authService.logout()
  refreshAuthState()
  router.push('/login')
}

function doSearch() {
  router.push('/store')
}

function toggleMobileNav() {
  mobileNavOpen.value = !mobileNavOpen.value
}

function closeMobileNav() {
  mobileNavOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    closeMobileNav()
    refreshAuthState()
  }
)
</script>

<template>
  <div class="app-shell">
    <!-- Info strip -->
    <div class="infobar">
      <span>¿Necesitas ayuda? Llámanos: +591 702 52 765</span>
      <div class="infobar-right">
        <button type="button" class="infobar-btn" @click="toggleTheme">
          <AppIcon name="palette" :size="13" />
          {{ themeLabel }}
        </button>
        <span class="infobar-sep">|</span>
        <span>VueStyle &copy; 2026</span>
      </div>
    </div>

    <!-- Main header: logo + search + icons -->
    <header class="shop-header">
      <RouterLink to="/store" class="brand-logo">
        <span class="logo-badge">VS</span>
        <span class="logo-text">VueStyle</span>
      </RouterLink>

      <div class="search-bar" v-if="isAuthenticated">
        <input v-model="searchQuery" placeholder="Buscar cualquier producto..." @keyup.enter="doSearch" />
        <button type="button" @click="doSearch">
          <AppIcon name="search" :size="16" />
          Buscar
        </button>
      </div>

      <div class="header-icons">
        <template v-if="isAuthenticated">
          <span class="user-chip">
            <AppIcon name="userPlus" :size="15" />
            {{ currentUser?.email?.split('@')[0] }}
          </span>
          <RouterLink to="/checkout" class="cart-btn">
            <AppIcon name="cart" :size="18" />
            Carrito
            <span v-if="cartCount" class="cart-pill">{{ cartCount }}</span>
          </RouterLink>
          <button class="btn-logout hdr-logout" type="button" @click="logout">
            <AppIcon name="logout" :size="15" />
          </button>
        </template>
        <template v-else>
          <RouterLink to="/login" class="header-auth-link">
            <AppIcon name="login" :size="15" />
            Iniciar sesion
          </RouterLink>
          <RouterLink to="/register" class="header-auth-link header-auth-register">
            <AppIcon name="userPlus" :size="15" />
            Registrarse
          </RouterLink>
        </template>
      </div>
    </header>

    <!-- Secondary nav bar -->
    <nav class="shop-nav">
      <button
        v-if="isAuthenticated"
        type="button"
        class="nav-toggle"
        :aria-expanded="mobileNavOpen"
        aria-controls="primary-nav"
        aria-label="Abrir o cerrar menú"
        @click="toggleMobileNav"
      >
        <AppIcon :name="mobileNavOpen ? 'close' : 'menu'" :size="16" />
        Menú
      </button>

      <div id="primary-nav" class="shop-nav-left" :class="{ 'is-open': mobileNavOpen }">
        <RouterLink v-if="isAuthenticated" to="/store" class="nav-link cat-nav-btn" @click="closeMobileNav">
          <AppIcon name="tags" :size="14" />
          Catálogo
        </RouterLink>
        <RouterLink v-if="isAuthenticated" to="/store" class="nav-link" @click="closeMobileNav">Inicio</RouterLink>
        <RouterLink v-if="isAuthenticated" to="/dashboard" class="nav-link" @click="closeMobileNav">Analítica</RouterLink>
        <RouterLink v-if="isAuthenticated" to="/products" class="nav-link" @click="closeMobileNav">CRUD Productos</RouterLink>
        <RouterLink v-if="isAuthenticated" to="/categories" class="nav-link" @click="closeMobileNav">CRUD Categorías</RouterLink>
        <RouterLink v-if="!isAuthenticated" to="/login" class="nav-link" @click="closeMobileNav">Iniciar sesion</RouterLink>
        <RouterLink v-if="!isAuthenticated" to="/register" class="nav-link" @click="closeMobileNav">Registrarse</RouterLink>
      </div>
      <span class="nav-promo">
        <AppIcon name="save" :size="13" />
        30 días de garantía de devolución
      </span>
    </nav>

    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>
