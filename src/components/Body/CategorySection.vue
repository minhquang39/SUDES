<template>
  <div class="py-[30px]">
    <h3 class="uppercase font-medium text-[#053024] text-center">{{ title }}</h3>
    <div class="flex justify-center">
      <TextRoboto :content="mainText" class="hover:text-hover cursor-pointer text-base" />
    </div>
    <div class="py-4">
      <TwoSquareSeperate />
    </div>
    <div>
      <!-- Categories -->
      <div v-if="category" class="md:px-0">
        <!-- Scrollable categories on mobile -->
        <div
          class="flex justify-start md:justify-center items-center gap-4 overflow-x-auto pb-2 hide-scrollbar"
        >
          <div
            v-for="(subCategory, index) in firstFourCategories"
            :key="subCategory._id"
            class="p-[2px] bg-[#fdc97d] text-mainColor hover:text-white font-semibold hover:cursor-pointer hover:bg-mainColor relative category whitespace-nowrap flex-shrink-0"
            @click="currentIndex = index"
            :class="{ active: currentIndex === index }"
          >
            <div class="border border-white p-1 px-3">{{ subCategory.name }}</div>
          </div>
        </div>
        <!-- Products grid -->
        <div class="overflow-x-auto scroll-smooth hide-scrollbar">
          <div class="flex md:grid md:grid-cols-4 py-5 gap-4 min-w-[100%]">
            <div
              v-if="displayProductCategory && displayProductCategory.length > 0"
              v-for="product in displayProductCategory.filter((p) => p.status === 'active')"
              :key="product._id"
              :to="{
                name: 'product-detail',
                params: { slug: product.slug },
              }"
            >
              <ProductCard :product="product" />
            </div>
            <div v-else class="col-span-4">
              <div class="text-center text-[##856404] bg-[#fff3cd] text-[16px] font-normal p-2">
                Hiện tại chưa có sản phẩm nào trong danh mục này!...
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <router-link :to="`/danh-muc/${categorySlug}`" class="flex justify-center">
      <SeeMore />
    </router-link>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import apiClient from '@/utils/axios'
import { useApiCache } from '@/composables/useApiCache'
import TextRoboto from '../Icon/TextRoboto.vue'
import TwoSquareSeperate from '../Icon/TwoSquareSeperate.vue'
import ProductCard from './ProductCard.vue'
import SeeMore from '../Icon/SeeMore.vue'

const props = defineProps({
  categoryId: { type: String, required: true },
  title: { type: String, default: 'Yến sào Sudes Nest' },
  mainText: { type: String, default: 'Tổ Yến' },
})

const { cachedFetch } = useApiCache()
const currentIndex = ref(0)
const category = ref(null)
const products = ref(null)
const categorySlug = ref(null)

const displayProductCategory = computed(() => {
  if (!products.value || !firstFourCategories.value.length) return []
  return products.value.filter((product) =>
    product.category.includes(firstFourCategories.value[currentIndex.value]._id),
  )
})

const firstFourCategories = computed(() => {
  if (!category.value?.children) return []
  return category.value.children.slice(0, 4)
})

onMounted(async () => {
  try {
    // Cache theo categoryId — TTL 5 phút
    const data = await cachedFetch(
      `category-section-${props.categoryId}`,
      async () => {
        const res = await apiClient.get(`/admin/category/parent/${props.categoryId}`)
        return res.data.data
      },
      5 * 60 * 1000,
    )
    category.value = data.category
    products.value = data.products
    categorySlug.value = data.category.slug
  } catch (error) {
    // Lỗi đã được log bởi axios interceptor
  }
})
</script>

<style scoped>
.category::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 8px 8px 0 8px;
  border-color: #053024 transparent transparent transparent;
  display: none;
}

.category.active {
  background-color: #053024;
  color: white;
}

.category.active::after {
  display: block;
}

/* Hide scrollbar but keep functionality */
.hide-scrollbar {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}

.hide-scrollbar::-webkit-scrollbar {
  display: none; /* Chrome, Safari and Opera */
}
</style>
