<template>
  <div class="search-area">
    <el-input
      v-model="searchQuery"
      class="search-input"
      placeholder="搜索文章或标签..."
      :maxlength="50"
      @keyup.enter="handleSearch"
      ref="inputRef"
    >
      <template #suffix>
        <el-icon :size="18" class="dynamic-icon" @click="handleIconClick">
          <CircleClose v-if="hasContent" />
          <Search v-else />
        </el-icon>
      </template>
    </el-input>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { ElInput, ElIcon, ElMessage } from "element-plus";
import { Search, CircleClose } from "@element-plus/icons-vue";

const inputRef = ref<InstanceType<typeof ElInput> | undefined>();

const searchQuery = ref("");
const router = useRouter();

const hasContent = computed(() => {
  return searchQuery.value.trim().length > 0;
});

const handleIconClick = () => {
  if (hasContent.value) {
    searchQuery.value = "";
  } else {
    inputRef.value?.focus();
  }
};

const handleSearch = () => {
  const keyword = searchQuery.value.trim();
  if (!keyword) {
    ElMessage.warning("请输入搜索关键词后再搜索~");
    return;
  }
  router.push({
    path: "/search-results",
    query: { keyword },
  });
};
</script>
