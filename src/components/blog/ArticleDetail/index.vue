<template>
  <el-container>
    <el-header class="layout-header"><HeaderLayout /></el-header>
    <main class="blog-detail">
      <!-- 文章标题与元数据 -->
      <section class="article-header">
        <div class="container">
          <div class="article-meta">
            <a
              :href="`/category/${article.category.slug}`"
              class="article-category"
            >
              {{ article.category.name }}
            </a>
            <span class="meta-divider">•</span>
            <time class="article-date">{{ formatDate(article.date) }}</time>
          </div>

          <h1 class="article-title">{{ article.title }}</h1>

          <div class="article-subtitle">{{ article.subtitle }}</div>

          <div class="article-cover">
            <img
              :src="article.coverImage"
              :alt="article.title"
              class="cover-img"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <!-- 文章内容 -->
      <section class="article-content">
        <div class="container">
          <div class="content-wrapper">
            <!-- 文章正文将通过v-html渲染 -->
            <div class="prose" v-html="article.content"></div>
            <!-- 文章标签 -->
            <div class="article-tags">
              <span class="tags-label">标签：</span>
              <div class="tags-list">
                <a
                  v-for="tag in article.tags"
                  :key="tag.id"
                  :href="`/tag/${tag.slug}`"
                  class="tag-item"
                >
                  {{ tag.name }}
                </a>
              </div>
            </div>

            <!-- 互动区 -->
            <div class="article-actions">
              <button class="action-btn like-btn" @click="toggleLike">
                <i
                  :class="article.liked ? 'icon-heart-filled' : 'icon-heart'"
                ></i>
                <span>{{ article.likes }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
    <el-footer class="layout-footer"><FooterLayout /></el-footer>
    <ScrollTop />
  </el-container>
</template>

<script setup lang="ts">
import HeaderLayout from "@/components/layout/Header/index.vue";
import FooterLayout from "@/components/layout/Footer/index.vue";
import { ref } from "vue";

// 类型定义
interface Category {
  id: number;
  name: string;
  slug: string;
}

interface Tag {
  id: number;
  name: string;
  slug: string;
}

interface Article {
  id: number;
  title: string;
  subtitle: string;
  slug: string;
  coverImage: string;
  content: string;
  date: string;
  likes: number;
  liked: boolean;
  category: Category;
  tags: Tag[];
}

// 模拟数据 - 文章内容
const article: Article = ref({
  id: 1,
  title: "Vue3 + TypeScript 开发实践与最佳实践",
  subtitle: "从项目搭建到性能优化的完整指南，帮助你构建更健壮的前端应用",
  slug: "vue3-typescript-best-practices",
  coverImage: "/src/assets/images/photos/p1.jpg",
  content: `
    <p>在现代前端开发中，Vue3 和 TypeScript 的组合已经成为许多项目的首选技术栈。本文将分享我在实际项目中使用 Vue3 + TypeScript 的经验和最佳实践。</p>
    
    <h2>为什么选择 Vue3 + TypeScript？</h2>
    
    <p>Vue3 带来了许多重要的改进，包括：</p>
    <ul>
      <li>更好的性能和更小的体积</li>
      <li>Composition API 提供了更灵活的代码组织方式</li>
      <li>更好的 TypeScript 集成</li>
      <li>更强大的响应式系统</li>
    </ul>
    
    <p>而 TypeScript 则为我们提供了静态类型检查，帮助我们在开发阶段发现潜在的错误，同时提供更好的 IDE 支持和代码提示。</p>
    
    <figure class="article-image">
      <img src="/images/vue3-typescript.jpg" alt="Vue3 与 TypeScript 标志">
      <figcaption>Vue3 与 TypeScript 是现代前端开发的强大组合</figcaption>
    </figure>
    
    <h2>项目初始化最佳实践</h2>
    
    <p>使用 Vite 初始化 Vue3 + TypeScript 项目是一个很好的选择：</p>
    
    <pre><code>npm create vite@latest my-project -- --template vue-ts</code></pre>
    
    <p>这将为你创建一个配置完善的 Vue3 + TypeScript 项目基础。</p>
    
    <h2>Composition API 的使用技巧</h2>
    
    <p>Composition API 是 Vue3 最重要的特性之一，它允许我们按功能组织代码，而不是按选项类型。</p>
    
    <p>一个良好的实践是将相关的逻辑提取到自定义 Hooks 中：</p>
    
    <pre><code>// useUser.ts
import { ref, onMounted } from 'vue';

export function useUser() {
  const user = ref(null);
  const loading = ref(true);
  
  const fetchUser = async () => {
    loading.value = true;
    // 实际项目中这里会调用 API
    user.value = { id: 1, name: 'John Doe' };
    loading.value = false;
  };
  
  onMounted(fetchUser);
  
  return { user, loading, fetchUser };
}</code></pre>
    
    <h2>TypeScript 类型定义</h2>
    
    <p>为你的组件和数据定义清晰的类型是非常重要的：</p>
    
    <pre><code>interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

// 在组件中使用
const user = ref&lt;User | null&gt;(null);</code></pre>
    
    <h2>性能优化策略</h2>
    
    <p>Vue3 已经有了很好的性能，但我们仍然可以通过一些技巧进一步优化：</p>
    <ol>
      <li>使用 <code>shallowRef</code> 和 <code>shallowReactive</code> 处理大型数据</li>
      <li>合理使用 <code>memo</code> 缓存计算结果</li>
      <li>利用 <code>v-memo</code> 减少不必要的重渲染</li>
      <li>组件懒加载和代码分割</li>
    </ol>
    
    <h2>总结</h2>
    
    <p>Vue3 + TypeScript 是一个强大的组合，能够帮助我们构建更健壮、可维护的前端应用。通过本文介绍的最佳实践，你可以更好地利用这些技术，提升开发效率和应用质量。</p>
    
    <p>随着前端技术的不断发展，持续学习和实践是保持竞争力的关键。希望本文对你有所帮助！</p>
  `,
  date: "2025-10-15",
  likes: 128,
  liked: false,
  category: {
    id: 1,
    name: "前端开发",
    slug: "frontend",
  },
  tags: [
    { id: 1, name: "Vue3", slug: "vue3" },
    { id: 2, name: "TypeScript", slug: "typescript" },
    { id: 3, name: "前端开发", slug: "frontend-dev" },
  ],
}).value;

// 方法
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
};

