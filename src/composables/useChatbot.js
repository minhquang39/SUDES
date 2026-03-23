/**
 * useChatbot — Composable quản lý state và logic chatbot.
 *
 * Session được lưu trong sessionStorage để duy trì ngữ cảnh
 * hội thoại trong cùng một tab trình duyệt.
 */
import { ref } from 'vue'
import apiClient from '@/utils/axios'

/** Lấy hoặc tạo sessionId mới, lưu vào sessionStorage */
const getSessionId = () => {
  let id = sessionStorage.getItem('chatbot_session')
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem('chatbot_session', id)
  }
  return id
}

export function useChatbot() {
  const messages = ref([
    {
      role: 'bot',
      content:
        'Xin chào! Tôi là trợ lý AI của Sudes Nest 🍯\nBạn cần tư vấn sản phẩm yến sào hay tìm kiếm món quà phù hợp? Tôi sẵn sàng giúp bạn!',
    },
  ])
  const isLoading = ref(false)

  const sendMessage = async (text) => {
    if (!text || !text.trim()) return

    // Hiển thị tin nhắn user ngay lập tức
    messages.value.push({ role: 'user', content: text.trim() })
    isLoading.value = true

    try {
      const { data } = await apiClient.post('/chatbot/message', {
        message: text.trim(),
        sessionId: getSessionId(),
      })

      messages.value.push({
        role: 'bot',
        content: data.data.reply,
        products: data.data.products ?? [],
      })
    } catch {
      messages.value.push({
        role: 'bot',
        content: 'Xin lỗi, có lỗi xảy ra. Vui lòng thử lại sau! 🙏',
      })
    } finally {
      isLoading.value = false
    }
  }

  const clearMessages = () => {
    messages.value = [
      {
        role: 'bot',
        content:
          'Xin chào! Tôi là trợ lý AI của Sudes Nest 🍯\nBạn cần tư vấn sản phẩm yến sào hay tìm kiếm món quà phù hợp? Tôi sẵn sàng giúp bạn!',
      },
    ]
    // Reset session để bắt đầu cuộc trò chuyện mới
    sessionStorage.removeItem('chatbot_session')
  }

  return { messages, isLoading, sendMessage, clearMessages }
}
