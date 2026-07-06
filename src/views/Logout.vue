<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function logout() {
  // clear auth data
  localStorage.removeItem("isLogin");
  localStorage.removeItem("user");

  // go to login page
  router.push("/login");
}
</script>

<template>
  <button
    @click="logout"
    class="bg-black text-white px-4 py-2 rounded"
  >
    Logout
  </button>
</template>