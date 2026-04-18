<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import AppIcon from '../components/ui/AppIcon.vue'
import CategoryForm from '../components/forms/CategoryForm.vue'
import CategoriesTable from '../components/tables/CategoriesTable.vue'
import categoryService from '../services/categoryService'
import { validateCategoryName } from '../utils/validators'

const categories = ref([])
const search = ref('')
const editingId = ref(null)
const loading = ref(false)
const error = ref('')
const formError = ref('')

const form = reactive({
  name: ''
})

const filteredCategories = computed(() => {
  return categories.value.filter((item) =>
    item.name.toLowerCase().includes(search.value.toLowerCase())
  )
})

async function loadCategories() {
  loading.value = true
  try {
    categories.value = await categoryService.getAll()
  } catch (err) {
    error.value = err.response?.data || 'No se pudieron cargar las categorias.'
  } finally {
    loading.value = false
  }
}

function startEdit(category) {
  editingId.value = category.id
  form.name = category.name
  formError.value = ''
}

function resetForm() {
  editingId.value = null
  form.name = ''
  formError.value = ''
}

async function submit(payload) {
  const validation = validateCategoryName(payload.name)
  if (validation) {
    formError.value = validation
    return
  }

  error.value = ''
  formError.value = ''
  try {
    const normalizedPayload = { name: payload.name.trim() }

    const alreadyExists = categories.value.some(
      (item) =>
        item.name.toLowerCase() === normalizedPayload.name.toLowerCase() &&
        String(item.id) !== String(editingId.value || '')
    )

    if (alreadyExists) {
      formError.value = 'La categoria ya existe.'
      return
    }

    if (editingId.value) {
      await categoryService.update(editingId.value, normalizedPayload)
    } else {
      await categoryService.create(normalizedPayload)
    }

    resetForm()
    await loadCategories()
  } catch (err) {
    error.value = err.response?.data || 'No se pudo guardar la categoria.'
  }
}

async function remove(id) {
  if (!confirm('Deseas eliminar esta categoria?')) return

  try {
    await categoryService.remove(id)
    await loadCategories()
  } catch (err) {
    error.value = err.response?.data || 'No se pudo eliminar la categoria.'
  }
}

onMounted(loadCategories)
</script>

<template>
  <section class="card">
    <h2>Categorias</h2>

    <CategoryForm
      :model-value="form"
      :is-editing="Boolean(editingId)"
      :validation-error="formError"
      @submit="submit"
      @reset="resetForm"
    />

    <label>
      <span class="field-title">
        <AppIcon name="search" :size="14" />
        Buscar categoria
      </span>
      <input v-model="search" placeholder="Escribe para filtrar" />
    </label>

    <p v-if="loading">Cargando...</p>
    <p v-if="error" style="color: #b91c1c">{{ error }}</p>

    <div v-if="!loading" style="margin-top: 1rem">
      <CategoriesTable :rows="filteredCategories" @edit="startEdit" @remove="remove" />
    </div>
  </section>
</template>
