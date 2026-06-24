<script setup>
import { ref, onMounted } from 'vue'

const isDark = ref(false)

const toggleDark = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.body.classList.add('dark-mode')
  } else {
    document.body.classList.remove('dark-mode')
  }
}

onMounted(() => {
  isDark.value = document.body.classList.contains('dark-mode')
})
</script>

<template>
  <header class="event-header">
    <button class="theme-toggle" @click="toggleDark" :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'">
      <i :class="isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"></i>
    </button>
    <h1 class="event-title">Cape Town Food Fest</h1>
    <p class="event-text">Join us for the ultimate weekend of incredible flavors, street vendors, and live music. Choose your perfect pass below!</p>
  </header>
</template>

<style scoped>
.event-header {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  margin-bottom: 48px;
  padding: 64px 24px;
  position: relative;
  background-color: #fff6f3; 
  border: 1px solid #fcdcd3; 
  border-radius: 16px;
  border-bottom: 3px solid #ff5a36; 
  box-shadow: 0 4px 20px rgba(255, 90, 54, 0.05); 
}

:global(body.dark-mode) .event-header {
  background-color: #1a1210;
  border-color: #2e1f1b;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
}

.theme-toggle {
  position: absolute;
  top: 20px;
  right: 20px;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  color: var(--text-color);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.theme-toggle:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 15px rgba(0,0,0,0.15);
}

.event-title {
  font-size: 42px;
  font-weight: 800;
  margin-top: 0;
  margin-bottom: 14px;
  letter-spacing: -0.02em;
  
  background: linear-gradient(135deg, #e63946, #ff5a36, #ffb703);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.event-text {
  font-size: 16px;
  color: #5c4d4a; 
  line-height: 1.6;
  max-width: 560px;
  margin: 0;
}

:global(body.dark-mode) .event-text {
  color: #e3d5d2; 
}
</style>