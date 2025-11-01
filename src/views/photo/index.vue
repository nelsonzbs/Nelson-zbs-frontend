<template>
  <el-container class="main-layout">
    <el-header class="layout-header"><HeaderLayout /></el-header>
    <main class="photo-main">
      <!-- 图片 -->
      <div class="photo-grid">
        <div
          class="photo-item"
          v-for="photo in photos"
          :key="photo.id"
          @click="handlePhotoClick(photo)"
        >
          <img
            :src="photo.url"
            :alt="photo.title"
            class="photo-img"
            loading="lazy"
          />
          <h3 class="photo-title">{{ photo.title }}</h3>
        </div>
      </div>
      <!-- 加载状态提示 -->
      <div class="loading-indicator">
        <div v-if="isLoading" class="loading">加载中...</div>
        <div v-else-if="hasMore === false" class="no-more">已展示全部随拍</div>
      </div>
      <!-- 图片放大模态框（全屏居中显示） -->
      <div class="photo-modal" v-if="enlargedPhoto" @click="closeModal">
        <!-- 模态框内容（点击内部不关闭） -->
        <div class="modal-content" @click.stop>
          <!-- 放大的图片 -->
          <div class="enlarged-img-container">
            <img
              :src="enlargedPhoto.url"
              :alt="enlargedPhoto.title"
              class="enlarged-img"
            />
          </div>

          <!-- 图片信息：标题、时间、摘要 -->
          <div class="photo-info">
            <h2 class="info-title">{{ enlargedPhoto.title }}</h2>
            <div class="info-meta">
              <span class="shoot-time"
                >拍摄时间：{{ enlargedPhoto.shootTime }}</span
              >
            </div>
            <p class="info-desc">{{ enlargedPhoto.description }}</p>
          </div>

          <!-- 关闭按钮 -->
          <button class="close-btn" @click="closeModal">×</button>
        </div>
      </div>
    </main>
    <el-footer class="layout-footer"
      ><FooterLayout class="photo-footer"
    /></el-footer>
    <ScrollTop />
  </el-container>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import HeaderLayout from "@/components/layout/Header/index.vue";
import FooterLayout from "@/components/layout/Footer/index.vue";
// 扩展照片数据类型（新增拍摄时间和摘要）
interface Photo {
  id: number;
  url: string;
  title: string;
  shootTime: string; // 拍摄时间
  description: string; // 摘要描述
}

// 模拟所有照片数据（实际项目中替换为API请求）
const allPhotos = ref<Photo[]>([
  {
    id: 1,
    url: "src/assets/images/photos/p1.jpg",
    title: "春日樱花",
    shootTime: "2023-03-25",
    description:
      "清晨的樱花大道，阳光透过花瓣洒下斑驳的光影，微风拂过，花瓣随风飘落。",
  },
  {
    id: 2,
    url: "src/assets/images/photos/p2.jpg",
    title: "城市夜景",
    shootTime: "2023-07-10",
    description:
      "站在天台俯瞰城市夜景，车流汇成金色的河流，高楼灯光勾勒出城市的轮廓。",
  },
  {
    id: 3,
    url: "src/assets/images/photos/p3.jpg",
    title: "山间溪流",
    shootTime: "2023-05-18",
    description:
      "徒步时偶遇的山间溪流，清澈的泉水从岩石间流过，周围是茂密的树林和清脆的鸟鸣。",
  },
  {
    id: 4,
    url: "src/assets/images/photos/p4.jpg",
    title: "老街巷弄",
    shootTime: "2023-01-05",
    description:
      "冬日的老街，青石板路上结了薄霜，老人们坐在门口晒太阳，时光仿佛在这里慢了下来。",
  },
  {
    id: 5,
    url: "src/assets/images/photos/p5.jpg",
    title: "海边日落",
    shootTime: "2023-08-22",
    description:
      "盛夏的海边，夕阳将天空染成橙红色，海浪拍打着沙滩，留下白色的泡沫。",
  },
  {
    id: 6,
    url: "src/assets/images/photos/p6.jpg",
    title: "田野风光",
    shootTime: "2023-09-30",
    description:
      "秋收时节的田野，金黄色的稻穗随风起伏，远处的村庄炊烟袅袅，一派丰收景象。",
  },
  {
    id: 7,
    url: "src/assets/images/photos/p7.jpg",
    title: "雨后街道",
    shootTime: "2023-09-30",
    description:
      "秋收时节的田野，金黄色的稻穗随风起伏，远处的村庄炊烟袅袅，一派丰收景象。",
  },
  {
    id: 8,
    url: "src/assets/images/photos/p8.jpg",
    title: "咖啡馆一角",
    shootTime: "2023-09-30",
    description:
      "秋收时节的田野，金黄色的稻穗随风起伏，远处的村庄炊烟袅袅，一派丰收景象。",
  },
  {
    id: 9,
    url: "src/assets/images/photos/p9.jpg",
    title: "雪山远景",
    shootTime: "2023-09-30",
    description:
      "秋收时节的田野，金黄色的稻穗随风起伏，远处的村庄炊烟袅袅，一派丰收景象。",
  },
]);
// 状态管理
const photos = ref<Photo[]>([]); // 当前显示的照片
const isLoading = ref(false); // 加载中状态
const hasMore = ref(true); // 是否还有更多照片
const batchSize = 3; // 每次加载3张（1行）
const initialLoad = 6; // 初始加载6张（2行）
const enlargedPhoto = ref<Photo | null>(null); // 当前放大的图片
// 初始化加载
const initPhotos = () => {
  photos.value = allPhotos.value.slice(0, initialLoad);
  hasMore.value = photos.value.length < allPhotos.value.length;
};

