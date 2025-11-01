<template>
  <el-container class="main-layout">
    <el-header class="layout-header"><HeaderLayout /></el-header>
    <el-container direction="horizontal" class="layout-content">
      <div class="archive-main">
        <!-- 主标题：文章归档 -->
        <h1 class="archive-title">文章归档</h1>
        <!-- 年份分组：按最近年份（2025→2024）倒序排列 -->
        <div
          class="year-group"
          v-for="(group, index) in archiveGroups"
          :key="index"
        >
          <!-- 副标题：年份 -->
          <h2 class="year-title">{{ group.year }} 年</h2>
          <!-- 文章列表：左对齐，纵向排列 -->
          <ul class="article-list">
            <li
              class="article-item"
              v-for="article in group.articles"
              :key="article.id"
            >
              <!-- 发布时间（月日） -->
              <span class="article-date">{{ formatDate(article.date) }}</span>
              <!-- 文章标题（仅标题可点击，跳转详情页） -->
              <router-link
                :to="`/article/${article.id}`"
                class="article-link"
                @click.stop
              >
                ·{{ article.title }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </el-container>
    <el-footer class="layout-footer"><FooterLayout /></el-footer>
    <ScrollTop />
  </el-container>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import HeaderLayout from "@/components/layout/Header/index.vue";
import FooterLayout from "@/components/layout/Footer/index.vue";
// 1. 定义文章数据类型
interface Article {
  id: number;
  title: string;
  date: string;
}
// 2. 定义年份分组类型
interface ArchiveGroup {
  year: number; // 年份（2025/2024）
  articles: Article[]; // 该年份的文章列表（时间倒序）
}
// 3. 模拟归档数据：2025年5篇，2024年6篇，均按发布时间倒序排列
const archiveGroups = ref<ArchiveGroup[]>([
  // 2025年（最近年份在前）
  {
    year: 2025,
    articles: [
      { id: 15, title: "2025年最新前端性能优化实践", date: "2025-05-20" },
      { id: 14, title: "Vue3 + Vite 大型项目架构设计", date: "2025-03-15" },
      {
        id: 13,
        title: "移动端适配新方案：动态视口单位实战",
        date: "2025-02-08",
      },
      { id: 12, title: "TypeScript 5.0 新特性全解析", date: "2025-01-30" },
      { id: 11, title: "2025年前端技术趋势预测", date: "2025-01-05" },
    ],
  },
  // 2024年（按年份倒序排列）
  {
    year: 2024,
    articles: [
      {
        id: 10,
        title: "React 19 新钩子 useActionState 详解",
        date: "2024-12-25",
      },
      {
        id: 9,
        title: "Tailwind CSS 3.4 自定义主题最佳实践",
        date: "2024-10-18",
      },
      {
        id: 8,
        title: "前端工程化：从Monorepo到CI/CD全流程",
        date: "2024-09-05",
      },
      { id: 7, title: "PWA离线缓存策略优化实战", date: "2024-07-12" },
      {
        id: 6,
        title: "CSS Grid 复杂布局案例：电商首页实现",
        date: "2024-05-30",
      },
      { id: 5, title: "Axios 拦截器封装与错误处理", date: "2024-03-22" },
    ],
  },
]);
// 4. 日期格式化：将 YYYY-MM-DD 转为 MM-DD
const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${month}-${day}`;
};
</script>

<style scoped lang="scss">
@use "@/assets/styles/variables/index.scss" as vars;

// 页面整体容器
.archive-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: vars.$color-bg-page;
}
// 归档主区域：左对齐，限制最大宽度
.archive-main {
  flex: 1;
  padding: 0 2rem;
  max-width: 600px; // 限制内容宽度，提升阅读体验
  margin: 0 auto; // 水平居中
}
// 主标题：文章归档
.archive-title {
  font-size: vars.$font-size-xxxl;
  color: vars.$color-text-primary;
  margin-bottom: 2.5rem;
}
// 年份分组：纵向间距
.year-group {
  margin-bottom: vars.$spacing-lg;
}
// 年份副标题：突出显示
.year-title {
  font-size: vars.$font-size-xxl;
  color: vars.$color-text-primary;
  margin-bottom: 1.2rem;
  padding-left: 0.5rem;
}
// 文章列表：无默认样式，左对齐
.article-list {
  list-style: none;
  padding: 0 46px;
  margin: 0;
}
// 单篇文章项：纵向排列，间距统一
.article-item {
  display: flex;
  align-items: center;
  padding: 0.3rem 0.5rem;
  transition: background-color 0.2s ease;
}
// 文章发布时间：浅色，固定宽度，左对齐
.article-date {
  width: 60px; // 固定宽度，确保标题对齐
  font-size: vars.$font-size-sm;
  color: vars.$color-text-placeholder;
  margin-right: vars.$spacing-xs;
  text-align: left;
}
// 文章标题链接：可点击，深色，hover变色
.article-link {
  font-size: vars.$font-size-base;
  color: vars.$color-text-primary-light;
  text-decoration: none;
  flex: 1;
}
// 响应式适配：小屏优化
@media (max-width: 768px) {
  .archive-main {
    padding: 2rem 1rem;
  }

  .archive-title {
    font-size: 1.7rem;
    margin-bottom: 2rem;
  }

  .year-title {
    font-size: 1.3rem;
    margin-bottom: 1rem;
  }

  .article-item {
    padding: 0.7rem 0.3rem;
  }

  .article-date {
    width: 60px;
    font-size: 0.85rem;
    margin-right: 0.8rem;
  }

  .article-link {
    font-size: 1rem;
  }
}
</style>
