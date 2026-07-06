<template>
  <section class="min-h-screen bg-[#F8F6F2] flex items-center justify-center px-4">

    <div class="bg-white shadow-xl rounded-3xl w-full max-w-3xl p-10">
         <RouterLink
          to="/"
          class="  px-8 py-4 rounded-xl inline-block"
        >
         <i class="bi bi-arrow-left-circle"></i>
        </RouterLink>
      <!-- USER HEADER -->
      <div class="flex items-center gap-5 mb-10">

        <!-- Avatar -->
        <div class="w-20 h-20 rounded-full bg-black text-white flex items-center justify-center text-2xl font-bold">
          {{ initial }}
        </div>

        <!-- Info -->
        <div>
          <h1 class="text-2xl font-light">
            {{ user.name || "Guest" }}
          </h1>
          <p class="text-gray-500">
            {{ user.email || "No email" }}
          </p>
        </div>

      </div>

      <!-- CARDS -->
      <div class="grid md:grid-cols-2 gap-6">

        <div class="p-5 border rounded-xl">
          <p class="text-gray-500 text-sm">Account Status</p>
          <p class="font-semibold text-green-600">Active</p>
        </div>

        <div class="p-5 border rounded-xl">
          <p class="text-gray-500 text-sm">Booked Cabins</p>
          <p class="font-semibold">2 Trips</p>
        </div>

        <div class="p-5 border rounded-xl">
          <p class="text-gray-500 text-sm">Favorites</p>
          <p class="font-semibold">5 Saved</p>
        </div>

        <div class="p-5 border rounded-xl">
          <p class="text-gray-500 text-sm">Member Since</p>
          <p class="font-semibold">2026</p>
        </div>

      </div>

      <!-- LOGOUT -->
      <button
        @click="logout"
        class="mt-10 w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition"
      >
        Logout
      </button>

    </div>

  </section>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const user = ref({
  name: "",
  email: ""
});

// load user
onMounted(() => {
  const data = localStorage.getItem("user");
  if (data) {
    user.value = JSON.parse(data);
  }
});

// avatar letter
const initial = computed(() => {
  return user.value.name
    ? user.value.name.charAt(0).toUpperCase()
    : "U";
});

// logout
function logout() {
  localStorage.removeItem("isLogin");
  localStorage.removeItem("user");

  // 🔥 IMPORTANT: notify navbar
  window.dispatchEvent(new Event("auth-change"));

  router.push("/login");
}
</script>