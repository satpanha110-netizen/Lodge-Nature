<template>
  <section class="min-h-screen flex items-center justify-center bg-[#F8F6F2] px-4">

    <div class="grid md:grid-cols-2 bg-white shadow-xl rounded-3xl overflow-hidden max-w-5xl w-full">

      <!-- LEFT SIDE -->
      <div class="bg-black text-white p-10 flex flex-col justify-center">

        <h2 class="text-3xl font-light mb-4">
          Welcome Back
        </h2>

        <p class="text-gray-300 leading-7">
          Login to continue exploring beautiful cabins, manage bookings and save your favorite places.
        </p>

        <div class="mt-8 space-y-3 text-sm text-gray-300">
          <p>🏕 Premium Cabin Access</p>
          <p>🌲 Nature Experience</p>
          <p>⭐ Member Benefits</p>
        </div>

      </div>

      <!-- RIGHT SIDE -->
      <div class="p-10">

        <h1 class="text-3xl font-light mb-8">
          Login
        </h1>

        <form class="space-y-6" @submit.prevent="handleLogin">

          <!-- Email -->
          <input
            v-model="email"
            type="email"
            placeholder="Email"
            class="w-full border-b border-gray-300 py-3 outline-none focus:border-black"
          />

          <!-- Password -->
          <input
            v-model="password"
            type="password"
            placeholder="Password"
            class="w-full border-b border-gray-300 py-3 outline-none focus:border-black"
          />

          <!-- Button -->
          <button
            type="submit"
            class="w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition"
          >
            Sign In
          </button>

          <!-- Register link -->
          <p class="text-center text-sm text-gray-500">
            Don't have an account?
            <router-link to="/register" class="text-black font-medium">
              Register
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

const email = ref("");
const password = ref("");

function handleLogin() {

  if (!email.value || !password.value) {
    alert("Fill all fields");
    return;
  }

  localStorage.setItem("isLogin", "true");
  localStorage.setItem("user", JSON.stringify({
    email: email.value
  }));

  // 🔥 update navbar instantly
  window.dispatchEvent(new Event("auth-change"));

  router.push("/");
}
</script>