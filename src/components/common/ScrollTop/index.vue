<template>
  <!-- 回到顶部按钮：滚动超过300px显示 -->
  <el-button
    v-if="isVisible"
    icon="ArrowUpBold"
    circle
    size="medium"
    class="back-to-top"
    @click="scrollToTop"
    aria-label="回到顶部"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

// 控制按钮显示状态
const isVisible = ref(false);
// 监听滚动事件
const handleScroll = () => {
  // 滚动距离超过300px时显示按钮
  isVisible.value = window.scrollY > 300;
};
// 平滑滚动到顶部
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
// 挂载时绑定滚动监听
onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});
// 卸载时移除监听
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped lang="scss">
@use "@/assets/styles/variables/index.scss" as vars;

.back-to-top {
  /* 固定在右下角 */
  position: fixed;
  bottom: 30px;
  right: 30px;
  background-color: vars.$color-secondary;
  color: vars.$color-icon-primary-light;
  /* 初始隐藏状态（通过v-if配合过渡） */
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;
  z-index: 999;
}
/* 显示时的样式（v-if渲染后自动应用） */
.back-to-top:not(.v-enter-from):not(.v-leave-to) {
  opacity: 0.8;
  transform: translateY(0);
}
/* 鼠标悬停效果 */
.back-to-top:hover {
  background-color: vars.$color-secondary-activate;
  transform: translateY(-2px);
}
/* 移动端适配 */
@media (max-width: 768px) {
  .back-to-top {
    bottom: 20px;
    right: 20px;
    width: 40px;
    height: 40px;
  }
}
</style>
