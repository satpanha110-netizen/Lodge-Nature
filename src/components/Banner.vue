<template>
  
  <section id="home" class="bg-[#f6f6f4] py-16 md:py-20 lg:py-24">
    
    <div class="max-w-7xl mx-auto px-5">

      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:justify-between gap-10 mb-16">

        <div>
          <h2 class="text-3xl md:text-5xl font-serif leading-tight">
            Crafting Memorable
          </h2>

          <p class="text-2xl md:text-4xl italic">
            Cabin in Nature
          </p>
        </div>

        <div class="max-w-lg">
          <p class="text-gray-600 leading-7">
            We create unforgettable stays through thoughtfully designed cabins
            surrounded by breathtaking landscapes.
          </p>

          <button
            class="mt-6 border border-black rounded-full px-6 py-3 hover:bg-black hover:text-white transition"
          >
            Learn More
          </button>
        </div>

      </div>

      <!-- Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-end">

        <div class="house-card h-[300px] sm:h-[320px] lg:h-[350px] transition duration-300 hover:-translate-y-2 hover:shadow-xl">
          <h1>120+</h1>
          <h3>Luxury Cabins</h3>
        </div>

        <div class="house-card h-[300px] sm:h-[300px] lg:h-[320px] transition duration-300 hover:-translate-y-2 hover:shadow-xl">
          <h1>18K+</h1>
          <h3>Happy Travelers</h3>
        </div>

        <div class="house-card h-[300px] sm:h-[320px] lg:h-[350px] transition duration-300 hover:-translate-y-2 hover:shadow-xl">
          <h1>4.9/5</h1>
          <h3>Average Rating</h3>
        </div>

        <div class="house-card h-[300px] sm:h-[300px] lg:h-[320px] transition duration-300 hover:-translate-y-2 hover:shadow-xl">
          <h1>5+</h1>
          <h3>Years of Experience</h3>
        </div>

      </div>

    </div>

    <!-- Optional Component -->
   
  </section>
</template>

<script setup>

</script>

<style>
.house-card {
  background: rgb(112, 111, 111);
  clip-path: polygon(
    50% 0%,
    100% 18%,
    100% 100%,
    0% 100%,
    0% 18%
  );

  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3rem;
  text-align: center;
}

.house-card h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
}

.house-card h3 {
  margin-top: 20px;
  font-size: 1.25rem;
  font-weight: 600;
}

</style>