import { createRouter, createWebHistory } from "vue-router";
import MessageDemo from "../views/MessageDemo.vue";

const routes = [
  {
    path: "/",
    redirect: "/message-demo"
  },
  {
    path: "/message-demo",
    name: "MessageDemo",
    component: MessageDemo
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
