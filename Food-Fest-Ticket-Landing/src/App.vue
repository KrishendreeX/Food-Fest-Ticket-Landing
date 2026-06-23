<script setup>
import HomeView from './views/HomeView.vue'
</script>

<template>
  <div class="app-container">
    <HomeView />
  </div>
</template>

<style>

:root {
  --primary: #ff6b6b;
  --secondary: #feca57;
  --bg-color: #fdfdfd;
  --card-bg: #ffffff;
  --text-color: #2d3436;
  --text-muted: #666666;
  --border-color: rgba(0, 0, 0, 0.05);
}

.dark-mode {
  --bg-color: #121212;
  --card-bg: #1e1e1e;
  --text-color: #f5f5f5;
  --text-muted: #b3b3b3;
  --border-color: rgba(255, 255, 255, 0.1);
}

body {
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: all 0.3s ease;
  margin: 0;
  padding: 0;
  font-family: 'Outfit', sans-serif;
  -webkit-font-smoothing: antialiased;
}

#app {
  width: 100%;
}
</style>
