<template>
  <div class="rounded-sm bg-white w-full h-full group overflow-hidden">
    <div class="overflow-hidden aspect-square">
      <router-link
        :to="{
          name: 'product-detail',
          params: { slug: product.slug },
        }"
      >
        <img
          :src="product.images[0]"
          :alt="product.name"
          class="w-full h-full object-cover hover:scale-110 transition-all duration-300 cursor-pointer"
        />
      </router-link>
    </div>
    <div
      class="p-2 border-t-2 border-black bg-white translate-y-0 group-hover:-translate-y-15 transition duration-300"
    >
      <router-link
        :to="{
          name: 'product-detail',
          params: { slug: product.slug },
        }"
      >
        <p
          class="text-center font-medium min-h-[50px] text-sm md:text-base line-clamp-2 hover:text-hover"
        >
          {{ product.name }}
        </p>
      </router-link>
      <div class="flex justify-center items-center gap-2 py-2">
        <p
          v-if="product.variants[0].oldPrice > 0"
          class="text-gray-500 line-through text-xs md:text-sm"
        >
          {{ formatCurrency(product.variants[0].oldPrice) }}₫
        </p>
        <p class="text-price font-bold text-sm md:text-xl">
          {{ formatCurrency(product.variants[0].price) }}₫
        </p>
      </div>

      <div class="text-center -mb-12 mt-2">
        <div class="p-0.5 bg-mainColor inline-block hover:bg-hover">
          <button
            class="border border-white px-6 py-1 bg-mainColor text-white font-bold cursor-pointer hover:bg-hover hover:border-mainColor hover:text-mainColor"
          >
            <span v-if="actionType === 'select'"
              >Tùy chọn <Cog6ToothIcon class="w-4 h-4 inline mb-1" />
            </span>
            <span v-else> Thêm vào giỏ <ShoppingBagIcon class="w-4 h-4 inline mb-1" /> </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ShoppingBagIcon, Cog6ToothIcon } from '@heroicons/vue/24/solid'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const productSlug = computed(() => {
  return props.product.slug
})

const formatCurrency = (value) => {
  if (!value) return '0'
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

const actionType = computed(() => {
  return props.product.variants?.length > 1 ? 'select' : 'add'
})

console.log(props.product.slug)
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
