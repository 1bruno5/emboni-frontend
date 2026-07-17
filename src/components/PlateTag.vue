<script setup>
defineProps({
  variant: { type: String, default: 'default' }, // default | dark | outline
})
</script>

<template>
  <span
    class="plate-tag"
    :class="{
      'plate-tag--dark': variant === 'dark',
      'plate-tag--outline': variant === 'outline',
    }"
  >
    <slot />
  </span>
</template>
