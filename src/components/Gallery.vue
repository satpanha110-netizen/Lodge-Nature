<template>
  <section id="gallery" class="bg-white py-20">
    <div class="max-w-7xl mx-auto px-6">

      <!-- Header -->
      <div class="text-center mb-14">
        <p class="text-gray-500 text-sm mb-3">
          🏕 Our Gallery
        </p>

        <h2 class="text-4xl md:text-6xl font-light leading-tight">
          A Glimpse of Your Next <br />
          <span class="italic font-serif">Cabin</span> Escape
        </h2>
      </div>

      <!-- Gallery -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">

        <!-- Image 1 -->
        <div class="overflow-hidden rounded-xl">
          <img
  :src="galleryImages[0]"
  @error="console.log('Image failed:', galleryImages[0])"
  class="w-full h-full object-cover"
/>
        </div>

        <!-- Image 2 -->
        <div class="row-span-2 overflow-hidden rounded-xl">
            <img
                :src="galleryImages[1]"
                @error="console.log('Image failed:', galleryImages[1])"
                class="w-full h-full object-cover hover:scale-110 duration-500"/>
        </div>

        <!-- Image 3 -->
        <div class="overflow-hidden rounded-xl">
          <img
                :src="galleryImages[2]"
                @error="console.log('Image failed:', galleryImages[2])"
                class="w-full h-full object-cover hover:scale-110 duration-500"
            />
        </div>

        <!-- Image 4 -->
        <div class="overflow-hidden rounded-xl">
          <img
            :src="galleryImages[3]"
            @error="console.log('Image failed:', galleryImages[3])"
            class="w-full h-full object-cover hover:scale-110 duration-500"
          />
        </div>

        <!-- Image 5 -->
        <div class="overflow-hidden rounded-xl">
          <img
            :src="galleryImages[4]"
            @error="console.log('Image failed:', galleryImages[4])"
            class="w-full h-full object-cover hover:scale-110 duration-500"
          />
        </div>

        <!-- Image 6 -->
        <div class="overflow-hidden rounded-xl">
          <img
            :src="galleryImages[5]"
            @error="console.log('Image failed:', galleryImages[5])"     
            class="w-full h-full object-cover hover:scale-110 duration-500"
          />
        </div>

        <!-- Image 7 -->
        <div class="overflow-hidden rounded-xl">
          <img
            :src="galleryImages[6]"
            class="w-full h-full object-cover hover:scale-110 duration-500"
          />
        </div>

      </div>

    </div>
  </section>
  
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import cabins from "../Data/cabins.js";

console.log(cabins);

const galleryImages = computed(() =>
  cabins.flatMap(cabin => cabin.gallery)
);

console.log(galleryImages.value);
</script>