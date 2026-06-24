<template>
  <div class="ticket-card" :class="{ 'is-featured': ticket.isFeatured }">
    <div v-if="ticket.isFeatured" class="badge">
      Most Popular
    </div>

    <button class="fav-btn" @click="toggleFavourite">
      <i :class="isFavourited ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
    </button>

    <div class="card-header">
      <h3>{{ ticket.name }}</h3> 

      <div class="price">
        <span class="currency">R</span>
        <span class="amount">{{ ticket.price }}</span>
      </div>

      <p class="description">
        {{ ticket.description }}
      </p>
    </div>

    <ul class="benefits-list">
      <li v-for="(benefit, index) in ticket.benefits" :key="index">
        <span class="check-icon">✓</span>
        {{ benefit }}
      </li>
    </ul>

    <div class="card-actions">
      <slot name="actions"></slot>
      <button class="buy-btn">
        Buy Now
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  ticket: {
    type: Object,
    required: true
  }
});

const isFavourited = ref(false);

const toggleFavourite = () => {
  isFavourited.value = !isFavourited.value;
};
</script>

<style scoped>
.ticket-card {
  background: var(--card-bg);
  border-radius: 16px;
  padding: 2.5rem 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: 0.3s;
  border: 2px solid var(--border-color);
  width: 350px;
  max-width: 100%;
}

.ticket-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.1);
}

.ticket-card.is-featured {
  border-color: var(--primary);
  transform: scale(1.03);
}

.badge {
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--primary);
  color: white;
  padding: 0.3rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
}

.fav-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 24px;
  color: #d3d3d3;
  transition: 0.3s;
}

.fav-btn:hover {
  transform: scale(1.2);
}

.fa-solid.fa-heart {
  color: #ff6b6b;
}

.card-header h3 {
  font-size: 28px;
  margin-bottom: 8px;
  color: var(--text-color);
}

.price {
  margin: 16px;
}

.currency {
  font-size: 19px;
  font-weight: 600;
  vertical-align: top;
  color: var(--primary);
}

.amount {
  font-size: 48px;
  font-weight: 700;
  color: var(--text-color);
}

.description {
  color: var(--text-muted);
  margin-bottom: 24px;
  font-size: 16px;
}

.benefits-list {
  list-style: none;
  padding: 0;
  margin-bottom: 32px;
}

.benefits-list li {
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  color: var(--text-color);
}

.check-icon {
  color: #2ec4b6;
  margin-right: 10px;
  font-weight: bold;
}

.card-actions {
  margin-top: auto;
}

.buy-btn {
  width: 100%;
  padding: 16px;
  border: none;
  border-radius: 12px;
  background: var(--primary);
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.buy-btn:hover {
  filter: brightness(0.9);
}
</style>