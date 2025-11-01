<template>
  <el-row class="footer-upper" :gutter="30">
    <el-col :xs="24" :md="8" class="upper-col">
      <div class="statistic-container statistic-col">
        <el-statistic
          class="stat-item"
          title="总访问量"
          :value="totalVisits"
          :precision="0"
        >
        </el-statistic>
        <el-statistic
          class="stat-item"
          title="今日访问"
          :value="todayVisits"
          :precision="0"
        >
        </el-statistic>
      </div>
    </el-col>
    <el-col :xs="24" :md="8" class="upper-col">
      <div class="platform-container">
        <a
          v-for="(platform, index) in platformList"
          :key="index"
          :href="platform.link"
          target="_blank"
          rel="noopener noreferrer"
          class="platform-link"
          :title="platform.name"
        >
          <img
            :src="platform.imgUrl"
            :alt="platform.name"
            class="platform-img"
          />
        </a>
      </div>
    </el-col>
    <el-col :xs="24" :md="8" class="upper-col">
      <div class="contact-container contact-col">
        <div class="contact-list">
          <div class="contact-item">
            <i class="fa fa-wechat"></i> nelson_zbs
          </div>
          <div class="contact-item"><i class="fa fa-qq"></i> 1611588688</div>
          <div class="contact-item">
            <i class="fa fa-envelope"></i> zhangbaisong@88.com
          </div>
        </div>
        <div class="qrcode-box">
          <img
            src="@/assets/images/qrcode/nelson.png"
            alt="个人微信二维码"
            class="qrcode-img"
            title="扫码添加微信"
          />
        </div>
      </div>
    </el-col>
  </el-row>
  <div class="footer-lower">
    <div class="copyright">
      © {{ startYear }}-{{ currentYear }} 「柠心阁博客」 | 辽ICP备88888888号 |
      网站已运营：{{ calculateOperationDays() }} 天
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const totalVisits = ref(428560);
const todayVisits = ref(1892);

const platformList = ref([
  {
    name: "小红书",
    imgUrl: "src/assets/images/platforms/xhs.png",
    link: "https://www.xiaohongshu.com/",
  },
  {
    name: "百家号",
    imgUrl: "src/assets/images/platforms/bjh.png",
    link: "https://baijiahao.baidu.com/",
  },
  {
    name: "博客",
    imgUrl: "src/assets/images/platforms/blog.png",
    link: "/",
  },
  {
    name: "CSDN",
    imgUrl: "src/assets/images/platforms/csdn.png",
    link: "https://blog.csdn.net/",
  },
  {
    name: "Github",
    imgUrl: "src/assets/images/platforms/github.png",
    link: "https://github.com/",
  },
]);

const startYear = 2025;
const currentYear = ref(new Date().getFullYear());
const launchDate = new Date(2025, 9, 1);

const calculateOperationDays = () => {
  const today = new Date();
  const timeDiff = today.getTime() - launchDate.getTime();
  return Math.floor(timeDiff / (1000 * 60 * 60 * 24));
};
</script>