// 加载更多
const loadMore = () => {
  if (isLoading.value || !hasMore.value) return;
  isLoading.value = true;

  setTimeout(() => {
    const currentLength = photos.value.length;
    const nextPhotos = allPhotos.value.slice(
      currentLength,
      currentLength + batchSize
    );
    photos.value = [...photos.value, ...nextPhotos];
    isLoading.value = false;
    hasMore.value = photos.value.length < allPhotos.value.length;
  }, 800);
};

// 滚动监听
const handleScroll = () => {
  if (isLoading.value || !hasMore.value || enlargedPhoto.value) return;

  const scrollTop = window.scrollY;
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const footerHeight = 60;

  if (scrollTop + windowHeight >= documentHeight - footerHeight - 100) {
    loadMore();
  }
};

// 图片点击放大
const handlePhotoClick = (photo: Photo) => {
  enlargedPhoto.value = photo;
  document.body.style.overflow = "hidden"; // 禁止背景滚动
};

// 关闭模态框
const closeModal = () => {
  enlargedPhoto.value = null;
  document.body.style.overflow = ""; // 恢复背景滚动
};

// 生命周期
onMounted(() => {
  initPhotos();
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped lang="scss">
// 页面容器：确保页脚固定在底部
.photo-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
// 主内容区
.photo-main {
  flex: 1;
  position: relative;
  padding-bottom: 80px;
}
// 图片
.photo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0;
}
// 图片项：相对定位用于标题定位
.photo-item {
  position: relative;
  width: 100%;
  height: 336px;
  overflow: hidden; // 隐藏超出部分
  cursor: pointer; /* 鼠标悬停显示手型，提示可点击 */
}
// 图片样式：铺满容器
.photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.8s ease;
  // 悬停效果：轻微放大
  &:hover {
    transform: scale(1.05);
  }
}
// 图片标题：底部居中
.photo-title {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  margin: 0;
  padding: 1rem 0.8rem 0.8rem;
  // 渐变背景增强文字可读性
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  color: #f8f4ed;
  font-size: 1rem;
  font-weight: 450;
  text-align: center;
  line-height: 1.4;
}
// 加载状态指示器
.loading-indicator {
  padding: 2rem 0;
  text-align: center;
}

.loading {
  color: #aaa;
  font-size: 1rem;
}

.no-more {
  color: #888;
  font-size: 0.95rem;
}
// 页脚：固定在底部
.photo-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 10; // 确保在图片上方
  background-color: #000; // 与页面背景一致
  border-top: 1px solid #333;
}
/* 图片放大模态框 */
.photo-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100; /* 确保在最上层 */
  background-color: rgba(0, 0, 0, 0.9); /* 深色半透明背景 */
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem 1rem; /* 底部预留页脚高度 */
  opacity: 0;
  animation: fadeIn 0.5s ease forwards; /* 淡入动画 */
}
/* 模态框内容 */
.modal-content {
  width: 100%;
  max-width: 1200px;
  position: relative;
}
/* 放大的图片容器 */
.enlarged-img-container {
  width: 100%;
  max-height: 80vh; /* 图片最大高度为视口的70% */
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 1rem;
}
/* 放大的图片 */
.enlarged-img {
  max-width: 100%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 10px;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
  animation: scaleIn 0.4s ease forwards; /* 缩放进入动画 */
}
/* 图片信息区域 */
.photo-info {
  color: #f8f4ed;
  text-align: center;
  padding: 0 1rem;
}

.info-title {
  font-size: 1.25rem;
  margin-bottom: 0.8rem;
  color: #f8f4ed;
}

.info-meta {
  font-size: 0.875rem;
  color: #f8f4edc0;
  margin-bottom: 1rem;
}

.info-desc {
  font-size: 1rem;
  line-height: 1.8;
  max-width: 800px;
  margin: 0 auto;
  color: #f8f4ed;
}
/* 关闭按钮 */
.close-btn {
  position: absolute;
  top: 10px;
  right: 30px;
  background: transparent;
  border: none;
  color: #f8f4ed;
  font-size: 1.8rem;
  cursor: pointer;
  width: 38px;
  height: 38px;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.2);
  }
}
/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes scaleIn {
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
// 响应式适配
@media (max-width: 1024px) {
  // 平板：两列布局
  .photo-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  // 手机：单列布局
  .photo-grid {
    grid-template-columns: 1fr;
  }

  .photo-title {
    font-size: 1.1rem;
    padding: 1.2rem 1rem 1rem;
  }

  .photo-main {
    padding-bottom: 70px;
  }
}
</style>
