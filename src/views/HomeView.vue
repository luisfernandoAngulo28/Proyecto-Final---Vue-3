<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '../components/ui/AppIcon.vue'
import { useCart } from '../composables/useCart'
import { useSearch } from '../composables/useSearch'
import categoryService from '../services/categoryService'
import productService from '../services/productService'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const products = ref([])
const categories = ref([])
const cart = useCart()
const { query: search } = useSearch()
const selectedCategory = ref('')
const PLACEHOLDER = 'https://placehold.co/480x320/6d28d9/ffffff?text=Producto'
const wishlist = ref(new Set())

// ── Carousel ──────────────────────────────────────────────
const heroIdx = ref(0)
let heroTimer = null

const heroSlides = computed(() => products.value.slice(0, 4))
const featuredProduct = computed(() => heroSlides.value[heroIdx.value] || null)

function nextHero() {
  if (!heroSlides.value.length) return
  heroIdx.value = (heroIdx.value + 1) % heroSlides.value.length
}
function prevHero() {
  if (!heroSlides.value.length) return
  heroIdx.value = (heroIdx.value - 1 + heroSlides.value.length) % heroSlides.value.length
}
function goHero(i) { heroIdx.value = i }

watch(
  () => heroSlides.value.length,
  (len) => {
    clearInterval(heroTimer)
    if (len > 1) heroTimer = setInterval(nextHero, 3500)
  }
)
onUnmounted(() => clearInterval(heroTimer))
// ──────────────────────────────────────────────────────────

const filteredProducts = computed(() => {
  return products.value.filter((item) => {
    const byName = item.name.toLowerCase().includes(search.value.toLowerCase())
    const byCategory = selectedCategory.value
      ? String(item.categoryId) === String(selectedCategory.value)
      : true
    return byName && byCategory
  })
})

function productCountByCategory(catId) {
  return products.value.filter((p) => String(p.categoryId) === String(catId)).length
}
function categoryName(categoryId) {
  const found = categories.value.find((item) => String(item.id) === String(categoryId))
  return found ? found.name : 'Sin categoría'
}
function toggleCategory(id) {
  selectedCategory.value = selectedCategory.value === id ? '' : id
}
function addToCart(product) {
  cart.addItem(product)
}
function openDetail(id) {
  router.push(`/products/${id}`)
}
function toggleWishlist(id) {
  const s = new Set(wishlist.value)
  s.has(id) ? s.delete(id) : s.add(id)
  wishlist.value = s
}

// ── Buy Now micro-animation ────────────────────────────────
const buyingId = ref(null)
function buyNow(product) {
  addToCart(product)
  buyingId.value = product.id
  setTimeout(() => { buyingId.value = null }, 650)
}

// ── Hero old price ─────────────────────────────────────────
const heroOldPrice = computed(() => {
  const p = featuredProduct.value
  if (!p) return null
  if (p.discount) return (Number(p.price) / (1 - p.discount / 100)).toFixed(0)
  return (Number(p.price) * 1.28).toFixed(0)
})

function stockLeft(product) {
  return ((Number(product.id) * 7) % 6) + 2
}

function getProductRating(productId) {
  const ratings = [
    { stars: 4.8, reviews: 120 },
    { stars: 4.9, reviews: 95 },
    { stars: 4.7, reviews: 143 },
    { stars: 4.6, reviews: 87 },
    { stars: 4.9, reviews: 156 },
    { stars: 4.8, reviews: 112 }
  ]
  return ratings[Number(productId) % ratings.length]
}

// ── Sections ──────────────────────────────────────────────
const bestsellers = computed(() =>
  [...products.value].sort((a, b) => Number(b.price) - Number(a.price)).slice(0, 6)
)
const offerProducts = computed(() => {
  const w = products.value.filter((p) => p.discount)
  return w.length >= 2 ? w : products.value.slice(0, 4)
})

