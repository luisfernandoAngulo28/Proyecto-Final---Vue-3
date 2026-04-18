<script setup>
import AppIcon from '../ui/AppIcon.vue'

defineProps({
  rows: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['edit', 'remove'])
</script>

<template>
  <div class="table-scroll">
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="category in rows" :key="category.id">
          <td>{{ category.id }}</td>
          <td>{{ category.name }}</td>
          <td class="actions">
            <button type="button" class="btn-sm" @click="emit('edit', category)">
              <AppIcon name="edit" :size="14" />
              Editar
            </button>
            <button type="button" class="secondary btn-sm btn-danger" @click="emit('remove', category.id)">
              <AppIcon name="trash" :size="14" />
              Eliminar
            </button>
          </td>
        </tr>
        <tr v-if="!rows.length">
          <td colspan="3">No hay categorias para mostrar.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
