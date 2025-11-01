<template>
  <el-row class="header-row" :gutter="16">
    <el-col :span="6" :xs="24" class="header-col logo-col">
      <router-link to="/" class="logo" @click="GoHomeClick">
        <img src="@/assets/images/logo.png" alt="Logo" class="logo-img" />
      </router-link>
    </el-col>
    <el-col :span="12" :xs="0" class="header-col nav-col">
      <nav class="nav">
        <a
          v-for="item in navList"
          :key="item.path"
          :href="item.path"
          :class="{ 'nav-item': true, active: currentPath === item.path }"
        >
          {{ item.name }}
        </a>
      </nav>
    </el-col>
    <el-col :span="6" :xs="0" class="header-col action-col">
      <SearchFunction />
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import SearchFunction from "@/components/layout/Header/Search.vue";

const route = useRoute();
const currentPath = ref("");
const isMobileMenuOpen = ref(false);

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false; // 将菜单状态设为关闭
};

const GoHomeClick = () => {
  if (route.path === "/") return;
  closeMobileMenu();
};

const navList = [
  { name: "首页", path: "/" },
  { name: "文章", path: "/article" },
  { name: "随拍", path: "/photo" },
  { name: "归档", path: "/archive" },
  { name: "关于", path: "/about" },
];

onMounted(() => {
  currentPath.value = route.path;
});
</script>
