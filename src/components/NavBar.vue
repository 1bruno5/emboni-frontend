<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import heroBanner from '../assets/hero-banner.jpeg'

const isOpen = ref(false)
const links = [
  { to: '/', label: 'Home' },
  { to: '/cars', label: 'Browse Cars' },
  { to: '/bookings', label: 'My Bookings' },
  { to: '/about', label: 'Contact' },
]
</script>

<template>
  <header class="sticky top-0 z-50 bg-ink text-cream border-b-2 border-plate-yellow">
    <div class="container-page flex items-center justify-between h-16 md:h-20">
      <RouterLink to="/" class="flex items-center gap-3 group" @click="isOpen = false">
        <img
          :src="heroBanner"
          alt="Imboni Car Rentals"
          class="h-12 md:h-14 w-auto md:w-20 object-contain rounded-lg "
        />
        <span class="hidden sm:inline-block plate-tag plate-tag--dark scale-90 origin-left">
          Car Rentals
        </span>
      </RouterLink>

      <!-- Desktop nav -->
      <nav class="hidden md:flex items-center gap-8">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="font-display font-bold text-sm uppercase tracking-wide text-cream/80 hover:text-ember transition-colors"
          active-class="!text-ember"
        >
          {{ link.label }}
        </RouterLink>
        <RouterLink to="/cars" class="btn-primary !py-2.5 !text-xs">Rent / Buy Now</RouterLink>
      </nav>

      <!-- Hamburger -->
      <button
        class="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
        aria-label="Toggle menu"
        :aria-expanded="isOpen"
        @click="isOpen = !isOpen"
      >
        <span
          class="block w-6 h-0.5 bg-cream transition-transform duration-200"
          :class="{ 'rotate-45 translate-y-2': isOpen }"
        />
        <span
          class="block w-6 h-0.5 bg-cream transition-opacity duration-200"
          :class="{ 'opacity-0': isOpen }"
        />
        <span
          class="block w-6 h-0.5 bg-cream transition-transform duration-200"
          :class="{ '-rotate-45 -translate-y-2': isOpen }"
        />
      </button>
    </div>

    <!-- Mobile menu -->
    <transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <nav v-if="isOpen" class="md:hidden border-t border-cream/10 bg-ink">
        <div class="container-page flex flex-col py-4 gap-1">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="font-display font-bold text-sm uppercase tracking-wide text-cream/80 hover:text-ember py-3 border-b border-cream/5"
            active-class="!text-ember"
            @click="isOpen = false"
          >
            {{ link.label }}
          </RouterLink>
          <RouterLink to="/cars" class="btn-primary mt-4 w-full" @click="isOpen = false">
            Rent / Buy Now
          </RouterLink>
        </div>
      </nav>
    </transition>
  </header>
</template>
