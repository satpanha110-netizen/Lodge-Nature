<template>
  <!-- HERO WRAPPER -->
  <section class="relative min-h-screen bg-cover bg-center"
             :style="{
      backgroundImage: `url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80')`
    }">

    <!-- Hero Content -->
    <div
      id="home"
      class="min-h-[50vh] flex items-center px-4 md:px-10 py-10"
    >
      <div class="max-w-2xl text-white">
        <h1 class="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
          Find Your Perfect <br />
          <span class="italic font-light">Cabin</span> Escape
        </h1>

        <p class="mt-4 md:mt-6 text-sm md:text-lg text-gray-300">
          Discover beautiful forest cabins surrounded by nature, mountains and unforgettable views.
        </p>
      </div>
    </div>

    <!-- Bottom Section -->
    <div
      class="absolute bottom-10 left-0 right-0 px-4 md:px-10 flex flex-col md:flex-row justify-between items-center gap-5"
    >
      <!-- Card -->
      <div
        class="w-full md:w-[360px] bg-black/40 backdrop-blur-md p-4 rounded-2xl text-white"
      >
        <img
          src="https://i.pinimg.com/1200x/e0/8b/ee/e08bee308d6a123fd75a7194d384490f.jpg"
          class="w-full h-32 md:h-36 object-cover rounded-xl"
        />

        <p class="mt-3 text-lg md:text-base">
          Discover our latest cabins
        </p>
      </div>

      <!-- Search -->
      <div class="w-full md:w-auto p-3 rounded-2xl flex flex-col md:flex-row gap-3">

        <div class="flex flex-col">
          <label class="text-white text-sm mb-1">Location</label>
          <input
            type="text"
            placeholder="Location"
            class="bg-black/40 text-white px-4 py-2 rounded-full outline-none"
          />
        </div>

        <div class="flex flex-col">
          <label class="text-white text-sm mb-1">Check-out Date</label>
          <input
            type="date"
            class="bg-black/40 text-white px-4 py-2 rounded-full outline-none"
          />
        </div>

        <div class="flex flex-col">
          <label class="text-white text-sm mb-1">Guests</label>
          <input
            type="number"
            placeholder="Guests"
            class="bg-black/40 text-white px-4 py-2 rounded-full outline-none"
          />
        </div>

        <div class="flex flex-col justify-end">
          <button
            class="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-amber-400 transition"
          >
            Find Cabin
          </button>
        </div>

      </div>
    </div>

  </section>
</template>

<script>
export default {}
</script>