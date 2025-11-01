<template>
  <el-container class="main-layout">
    <el-header class="layout-header"><HeaderLayout /></el-header>
    <el-container direction="horizontal" class="layout-content">
      <!-- 动态内容区：通过 slot 接收具体页面的内容 -->
      <el-main><MainHomeLayout /></el-main>
    </el-container>
    <el-footer class="layout-footer"><FooterLayout /></el-footer>
    <ScrollTop />
  </el-container>
</template>

<script setup lang="ts">
import HeaderLayout from "@/components/layout/Header/index.vue";
import FooterLayout from "@/components/layout/Footer/index.vue";
import MainHomeLayout from "@/components/layout/MainHome.vue";
</script>
