<script setup>
import Header from '../components/Header.vue'
import TicketCard from '../components/TicketCard.vue'
import ticketTiers from '../tickets'
</script>

<template>
  <main class="home">
    <Header />
    <div class="tickets-container">
      <TicketCard 
        v-for="ticket in ticketTiers" 
        :key="ticket.id" 
        :ticket="ticket" 
      />
    </div>
  </main>
</template>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding-bottom: 5rem;
}

.tickets-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2.5rem;
  padding: 0 2rem;
}
</style>
