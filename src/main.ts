import { createApp } from "vue";
import router from "./router";
import { createPinia } from "pinia";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import "@/assets/styles/global.scss";
import "font-awesome/css/font-awesome.min.css";
import ScrollTop from "@/components/common/ScrollTop/index.vue";
import App from "./App.vue";

const app = createApp(App);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}
const pinia = createPinia();

app.use(router);
app.use(pinia);
app.use(ElementPlus);
app.component("ScrollTop", ScrollTop);
app.mount("#app");
