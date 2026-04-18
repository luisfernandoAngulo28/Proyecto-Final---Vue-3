<script setup>
import AppIcon from '../ui/AppIcon.vue'

defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [Number, String],
    required: true
  },
  helpText: {
    type: String,
    default: ''
  },
  tone: {
    type: String,
    default: 'blue'
  },
  icon: {
    type: String,
    default: 'chart'
  }
})
</script>

<template>
  <article class="metric-card" :class="`metric-${tone}`">
    <div class="metric-head">
      <p class="metric-title">{{ title }}</p>
      <span class="metric-icon" :class="`metric-icon-${tone}`">
        <AppIcon :name="icon" :size="15" />
      </span>
    </div>
    <h3>{{ value }}</h3>
    <p class="metric-help">{{ helpText }}</p>
  </article>
</template>
