import { createApp } from "vue";
import { NativeRouterOutlet } from "@certainbore/vue-router-app";
import { router, navigation } from "./router";
import App from "./App.vue";
import "./style.css";

createApp(App)
  .use(router)
  .use(navigation)
  .component("NativeRouterOutlet", NativeRouterOutlet)
  .mount("#app");
