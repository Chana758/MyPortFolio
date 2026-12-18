<script setup>
import { ref } from 'vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { timeline, certificates } from '@/data/experience.js'

const selectedImage = ref(null)

const openImage = (img) => {
  if (img) selectedImage.value = img
}

const closeImage = () => {
  selectedImage.value = null
}
</script>

<template>
  <section id="education" class="border-t border-border-subtle">
    <div class="section-container">
      <div data-reveal>
        <SectionHeading
          title="Education & Certificates"
          subtitle="My university studies and the technical courses I have completed."
        />
      </div>

      <!-- Education: one card per school, side by side -->
      <div class="mt-12 grid items-start gap-6 md:grid-cols-2">
        <div
          v-for="(item, i) in timeline"
          :key="item.id"
          data-reveal
          :style="`--i: ${i}`"
          class="rounded-xl border border-border-subtle bg-surface-raised p-6 transition-all duration-300 hover:border-border"
        >
          <p class="text-xs font-medium text-text-muted">{{ item.period }}</p>
          <h3 class="mt-2 text-lg font-semibold text-text-primary">{{ item.title }}</h3>
          <p class="mt-1 text-sm font-medium text-accent-text">{{ item.organization }}</p>
          <p class="text-xs text-text-muted">{{ item.location }}</p>
          <ul v-if="item.highlights.length" class="mt-4 space-y-2 border-t border-border-subtle pt-4">
            <li v-for="h in item.highlights" :key="h" class="flex items-start gap-2.5 text-sm text-text-secondary">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{{ h }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Certificates: a grid of cards, click a photo to see it full size -->
      <h3 class="mt-16 text-xl font-semibold text-text-primary" data-reveal>Certificates</h3>
      <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(c, i) in certificates"
          :key="c.title"
          data-reveal
          :style="`--i: ${i}`"
          class="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface-raised transition-all duration-300 hover:border-border"
        >
          <button
            v-if="c.image"
            type="button"
            class="relative flex h-40 items-center justify-center bg-surface p-3"
            :aria-label="`View certificate: ${c.title}`"
            @click="openImage(c.image)"
          >
            <img :src="c.image" :alt="c.title" loading="lazy" class="h-full w-full object-contain" />
            <span class="absolute inset-0 flex items-center justify-center bg-black/50 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
              View full size
            </span>
          </button>
          <div class="flex flex-1 flex-col p-4">
            <p class="text-xs text-text-muted">{{ c.year }} · {{ c.issuer }}</p>
            <h4 class="mt-1.5 text-sm font-semibold leading-snug text-text-primary">{{ c.title }}</h4>
            <p v-if="c.id" class="mt-auto pt-3 text-xs text-text-muted">ID {{ c.id }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Image Fullscreen Modal -->
    <Teleport to="body">
      <div
        v-if="selectedImage"
        class="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        @click="closeImage"
      >
        <div class="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-border bg-surface-raised p-2 shadow-2xl">
          <button
            type="button"
            class="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-surface-overlay text-text-primary shadow-md hover:bg-accent hover:text-white"
            aria-label="Close"
            @click="closeImage"
          >
            ✕
          </button>
          <img :src="selectedImage" alt="Certificate Full View" class="max-h-[85vh] w-auto rounded-xl object-contain" />
        </div>
      </div>
    </Teleport>
  </section>
</template>