<template>
  <!-- Menu -->
  <div class="absolute w-[75vw] h-full top-0 left-0 bg-white flex flex-col shadow-lg z-[999]">
    <!-- top  -->
    <div class="flex w-full bg-[#004e3e] p-3 px-12 justify-between">
      <span
        v-for="(tab, index) in tabs"
        :key="index"
        @click="setActiveTab(index)"
        class="font-bold text-[16px] navbar-mobile-tab relative cursor-pointer"
        :class="{
          'text-[#fdc97d] active': activeTab === index,
          'text-white': activeTab !== index,
        }"
        >{{ tab.name }}</span
      >
    </div>
    <!-- Content with single scroll -->
    <div class="overflow-y-auto flex-1 p-4">
      <!-- Danh mục tab -->
      <div v-if="activeTab === 0">
        <div v-for="category in fakeCategories" :key="category._id" class="py-2">
          <p
            @click="toggleCategoryMenu(category._id)"
            class="cursor-pointer flex items-center justify-between"
          >
            <span class="flex items-center">
              <img v-if="category.image" :src="category.image" alt="" class="w-6 h-6 mr-2" />
              {{ category.category_name }}
            </span>
            <svg
              v-if="category.children"
              :class="{ 'rotate-90': isCategoryMenuOpen(category._id) }"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-4 transition-transform duration-300 ml-2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </p>
          <div v-if="isCategoryMenuOpen(category._id)" class="pl-4 mt-2 border-l-2 border-l-[#ccc]">
            <div v-for="subCategory in category.children" :key="subCategory._id" class="py-1">
              <p
                @click="toggleSubCategoryMenu(subCategory._id)"
                class="cursor-pointer flex items-center justify-between"
              >
                {{ subCategory.category_name }}
                <svg
                  v-if="subCategory.children"
                  :class="{ 'rotate-90': isSubCategoryMenuOpen(subCategory._id) }"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-4 transition-transform duration-300 ml-2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </p>
              <div
                v-if="isSubCategoryMenuOpen(subCategory._id)"
                class="pl-4 mt-1 border-l-2 border-l-[#eee]"
              >
                <p
                  v-for="miniCategory in subCategory.children"
                  :key="miniCategory._id"
                  class="py-1"
                >
                  {{ miniCategory.category_name }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Menu tab -->
      <div v-if="activeTab === 1">
        <p class="py-2">Trang chủ</p>
        <p class="py-2">Giới thiệu</p>
        <div class="py-2">
          <p @click="toggleProductMenu" class="cursor-pointer flex items-center justify-between">
            <span class="flex items-center"> Sản phẩm </span>
            <svg
              :class="{ 'rotate-90': isProductMenuOpen }"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-4 transition-transform duration-300 ml-2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </p>
          <div v-if="isProductMenuOpen" class="pl-4 mt-2 border-l-2 border-l-[#fff]">
            <div v-for="category in fakeCategories" :key="category._id" class="cursor-pointer py-1">
              <p @click="toggleSubMenu(category._id)" class="flex items-center justify-between">
                {{ category.category_name }}
                <svg
                  v-if="category.children"
                  :class="{ 'rotate-90': isSubMenuOpen(category._id) }"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-4 transition-transform duration-300 ml-2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </p>
              <div v-if="isSubMenuOpen(category._id)" class="pl-4 mt-1 border-l-2 border-l-[#ccc]">
                <p v-for="subCategory in category.children" :key="subCategory._id" class="py-1">
                  {{ subCategory.category_name }}
                </p>
              </div>
            </div>
          </div>
        </div>
        <p class="py-2">Tin tức</p>
        <div class="py-2">
          <p @click="togglePolicyMenu" class="cursor-pointer flex items-center justify-between">
            <span class="flex items-center"> Chính sách </span>
            <svg
              :class="{ 'rotate-90': isPolicyMenuOpen }"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-4 transition-transform duration-300 ml-2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </p>
          <div v-if="isPolicyMenuOpen" class="pl-4 mt-2 border-l-2 border-l-[#ccc]">
            <p class="py-1">Chính sách mua hàng</p>
            <p class="py-1">Chính sách thanh toán</p>
            <p class="py-1">Chính sách vận chuyển</p>
            <p class="py-1">Chính sách cửa hàng</p>
            <p class="py-1">Chính sách bảo mật</p>
            <p class="py-1">Chính sách thành viên</p>
          </div>
        </div>
        <p class="py-2">Liên hệ</p>
      </div>
    </div>
    <!-- Close button -->
    <div
      class="h-7 w-7 absolute top-0 right-[calc(0%-25px)] border border-[#fff] bg-[#004e3e] flex items-center justify-center cursor-pointer"
      @click="closeMenu"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="white"
        class="size-6"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
      </svg>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { categories } from '@/data/categories.js'

export default {
  emits: ['close-menu'],
  setup(props, { emit }) {
    const activeTab = ref(0)
    const isPolicyMenuOpen = ref(false)
    const isProductMenuOpen = ref(false)
    const openSubMenus = ref([])
    const openCategoryMenus = ref([])
    const openSubCategoryMenus = ref([])
    const tabs = ref([
      { id: 'categories', name: 'Danh mục' },
      { id: 'menu', name: 'Menu' },
    ])

    // Import từ file data thay vì hardcode trực tiếp trong component
    const fakeCategories = ref(categories)

    const setActiveTab = (index) => {
      activeTab.value = index
    }

    const togglePolicyMenu = () => {
      isPolicyMenuOpen.value = !isPolicyMenuOpen.value
    }

    const toggleProductMenu = () => {
      isProductMenuOpen.value = !isProductMenuOpen.value
    }

    const toggleSubMenu = (id) => {
      if (openSubMenus.value.includes(id)) {
        openSubMenus.value = openSubMenus.value.filter((menuId) => menuId !== id)
      } else {
        openSubMenus.value.push(id)
      }
    }

    const isSubMenuOpen = (id) => {
      return openSubMenus.value.includes(id)
    }

    const toggleCategoryMenu = (id) => {
      if (openCategoryMenus.value.includes(id)) {
        openCategoryMenus.value = openCategoryMenus.value.filter((menuId) => menuId !== id)
      } else {
        openCategoryMenus.value.push(id)
      }
    }

    const isCategoryMenuOpen = (id) => {
      return openCategoryMenus.value.includes(id)
    }

    const toggleSubCategoryMenu = (id) => {
      if (openSubCategoryMenus.value.includes(id)) {
        openSubCategoryMenus.value = openSubCategoryMenus.value.filter((menuId) => menuId !== id)
      } else {
        openSubCategoryMenus.value.push(id)
      }
    }

    const isSubCategoryMenuOpen = (id) => {
      return openSubCategoryMenus.value.includes(id)
    }

    const closeMenu = () => {
      // Delay emitting the close event to allow animations to complete
      setTimeout(() => {
        emit('close-menu')
      }, 300) // Match this with your transition duration
    }

    return {
      tabs,
      activeTab,
      setActiveTab,
      isPolicyMenuOpen,
      togglePolicyMenu,
      isProductMenuOpen,
      toggleProductMenu,
      fakeCategories,
      toggleSubMenu,
      isSubMenuOpen,
      toggleCategoryMenu,
      isCategoryMenuOpen,
      toggleSubCategoryMenu,
      isSubCategoryMenuOpen,
      closeMenu,
    }
  },
}
</script>

<style scoped>
.navbar-mobile-tab.active::after {
  content: '';
  display: block;
  position: absolute;
  width: 100%;
  height: 3px;
  top: calc(100% + 5px);
  background-color: #fdc97d;
  transition: width 0.3s;
}

.rotate-90 {
  transform: rotate(0deg);
}
</style>
