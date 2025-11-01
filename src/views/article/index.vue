<template>
  <el-container class="main-layout">
    <el-header class="layout-header"><HeaderLayout /></el-header>
    <!-- 主内容区 -->
    <main class="article-main">
      <!-- 上部分：分类标签 -->
      <div class="category-tabs-container">
        <div class="category-tabs">
          <div
            v-for="(tab, index) in categoryTabs"
            :key="index"
            class="tab-item"
            :class="{ active: activeTab === tab.value }"
            @click="switchTab(tab.value)"
          >
            {{ tab.label }}
            <span class="tab-count">({{ tab.count }})</span>
          </div>
        </div>
      </div>

      <!-- 下部分：文章列表 -->
      <div class="article-grid">
        <!-- 文章卡片 -->
        <article
          class="article-card"
          v-for="article in filteredArticles"
          :key="article.id"
        >
          <RouterLink
            :to="`/article/${article.id}`"
            class="article-img-link"
            :title="article.title"
          >
            <!-- 文章图片 -->
            <div class="article-img">
              <img :src="article.imgUrl" :alt="article.title" />
            </div>
          </RouterLink>
          <!-- 文章内容 -->
          <div class="article-content">
            <RouterLink
              :to="`/article/${article.id}`"
              class="title-link"
              :title="article.title"
            >
              <h3 class="article-title">{{ article.title }}</h3>
            </RouterLink>
            <p class="article-date">{{ article.date }}</p>
            <p class="article-desc">{{ article.description }}</p>

            <!-- 标签和统计信息 -->
            <div class="article-meta">
              <RouterLink
                :to="`/category/${article.categoryValue}`"
                class="tag-link"
                :title="`查看${article.category}分类文章`"
              >
                <span class="article-tag">{{ article.category }}</span>
              </RouterLink>
              <div class="article-stats">
                <span class="view-count">阅读量：{{ article.views }} </span>
              </div>
            </div>
          </div>
        </article>
      </div>
      <!-- 加载状态提示 -->
      <div class="loading-status" v-if="showLoadingStatus">
        <div v-if="isLoading" class="loading">
          <el-loading-spinner class="loading-spinner"></el-loading-spinner>
          <span>加载中...</span>
        </div>
        <div v-else-if="!hasMore" class="no-more">已加载全部内容</div>
      </div>
    </main>
    <el-footer class="layout-footer"><FooterLayout /></el-footer>
    <ScrollTop />
  </el-container>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import HeaderLayout from "@/components/layout/Header/index.vue";
