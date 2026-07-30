<template>
  <section id="about" class="bg-gray-100 py-20">
    <div class="max-w-7xl mx-auto px-6">

      <!-- Header -->
      <div class="text-center mb-12">
        <p class="text-gray-500 text-sm">🏕 Our Cabins</p>

        <h2 class="text-5xl font-light mt-3">
          Find the <span class="font-semibold">Stay</span> That Fits You
        </h2>

        <p class="text-gray-500 mt-4">
          Browse thoughtfully designed cabins for every kind of getaway.
        </p>
      </div>

      <!-- Category -->
      <div class="flex justify-center mb-10">
        <div class="bg-white rounded-full p-1 shadow flex gap-2">
          <button
            v-for="category in categories"
            :key="category"
            @click="setSeltected(category)"
            class="px-5 py-2 rounded-full transition"
            :class="
              selected === category
                ? 'bg-black text-white'
                : 'hover:bg-gray-200'
            "
          >
            {{ category }}
          </button>
        </div>
      </div>

      <!-- Cards -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        <div
          v-for="cabin in filteredCabins"
          :key="cabin.id"
          class="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition"
        >
          <!-- Image -->
          <div class="relative">

            <img
              :src="cabin.image"
              class="h-64 w-full object-cover"
            />

            <div
              class="absolute left-3 top-3 bg-white rounded-full px-3 py-1 text-sm font-semibold"
            >
              ⭐ {{ cabin.rating }}
            </div>

            <button
              class="absolute right-3 top-3 bg-white w-9 h-9 rounded-full"
            >
              ♡
            </button>

          </div>

          <!-- Content -->
          <div class="p-5">

            <h3 class="text-xl font-semibold">
              {{ cabin.title }}
            </h3>

            <p class="text-gray-500 mt-2 text-sm">
              {{ cabin.description }}
            </p>

            <div
              class="flex justify-between text-gray-400 text-sm mt-5"
            >
              <span>📍 {{ cabin.location }}</span>
              <span>👥 {{ cabin.guests }}</span>
              <span>🛏 {{ cabin.bedroom }}</span>
            </div>

            <div
              class="flex justify-between items-center mt-6"
            >
              <div>
                <span class="text-3xl font-semibold">
                  ${{ cabin.price }}
                </span>

                <span class="text-gray-500">
                  /night
                </span>
              </div>
               <RouterLink :to="`/details/${cabin.id}`">
                   View Details
               </RouterLink>
               
            </div>

          </div>

        </div>

      </div>

      <!-- Bottom Button -->

      <div class="text-center mt-16">

        <p class="text-gray-500 mb-5">
          Can't Decide Which Cabin Fits You?
        </p>

        <button
          class="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800"
        >
          Explore All Cabins
        </button>

      </div>

    </div>
  </section>
  
  
</template>



<script setup>
import cabins from "../Data/cabins.js";
import { ref, computed } from "vue";
import cabinDetails from "../views/CabinDetails.vue";


const categories = [
  "All",
  "Mountain",
  "Forest",
  "Lake View",
];

let selectedCategory = localStorage.getItem("selectedCategory");
const selected = ref(selectedCategory ? selectedCategory : "All");
const filteredCabins = computed(() => {
  if (selected.value === "All") return cabins;
  return cabins.filter(
    (item) => item.category.toLowerCase() === selected.value.toLowerCase()
  );
});
const setSeltected = (category) => {
  localStorage.setItem("selectedCategory", category);
  selected.value = category;
};
</script>