import { createRouter, createWebHistory } from "vue-router";
import { createNavigation } from "@certainbore/vue-router-app";
import HomePage from "./views/HomePage.vue";
import CatalogPage from "./views/CatalogPage.vue";
import ProductPage from "./views/ProductPage.vue";
import ActivityPage from "./views/ActivityPage.vue";
import DetailPage from "./views/DetailPage.vue";
import LabPage from "./views/LabPage.vue";
import LoginPage from "./views/LoginPage.vue";
import { record } from "./state";
import type { NavigationMode } from "@certainbore/vue-router-app";

const storedMode = localStorage.getItem("stack-demo-mode");

const mode: NavigationMode =
  storedMode === "web" || storedMode === "auto" ? storedMode : "native";

const storedLimit = Number(localStorage.getItem("stack-demo-limit") ?? 50);

const limit =
  Number.isInteger(storedLimit) && storedLimit > 0 ? storedLimit : 50;

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomePage,
      meta: { navigation: { type: "parent" } },
    },
    {
      path: "/catalog",
      name: "catalog",
      component: CatalogPage,
      meta: { navigation: { type: "parent" } },
    },
    {
      path: "/products/:id",
      name: "product",
      component: ProductPage,
      meta: {
        navigation: {
          type: "child",
          parent: "catalog",
          instanceParams: ["id"],
          props: ["id"],
        },
      },
    },
    {
      path: "/product",
      name: "product-query",
      component: ProductPage,
      meta: {
        navigation: {
          type: "child",
          parent: "catalog",
          instanceQuery: ["id"],
          props: ["id"],
        },
      },
    },
    {
      path: "/activity",
      name: "activity",
      component: ActivityPage,
      meta: { navigation: { type: "parent" } },
    },
    {
      path: "/activity/:id",
      name: "activity-detail",
      component: DetailPage,
      meta: {
        navigation: { type: "child", parent: "activity", props: ["id"] },
      },
    },
    {
      path: "/lab",
      name: "lab",
      component: LabPage,
      meta: { navigation: { type: "parent" } },
    },
    {
      path: "/login",
      name: "login",
      component: LoginPage,
      meta: { standalone: true },
    },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
});

export const navigation = createNavigation(router, {
  mode,
  root: { name: "home" },
  maxCachedViews: limit,
});

router.afterEach((to, _from, failure) => {
  if (!failure) record("Ruta", to.fullPath);
});