const toggleLike = () => {
  if (article.liked) {
    article.likes--;
  } else {
    article.likes++;
  }
  article.liked = !article.liked;
};
</script>

<style scoped lang="scss">
@use "/src/assets/styles/variables/index.scss" as vars;

.blog-detail {
  position: relative;
  background-color: vars.$color-bg-page;
}

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

// 文章标题区样式
.article-header {
  padding: 4rem 0 2rem;
  background-color: vars.$color-bg-page;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 1px;
    background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
  }

  .article-meta {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    color: #64748b;
    font-size: 0.95rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;

    .article-category {
      color: vars.$color-text-primary;
      font-weight: 600;
      text-decoration: none;
      transition: color 0.3s ease;

      &:hover {
        color: vars.$color-text-secondary;
      }
    }

    .meta-divider {
      opacity: 0.5;
    }
  }

  .article-title {
    font-size: clamp(1.8rem, 5vw, 3rem);
    font-weight: 800;
    color: vars.$color-text-primary-light;
    line-height: 1.2;
    margin-bottom: vars.$spacing-lg;
  }

  .article-subtitle {
    font-size: vars.$font-size-xl;
    color: vars.$color-text-secondary;
    line-height: 1.6;
    max-width: 800px;
    margin-bottom: 2rem;
  }

  .article-cover {
    border-radius: vars.$radius-lg;
    overflow: hidden;

    .cover-img {
      width: 100%;
      height: 600px;
    }
  }
}

