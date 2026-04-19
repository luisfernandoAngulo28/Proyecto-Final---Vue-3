<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '../components/ui/AppIcon.vue'
import ProductForm from '../components/forms/ProductForm.vue'
import ProductsTable from '../components/tables/ProductsTable.vue'
import categoryService from '../services/categoryService'
import productService from '../services/productService'
import { validateProduct } from '../utils/validators'

const router = useRouter()

const products = ref([])
const categories = ref([])
const search = ref('')
const selectedCategory = ref('')
const editingId = ref(null)
const error = ref('')
const formError = ref('')
const loading = ref(false)
const successMessage = ref('')

let successTimer = null
function showSuccess(msg) {
  successMessage.value = msg
  if (successTimer) clearTimeout(successTimer)
  successTimer = setTimeout(() => { successMessage.value = '' }, 3500)
}

const form = reactive({
  name: '',
  price: '',
  categoryId: '',
  brand: '',
  description: '',
  discount: '',
  imageUrl: ''
})

const filteredProducts = computed(() => {
  return products.value.filter((item) => {
    const matchName = item.name.toLowerCase().includes(search.value.toLowerCase())
    const matchCategory = selectedCategory.value
      ? String(item.categoryId) === String(selectedCategory.value)
      : true
    return matchName && matchCategory
  })
})

const hasActiveFilters = computed(() => Boolean(search.value.trim()) || Boolean(selectedCategory.value))

function getCategoryName(categoryId) {
  const category = categories.value.find((cat) => String(cat.id) === String(categoryId))
  return category ? category.name : 'Sin categoria'
}

async function loadData() {
  loading.value = true
  try {
    const [productData, categoryData] = await Promise.all([
      productService.getAll(),
      categoryService.getAll()
    ])
    products.value = productData
    categories.value = categoryData
  } catch (err) {
    error.value = err.response?.data || 'No se pudieron cargar los datos.'
  } finally {
    loading.value = false
  }
}

function startEdit(item) {
  editingId.value = item.id
  form.name = item.name
  form.price = item.price
  form.categoryId = item.categoryId
  form.brand = item.brand || ''
  form.description = item.description || ''
  form.discount = item.discount || ''
  form.imageUrl = item.images?.[0] || ''
  formError.value = ''
}

function resetForm() {
  editingId.value = null
  form.name = ''
  form.price = ''
  form.categoryId = ''
  form.brand = ''
  form.description = ''
  form.discount = ''
  form.imageUrl = ''
  formError.value = ''
}

function clearFilters() {
  search.value = ''
  selectedCategory.value = ''
}

function startNewProduct() {
  resetForm()
  clearFilters()
  requestAnimationFrame(() => {
    const firstInput = document.querySelector('.form-grid input')
    if (firstInput) firstInput.focus()
  })
}

async function submit(payload) {
  const validation = validateProduct(payload)
  if (validation) {
    formError.value = validation
    return
  }

  error.value = ''
  formError.value = ''
  const normalizedPayload = {
    name: payload.name.trim(),
    price: Number(payload.price),
    categoryId: Number(payload.categoryId),
    ...(payload.brand && { brand: payload.brand.trim() }),
    ...(payload.description && { description: payload.description.trim() }),
    ...(payload.discount ? { discount: Number(payload.discount) } : {}),
    ...(payload.images ? { images: payload.images } : {})
  }

  try {
    if (editingId.value) {
      await productService.update(editingId.value, normalizedPayload)
      showSuccess('Producto actualizado con éxito')
    } else {
      await productService.create(normalizedPayload)
      showSuccess('Producto creado con éxito')
    }

    resetForm()
    await loadData()
  } catch (err) {
    error.value = err.response?.data || 'No se pudo guardar el producto.'
  }
}

async function remove(id) {
  if (!confirm('Deseas eliminar este producto?')) return

  try {
    await productService.remove(id)
    await loadData()
  } catch (err) {
    error.value = err.response?.data || 'No se pudo eliminar el producto.'
  }
}

function goToDetail(id) {
  router.push(`/products/${id}`)
}

onMounted(loadData)
</script>

<template>
  <section class="card">
    <h2>Productos</h2>

    <ProductForm
      :categories="categories"
      :model-value="form"
      :is-editing="Boolean(editingId)"
      :validation-error="formError"
      @submit="submit"
      @reset="resetForm"
    />

    <div class="actions" style="margin-bottom: 0.8rem">
      <label style="flex: 1 1 220px">
        <span class="field-title">
          <AppIcon name="search" :size="14" />
          Buscar por nombre
        </span>
        <input v-model="search" placeholder="Ej: Queso" />
      </label>
      <label style="flex: 1 1 220px">
        <span class="field-title">
          <AppIcon name="filter" :size="14" />
          Filtrar por categoria
        </span>
        <select v-model="selectedCategory">
          <option value="">Todas</option>
          <option v-for="category in categories" :key="category.id" :value="String(category.id)">
            {{ category.name }}
          </option>
        </select>
      </label>
    </div>

    <div v-if="loading" class="table-skeleton" aria-hidden="true">
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
    </div>
    <p v-if="error" style="color: #b91c1c">{{ error }}</p>
    <transition name="fade-toast">
      <div v-if="successMessage" class="success-toast">
        <AppIcon name="save" :size="14" />
        {{ successMessage }}
      </div>
    </transition>

    <ProductsTable
      v-if="!loading && filteredProducts.length"
      :rows="filteredProducts"
      :resolve-category-name="getCategoryName"
      @detail="goToDetail"
      @edit="startEdit"
      @remove="remove"
    />

    <div v-if="!loading && !error && filteredProducts.length === 0" class="empty-state">
      <h3>No hay productos para mostrar</h3>
      <p>
        {{ hasActiveFilters ? 'No hay coincidencias con tus filtros actuales.' : 'Aún no tienes productos cargados.' }}
      </p>
      <div class="actions">
        <button type="button" @click="startNewProduct">
          <AppIcon name="plus" :size="14" />
          Crear producto
        </button>
        <button v-if="hasActiveFilters" type="button" class="secondary" @click="clearFilters">
          <AppIcon name="reset" :size="14" />
          Limpiar filtros
        </button>
      </div>
    </div>
  </section>
</template>
