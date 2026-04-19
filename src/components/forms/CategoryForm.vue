<script setup>
import { computed, reactive, watch } from 'vue'
import AppIcon from '../ui/AppIcon.vue'
import { validateCategoryName } from '../../utils/validators'

const props = defineProps({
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
  name: ''
})

const realtimeError = computed(() => {
  if (!form.name) return ''
  return validateCategoryName(form.name)
})

const visibleError = computed(() => props.validationError || realtimeError.value)

watch(
  () => props.modelValue,
  (value) => {
    form.name = value.name || ''
  },
  { immediate: true, deep: true }
)

function handleSubmit() {
  emit('submit', { name: form.name })
}

function handleReset() {
  emit('reset')
}
</script>

<template>
  <form class="form-grid" @submit.prevent="handleSubmit">
    <label>
      Nombre de categoria
      <input v-model="form.name" placeholder="Ej: Lacteos" required />
    </label>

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
