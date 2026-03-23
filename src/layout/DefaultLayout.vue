<template>
  <div>
    <Header v-if="showHeader" />
    <div class="overflow-hidden">
      <router-view :key="$route.fullPath"></router-view>
    </div>
    <Footer v-if="showFooter" />
    <!-- Chatbot floating widget — hiển thị trên tất cả các trang -->
    <ChatbotWidget />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Header from '@/components/Header/Header.vue'
import Footer from '@/components/Footer/Footer.vue'
import ChatbotWidget from '@/components/Chatbot/ChatbotWidget.vue'

const route = useRoute()
const showHeader = computed(() => route.meta.isHeader)
const showFooter = computed(() => route.meta.isFooter)
</script>
