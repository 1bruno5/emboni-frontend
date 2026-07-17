<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ShieldCheck, Smartphone, MapPin, Clock,
  Search, CreditCard, KeyRound, Star, ArrowRight,
} from 'lucide-vue-next'
import { useCars } from '../composables/useCars'
import CarCard from '../components/CarCard.vue'
import PlateTag from '../components/PlateTag.vue'
import heroPoster from '../assets/hero-banner.jpeg'

const { cars, categories } = useCars()
const featured = computed(() => cars.value.slice(0, 3))

const whyUs = [
  { icon: ShieldCheck, title: 'Verified fleet', copy: 'Every car is inspected before it reaches you \u2014 no surprises.' },
  { icon: Smartphone, title: 'MoMo & Airtel', copy: 'Pay straight from your phone. No cash, no stress.' },
  { icon: Clock, title: 'Fast turnaround', copy: 'Book today, drive today. Same-day pickup on most cars.' },
  { icon: MapPin, title: 'Based in Kigali', copy: 'Remera Giporoso, near the bus station \u2014 easy to find, easy to reach.' },
]

const steps = [
  { icon: Search, title: 'Browse the fleet', copy: 'Filter by rent or buy, category, and budget to find your match.' },
  { icon: CreditCard, title: 'Pay by MoMo or Airtel', copy: 'Confirm your booking and pay securely from your phone.' },
  { icon: KeyRound, title: 'Pick up & go', copy: "We'll confirm your payment and have the car ready for you." },
]

const testimonials = [
  { name: 'Eric N.', role: 'Rented a RAV4 for a weekend trip', quote: 'Booking was so easy and the car was exactly as described. Paid with MoMo in seconds.' },
  { name: 'Aline U.', role: 'Bought a Toyota Corolla', quote: "Straightforward process from browsing to pickup. I'd recommend Imboni to anyone in Kigali." },
  { name: 'Patrick H.', role: 'Rents monthly for business trips', quote: 'Reliable cars, fair prices, and they always pick up the phone. My go-to for rentals.' },
]

const stats = [
  ['500+', 'Happy customers'],
  ['30+', 'Cars in the fleet'],
  ['4.8', 'Average rating'],
  ['24/7', 'Booking support'],
]
</script>

