<template>
  <el-container class="about-page">
    <el-header class="layout-header"
      ><HeaderLayout ref="headerRef"
    /></el-header>
    <main class="about-main">
      <!-- 背景区 -->
      <div
        class="fullscreen-image-container"
        :style="{ height: `${imageHeight}px` }"
      >
        <img
          src="@/assets/images/about-banner.jpg"
          alt="兰溪清晨"
          class="cover-image"
        />
      </div>
      <!-- 内容区 -->
      <div
        class="content-panel"
        v-if="activeContent"
        :class="{ show: activeContent }"
      >
        <h2 class="content-title">{{ activeContent.title }}</h2>
        <div class="content-meta">
          <span class="publish-time">发表时间：{{ activeContent.time }}</span>
          <span class="read-count">阅读量：{{ activeContent.readCount }}</span>
        </div>
        <div class="content-body">
          <p v-for="(paragraph, idx) in activeContent.content" :key="idx">
            {{ paragraph }}
          </p>
        </div>
      </div>
      <!-- 标签区 -->
      <div class="tags-container">
        <div
          v-for="(tag, index) in tags"
          :key="index"
          class="tag-item"
          :class="{ active: activeTag === tag }"
          @click="handleTagClick(tag)"
        >
          {{ tag }}
        </div>
      </div>
    </main>
    <el-footer class="layout-footer"><FooterLayout /></el-footer>
  </el-container>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from "vue";
import HeaderLayout from "@/components/layout/Header/index.vue";
import FooterLayout from "@/components/layout/Footer/index.vue";
// 定义标签内容数据类型
interface TagContent {
  title: string;
  time: string;
  readCount: number;
  content: string[]; // 内容段落数组
}
// 页头组件引用
const headerRef = ref<InstanceType<typeof HeaderLayout> | null>(null);
const imageHeight = ref(0);
// 标签
const tags = [
  "85后",
  "母亲的手艺",
  "我的婚姻",
  "女儿奴",
  "职场牛马",
  "杂七杂八",
];
// 活跃标签与内容
const activeTag = ref("");
const activeContent = ref<TagContent | null>(null);
// 标签对应内容数据
const tagContentMap: Record<string, TagContent> = {
  "85后": {
    title: "关于85后",
    time: "2023-10-01",
    readCount: 1258,
    content: [
      "作为一名80后，我们既经历过没有互联网的童年，又见证了移动时代的爆发。小时候玩的是弹珠和沙包，现在却要教父母用智能手机视频。",
      "我们这代人，赶上了高考扩招，却也面临着就业压力；享受了经济增长的红利，也承受着房价上涨的焦虑。上有老下有小的责任，让我们学会了在稳重与妥协中寻找平衡。",
      "但80后的底色永远是坚韧——从BP机到5G，从QQ到短视频，我们不断适应着时代的变化，却从未丢掉对生活的热爱。",
    ],
  },
  母亲的手艺: {
    title: "一生难忘的味道-母亲包的饺子",
    time: "2023-09-15",
    readCount: 892,
    content: [
      "会展行业是个“看起来光鲜，做起来心酸”的领域。别人看到的是光鲜的展台和热闹的活动，我们凌晨三点还在会场调试设备。",
      "十年间，从最初的执行助理到现在的项目总监，我参与过300+场展会，见证了行业从纸质邀请函到数字化邀约的转变。最难忘的是2020年疫情期间，第一次尝试线上虚拟展会，连续48小时没合眼。",
      "会展的魅力在于：它是不同思想碰撞的舞台，每一场活动都是一次从零到一的创造。",
    ],
  },
  我的婚姻: {
    title: "关于我和她",
    time: "2023-08-20",
    readCount: 1563,
    content: [
      "从大学时的第一部卡片机到现在的全画幅单反，摄影陪我走过了15年。最初只是随手拍，后来发现镜头能帮我留住那些转瞬即逝的美好。",
      "我偏爱纪实摄影——菜市场讨价还价的老人，街角追逐嬉戏的孩子，雨夜路灯下的倒影……这些平凡瞬间里藏着最真实的生活。",
      "摄影教会我的不仅是构图和光影，更是“慢下来”的能力：停下来观察，才能发现被忽略的美。",
    ],
  },
  女儿奴: {
    title: "关于我的小公主",
    time: "2023-11-05",
    readCount: 2105,
    content: [
      "35岁这年，突然读懂了“上有老下有小”这六个字的重量。父母开始需要定期体检，孩子进入叛逆期，工作上又正值爬坡阶段。",
      "最忙的时候，早上送完孩子去医院陪床，下午赶回公司开项目会，晚上回家辅导作业。累吗？当然累，但看到父母的笑容和孩子的进步，又觉得一切都值。",
      "这或许就是中年人的常态：在责任中学会坚强，在琐碎中寻找幸福。",
    ],
  },
  职场牛马: {
    title: "关于一位牛马的职场",
    time: "2023-12-22",
    readCount: 1842,
    content: [
      "北方人对饺子的感情，是刻在骨子里的。从小到大，无论节日还是生病，母亲总会端出一碗热腾腾的饺子。",
      "工作后离家千里，每次回家，母亲做的第一顿饭一定是饺子。她总说“饺子像元宝，吃了招财”，其实我知道，那是她能想到的、对我最好的祝福。",
      "现在我也学着母亲的样子包饺子，虽然味道总差一点，但总算明白：所谓乡愁，有时就是一碗带着家的味道的饺子。",
    ],
  },
  杂七杂八: {
    title: "关于我的爱好",
    time: "2023-02-14",
    readCount: 2567,
    content: [
      "和先生认识是在大学校园的图书馆，他借走了我正在找的那本书。没想到十年后，我们从同窗变成了家人。",
      "我们一起经历过北漂的合租生活，一起在出租屋里庆祝过第一个升职，也为柴米油盐吵过架。爱情最动人的不是轰轰烈烈，而是平平淡淡的陪伴——他记得我不吃香菜，我知道他熬夜时要喝热茶。",
      "有人说“婚姻是爱情的坟墓”，但对我们而言，婚姻是爱情的另一种开始：从两个人的浪漫，到一个家的温暖。",
    ],
  },
};
// 标签点击事件：显示对应内容
const handleTagClick = (tag: string) => {
  // 点击同一标签则隐藏内容
  if (activeTag.value === tag) {
    activeTag.value = "";
    activeContent.value = null;
    return;
  }
  // 显示对应标签内容
  activeTag.value = tag;
  activeContent.value = tagContentMap[tag]!;
};
// 计算图片高度：页头+图片=屏幕高度
const calculateImageHeight = async () => {
  await nextTick();
  if (headerRef.value) {
    const headerEl = headerRef.value.$el as HTMLElement;
    imageHeight.value = window.innerHeight - headerEl.offsetHeight;
  }
};
// 初始化与窗口监听
onMounted(() => {
  calculateImageHeight();
  window.addEventListener("resize", calculateImageHeight);
});

