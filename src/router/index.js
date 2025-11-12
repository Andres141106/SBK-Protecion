import { createRouter, createWebHistory } from "vue-router";
import { isAuth } from "@/services/auth";
import HomeView from "../views/HomeView.vue";
import LoginView from "../views/LoginView.vue";
import DashboardView from "../views/DashboardView.vue";
import ProductView from "../views/ProductView.vue";
import ProductDetailView from "../views/ProductDetailView.vue";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/login", name: "login", component: LoginView },
  {
    path: "/dashboard",
    component: DashboardView,
    children: [
      { path: "productos", name: "productos", component: ProductView },
      {
        path: "productos/:id",
        name: "producto_detalle",
        component: ProductDetailView,
        props: true,
      },
    ],
  },
];

const router = createRouter({ history: createWebHistory(), routes });

// 🔒 Guardia global
router.beforeEach((to, from, next) => {
  const publicNames = new Set(["home", "login"]);
  const isPublic = publicNames.has(to.name);
  const authed = isAuth();
  if (!isPublic && !authed) {
    // redirige y guarda a dónde quería ir
    return next({ name: "login", query: { redirect: to.fullPath } });
  }
  next();
});

export default router;
