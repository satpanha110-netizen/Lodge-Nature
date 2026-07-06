<template>
  <Banner />
  <BannerCart />
 

  <section
    v-if="cabin"
      ref="detailSection"
      class="bg-gray-100 text-xl py-10 min-h-screen"
  >
    <div class="max-w-7xl mx-auto px-6">
     
      <!-- Title -->
      <div class="mb-10">
        <p class="text-amber-600 font-semibold uppercase">
          Luxury Cabin
        </p>

        <h1 class="text-5xl font-bold mt-2">
          {{ cabin.title }}
        </h1>

       
      </div>

      <!-- Images -->
      <div class="grid lg:grid-cols-2 gap-8">

        <img
  :src="selectedImage"
  class="w-full h-[500px] object-cover rounded-3xl"
/>

        <div class="grid grid-cols-2 gap-4">

    <img
  v-for="(img,index) in cabin.gallery"
  :key="index"
  :src="img"
  @click="selectedImage = img"
  class="w-full h-[240px] object-cover rounded-3xl cursor-pointer hover:opacity-80"
  :class="{
    'ring-4 ring-amber-500': selectedImage === img
  }"
/>

        </div>

      </div>

      <!-- Content -->
      <div class="grid lg:grid-cols-3 gap-12 mt-16">

        <!-- LEFT -->
        <div class="lg:col-span-2">

          <h2 class="text-3xl font-bold">
            About this Cabin
          </h2>

          <p class="mt-5 text-gray-600 leading-8">
            {{ cabin.description }}
          </p>

          <!-- Features -->
          <div class="grid md:grid-cols-2 gap-6 mt-10">

            <div class="bg-white rounded-2xl p-6 shadow">
              🛏️
              <h3 class="font-bold mt-3">Bedrooms</h3>
              <p class="text-gray-500">{{ cabin.bedroom }}</p>
            </div>

            <div class="bg-white rounded-2xl p-6 shadow">
              👥
              <h3 class="font-bold mt-3">Guests</h3>
              <p class="text-gray-500">{{ cabin.guests }}</p>
            </div>

            <div class="bg-white rounded-2xl p-6 shadow">
              📍
              <h3 class="font-bold mt-3">Location</h3>
              <p class="text-gray-500">{{ cabin.location }}</p>
            </div>

            <div class="bg-white rounded-2xl p-6 shadow">
              ⭐
              <h3 class="font-bold mt-3">Rating</h3>
              <p class="text-gray-500">{{ cabin.rating }}</p>
            </div>

          </div>

        </div>

        <!-- BOOKING CARD -->
        <div>
          <div class="bg-white rounded-3xl shadow-xl p-8 sticky top-32">

            <!-- PRICE -->
            <h2 class="text-4xl font-bold">
              ${{ cabin.price }}
              <span class="text-lg text-gray-500">/ night</span>
            </h2>

            <!-- NIGHTS -->
            <div class="mt-6">
              <div class="flex justify-between items-center">
                <span>Nights</span>

                <div class="flex items-center gap-2">
                  <button
                    class="px-3 py-1 bg-gray-200 rounded"
                    @click="nights > 1 ? nights-- : null"
                  >
                    -
                  </button>

                  <span>{{ nights }}</span>

                  <button
                    class="px-3 py-1 bg-gray-200 rounded"
                    @click="nights++"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <!-- GUESTS -->
            <div class="mt-4">
              <div class="flex justify-between items-center">
                <span>Guests</span>

                <div class="flex items-center gap-2">
                  <button
                    class="px-3 py-1 bg-gray-200 rounded"
                    @click="guests > 1 ? guests-- : null"
                  >
                    -
                  </button>

                  <span>{{ guests }}</span>

                  <button
                    class="px-3 py-1 bg-gray-200 rounded"
                    @click="guests++"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <!-- TOTAL -->
            <div class="mt-6 border-t pt-4">
              <div class="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${{ total }}</span>
              </div>

              <p class="text-gray-400 text-sm mt-1">
                {{ nights }} night × ${{ cabin.price }}
              </p>
            </div>

            <!-- BUTTON -->
            <button
              class="mt-8 w-full bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition"
            >
              Reserve Now
            </button>

            <!-- INFO -->
            <div class="mt-8 space-y-4 text-gray-600">

              <div class="flex justify-between">
                <span>Bedrooms</span>
                <span>{{ cabin.bedroom }}</span>
              </div>

              <div class="flex justify-between">
                <span>Location</span>
                <span>{{ cabin.location }}</span>
              </div>

            </div>

          </div>
        </div>

      </div>

       <!-- BACK -->
      <div class="">
        <RouterLink
          to="/"
          class="  px-8 py-4 rounded-xl inline-block"
        >
         <i class="bi bi-arrow-left-circle"></i>
        </RouterLink>
      </div>


    </div>
  </section>

  <!-- NOT FOUND -->
   <div
      v-else
      class="min-h-screen flex items-center justify-center"
    >
      <p class="text-gray-500 text-xl">
        Cabin not found 😢
      </p>
    </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import cabins from "../Data/cabins.js";

import Banner from "../components/Banner.vue";
import BannerCart from "../components/BannerCart.vue";

const route = useRoute();

// Debug
console.log("Route ID:", route.params.id);
console.log("Cabin IDs:", cabins.map(c => c.id));
const props = defineProps({
  id: String
});

const cabin = computed(() =>
  cabins.find(c => c.id === Number(props.id))
);

const detailSection = ref(null);

const nights = ref(1);
const guests = ref(1);

const total = computed(() => {
  return cabin.value ? cabin.value.price * nights.value : 0;
});

const selectedImage = ref("");

watch(
  cabin,
  (newCabin) => {
    if (newCabin) {
      selectedImage.value = newCabin.gallery[0];
    }
  },
  { immediate: true }
);

onMounted(() => {
  detailSection.value?.scrollIntoView({
    behavior: "auto",
    block: "start",
  });
});
</script>