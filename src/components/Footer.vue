<template>
  <div class="bg-black text-white overflow-hidden">

    <!-- HERO -->
    <section class="relative h-screen w-full">

      <!-- Background -->
      <img
        :src="footerImage" alt="footer"
        class="absolute inset-0 w-100  object-cover scale-105"
      />

      <!-- Overlay -->
      <div class="absolute inset-0 bg-black/60"></div>

      <!-- Content -->
      <div class="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

        <p class="uppercase tracking-[0.3em] text-gray-300 text-sm mb-4">
          Escape to Your Perfect
        </p>

        <h1 class="text-4xl md:text-6xl font-light leading-tight">
          Cabin Retreat
        </h1>

        <p class="text-gray-300 mt-5 max-w-xl text-sm md:text-base">
          Discover peaceful forest cabins, mountain escapes, and luxury stays surrounded by nature.
        </p>

        <div class="flex gap-4 mt-8">
          <button class="px-6 py-3 bg-white text-black rounded-full font-medium hover:scale-105 transition">
            Explore Cabins
          </button>

          <button class="px-6 py-3 border border-white/30 rounded-full hover:bg-white/10 transition">
            Learn More
          </button>
        </div>

      </div>
    </section>

    <!-- SECTION 2 -->
    <section class="bg-black py-24 px-6">
      <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <!-- LEFT -->
        <div>
          <p class="text-amber-500 uppercase tracking-widest text-sm">
            Get Cabin Inspiration
          </p>

          <h2 class="text-3xl md:text-5xl font-light mt-4 leading-tight">
            Exclusive Gateway Offers
          </h2>

          <p class="text-gray-400 mt-6 leading-relaxed">
            Experience hand-picked cabins designed for comfort, nature, and luxury. Perfect for weekend escapes or long peaceful stays.
          </p>

          <button class="mt-8 px-6 py-3 bg-white text-black rounded-full font-medium hover:scale-105 transition">
            View Offers
          </button>
        </div>

        <!-- RIGHT CARD -->
        <div class="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">

          <h3 class="text-xl font-semibold mb-6">
            Why Choose Us
          </h3>

          <ul class="space-y-5 text-gray-300 text-sm">

            <li class="flex items-center gap-3">
              🏕 Premium curated cabins worldwide
            </li>

            <li class="flex items-center gap-3">
              ⭐ Top-rated guest experiences
            </li>

            <li class="flex items-center gap-3">
              🔒 Secure booking system
            </li>

            <li class="flex items-center gap-3">
              🌲 Nature-focused destinations
            </li>

          </ul>
        </div>

      </div>
    </section>

    <!-- FOOTER -->
    <footer class="border-t border-white/10 py-20 px-6">

      <div class="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 text-sm text-gray-400">

        <!-- BRAND -->
        <div>
          <div class="text-white text-xl mb-4">Binca</div>
          <p>
            We bring you closer to nature with hand-picked cabins.
          </p>
        </div>

        <!-- LINKS -->
        <div>
          <h4 class="text-white mb-3">Quick Links</h4>
          <ul class="space-y-2">
            <li>Home</li>
            <li>Cabins</li>
            <li>Destinations</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>

        <!-- INFO -->
        <div>
          <h4 class="text-white mb-3">Information</h4>
          <ul class="space-y-2">
            <li>How it Works</li>
            <li>Terms</li>
            <li>Privacy</li>
            <li>FAQ</li>
            <li>Support</li>
          </ul>
        </div>

        <!-- EXPLORE -->
        <div>
          <h4 class="text-white mb-3">Explore</h4>
          <ul class="space-y-2">
            <li>Forest Cabins</li>
            <li>Mountain Stays</li>
            <li>Luxury Cabins</li>
            <li>Weekend Getaways</li>
          </ul>
        </div>

      </div>

      <!-- BIG TEXT -->
      <div class="mt-20 text-center">
        <h1 class="text-[80px] md:text-[160px] font-light text-white/10 tracking-widest">
          Binca
        </h1>

        <p class="text-gray-500 mt-4 text-xs">
          © 2025 Binca. All rights reserved.
        </p>
      </div>

    </footer>

  </div>
</template>

<script setup>
import footerImage from "../assets/hero.png";
</script>