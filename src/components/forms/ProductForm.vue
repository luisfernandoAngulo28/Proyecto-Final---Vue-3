<script setup>
import { computed, reactive, watch } from 'vue'
import AppIcon from '../ui/AppIcon.vue'
import { validateProduct } from '../../utils/validators'

const props = defineProps({
  categories: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: Object,
    required: true
  },
  isEditing: {
    type: Boolean,
    default: false
  },
  validationError: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['submit', 'reset'])

const form = reactive({
  name: '',
  price: '',
  categoryId: '',
  brand: '',
  description: '',
  discount: '',
  imageUrl: ''
})

const realtimeError = computed(() => {
  if (!form.name && !form.price && !form.categoryId) return ''

  return validateProduct({
    name: form.name,
    price: form.price,
    categoryId: form.categoryId
  })
})

const visibleError = computed(() => props.validationError || realtimeError.value)

watch(
  () => props.modelValue,
  (value) => {
    form.name = value.name || ''
    form.price = value.price || ''
    form.categoryId = value.categoryId || ''
    form.brand = value.brand || ''
    form.description = value.description || ''
    form.discount = value.discount || ''
    form.imageUrl = value.images?.[0] || ''
  },
  { immediate: true, deep: true }
)

function handleSubmit() {
  emit('submit', {
    name: form.name,
    price: form.price,
    categoryId: form.categoryId,
    brand: form.brand || undefined,
    description: form.description || undefined,
    discount: form.discount ? Number(form.discount) : undefined,
    images: form.imageUrl ? [form.imageUrl] : undefined
  })
}

function handleReset() {
  emit('reset')
}
</script>

<template>
  <form class="form-grid" @submit.prevent="handleSubmit">
    <label>
      Nombre
      <input v-model="form.name" required />
    </label>

    <label>
      Precio
      <input v-model="form.price" type="number" min="0" step="0.01" required />
    </label>

    <label>
      Categoria
      <select v-model="form.categoryId" required>
        <option disabled value="">Selecciona una categoria</option>
        <option v-for="category in categories" :key="category.id" :value="category.id">
          {{ category.name }}
        </option>
      </select>
    </label>

    <label>
      Marca (opcional)
      <input v-model="form.brand" placeholder="Ej: Nike, Adidas..." />
    </label>

    <label>
      Descripción (opcional)
      <textarea v-model="form.description" rows="3" placeholder="Describe el producto..." />
    </label>

    <div class="form-row">
      <label>
        Descuento % (opcional)
        <input v-model="form.discount" type="number" min="0" max="99" step="1" placeholder="Ej: 15" />
      </label>
      <label>
        URL de imagen (opcional)
        <input v-model="form.imageUrl" type="url" placeholder="https://..." />
      </label>
    </div>

    <p v-if="visibleError" class="field-error" role="alert">{{ visibleError }}</p>

    <div class="actions">
      <button type="submit">
        <AppIcon :name="isEditing ? 'save' : 'plus'" :size="15" />
        {{ isEditing ? 'Actualizar' : 'Crear' }}
      </button>
      <button class="secondary" type="button" @click="handleReset">
        <AppIcon name="reset" :size="15" />
        Limpiar
      </button>
    </div>
  </form>
</template>
