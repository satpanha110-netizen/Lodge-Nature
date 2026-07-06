<template>
  <section class="min-h-screen flex items-center justify-center bg-[#F8F6F2] px-4">

    <div class="grid md:grid-cols-2 bg-white shadow-xl rounded-3xl overflow-hidden max-w-5xl w-full">

      <!-- LEFT SIDE -->
      <div class="bg-black text-white p-10 flex flex-col justify-center">

        <h2 class="text-3xl font-light mb-4">
          Join Our Cabin Community
        </h2>

        <p class="text-gray-300 leading-7">
          Create an account to book cabins, save favorites and enjoy nature experiences.
        </p>

        <div class="mt-8 space-y-3 text-sm text-gray-300">
          <p>🏕 Book Premium Cabins</p>
          <p>🌲 Save Favorites</p>
          <p>⭐ Member Rewards</p>
        </div>

      </div>

      <!-- RIGHT SIDE -->
      <div class="p-10">

        <h1 class="text-3xl font-light mb-8">
          Register
        </h1>

        <form class="space-y-6" @submit.prevent="handleRegister">

          <input v-model="name" placeholder="Full Name"
            class="w-full border-b border-gray-300 py-3 outline-none focus:border-black" />

          <input v-model="email" type="email" placeholder="Email"
            class="w-full border-b border-gray-300 py-3 outline-none focus:border-black" />

          <input v-model="password" type="password" placeholder="Password"
            class="w-full border-b border-gray-300 py-3 outline-none focus:border-black" />

          <input v-model="confirmPassword" type="password" placeholder="Confirm Password"
            class="w-full border-b border-gray-300 py-3 outline-none focus:border-black" />

          <button
            type="submit"
            class="w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition"
          >
            Create Account
          </button>

          <!-- Login link -->
          <p class="text-center text-sm text-gray-500">
            Already have an account?
            <router-link to="/login" class="text-black font-medium">
              Login
            </router-link>
          </p>

        </form>

      </div>

    </div>

  </section>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");

function handleRegister() {

  if (!name.value || !email.value || !password.value || !confirmPassword.value) {
    alert("Fill all fields");
    return;
  }

  if (password.value !== confirmPassword.value) {
    alert("Password not match");
    return;
  }

  localStorage.setItem("isLogin", "true");
  localStorage.setItem("user", JSON.stringify({
    name: name.value,
    email: email.value
  }));

  // 🔥 update navbar instantly
  window.dispatchEvent(new Event("auth-change"));

  router.push("/");
}
</script>