async function loadStore() {
  loading.value = true
  error.value = ''
  try {
    const [productData, categoryData] = await Promise.all([
      productService.getAll(),
      categoryService.getAll()
    ])
    products.value = productData
    categories.value = categoryData
  } catch (err) {
    error.value = err.response?.data || 'No se pudo cargar el catálogo.'
  } finally {
    loading.value = false
  }
}

onMounted(loadStore)
</script>

<template>
  <div class="storefront">

    <!-- ══ Hero Carousel ══════════════════════════════════════ -->
    <section class="hero-banner">
      <div class="hero-content">
        <p class="kicker"><span class="kicker-pill">⭐ Nueva colección 2026</span></p>
        <h1 class="hero-title">{{ featuredProduct?.name || 'Moda de temporada' }}</h1>
        <p class="hero-sub">{{ featuredProduct?.brand || 'Los mejores estilos al mejor precio' }}</p>

        <!-- Precio antes / ahora -->
        <div v-if="featuredProduct" class="hero-price-area">
          <span class="hero-before">ANTES <s>BOB {{ heroOldPrice }}</s></span>
          <span class="hero-now">AHORA <strong>BOB {{ Number(featuredProduct.price).toFixed(0) }}</strong></span>
          <span class="hero-savings">Ahorras BOB {{ (heroOldPrice - Number(featuredProduct.price)).toFixed(0) }}</span>
        </div>

        <!-- Urgencia -->
        <div v-if="featuredProduct" class="hero-urgency">
          <span class="urgency-tag stock">⏳ Solo quedan {{ stockLeft(featuredProduct) }}</span>
        </div>

        <!-- Rating -->
        <div v-if="featuredProduct" class="hero-rating">
          <span class="stars">⭐</span>
          <span class="rating-val">{{ getProductRating(featuredProduct.id).stars }}</span>
          <span class="rating-count">({{ getProductRating(featuredProduct.id).reviews }} reviews)</span>
        </div>

        <div class="hero-actions">
          <button
            type="button"
            class="buy-now-btn"
            :class="{ 'btn-shake': buyingId === featuredProduct?.id }"
            @click="featuredProduct && buyNow(featuredProduct)"
          >
            <AppIcon name="cart" :size="16" /> Comprar ahora
          </button>
          <button type="button" class="view-cart-btn" @click="router.push('/checkout')">
            Ver carrito
          </button>
        </div>
        <!-- Dots -->
        <div v-if="heroSlides.length > 1" class="hero-dots">
          <button
            v-for="(_, i) in heroSlides"
            :key="i"
            type="button"
            class="hero-dot"
            :class="{ active: i === heroIdx }"
            @click="goHero(i)"
          />
        </div>
      </div>

      <div class="hero-image-wrap">
        <!-- Prev / Next arrows -->
        <button v-if="heroSlides.length > 1" type="button" class="hero-arrow hero-arrow-l" @click="prevHero">
          &#8249;
        </button>
        <img
          class="hero-img"
          :src="featuredProduct?.images?.[0] || PLACEHOLDER"
          :alt="featuredProduct?.name || 'Producto destacado'"
          style="filter: drop-shadow(0 10px 30px rgba(0,0,0,0.5)) drop-shadow(0 0 28px rgba(255,255,255,0.08));"
        />
        <button v-if="heroSlides.length > 1" type="button" class="hero-arrow hero-arrow-r" @click="nextHero">
          &#8250;
        </button>
        <div v-if="featuredProduct?.discount" class="hero-price-badge">
          <span class="hero-price-label">-{{ featuredProduct.discount }}%</span>
          <span class="hero-price-val">OFF</span>
        </div>
      </div>
    </section>

    <!-- ══ Trust Bar ═════════════════════════════════════════ -->
    <div class="trust-bar">
      <div class="trust-item">
        <span class="trust-icon"><AppIcon name="truck" :size="28" /></span>
        <div>
          <p class="trust-title">Envío gratis</p>
          <p class="trust-sub">En pedidos mayores a BOB 300</p>
        </div>
      </div>
      <div class="trust-sep"></div>
      <div class="trust-item">
        <span class="trust-icon"><AppIcon name="returnArrow" :size="28" /></span>
        <div>
          <p class="trust-title">30 días de devolución</p>
          <p class="trust-sub">Sin preguntas</p>
        </div>
      </div>
      <div class="trust-sep"></div>
      <div class="trust-item">
        <span class="trust-icon"><AppIcon name="lock" :size="28" /></span>
        <div>
          <p class="trust-title">Pago 100% seguro</p>
          <p class="trust-sub">SSL encriptado</p>
        </div>
      </div>
      <div class="trust-sep"></div>
      <div class="trust-item">
        <span class="trust-icon"><AppIcon name="chat" :size="28" /></span>
        <div>
          <p class="trust-title">Soporte 24/7</p>
          <p class="trust-sub">Lunes a domingo</p>
        </div>
      </div>
    </div>

    <!-- Ofertas del Dia -->
    <section v-if="offerProducts.length" class="flash-section">
      <div class="section-header">
        <h2 class="section-title"><span class="title-icon">🔥</span> Ofertas del día</h2>
        <span class="section-sub">Solo por tiempo limitado</span>
      </div>
      <div class="flash-row">
        <article
          v-for="product in offerProducts"
          :key="product.id"
          class="flash-card"
          @click="openDetail(product.id)"
        >
          <div class="flash-card-img">
            <img :src="product.images?.[0] || PLACEHOLDER" :alt="product.name" />
            <span class="flash-badge">-{{ product.discount || 20 }}%</span>
          </div>
          <div class="flash-card-body">
            <p class="flash-card-name">{{ product.name }}</p>
            <div class="flash-card-prices">
              <span class="flash-now">BOB {{ Number(product.price).toFixed(0) }}</span>
              <s class="flash-old">BOB {{ product.discount ? (Number(product.price) / (1 - product.discount / 100)).toFixed(0) : (Number(product.price) * 1.25).toFixed(0) }}</s>
            </div>
            <p class="flash-stock">⏳ {{ stockLeft(product) }} unidades</p>
          </div>
        </article>
      </div>
    </section>

    <!-- Category Strip -->
    <section class="cat-strip-section" v-if="categories.length">
      <div class="cat-strip">
        <div
          v-for="cat in categories"
          :key="cat.id"
          class="cat-chip"
          :class="{ active: selectedCategory === String(cat.id) }"
          @click="toggleCategory(String(cat.id))"
        >
          <AppIcon name="tags" :size="22" />
          <span class="cat-chip-name">{{ cat.name }}</span>
          <small class="cat-chip-count">({{ productCountByCategory(cat.id) }} items)</small>
        </div>
      </div>
    </section>

    <!-- ══ Popular Products ═══════════════════════════════════ -->
    <section class="pop-section">
      <div class="pop-header">
        <h2>Productos populares</h2>
        <div class="filter-chips">
          <button
            type="button"
            class="chip-btn"
            :class="{ active: !selectedCategory }"
            @click="selectedCategory = ''"
          >
            Todos
          </button>
          <button
            v-for="cat in categories"
            :key="cat.id"
            type="button"
            class="chip-btn"
            :class="{ active: selectedCategory === String(cat.id) }"
            @click="toggleCategory(String(cat.id))"
          >
            {{ cat.name }}
          </button>
        </div>
      </div>

      <p v-if="loading" class="loading-txt">Cargando catálogo...</p>
      <p v-if="error" class="error-txt">{{ error }}</p>

      <div v-if="!loading" class="product-grid">
        <article v-for="product in filteredProducts" :key="product.id" class="product-card">
          <div class="product-card-img-wrap" @click="openDetail(product.id)">
            <img
              :src="product.images?.[0] || PLACEHOLDER"
              :alt="product.name"
              class="product-card-img"
            />
            <span v-if="product.discount" class="product-card-badge">-{{ product.discount }}%</span>
            <!-- Wishlist heart -->
            <button
              type="button"
              class="wishlist-btn"
              :class="{ active: wishlist.has(product.id) }"
              @click.stop="toggleWishlist(product.id)"
            >
              <AppIcon name="heart" :size="16" />
            </button>
          </div>
          <div class="product-card-body">
            <p class="product-card-cat">{{ categoryName(product.categoryId) }}</p>
            <h3 class="product-card-name" @click="openDetail(product.id)">{{ product.name }}</h3>
            <div class="product-card-price-row">
              <p class="product-card-price">BOB {{ Number(product.price).toFixed(2) }}</p>
              <span v-if="product.discount" class="product-old-price">
                BOB {{ (Number(product.price) / (1 - product.discount / 100)).toFixed(0) }}
              </span>
            </div>
            <div class="product-card-actions">
              <button class="add-cart-btn" type="button" @click="addToCart(product)">
                <AppIcon name="cart" :size="14" />
                Agregar al carrito
              </button>
              <button class="detail-btn btn-soft" type="button" @click="openDetail(product.id)">
                <AppIcon name="detail" :size="15" />
              </button>
            </div>
          </div>
        </article>
      </div>

      <p v-if="!loading && filteredProducts.length === 0" class="empty-txt">
        No se encontraron productos para esa búsqueda.
      </p>
    </section>

    <!-- Mas Vendidos -->
    <section v-if="bestsellers.length" class="best-section">
      <div class="section-header">
        <h2 class="section-title"><span class="title-icon">⭐</span> Más vendidos</h2>
        <span class="section-sub">Los favoritos de nuestros clientes</span>
      </div>
      <div class="best-list">
        <article
          v-for="(product, idx) in bestsellers"
          :key="product.id"
          class="best-row-card"
          @click="openDetail(product.id)"
        >
          <span class="best-rank">#{{ idx + 1 }}</span>
          <img :src="product.images?.[0] || PLACEHOLDER" :alt="product.name" class="best-thumb" />
          <div class="best-info">
            <p class="best-name">{{ product.name }}</p>
            <p class="best-price">BOB {{ Number(product.price).toFixed(0) }}</p>
          </div>
          <button type="button" class="best-cart-btn" @click.stop="addToCart(product)">
            <AppIcon name="cart" :size="14" />
          </button>
        </article>
      </div>
    </section>

    <!-- ══ Footer ════════════════════════════════════════════ -->
    <footer class="store-footer">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <span class="logo-badge">VS</span>
            <span class="logo-text">VueStyle</span>
          </div>
          <p class="footer-desc">Tu tienda de moda online construida con Vue 3 + Vite. Demo de proyecto final.</p>
        </div>
        <div>
          <p class="footer-heading">Tienda</p>
          <ul class="footer-links">
            <li><a href="#">Novedades</a></li>
            <li><a href="#">Ofertas</a></li>
            <li><a href="#">Marcas</a></li>
            <li><a href="#">Outlet</a></li>
          </ul>
        </div>
        <div>
          <p class="footer-heading">Ayuda</p>
          <ul class="footer-links">
            <li><a href="#">Preguntas frecuentes</a></li>
            <li><a href="#">Seguimiento de pedido</a></li>
            <li><a href="#">Devoluciones</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>
        <div>
          <p class="footer-heading">Contacto</p>
          <p class="footer-contact"><AppIcon name="phone" :size="14" /> +591 777 000 123</p>
          <p class="footer-contact"><AppIcon name="mail" :size="14" /> hola@vuestyle.bo</p>
          <p class="footer-contact"><AppIcon name="mapPin" :size="14" /> La Paz, Bolivia</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 VueStyle. Todos los derechos reservados.</span>
        <span>Vue 3 + Vite + json-server-auth</span>
      </div>
    </footer>

  </div>
</template>
