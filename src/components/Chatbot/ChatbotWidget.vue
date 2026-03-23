<template>
  <!-- Floating Button -->
  <div class="chatbot-wrapper">
    <Transition name="chat-window">
      <div v-if="isOpen" class="chat-window">
        <!-- Header -->
        <div class="chat-header">
          <div class="chat-header-info">
            <div class="bot-avatar-header">
              <img
                src="/images/header/logo.webp"
                alt="Sudes Bot"
                @error="handleLogoError"
                ref="logoImg"
              />
              <span v-if="logoFailed" class="bot-avatar-fallback">🍯</span>
            </div>
            <div>
              <p class="bot-name">Sudes Assistant</p>
              <p class="bot-status"><span class="status-dot"></span> Trực tuyến</p>
            </div>
          </div>
          <div class="chat-header-actions">
            <button @click="clearMessages" title="Cuộc trò chuyện mới" class="header-btn">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
            <button @click="isOpen = false" class="header-btn">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Messages -->
        <div class="chat-messages" ref="messagesContainer">
          <div
            v-for="(msg, idx) in messages"
            :key="idx"
            :class="['message-row', msg.role === 'user' ? 'message-user' : 'message-bot']"
          >
            <!-- Bot avatar -->
            <div v-if="msg.role === 'bot'" class="bot-avatar-small">🍯</div>

            <div class="message-content-wrapper">
              <!-- Bubble text -->
              <div :class="['bubble', msg.role === 'user' ? 'bubble-user' : 'bubble-bot']">
                <span class="bubble-text" v-html="formatText(msg.content)"></span>
              </div>

              <!-- Product cards (nếu có) -->
              <div v-if="msg.products && msg.products.length > 0" class="product-scroll-wrapper">
                <div class="product-scroll">
                  <router-link
                    v-for="product in msg.products"
                    :key="product.id || product._id"
                    :to="`/${product.slug}`"
                    class="mini-product-card"
                    @click="isOpen = false"
                  >
                    <div class="mini-product-img">
                      <img :src="product.images?.[0]" :alt="product.name" loading="lazy" />
                    </div>
                    <div class="mini-product-info">
                      <p class="mini-product-name">{{ product.name }}</p>
                      <p class="mini-product-price">
                        {{ formatPrice(product.variants?.[0]?.price) }}₫
                      </p>
                    </div>
                  </router-link>
                </div>
              </div>
            </div>
          </div>

          <!-- Typing indicator -->
          <div v-if="isLoading" class="message-row message-bot">
            <div class="bot-avatar-small">🍯</div>
            <div class="bubble bubble-bot typing-bubble">
              <span class="dot"></span>
              <span class="dot"></span>
              <span class="dot"></span>
            </div>
          </div>
        </div>

        <!-- Suggested prompts (chỉ hiện khi mới mở) -->
        <div v-if="messages.length === 1" class="suggested-prompts">
          <button
            v-for="prompt in suggestedPrompts"
            :key="prompt"
            @click="handleSend(prompt)"
            class="prompt-chip"
          >
            {{ prompt }}
          </button>
        </div>

        <!-- Input area -->
        <div class="chat-input-area">
          <textarea
            ref="inputRef"
            v-model="inputText"
            placeholder="Nhập câu hỏi..."
            class="chat-input"
            rows="1"
            @keydown.enter.exact.prevent="handleSend(inputText)"
            @input="autoResize"
          ></textarea>
          <button
            @click="handleSend(inputText)"
            :disabled="!inputText.trim() || isLoading"
            class="send-btn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </div>
    </Transition>

    <!-- Floating Toggle Button -->
    <button
      @click="toggleChat"
      class="chat-toggle-btn"
      :class="{ 'is-open': isOpen }"
      aria-label="Mở chatbot"
    >
      <Transition name="icon-swap" mode="out-in">
        <svg
          v-if="!isOpen"
          key="chat"
          xmlns="http://www.w3.org/2000/svg"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path
            d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"
          />
        </svg>
        <svg
          v-else
          key="close"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </Transition>
      <!-- Pulse ring -->
      <span v-if="!isOpen" class="pulse-ring"></span>
    </button>
  </div>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue'
import { useChatbot } from '@/composables/useChatbot'

const isOpen = ref(false)
const inputText = ref('')
const messagesContainer = ref(null)
const inputRef = ref(null)
const logoFailed = ref(false)

const { messages, isLoading, sendMessage, clearMessages } = useChatbot()

