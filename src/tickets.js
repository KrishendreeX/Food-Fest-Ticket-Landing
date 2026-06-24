import { ref } from 'vue'

const ticketTiers = ref([
    {
        id: 1,
        name: "Bronze",
        price: 150,
        description: 'General access to the festival grounds.',
        benefits: ['Entry to all music stages', 'Access to food trucks', 'Standard standing room'],
        isFeatured: false
    },
    {
        id: 2,
        name: "Silver",
        price: 300,
        description: "Premium access to the festival grounds.",
        benefits: ['Entry to all music stages', 'Access to food trucks', 'Premium standing room'],
        isFeatured: false
    },
    {
        id: 3,
        name: "Gold",
        price: 650,
        description: "VIP access to the festival grounds.",
        benefits: ['All Silver perks', 'VIP lounge access', 'Exclusive chef tastings', 'Complimentary parking', 'Festival merchandise pack'],
        isFeatured: true
    }
])


export default ticketTiers