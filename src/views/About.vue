<script setup>
import PlateTag from '../components/PlateTag.vue'
</script>

<template>
  <section class="container-page py-12 md:py-16 max-w-2xl">
    <PlateTag variant="outline" class="mb-3">About</PlateTag>
    <h1 class="font-display font-800 text-3xl md:text-4xl mb-6">Imboni Car Rentals</h1>
    <p class="text-stone-500 leading-relaxed mb-8">
      Based in Remera Giporoso, near the bus station, Imboni Car Rentals connects
      Kigali customers with quality vehicles for rent or purchase, at a fair price.
      Whether it's a weekend trip, an airport transfer, or a car to call your own,
      we handle it with care.
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div class="border-2 border-ink/10 rounded-2xl p-5">
        <h2 class="font-display font-bold text-sm uppercase tracking-wide mb-3">Visit us</h2>
        <p class="text-stone-500 text-sm">Remera Giporoso, Near Bus Station<br />Kigali, Rwanda</p>
      </div>
      <div class="border-2 border-ink/10 rounded-2xl p-5">
        <h2 class="font-display font-bold text-sm uppercase tracking-wide mb-3">Call or WhatsApp</h2>
        <p class="text-stone-500 text-sm">
          +250 780 613 470<br />
          +250 794 402 154
        </p>
      </div>
      <div class="border-2 border-ink/10 rounded-2xl p-5">
        <h2 class="font-display font-bold text-sm uppercase tracking-wide mb-3">Email</h2>
        <p class="text-stone-500 text-sm">Sheemaisrael@gmail.com</p>
      </div>
      <div class="border-2 border-ink/10 rounded-2xl p-5">
        <h2 class="font-display font-bold text-sm uppercase tracking-wide mb-3">Instagram</h2>
        <p class="text-stone-500 text-sm">@imboni_car_rentals</p>
      </div>
    </div>
  </section>
</template>
