<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useCars } from '../composables/useCars'
import CarCard from '../components/CarCard.vue'
import PlateTag from '../components/PlateTag.vue'

const route = useRoute()
const { cars, categories } = useCars()

const typeFilter = ref('all') // all | rent | sale
const categoryFilter = ref('All')

watchEffect(() => {
  const t = route.query.type
  if (t === 'rent' || t === 'sale') typeFilter.value = t

  const c = route.query.category
  if (c && categories.value.includes(c)) categoryFilter.value = c
})

const filtered = computed(() => {
  return cars.value.filter((car) => {
    const matchesType =
      typeFilter.value === 'all' ||
      car.listingType === typeFilter.value ||
      car.listingType === 'both'
    const matchesCategory = categoryFilter.value === 'All' || car.category === categoryFilter.value
    return matchesType && matchesCategory
  })
})
</script>

<template>
  <section class="container-page py-12 md:py-16">
    <PlateTag variant="outline" class="mb-3">Fleet</PlateTag>
    <h1 class="font-display font-800 text-3xl md:text-4xl mb-8">Browse Cars</h1>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-8">
      <div class="flex gap-2">
        <button
          v-for="opt in [['all', 'All'], ['rent', 'For Rent'], ['sale', 'For Sale']]"
          :key="opt[0]"
          @click="typeFilter = opt[0]"
          class="font-display font-bold text-xs uppercase tracking-wide px-4 py-2 rounded-xl border-2 transition-colors"
          :class="typeFilter === opt[0]
            ? 'bg-ink text-cream border-ink'
            : 'bg-transparent text-ink border-ink/20 hover:border-ink'"
        >
          {{ opt[1] }}
        </button>
      </div>

      <select
        v-model="categoryFilter"
        class="font-display font-bold text-xs uppercase tracking-wide px-4 py-2.5 rounded-xl border-2 border-ink/20 bg-cream-100"
      >
        <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
      </select>
    </div>

    <div v-if="filtered.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <CarCard v-for="car in filtered" :key="car.id" :car="car" />
    </div>
    <div v-else class="text-center py-24 text-stone-500">
      <p class="font-display font-bold text-lg">No cars match those filters.</p>
      <p class="text-sm mt-1">Try a different category or listing type.</p>
    </div>
  </section>
</template>