import FooterLayout from "@/components/layout/Footer/index.vue";
// 1. 定义文章数据类型
interface loadedArticles {
  id: number;
  title: string;
  date: string;
  description: string;
  category: string;
  categoryValue: string;
  imgUrl: string;
  views: number;
}
// 2. 分类标签配置
const categoryTabs = [
  { label: "全部", value: "all", count: 12 }, // 全部标签（总数量12）
  { label: "闲言碎语", value: "chatter", count: 6 },
  { label: "学习杂记", value: "study", count: 3 },
  { label: "分享旅行", value: "travel", count: 3 },
];
// 3. 模拟文章数据（共12条）
const articles = ref<loadedArticles[]>([
  // 闲言碎语（6条）
  {
    id: 1,
    title: "周末的咖啡馆时光",
    date: "2024-11-10",
    description:
      "阳光透过玻璃窗洒在桌面上，一杯拿铁，一本书，就是一个完美的下午。",
    category: "闲言碎语",
    categoryValue: "chatter",
    imgUrl: "https://picsum.photos/seed/cafe/400/300",
    views: 245,
  },
  {
    id: 2,
    title: "城市夜景随拍",
    date: "2024-11-05",
    description: "华灯初上，城市的轮廓在夜色中逐渐清晰，流光溢彩，美不胜收。",
    category: "闲言碎语",
    categoryValue: "chatter",
    imgUrl: "https://picsum.photos/seed/city/400/300",
    views: 189,
  },
  {
    id: 3,
    title: "秋日漫步公园",
    date: "2024-10-28",
    description: "金黄的落叶铺满小径，踩上去沙沙作响，秋天的气息扑面而来。",
    category: "闲言碎语",
    categoryValue: "chatter",
    imgUrl: "https://picsum.photos/seed/autumn/400/300",
    views: 320,
  },
  {
    id: 4,
    title: "深夜食堂的温暖",
    date: "2024-10-15",
    description: "加班后的深夜，一碗热汤面带来的不仅是饱腹感，更是心灵的慰藉。",
    category: "闲言碎语",
    categoryValue: "chatter",
    imgUrl: "https://picsum.photos/seed/food/400/300",
    views: 276,
  },
  {
    id: 5,
    title: "雨夜读书有感",
    date: "2024-10-08",
    description: "窗外雨声淅沥，屋内灯光温暖，这样的夜晚最适合与书为伴。",
    category: "闲言碎语",
    categoryValue: "chatter",
    imgUrl: "https://picsum.photos/seed/rain/400/300",
    views: 156,
  },
  {
    id: 6,
    title: "街角的小花店",
    date: "2024-09-30",
    description: "偶然发现的街角小花店，摆满了各种鲜花，让人心情愉悦。",
    category: "闲言碎语",
    categoryValue: "chatter",
    imgUrl: "https://picsum.photos/seed/flower/400/300",
    views: 210,
  },
  // 学习杂记（3条）
  {
    id: 7,
    title: "Vue3 Composition API 实践心得",
    date: "2024-11-02",
    description:
      "使用Composition API重构项目后的一些思考和总结，代码组织更清晰了。",
    category: "学习杂记",
    categoryValue: "study",
    imgUrl: "https://picsum.photos/seed/vue/400/300",
    views: 542,
  },
  {
    id: 8,
    title: "TypeScript类型体操进阶",
    date: "2024-10-20",
    description: "深入理解TypeScript的高级类型特性，提升代码健壮性。",
    category: "学习杂记",
    categoryValue: "study",
    imgUrl: "https://picsum.photos/seed/typescript/400/300",
    views: 489,
  },
  {
    id: 9,
    title: "前端性能优化实战",
    date: "2024-10-10",
    description: "从网络请求、渲染性能到代码分割，全方位优化前端应用。",
    category: "学习杂记",
    categoryValue: "study",
    imgUrl: "https://picsum.photos/seed/performance/400/300",
    views: 632,
  },
  // 分享旅行（3条）
  {
    id: 10,
    title: "青海湖骑行日记",
    date: "2024-11-05",
    description: "环湖骑行的第四天，遇见了最美的日出，湖面波光粼粼宛如仙境。",
    category: "分享旅行",
    categoryValue: "travel",
    imgUrl: "https://picsum.photos/seed/qinghai/400/300",
    views: 876,
  },
  {
    id: 11,
    title: "厦门鼓浪屿漫步",
    date: "2024-10-25",
    description: "岛上的老建筑充满了故事，转角遇到的咖啡馆让人不想离开。",
    category: "分享旅行",
    categoryValue: "travel",
    imgUrl: "https://picsum.photos/seed/xiamen/400/300",
    views: 721,
  },
  {
    id: 12,
    title: "张家界徒步之旅",
    date: "2024-10-15",
    description: "云雾缭绕的山峰如同仙境，徒步虽累但值得，每一步都是风景。",
    category: "分享旅行",
    categoryValue: "travel",
    imgUrl: "https://picsum.photos/seed/zhangjiajie/400/300",
    views: 905,
  },
]);
// 状态管理
const activeTab = ref("all"); // 默认选中全部
const loadedCount = ref(9); // 已加载数量（初始加载9条）
const isLoading = ref(false); // 加载中状态
const hasMore = ref(true); // 是否还有更多数据
// 筛选当前分类的文章
const filteredArticles = computed(() => {
  return articles.value.filter((article) =>
    activeTab.value === "all" ? true : article.categoryValue === activeTab.value
  );
});
// 已加载的文章列表
const loadedArticles = computed(() => {
  return filteredArticles.value.slice(0, loadedCount.value);
});
// 是否显示加载状态（数据量超过初始加载数时才显示）
const showLoadingStatus = computed(() => {
  return filteredArticles.value.length > 9;
});
// 加载更多文章
const loadMore = () => {
  // 防止重复加载或无更多数据
  if (isLoading.value || !hasMore.value) return;
  isLoading.value = true;
  // 模拟网络请求延迟
  setTimeout(() => {
    // 每次加载9条（3×3）
    const newCount = loadedCount.value + 9;
    // 若超过总数据量，则只加载剩余部分
    loadedCount.value =
      newCount > filteredArticles.value.length
        ? filteredArticles.value.length
        : newCount;
    // 更新是否还有更多数据
    hasMore.value = loadedCount.value < filteredArticles.value.length;
    isLoading.value = false;
  }, 800);
};
// 监听滚动事件：滚动到底部时加载更多
const handleScroll = () => {
  // 加载中/无更多数据/数据不足时不触发
  if (
    isLoading.value ||
    !hasMore.value ||
    filteredArticles.value.length <= loadedCount.value
  ) {
    return;
  }
  // 计算滚动位置（距离底部100px时触发）
  const scrollTop = window.scrollY;
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const footerHeight = 100; // 预留页脚高度

  if (scrollTop + windowHeight >= documentHeight - footerHeight - 100) {
    loadMore();
  }
};
// 切换标签时重置加载状态
const switchTab = (value: string) => {
  activeTab.value = value;
  loadedCount.value = 9; // 重置为初始加载9条
  hasMore.value = true; // 重置更多状态
  isLoading.value = false; // 重置加载状态
};
// 监听滚动事件
onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});
// 移除滚动监听
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped lang="scss">
@use "@/assets/styles/variables/index.scss" as vars;

