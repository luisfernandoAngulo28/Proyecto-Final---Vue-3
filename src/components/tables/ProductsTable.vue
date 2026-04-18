<script setup>
import AppIcon from '../ui/AppIcon.vue'

defineProps({
  rows: {
    type: Array,
    default: () => []
  },
  resolveCategoryName: {
    type: Function,
    required: true
  }
})

const emit = defineEmits(['detail', 'edit', 'remove'])
</script>

<template>
  <div class="table-scroll">
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Categoria</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in rows" :key="product.id">
          <td>{{ product.id }}</td>
          <td>{{ product.name }}</td>
          <td>${{ product.price }}</td>
          <td>{{ resolveCategoryName(product.categoryId) }}</td>
          <td class="actions">
            <button type="button" class="btn-sm btn-soft" @click="emit('detail', product.id)">
              <AppIcon name="detail" :size="14" />
              Detalle
            </button>
            <button type="button" class="btn-sm" @click="emit('edit', product)">
              <AppIcon name="edit" :size="14" />
              Editar
            </button>
            <button type="button" class="secondary btn-sm btn-danger" @click="emit('remove', product.id)">
              <AppIcon name="trash" :size="14" />
              Eliminar
            </button>
          </td>
        </tr>
        <tr v-if="!rows.length">
          <td colspan="5">No hay productos para mostrar.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
