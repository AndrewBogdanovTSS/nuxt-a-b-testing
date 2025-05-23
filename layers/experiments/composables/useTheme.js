import { ref, onMounted, onUnmounted } from 'vue';
import { useStorage } from '@vueuse/core';

export function useTheme() {
  const currentTheme = useStorage('product-card-theme', 'default');
  
  const setTheme = (theme) => {
    currentTheme.value = theme;
  };
  
  const themeChangeHandler = (event) => {
    currentTheme.value = event.detail.theme;
  };
  
  onMounted(() => {
    window.addEventListener('theme-changed', themeChangeHandler);
  });
  
  onUnmounted(() => {
    window.removeEventListener('theme-changed', themeChangeHandler);
  });
  
  return {
    currentTheme,
    setTheme
  };
}