// 主内容区
.article-main {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem 1rem;
}
// 标签容器：居中展示
.category-tabs-container {
  display: flex;
  justify-content: center;
  margin-bottom: vars.$spacing-lg;
}
// 分类标签样式：宽度变窄
.category-tabs {
  display: flex;
  gap: vars.$spacing-xs;
  background-color: vars.$color-bg-secondary;
  border-radius: 8px;
  padding: 0.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
// 单个标签：宽度缩小变窄
.tab-item {
  white-space: nowrap;
  padding: 0.3rem 0.8rem; // 缩小内边距，使标签变窄
  border-radius: 6px;
  cursor: pointer;
  font-size: vars.$font-size-base;
  transition: all 0.3s ease;

  &.active {
    background-color: vars.$color-text-primary-light;
    color: #f8f4ed;
  }

  .tab-count {
    font-size: 0.85rem;
    margin-left: 0.5rem;
    opacity: 0.8;
  }
}
// 文章网格布局
.article-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: vars.$spacing-md;
  margin-bottom: 2.5rem;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

// 加载状态样式（替代分页器）
.loading-status {
  padding: 2rem 0;
  text-align: center;

  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.8rem;
    color: #666;
    font-size: 1rem;

    .loading-spinner {
      width: 20px;
      height: 20px;
    }
  }

  .no-more {
    color: #999;
    font-size: 0.95rem;
    padding: 1rem 0;
  }
}

// 移动端适配
@media (max-width: 768px) {
  .article-card {
    flex-direction: column;

    .article-img {
      flex: 0 0 180px;
      width: 100%;
    }
  }

  .category-tabs {
    overflow-x: auto;
    padding: 0.5rem 0;
    justify-content: flex-start;
    margin: 0 0.5rem 2rem 0.5rem;

    .tab-item {
      white-space: nowrap;
      margin-right: 0.5rem;
    }
  }
}
</style>
