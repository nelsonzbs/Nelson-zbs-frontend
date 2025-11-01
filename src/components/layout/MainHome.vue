<template>
  <main class="blog-main">
    <!-- 特色文章 -->
    <section class="featured-article">
      <div class="section-featured">
        <h2 class="featured-home-title">最新文章</h2>
        <a href="/article" class="article-home-link">查看全部</a>
      </div>
      <div class="featured-card">
        <div class="featured-image">
          <img
            :src="featuredArticle.imageUrl"
            :alt="featuredArticle.title"
            class="featured-img"
          />
        </div>
        <div class="featured-info">
          <div class="article-meta">
            <span class="article-category">{{ featuredArticle.category }}</span>
            <span class="article-date">{{
              formatDate(featuredArticle.date)
            }}</span>
          </div>
          <h3 class="featured-title">{{ featuredArticle.title }}</h3>
          <p class="featured-excerpt">{{ featuredArticle.excerpt }}</p>
          <a href="/articles/{{ featuredArticle.slug }}" class="read-more">
            阅读全文 <i class="fa fa-hand-o-left"></i>
          </a>
        </div>
      </div>
    </section>
    <!-- 文章分类 -->
    <section class="categories-section">
      <div class="section-header"></div>
      <div class="categories-grid">
        <a
          v-for="category in categories"
          :key="category.id"
          :href="`/category/${category.slug}`"
          class="category-card"
          :style="{ '--category-color': category.color }"
        >
          <div class="category-icon">
            <i :class="category.icon"></i>
          </div>
          <h3 class="category-name">{{ category.name }}</h3>
          <p class="category-count">{{ category.count }} 篇文章</p>
        </a>
      </div>
    </section>
    <!-- 个人收藏区 -->
    <section class="treasures-section">
      <div class="section-collection">
        <h2 class="collection-home-title">个人收藏</h2>
      </div>
      <div class="treasures-grid">
        <a
          v-for="treasure in treasures"
          :key="treasure.id"
          :href="treasure.url"
          class="treasure-card"
          :style="{ '--treasure-color': treasure.color }"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="treasure-icon">
            <i :class="treasure.icon"></i>
          </div>
          <h3 class="treasure-name">{{ treasure.name }}</h3>
          <p class="treasure-desc">{{ treasure.description }}</p>
        </a>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
// 类型定义
interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  date: string;
  readTime: number;
  likes: number;
  liked: boolean;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  count: number;
  icon: string;
  color: string;
}

interface Treasure {
  id: number;
  name: string;
  description: string;
  url: string;
  icon: string;
  color: string;
}

// 模拟数据 - 特色文章
const featuredArticle: Article = {
  id: 1,
  title: "我的2025前端学习之路与思考",
  slug: "my-2025-frontend-learning-path",
  excerpt:
    "回顾过去一年的前端学习历程，从Vue3到TypeScript，从工程化到性能优化，分享我的成长与感悟，以及对未来前端发展的思考。",
  imageUrl: "/src/assets/images/photos/p1.jpg",
  category: "学习杂记",
  date: "2025-10-15",
  readTime: 12,
  likes: 128,
  liked: false,
};
// 模拟数据 - 文章分类（精简为三个）
const categories: Category[] = [
  {
    id: 1,
    name: "闲言碎语",
    slug: "random-thoughts",
    count: 32,
    icon: "fa fa-coffee",
    color: "#8b5cf6",
  },
  {
    id: 2,
    name: "学习杂记",
    slug: "study-notes",
    count: 45,
    icon: "fa fa-book",
    color: "#3b82f6",
  },
  {
    id: 3,
    name: "分享旅行",
    slug: "travel-stories",
    count: 27,
    icon: "fa fa-car",
    color: "#10b981",
  },
];

// 模拟数据 - 宝藏区
const treasures: Treasure[] = [
  {
    id: 1,
    name: "游戏-流放之路",
    description: "提升工作效率的前端开发工具推荐",
    url: "/treasures/tools",
    icon: "fa fa-heart",
    color: "#f59e0b",
  },
  {
    id: 2,
    name: "素材-包图网",
    description: "我珍藏的前端学习网站和教程",
    url: "/treasures/learning-resources",
    icon: "fa fa-paint-brush",
    color: "#ef4444",
  },
  {
    id: 3,
    name: "影视-腾讯视频",
    description: "设计灵感与创意参考集合",
    url: "/treasures/inspiration",
    icon: "fa fa-fast-forward",
    color: "#6366f1",
  },
  {
    id: 4,
    name: "工具-统计数据",
    description: "提升工作效率的前端开发工具推荐",
    url: "/treasures/tools",
    icon: "fa fa-bar-chart",
    color: "#f59e0b",
  },
];
// 方法
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
};

// 页面加载动画
onMounted(() => {
  // 为元素添加入场动画
  document
    .querySelectorAll(".category-card, .treasure-card, .photo-item")
    .forEach((el) => {
      el.classList.add("animate-in");
    });
});
</script>

<style scoped lang="scss">
@use "/src/assets/styles/variables/index.scss" as vars;

.blog-main {
  width: 100%;
  position: relative;
  overflow: hidden;
}
// 通用按钮和链接样式
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.8rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  font-size: 1rem;

  &.primary {
    background-color: #3b82f6;
    color: white;

    &:hover {
      background-color: #2563eb;
      transform: translateY(-2px);
      box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.4);
    }
  }
}