// 文章内容区样式
.article-content {
  padding: 2rem 0;

  .content-wrapper {
    position: relative;
  }

  .prose {
    color: vars.$color-text-primary;
    line-height: 1.8;
    font-size: vars.$font-size-base;

    p {
      margin-bottom: 1.5rem;
    }

    h2 {
      font-size: vars.$font-size-lg;
      font-weight: 600;
      color: vars.$color-text-secondary;
      margin: 2.5rem 0 1.5rem;
      padding-bottom: vars.$spacing-xs;
    }

    ul,
    ol {
      margin: 0 0 1.5rem 1.5rem;
      padding-left: 1rem;
    }

    ul {
      list-style-type: disc;
    }

    ol {
      list-style-type: decimal;
    }

    li {
      margin-bottom: 0.5rem;
    }

    pre {
      background-color: #1e293b;
      color: #e2e8f0;
      padding: 1.5rem;
      border-radius: 0.5rem;
      overflow-x: auto;
      margin-bottom: 1.5rem;
      font-size: 0.95rem;
      line-height: 1.6;
    }

    code {
      font-family: "Fira Code", monospace;
    }

    figure.article-image {
      margin: 2rem 0;
      border-radius: 0.8rem;
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);

      img {
        width: 100%;
        height: auto;
        object-fit: cover;
      }

      figcaption {
        padding: 1rem;
        font-size: 0.9rem;
        color: #64748b;
        text-align: center;
        background-color: #f8fafc;
      }
    }
  }

  // 文章标签
  .article-tags {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 1rem 0 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid #e2e8f0;

    .tags-label {
      color: vars.$color-text-primary;
      font-weight: 500;
      margin-right: vars.$spacing-xs;
    }

    .tags-list {
      display: inline-flex;
      flex-wrap: wrap;
      gap: vars.$spacing-sm;
    }

    .tag-item {
      display: inline-block;
      padding: 0.3rem 0.8rem;
      background-color: vars.$color-primary-light;
      color: #f8f4ed;
      border-radius: 50px;
      font-size: 0.9rem;
      text-decoration: none;
      transition: all 0.3s ease;

      &:hover {
        background-color: vars.$color-primary-rgb;
        color: #f8f4ed;
      }
    }
  }

  // 互动区
  .article-actions {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1.5rem 0;
    border-top: 1px solid #e2e8f0;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    gap: 1rem;

    .action-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: none;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
      padding: 0.5rem 1rem;
      border-radius: 50px;
    }

    .like-btn {
      color: vars.$color-text-primary-light;
      font-weight: 700;

      .icon-heart-filled {
        color: #ef4444;
      }
    }

    .share-buttons {
      display: flex;
      align-items: center;
      gap: 1rem;

      .share-label {
        color: #64748b;
        font-weight: 500;
      }
    }
  }
}
// 图标样式
[class^="icon-"] {
  display: inline-block;
  width: 1em;
  height: 1em;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.icon-heart {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'/%3E%3C/svg%3E");
}

.icon-heart-filled {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='currentColor' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'/%3E%3C/svg%3E");
}

.icon-weibo {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z'/%3E%3C/svg%3E");
}

.icon-wechat {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 5c-1.1-1.1-2.7-1.6-4.3-1.2-1.1.3-2.2.8-3.1 1.4-.4.3-.8.6-1.2.9-.4-.3-.8-.6-1.2-.9-.9-.6-2-1.1-3.1-1.4C5.7 3.4 4.1 3.9 3 5c-1.6 1.6-1.6 4.1 0 5.7 1 1 24 11.3 24 11.3s23-10.3 24-11.3c1.6-1.6 1.6-4.1 0-5.7z'/%3E%3Ccircle cx='9' cy='10' r='2'/%3E%3Ccircle cx='15' cy='10' r='2'/%3E%3Cpath d='M9 14c-1.1 0-2-.9-2-2s.9-2 2-2'/%3E%3C/svg%3E");
}

.icon-twitter {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z'/%3E%3C/svg%3E");
}

.icon-link {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71'/%3E%3Cpath d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'/%3E%3C/svg%3E");
}

.icon-github {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22'/%3E%3C/svg%3E");
}

.icon-zhihu {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3'/%3E%3Cpath d='M12 17h.01'/%3E%3C/svg%3E");
}

// 响应式调整
@media (max-width: 768px) {
  .article-header {
    padding: 2.5rem 0 1.5rem;
  }

  .article-content {
    padding: 2.5rem 0;
  }

  .prose {
    font-size: 1rem;

    h2 {
      font-size: 1.5rem;
    }
  }

  .article-actions {
    flex-direction: column;
    align-items: flex-start;
  }

  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
