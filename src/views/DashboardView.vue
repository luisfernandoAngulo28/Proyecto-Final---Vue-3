<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import MetricCard from '../components/dashboard/MetricCard.vue'
import AppIcon from '../components/ui/AppIcon.vue'
import categoryService from '../services/categoryService'
import productService from '../services/productService'

const loading = ref(false)
const products = ref([])
const categories = ref([])
const error = ref('')

const totalProducts = computed(() => products.value.length)
const totalCategories = computed(() => categories.value.length)
const avgPrice = computed(() => {
  if (!products.value.length) return '0.00'
  const sum = products.value.reduce((acc, item) => acc + Number(item.price || 0), 0)
  return (sum / products.value.length).toFixed(2)
})

const expensiveProduct = computed(() => {
  if (!products.value.length) return 'Sin datos'
  return [...products.value].sort((a, b) => Number(b.price) - Number(a.price))[0].name
})

async function loadMetrics() {
  loading.value = true
  try {
    const [productData, categoryData] = await Promise.all([
      productService.getAll(),
      categoryService.getAll()
    ])
    products.value = productData
    categories.value = categoryData
  } catch (_err) {
    error.value = 'No se pudieron cargar las metricas del dashboard.'
  } finally {
    loading.value = false
  }
}

onMounted(loadMetrics)
</script>

<template>
  <section class="dashboard-wrap">
    <div class="dashboard-hero card">
      <div>
        <p class="kicker">Resumen ejecutivo</p>
        <h2>Panel general del sistema</h2>
        <p>
          Vista rapida para explicar inventario, categorias y rendimiento del catalogo.
        </p>
      </div>
      <div class="actions">
        <RouterLink to="/products">
          <button>
            <AppIcon name="box" :size="16" />
            Ver productos
          </button>
        </RouterLink>
        <RouterLink to="/categories">
          <button class="secondary">
            <AppIcon name="tags" :size="16" />
            Ver categorias
          </button>
        </RouterLink>
      </div>
    </div>

    <p v-if="loading">Cargando metricas...</p>
  <p v-if="error" style="color: #b91c1c">{{ error }}</p>

    <div class="metric-grid" v-else>
      <MetricCard
        title="Productos"
        :value="totalProducts"
        help-text="Total en catalogo"
        tone="blue"
        icon="box"
      />
      <MetricCard
        title="Categorias"
        :value="totalCategories"
        help-text="Estructura del sistema"
        tone="green"
        icon="tags"
      />
      <MetricCard
        title="Precio promedio"
        :value="`$${avgPrice}`"
        help-text="Valor medio actual"
        tone="orange"
        icon="chart"
      />
      <MetricCard
        title="Producto mas caro"
        :value="expensiveProduct"
        help-text="Referencia premium"
        tone="rose"
        icon="star"
      />
    </div>
  </section>
</template>
