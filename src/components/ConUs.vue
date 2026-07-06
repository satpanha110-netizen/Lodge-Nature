<template>
  <section id="contact" class="bg-[#f8f7f3] py-24">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

      <!-- Heading -->
      <div class="text-center mb-16">
        <p class="text-[#B58E53] uppercase tracking-[4px] text-sm font-semibold">
          Contact Us
        </p>

        <h2 class="text-4xl lg:text-6xl font-light text-gray-900 mt-4">
          We'd Love To Hear
          <span class="font-semibold"> From You</span>
        </h2>

        <p class="text-gray-500 mt-6 max-w-2xl mx-auto leading-8">
          Have questions about our cabins or need help planning your stay?
          Send us a message and our team will get back to you as soon as possible.
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-16">

        <!-- Contact Info -->
        <div class="space-y-8">

          <div class="flex gap-5">
            <div
              class="w-14 h-14 rounded-full bg-[#B58E53]/10 flex items-center justify-center"
            >
              <i class="bi bi-geo-alt text-2xl text-[#B58E53]"></i>
            </div>

            <div>
              <h3 class="font-semibold text-xl mb-2">
                Address
              </h3>

              <p class="text-gray-500">
                Aspen Valley,<br>
                Colorado, United States
              </p>
            </div>
          </div>

          <div class="flex gap-5">
            <div
              class="w-14 h-14 rounded-full bg-[#B58E53]/10 flex items-center justify-center"
            >
              <i class="bi bi-envelope text-2xl text-[#B58E53]"></i>
            </div>

            <div>
              <h3 class="font-semibold text-xl mb-2">
                Email
              </h3>

              <p class="text-gray-500">
                hello@loddenature.com
              </p>
            </div>
          </div>

          <div class="flex gap-5">
            <div
              class="w-14 h-14 rounded-full bg-[#B58E53]/10 flex items-center justify-center"
            >
              <i class="bi bi-telephone text-2xl text-[#B58E53]"></i>
            </div>

            <div>
              <h3 class="font-semibold text-xl mb-2">
                Phone
              </h3>

              <p class="text-gray-500">
                +1 (555) 123-4567
              </p>
            </div>
          </div>

          <div class="flex gap-5">
            <div
              class="w-14 h-14 rounded-full bg-[#B58E53]/10 flex items-center justify-center"
            >
              <i class="bi bi-clock text-2xl text-[#B58E53]"></i>
            </div>

            <div>
              <h3 class="font-semibold text-xl mb-2">
                Working Hours
              </h3>

              <p class="text-gray-500">
                Monday - Sunday <br>
                08:00 AM - 09:00 PM
              </p>
            </div>
          </div>

        </div>

        <!-- Contact Form -->
        <div
          class="bg-white rounded-3xl shadow-xl p-8 lg:p-10"
        >

          <form class="space-y-6">

            <div class="grid md:grid-cols-2 gap-6">

              <div>
                <label class="text-sm font-medium">
                  First Name
                </label>

                <input
                  type="text"
                  placeholder="John"
                  class="w-full mt-2 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#B58E53]"
                />
              </div>

              <div>
                <label class="text-sm font-medium">
                  Last Name
                </label>

                <input
                  type="text"
                  placeholder="Doe"
                  class="w-full mt-2 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#B58E53]"
                />
              </div>

            </div>

            <div>
              <label class="text-sm font-medium">
                Email
              </label>

              <input
                type="email"
                placeholder="example@email.com"
                class="w-full mt-2 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#B58E53]"
              />
            </div>

            <div>
              <label class="text-sm font-medium">
                Subject
              </label>

              <input
                type="text"
                placeholder="Booking Inquiry"
                class="w-full mt-2 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#B58E53]"
              />
            </div>

            <div>
              <label class="text-sm font-medium">
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Write your message..."
                class="w-full mt-2 border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:border-[#B58E53]"
              ></textarea>
            </div>

            <button
              class="w-full bg-[#B58E53] hover:bg-[#9b7746] text-white py-4 rounded-xl font-semibold transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
</script>