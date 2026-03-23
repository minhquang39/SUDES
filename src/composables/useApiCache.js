/**
 * useApiCache — In-memory API cache với TTL (Time-To-Live).
 *
 * Cache được chia sẻ toàn app (module-level singleton), tức là
 * cùng một key sẽ dùng chung cache dù gọi từ component nào.
 *
 * Sử dụng:
 *   const { cachedFetch, invalidate } = useApiCache()
 *
 *   // Chỉ gọi API lần đầu; lần sau dùng cache trong TTL
 *   const data = await cachedFetch(
 *     'parent-categories',
 *     () => apiClient.get('/admin/category/parent').then(r => r.data.data),
 *     10 * 60 * 1000  // TTL 10 phút (mặc định 5 phút)
 *   )
 *
 *   // Xóa cache khi cần refresh (vd: sau khi admin cập nhật)
 *   invalidate('parent-categories')
 *   invalidateAll()  // xóa toàn bộ
 */

const DEFAULT_TTL_MS = 5 * 60 * 1000 // 5 phút

// Singleton cache store — tồn tại suốt vòng đời của SPA session
const store = new Map()

export function useApiCache() {
  /**
   * Lấy dữ liệu từ cache hoặc gọi fetcher nếu cache hết hạn / chưa có.
   * @param {string} key       - Khóa định danh duy nhất cho request
   * @param {Function} fetcher - Async function trả về dữ liệu cần cache
   * @param {number} ttlMs     - Thời gian sống của cache (ms), mặc định 5 phút
   * @returns {Promise<any>}
   */
  const cachedFetch = async (key, fetcher, ttlMs = DEFAULT_TTL_MS) => {
    const cached = store.get(key)

    if (cached && Date.now() - cached.timestamp < ttlMs) {
      return cached.data
    }

    const data = await fetcher()
    store.set(key, { data, timestamp: Date.now() })
    return data
  }

  /**
   * Xóa cache của một key cụ thể.
   * @param {string} key
   */
  const invalidate = (key) => {
    store.delete(key)
  }

  /**
   * Xóa toàn bộ cache.
   */
  const invalidateAll = () => {
    store.clear()
  }

  /**
   * Kiểm tra xem key có cache còn hạn không.
   * @param {string} key
   * @param {number} ttlMs
   * @returns {boolean}
   */
  const isFresh = (key, ttlMs = DEFAULT_TTL_MS) => {
    const cached = store.get(key)
    return !!(cached && Date.now() - cached.timestamp < ttlMs)
  }

  return { cachedFetch, invalidate, invalidateAll, isFresh }
}