<template>
  <!-- HERO: full-bleed image, text overlaid -->
  <section class="relative h-[85vh] min-h-[520px] max-h-[820px] overflow-hidden bg-ink">
    <img
      :src="heroPoster"
      alt="Imboni Car Rentals"
      class="absolute inset-0 w-full h-full object-cover object-top"
    />
    <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

    <div class="relative h-full container-page flex flex-col justify-end pb-14 md:pb-20">
      <PlateTag class="mb-5 w-fit">Remera Giporoso &middot; Near Bus Station</PlateTag>
      <h1 class="font-display font-800 text-4xl sm:text-5xl md:text-6xl text-cream leading-[1.05] max-w-2xl">
        The car of your choice,
        <span class="text-ember">at the right price.</span>
      </h1>
      <p class="mt-5 text-cream/80 text-base md:text-lg max-w-md">
        Rent for a day, a week, or buy outright. Pay conveniently by MTN MoMo or Airtel Money.
      </p>
      <div class="mt-8 flex flex-col sm:flex-row gap-4">
        <RouterLink to="/cars?type=rent" class="btn-primary">Rent a Car</RouterLink>
        <RouterLink to="/cars?type=sale" class="btn-secondary !text-cream !border-cream hover:!bg-cream hover:!text-ink">
          Buy a Car
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- STATS -->
  <section class="bg-white border-b border-ink/5">
    <div class="container-page py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
      <div v-for="s in stats" :key="s[1]">
        <p class="font-display font-800 text-3xl md:text-4xl text-ember">{{ s[0] }}</p>
        <p class="text-xs md:text-sm text-stone-500 mt-1">{{ s[1] }}</p>
      </div>
    </div>
  </section>

  <!-- QUICK CATEGORY BROWSE -->
  <section class="bg-cream">
    <div class="container-page py-16 md:py-20">
      <PlateTag variant="outline" class="mb-3">Categories</PlateTag>
      <h2 class="font-display font-800 text-3xl md:text-4xl mb-8">Find your fit</h2>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <RouterLink
          v-for="cat in categories.filter((c) => c !== 'All')"
          :key="cat"
          :to="{ path: '/cars', query: { category: cat } }"
          class="group bg-white rounded-2xl border border-ink/5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all p-6 text-center"
        >
          <p class="font-display font-bold text-lg text-ink group-hover:text-ember transition-colors">{{ cat }}</p>
          <p class="text-xs text-stone-500 mt-1">Browse {{ cat.toLowerCase() }}s &rarr;</p>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- FEATURED CARS -->
  <section class="bg-white">
    <div class="container-page py-16 md:py-20">
      <div class="flex items-end justify-between mb-8">
        <div>
          <PlateTag variant="outline" class="mb-3">Featured</PlateTag>
          <h2 class="font-display font-800 text-3xl md:text-4xl">Ready now</h2>
        </div>
        <RouterLink to="/cars" class="hidden sm:flex items-center gap-1 font-display font-bold text-sm uppercase text-ember hover:underline">
          View all <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <CarCard v-for="car in featured" :key="car.id" :car="car" />
      </div>

      <RouterLink to="/cars" class="sm:hidden btn-secondary w-full mt-8">
        View All Cars
      </RouterLink>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="bg-cream-200">
    <div class="container-page py-16 md:py-20">
      <PlateTag variant="outline" class="mb-3">Simple process</PlateTag>
      <h2 class="font-display font-800 text-3xl md:text-4xl mb-10">How it works</h2>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div v-for="(step, i) in steps" :key="step.title" class="relative bg-white rounded-2xl p-6 shadow-sm">
          <span class="plate-tag plate-tag--dark absolute -top-3 -left-2">{{ i + 1 }}</span>
          <component :is="step.icon" class="w-8 h-8 text-ember mb-4 mt-2" />
          <h3 class="font-display font-bold text-lg mb-2">{{ step.title }}</h3>
          <p class="text-stone-500 text-sm leading-relaxed">{{ step.copy }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- WHY CHOOSE US -->
  <section class="bg-white">
    <div class="container-page py-16 md:py-20">
      <PlateTag variant="outline" class="mb-3">Why Imboni</PlateTag>
      <h2 class="font-display font-800 text-3xl md:text-4xl mb-10">Built around trust</h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="item in whyUs" :key="item.title" class="bg-cream-100 rounded-2xl p-6 border border-ink/5">
          <div class="w-11 h-11 rounded-xl bg-ember/10 flex items-center justify-center mb-4">
            <component :is="item.icon" class="w-5 h-5 text-ember" />
          </div>
          <h3 class="font-display font-bold text-base mb-1.5">{{ item.title }}</h3>
          <p class="text-stone-500 text-sm leading-relaxed">{{ item.copy }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="bg-cream-200">
    <div class="container-page py-16 md:py-20">
      <PlateTag variant="outline" class="mb-3">Customer stories</PlateTag>
      <h2 class="font-display font-800 text-3xl md:text-4xl mb-10">What people are saying</h2>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div v-for="t in testimonials" :key="t.name" class="bg-white rounded-2xl p-6 shadow-sm flex flex-col">
          <div class="flex gap-0.5 mb-4">
            <Star v-for="n in 5" :key="n" class="w-4 h-4 fill-plate-yellow text-plate-yellow" />
          </div>
          <p class="text-ink/80 text-sm leading-relaxed flex-1">&ldquo;{{ t.quote }}&rdquo;</p>
          <div class="mt-5 pt-4 border-t border-ink/5">
            <p class="font-display font-bold text-sm">{{ t.name }}</p>
            <p class="text-xs text-stone-500">{{ t.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA STRIP -->
  <section class="bg-cream">
    <div class="container-page py-16 md:py-20">
      <div class="bg-ember rounded-2xl px-8 py-12 md:py-14 md:px-14 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <h3 class="font-display font-800 text-2xl md:text-3xl text-cream">Ready to hit the road?</h3>
          <p class="text-cream/85 mt-1">Browse the full fleet or reach us directly on WhatsApp.</p>
        </div>
        <div class="flex gap-3 shrink-0">
          <RouterLink to="/cars" class="bg-ink hover:bg-ink-600 text-cream font-display font-bold uppercase tracking-wide text-sm px-6 py-3.5 rounded-xl transition-colors">
            Browse Fleet
          </RouterLink>
          <a
            href="https://wa.me/250780613470"
            target="_blank"
            rel="noopener"
            class="border-2 border-cream text-cream font-display font-bold uppercase tracking-wide text-sm px-6 py-3.5 rounded-xl hover:bg-cream hover:text-ember transition-colors"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
