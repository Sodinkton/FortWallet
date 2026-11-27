import { createWebHistory, createRouter } from "vue-router";

import HomePage from "./pages/HomePage.vue";
import DepositsPage from "./pages/DepositsPage.vue";
import Settings from "./pages/SettingsPage.vue";
import ProfilePage from "./pages/ProfilePage.vue";
import NotFoundPage from "./pages/NotFoundPage.vue";

const routes = [
    {
        path: "/",
        component: HomePage
    },
    {
        path: "/deposits",
        component: DepositsPage
    },
    {
        path: "/settings",
        component: Settings
    },
    {
        path: "/profile",
        component: ProfilePage
    },
    {
        path: '/:pathMatch(.*)*',
        component: NotFoundPage
    }
];

export const router = createRouter({
    history: createWebHistory(),
    routes
});