const suggestedPrompts = [
  'Tổ yến loại nào tốt nhất?',
  'Quà tặng dưới 500k?',
  'Yến chưng cho bé mấy tuổi?',
  'So sánh yến thô và yến sạch',
]

const handleLogoError = () => {
  logoFailed.value = true
}

const toggleChat = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    nextTick(() => {
      scrollToBottom()
      inputRef.value?.focus()
    })
  }
}

const handleSend = async (text) => {
  if (!text || !text.trim() || isLoading.value) return
  inputText.value = ''
  resetInputHeight()
  await sendMessage(text)
}

const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const autoResize = () => {
  if (inputRef.value) {
    inputRef.value.style.height = 'auto'
    inputRef.value.style.height = Math.min(inputRef.value.scrollHeight, 120) + 'px'
  }
}

const resetInputHeight = () => {
  if (inputRef.value) {
    inputRef.value.style.height = 'auto'
  }
}

const formatText = (text) => {
  if (!text) return ''
  return text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
}

const formatPrice = (price) => {
  if (!price) return '0'
  return new Intl.NumberFormat('vi-VN').format(price)
}

// Auto-scroll khi có tin mới
watch(
  () => messages.value.length,
  () => nextTick(scrollToBottom),
)
watch(isLoading, () => nextTick(scrollToBottom))
</script>

<style scoped>
/* ═══════════════════════════════════════
   WRAPPER & POSITIONING
═══════════════════════════════════════ */
.chatbot-wrapper {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
  font-family: 'Inter', 'Segoe UI', sans-serif;
}

/* ═══════════════════════════════════════
   CHAT WINDOW
═══════════════════════════════════════ */
.chat-window {
  width: 360px;
  height: 520px;
  background: #fff;
  border-radius: 20px;
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.18),
    0 4px 16px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgba(5, 43, 33, 0.1);
}

@media (max-width: 480px) {
  .chat-window {
    width: calc(100vw - 24px);
    height: calc(100dvh - 100px);
    position: fixed;
    bottom: 84px;
    right: 12px;
  }
}

/* ═══════════════════════════════════════
   HEADER
═══════════════════════════════════════ */
.chat-header {
  background: linear-gradient(135deg, #052b21 0%, #0a4a38 100%);
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.chat-header-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bot-avatar-header {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(253, 201, 125, 0.2);
  border: 2px solid #fdc97d;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.bot-avatar-header img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bot-avatar-fallback {
  font-size: 20px;
}

.bot-name {
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  line-height: 1.2;
}

.bot-status {
  display: flex;
  align-items: center;
  gap: 5px;
  color: rgba(255, 255, 255, 0.75);
  font-size: 11px;
}

.status-dot {
  width: 7px;
  height: 7px;
  background: #4ade80;
  border-radius: 50%;
  animation: pulse-dot 2s infinite;
}

@keyframes pulse-dot {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}

.chat-header-actions {
  display: flex;
  gap: 6px;
}

.header-btn {
  background: rgba(255, 255, 255, 0.12);
  border: none;
  color: #fff;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.header-btn:hover {
  background: rgba(255, 255, 255, 0.22);
}

/* ═══════════════════════════════════════
   MESSAGES AREA
═══════════════════════════════════════ */
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #f8f7f4;
  scroll-behavior: smooth;
}

.chat-messages::-webkit-scrollbar {
  width: 4px;
}

.chat-messages::-webkit-scrollbar-track {
  background: transparent;
}

.chat-messages::-webkit-scrollbar-thumb {
  background: #d0c8bc;
  border-radius: 2px;
}

.message-row {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  max-width: 100%;
}

.message-user {
  flex-direction: row-reverse;
}

.message-content-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100% - 40px);
}

.message-user .message-content-wrapper {
  align-items: flex-end;
}

/* ═══════════════════════════════════════
   BOT AVATAR (SMALL)
═══════════════════════════════════════ */
.bot-avatar-small {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, #052b21, #0a4a38);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  flex-shrink: 0;
  margin-bottom: 2px;
}

/* ═══════════════════════════════════════
   BUBBLES
═══════════════════════════════════════ */
.bubble {
  padding: 10px 14px;
  border-radius: 18px;
  font-size: 13.5px;
  line-height: 1.55;
  max-width: 100%;
  word-break: break-word;
}

.bubble-bot {
  background: #fff;
  color: #1a1a1a;
  border-bottom-left-radius: 4px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.bubble-user {
  background: linear-gradient(135deg, #052b21 0%, #0a4a38 100%);
  color: #fff;
  border-bottom-right-radius: 4px;
}

.bubble-text {
  display: block;
}

/* Typing dots */
.typing-bubble {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 12px 16px;
}

.dot {
  width: 7px;
  height: 7px;
  background: #aaa;
  border-radius: 50%;
  animation: bounce 1.2s infinite;
}

.dot:nth-child(2) {
  animation-delay: 0.2s;
}
.dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes bounce {
  0%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-7px);
  }
}

