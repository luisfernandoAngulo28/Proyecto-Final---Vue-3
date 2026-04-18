<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import productService from '../services/productService'
import categoryService from '../services/categoryService'

const route = useRoute()
const product = ref(null)
const categoryName = ref('')
const error = ref('')
const loading = ref(false)

function formatMoney(value, currency = 'BOB') {
  const amount = Number(value || 0)
  if (Number.isNaN(amount)) return '-'

  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2
  }).format(amount)
}

function asList(value) {
  return Array.isArray(value) ? value : []
}

function asText(value) {
  return value ? String(value) : '-'
}

async function loadProduct() {
  loading.value = true
  error.value = ''

  try {
    const result = await productService.getById(route.params.id)
    product.value = result

    const categories = await categoryService.getAll()
    const category = categories.find((cat) => String(cat.id) === String(result.categoryId))
    categoryName.value = category ? category.name : 'Sin categoria'
  } catch (err) {
    error.value = err.response?.data || 'No se pudo cargar el producto.'
  } finally {
    loading.value = false
  }
}

onMounted(loadProduct)
</script>

<template>
  <section class="card product-detail-wrap">
    <h2>Detalle de producto</h2>

    <p v-if="loading">Cargando...</p>
    <p v-if="error" style="color: #b91c1c">{{ error }}</p>

    <div v-if="product" class="product-detail-grid">
      <article class="product-media card-soft">
        <img
          v-if="asList(product.images).length"
          :src="product.images[0]"
          :alt="product.name"
          class="product-main-image"
        />
        <div v-if="asList(product.images).length > 1" class="product-thumbs">
          <img
            v-for="(image, index) in product.images"
            :key="`${product.id}-${index}`"
            :src="image"
            :alt="`${product.name} ${index + 1}`"
          />
        </div>
      </article>

      <article class="product-overview card-soft">
        <h3>{{ product.name }}</h3>
        <p class="product-brand">Marca: {{ asText(product.brand) }}</p>

        <div class="product-price-row">
          <p class="product-price">{{ formatMoney(product.price, product.currency || 'BOB') }}</p>
          <p v-if="product.old_price" class="product-old-price">
            {{ formatMoney(product.old_price, product.currency || 'BOB') }}
          </p>
          <span v-if="product.discount" class="product-discount">-{{ product.discount }}%</span>
        </div>

        <p class="product-meta">
          Categoria: <strong>{{ categoryName }}</strong>
        </p>
        <p class="product-meta">
          Rating: <strong>{{ asText(product.rating) }}</strong>
          <span v-if="product.reviews">({{ product.reviews }} resenas)</span>
        </p>
        <p class="product-description">{{ asText(product.description) }}</p>
      </article>

      <article class="product-specs card-soft">
        <h4>Especificaciones</h4>
        <div class="spec-grid">
          <p><strong>ID:</strong> {{ product.id }}</p>
          <p><strong>Moneda:</strong> {{ asText(product.currency) }}</p>
          <p><strong>Material:</strong> {{ asText(product.material) }}</p>
          <p><strong>Exterior:</strong> {{ asText(product.exterior) }}</p>
          <p><strong>Suela:</strong> {{ asText(product.sole) }}</p>
          <p><strong>Origen:</strong> {{ asText(product.origin) }}</p>
        </div>
      </article>

      <article class="product-lists card-soft">
        <div>
          <h4>Colores</h4>
          <ul>
            <li v-for="(color, index) in asList(product.colors)" :key="`c-${index}`">{{ color }}</li>
          </ul>
        </div>

        <div>
          <h4>Tallas</h4>
          <ul class="chip-list">
            <li v-for="(size, index) in asList(product.sizes)" :key="`s-${index}`">{{ size }}</li>
          </ul>
        </div>

        <div>
          <h4>Caracteristicas</h4>
          <ul>
            <li v-for="(feature, index) in asList(product.features)" :key="`f-${index}`">
              {{ feature }}
            </li>
          </ul>
        </div>
      </article>
    </div>

    <RouterLink to="/products" style="display: inline-block; margin-top: 1rem">
      <button class="secondary">Volver</button>
    </RouterLink>
  </section>
</template>