onUnmounted(() => {
  window.removeEventListener("resize", calculateImageHeight);
});
</script>

<style scoped lang="scss">
.about-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.about-main {
  flex: 1;
  position: relative;
}

.fullscreen-image-container {
  width: 100%;
  overflow: hidden;
  position: relative;
}

.cover-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
/* 内容面板：点击标签后显示在图片上层 */
.content-panel {
  position: absolute;
  bottom: 120px;
  left: 50%;
  transform: translateX(-50%) translateY(30px);
  width: 900px;
  height: 500px;
  padding: 2rem;
  background-color: #f8f4edc0;
  border-radius: 12px;
  opacity: 0;
  transition: all 0.4s ease;
  overflow-y: auto;
  z-index: 2;
  pointer-events: none;
  /* 显示状态：添加动画 */
  &.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
    pointer-events: auto;
  }
}
/* 内容标题 */
.content-title {
  font-size: 1.5rem;
  color: #000035;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #126bae;
  text-align: center;
}
/* 内容元信息（时间+阅读量） */
.content-meta {
  display: flex;
  justify-content: center;
  gap: 2rem;
  font-size: 0.85rem;
  color: #74716b;
  margin-bottom: 1.2rem;
  padding: 0 0.2rem;
}
/* 内容正文 */
.content-body {
  font-size: 1rem;
  color: #000035;
  line-height: 1.8;
}

.content-body p {
  margin-bottom: 1rem;
}
/* 标签 */
.tags-container {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  padding: 2.4rem 2rem;
  z-index: 1;
}
/* 单个标签样式 */
.tag-item {
  padding: 0.4rem 1.2rem;
  background-color: #194771c0;
  color: #f8f4ed;
  border-radius: 20px;
  font-size: 1rem;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #94a3b8;
    color: #f8f4ed;
  }
}
/* 响应式适配（移动端 ≤768px） */
@media (max-width: 768px) {
  .tags-container {
    padding: 1rem 1rem;
    gap: 0.8rem; /* 缩小间距避免换行拥挤 */
  }

  .tag-item {
    padding: 0.6rem 1.2rem;
    font-size: 0.9rem;
  }

  .about-content {
    padding: 2.5rem 1rem;
  }
}
</style>
