<template>
  <div class="fixed bottom-6 right-6 z-50">
    <div class="bg-white dark:bg-neutral-800 rounded-full shadow-xl p-3 flex flex-col gap-3">
      <button 
        @click="setTheme('default')" 
        class="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
        :class="[currentTheme === 'default' ? 'bg-primary-500 text-white' : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-600']"
        title="Default Theme"
      >
        <span class="i-carbon-catalog text-lg"></span>
      </button>
      
      <button 
        @click="setTheme('modern')" 
        class="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
        :class="[currentTheme === 'modern' ? 'bg-accent-500 text-white' : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-600']"
        title="Modern Theme"
      >
        <span class="i-carbon-paint-brush text-lg"></span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useStorage } from '@vueuse/core';

const currentTheme = useStorage('product-card-theme', 'default');

const setTheme = (theme) => {
  currentTheme.value = theme;
};

// Emit event when theme changes
watch(currentTheme, (newTheme) => {
  const event = new CustomEvent('theme-changed', { 
    detail: { theme: newTheme } 
  });
  window.dispatchEvent(event);
});
</script>