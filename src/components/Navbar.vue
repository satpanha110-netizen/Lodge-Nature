<template>
  <header>
    <nav class="fixed top-0 left-0 w-full z-50 px-4 md:px-10 py-5 flex justify-between bg-gray-500">

      <!-- LEFT -->
      <ul class="hidden lg:flex gap-8 text-white">
        <li><a @click.prevent="scrollToHome">Home</a></li>
        <li><a @click.prevent="scrollToDiscover">Discover</a></li>
        <li><a @click.prevent="scrollToAbout">About</a></li>
        <li><a @click.prevent="scrollToGallery">Gallery</a></li>
      </ul>

      <!-- LOGO -->
      <router-link to="/" class="text-black font-bold text-xl">
        Binca
      </router-link>

      <!-- RIGHT -->
      <div class="flex items-center gap-4">

        <router-link
          v-if="!isLogin"
          to="/login"
          class="text-black font-bold"
        >
          Login
        </router-link>
         <div class="relative">

  <!-- Hamburger Button -->
        <button
    class="lg:hidden text-2xl text-white"
    @click="isOpen = !isOpen"
  >
    <i class="bi bi-list"></i>
         </button>

  <!-- Mobile Menu -->
       <ul
    v-if="isOpen"
    class="absolute right-[-20px]  w-100  bg-gray-700 rounded-lg shadow-lg flex d-flex flex-col text-white lg:hidden"
  >
    <li class="p-3"><a @click.prevent="scrollToHome">Home</a></li>
    <li class="p-3"><a @click.prevent="scrollToDiscover">Discover</a></li>
    <li class="p-3"><a @click.prevent="scrollToAbout">About</a></li>
    <li class="p-3"><a @click.prevent="scrollToGallery">Gallery</a></li>
        </ul>

</div>

       
          <router-link
    to="/profile"
    class="bg-gray-800 text-white px-3 py-1 rounded"
  >
    Profile
  </router-link>


      </div>

    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const isLogin = ref(false);
const isOpen = ref(false);

// check auth
function checkAuth() {
  isLogin.value = localStorage.getItem("isLogin") === "true";
}

// listen auth change
onMounted(() => {
  checkAuth();
  window.addEventListener("auth-change", checkAuth);
});

onUnmounted(() => {
  window.removeEventListener("auth-change", checkAuth);
});

// logout
function logout() {
  localStorage.removeItem("isLogin");
  localStorage.removeItem("user");

  checkAuth();

  window.dispatchEvent(new Event("auth-change"));

  router.push("/login");
}

// scroll
const scrollToHome = () =>
  document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });

const scrollToDiscover = () =>
  document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });

const scrollToAbout = () =>
  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });

const scrollToGallery = () =>
  document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
</script>