<template>
  <p class="mt-12 text-lg text-[#3c4858] dark:text-[#F8FAFC]">
    {{ locale === 'en' ? 'Written by' : 'Scritto da' }}
    <a
      :href="locale === 'en' ? 'https://enricodeleo.com/en' : 'https://enricodeleo.com/'"
      class="underline decoration-dotted underline-offset-4 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
    >Enrico Deleo</a>, Fractional CTO &amp; AI Solutions Architect.
  </p>
</template>

<script setup>
defineProps({
  locale: {
    type: String,
    default: 'it'
  }
})
</script>