/* ═══════════════════════════════════════
   PRODUCT CARDS
═══════════════════════════════════════ */
.product-scroll-wrapper {
  width: 100%;
}

.product-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 6px;
  scroll-snap-type: x mandatory;
}

.product-scroll::-webkit-scrollbar {
  height: 3px;
}

.product-scroll::-webkit-scrollbar-thumb {
  background: #d0c8bc;
  border-radius: 2px;
}

.mini-product-card {
  flex-shrink: 0;
  width: 120px;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-decoration: none;
  color: inherit;
  scroll-snap-align: start;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.mini-product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.14);
}

.mini-product-img {
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: #f3f3f3;
}

.mini-product-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.mini-product-card:hover .mini-product-img img {
  transform: scale(1.06);
}

.mini-product-info {
  padding: 8px;
}

.mini-product-name {
  font-size: 11px;
  font-weight: 600;
  color: #333;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 4px;
}

.mini-product-price {
  font-size: 11px;
  font-weight: 700;
  color: #d0a73c;
}

/* ═══════════════════════════════════════
   SUGGESTED PROMPTS
═══════════════════════════════════════ */
.suggested-prompts {
  padding: 6px 12px 8px;
  background: #f8f7f4;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  border-top: 1px solid #ece8e1;
}

.prompt-chip {
  font-size: 11.5px;
  padding: 5px 10px;
  border-radius: 20px;
  border: 1.5px solid #052b21;
  background: transparent;
  color: #052b21;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
  white-space: nowrap;
}

.prompt-chip:hover {
  background: #052b21;
  color: #fdc97d;
}

/* ═══════════════════════════════════════
   INPUT AREA
═══════════════════════════════════════ */
.chat-input-area {
  padding: 10px 12px;
  border-top: 1px solid #ece8e1;
  background: #fff;
  display: flex;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;
}

.chat-input {
  flex: 1;
  border: 1.5px solid #e0dbd2;
  border-radius: 20px;
  padding: 9px 14px;
  font-size: 13.5px;
  resize: none;
  outline: none;
  line-height: 1.4;
  max-height: 120px;
  overflow-y: auto;
  font-family: inherit;
  color: #1a1a1a;
  background: #fafaf9;
  transition: border-color 0.2s;
}

.chat-input:focus {
  border-color: #052b21;
  background: #fff;
}

.chat-input::placeholder {
  color: #a0998e;
}

.send-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: linear-gradient(135deg, #052b21 0%, #0a4a38 100%);
  border: none;
  color: #fdc97d;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition:
    transform 0.15s,
    opacity 0.2s;
}

.send-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.send-btn:not(:disabled):hover {
  transform: scale(1.08);
}

.send-btn:not(:disabled):active {
  transform: scale(0.95);
}

/* ═══════════════════════════════════════
   FLOATING TOGGLE BUTTON
═══════════════════════════════════════ */
.chat-toggle-btn {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #052b21 0%, #0a4a38 100%);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 24px rgba(5, 43, 33, 0.4);
  position: relative;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  flex-shrink: 0;
}

.chat-toggle-btn:hover {
  transform: scale(1.08);
  box-shadow: 0 8px 28px rgba(5, 43, 33, 0.5);
}

.chat-toggle-btn.is-open {
  background: linear-gradient(135deg, #3a3a3a 0%, #1a1a1a 100%);
}

.pulse-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2.5px solid rgba(5, 43, 33, 0.4);
  animation: pulse-ring 2.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
  pointer-events: none;
}

@keyframes pulse-ring {
  0% {
    transform: scale(0.9);
    opacity: 0.8;
  }
  80%,
  100% {
    transform: scale(1.4);
    opacity: 0;
  }
}

/* ═══════════════════════════════════════
   TRANSITIONS
═══════════════════════════════════════ */
.chat-window-enter-active {
  animation: slide-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.chat-window-leave-active {
  animation: slide-down 0.22s ease-in forwards;
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes slide-down {
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateY(16px) scale(0.96);
  }
}

.icon-swap-enter-active,
.icon-swap-leave-active {
  transition:
    opacity 0.15s,
    transform 0.15s;
}

.icon-swap-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.7);
}
.icon-swap-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.7);
}
</style>
