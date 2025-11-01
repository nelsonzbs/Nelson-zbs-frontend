import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/home/index.vue";
import Article from "@/views/article/index.vue";
import Photo from "@/views/photo/index.vue";
import Archive from "@/views/archive/index.vue";
import About from "@/views/about/index.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { name: "home", path: "/", component: Home, meta: { title: "首页" } },
    {
      name: "article",
      path: "/article",
      component: Article,
      meta: { title: "文章" },
    },
    {
      name: "photo",
      path: "/photo",
      component: Photo,
      meta: { title: "随拍" },
    },
    {
      name: "archive",
      path: "/archive",
      component: Archive,
      meta: { title: "归档" },
    },
    {
      name: "about",
      path: "/about",
      component: About,
      meta: { title: "关于" },
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  document.title = (to.meta.title as string) || "柠心阁博客";
});

export default router;