// 特色文章样式
.section-featured {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: vars.$spacing-xs;
  padding: 0;
  .featured-home-title {
    font-size: vars.$font-size-xxxl;
    font-weight: 600;
    color: vars.$color-primary;
    padding-bottom: 0.5rem;
  }
  .article-home-link {
    color: vars.$color-primary;
    font-weight: 600;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: vars.$spacing-xs;
    transition: color 0.3s ease;

    &:hover {
      color: vars.$color-primary-activate;
    }
  }
}
.featured-article {
  width: 100%;
  max-width: 1000px;
  padding: 0;
  gap: vars.$spacing-md;
  margin: 0 auto;

  .featured-card {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: vars.$spacing-md;
    background-color: vars.$color-bg-secondary;
    border-radius: vars.$radius-md;
    overflow: hidden;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }

    .featured-image {
      position: relative;
      overflow: hidden;

      .featured-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.7s ease;
      }

      &:hover .featured-img {
        transform: scale(1.05);
      }
    }

    .featured-info {
      padding: 1.2rem;
      display: flex;
      flex-direction: column;
      justify-content: center;

      .article-meta {
        display: flex;
        gap: vars.$spacing-sm;
        margin-bottom: 1rem;
        font-size: vars.$font-size-sm;

        .article-category {
          color: vars.$color-text-secondary;
          font-weight: 400;
        }

        .article-date {
          color: vars.$color-text-placeholder;
        }
      }

      .featured-title {
        font-size: vars.$font-size-xxl;
        font-weight: 700;
        margin-bottom: 1rem;
        color: vars.$color-text-primary;
        line-height: 1.3;
      }

      .featured-excerpt {
        color: vars.$color-text-secondary;
        margin-bottom: 1.5rem;
        line-height: 2;
        font-size: vars.$font-size-base;
      }

      .read-more {
        display: inline-flex;
        align-items: center;
        gap: vars.$spacing-xs;
        color: vars.$color-primary;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.3s ease;
        width: fit-content;

        &:hover {
          color: vars.$color-primary-activate;
          transform: translateX(5px);
        }
      }
    }
  }
}
// 文章分类区域
.categories-section {
  position: relative;
  overflow: hidden;
  padding: 2rem 0;

  .categories-grid {
    display: flex;
    justify-content: center;
    gap: 4.6rem;

    .category-card {
      text-decoration: none;
      background-color: white;
      border-radius: vars.$radius-md;
      width: 220px;
      padding: 1.6rem 1.6rem;
      text-align: center;
      box-shadow: 0 1px 8px rgba(0, 0, 0, 0.05);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      position: relative;
      overflow: hidden;
      opacity: 0;
      transform: translateY(20px);

      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 4px;
      }

      &:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
      }

      .category-icon {
        width: 70px;
        height: 70px;
        border-radius: 50%;
        background-color: vars.$color-icon-primary-light;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1.2rem;
        font-size: vars.$font-size-xxl;
        transition: transform 0.3s ease;
      }

      &:hover .category-icon {
        transform: scale(1.15);
      }

      .category-name {
        font-size: vars.$font-size-xl;
        font-weight: 600;
        color: vars.$color-text-secondary;
        margin-bottom: 0.6rem;
      }

      .category-count {
        color: vars.$color-text-placeholder;
        font-size: vars.$font-size-sm;
      }

      &.animate-in {
        opacity: 1;
        transform: translateY(0);
      }
    }
  }
}
// 宝藏区样式
.section-collection {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: vars.$spacing-xs;
  padding: 0;

  .collection-home-title {
    font-size: vars.$font-size-xxxl;
    font-weight: 600;
    color: vars.$color-primary;
    padding-bottom: 0.5rem;
  }
}
.treasures-section {
  padding: 30px 0;
  width: 100%;

  .treasures-grid {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: vars.$spacing-lg;

    .treasure-card {
      text-decoration: none;
      background-color: white;
      border-radius: vars.$radius-md;
      padding: 2rem 1.5rem;
      text-align: center;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      position: relative;
      overflow: hidden;
      opacity: 0;
      transform: translateY(20px);

      &::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 4px;
        background-color: var(--treasure-color);
        transform: scaleX(0);
      }

      &:hover {
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);

        &::after {
          transform: scaleX(1);
        }
      }

      .treasure-icon {
        width: 70px;
        height: 70px;
        border-radius: 50%;
        background-color: vars.$color-icon-primary-light;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1.2rem;
        color: var(--treasure-color);
        font-size: vars.$font-size-xxl;
        transition: transform 0.3s ease;
      }

      &:hover .treasure-icon {
        transform: rotate(8deg) scale(1.15);
      }

      .treasure-name {
        font-size: vars.$font-size-xl;
        font-weight: 600;
        color: vars.$color-text-primary-light;
        margin-bottom: 0.8rem;
      }

      .treasure-desc {
        color: vars.$color-text-placeholder;
        font-size: vars.$font-size-sm;
        line-height: 1.5;
      }

      &.animate-in {
        opacity: 1;
        transform: translateY(0);
        transition: opacity 0.6s ease, transform 0.6s ease;
      }
    }
  }
}

// 响应式调整
@media (max-width: 768px) {
  .categories-grid,
  .treasures-grid {
    grid-template-columns: 1fr;
  }

  .photos-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
}
</style>
