<script setup>
import { ref } from 'vue'
import Card from './ui/Card.vue'
import Badge from './ui/Badge.vue'
import Button from './ui/Button.vue'

/** One project from src/data/projects.js */
defineProps({ project: { type: Object, required: true } })

// If the screenshot file is missing, show the placeholder instead of a broken image.
const imageFailed = ref(false)
</script>

<template>
  <Card hoverable padding="none" class="group flex h-full flex-col overflow-hidden hover:-translate-y-1">
    <div class="relative h-44 overflow-hidden bg-surface-overlay">
      <img
        v-if="project.image && !imageFailed"
        :src="project.image"
        :alt="`Screenshot of ${project.title}`"
        loading="lazy"
        class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        @error="imageFailed = true"
      />
      <div v-else class="flex h-full items-center justify-center bg-accent-muted">
        <span class="font-display text-4xl font-bold text-accent-text/40">{{ project.title.slice(0, 2) }}</span>
      </div>
    </div>

    <div class="flex flex-1 flex-col p-6">
      <div class="mb-2 flex items-start justify-between gap-2">
        <h3 class="text-lg font-semibold text-text-primary">{{ project.title }}</h3>
        <Badge variant="accent">{{ project.type === 'fullstack' ? 'Full-stack' : 'Frontend' }}</Badge>
      </div>

      <p class="mb-4 text-sm leading-relaxed text-text-secondary">{{ project.description }}</p>

      <div class="mb-6 mt-auto flex flex-wrap gap-2">
        <Badge v-for="tag in project.tags" :key="tag" variant="outline">{{ tag }}</Badge>
      </div>

      <!-- Live demo as the main button, code links as small text links on the same line -->
      <div class="flex items-center gap-4">
        <Button
          v-if="project.links[0]"
          :href="project.links[0].url"
          variant="primary"
          size="sm"
          target="_blank"
          rel="noopener"
        >
          {{ project.links[0].label }}
        </Button>
        <a
          v-for="link in project.links.slice(1)"
          :key="link.label"
          :href="link.url"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-accent-text"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
          {{ link.label }}
        </a>
      </div>
    </div>
  </Card>
</template>