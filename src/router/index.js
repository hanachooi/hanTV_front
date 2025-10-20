import { createRouter, createWebHistory } from 'vue-router'
import {checkUserRole} from "@/utils/auth";
import Home from '@/components/Home.vue';
import ProgramDetail from '@/components/ProgramDetail.vue';

const routes = [
    {
        path: '/',
        name: 'home',
        component: Home
    },
    {
    path: '/program/:id',
    name: 'ProgramDetail',
    component: ProgramDetail,
    props: true, 
  },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    linkActiveClass: "active",
});

// 페이지 접근 전 접근권한 확인
router.beforeEach((to, from, next) => {
    if (to.meta.requiredRoles) {
        const hasAccess = checkUserRole(to.meta.requiredRoles);
        console.log(hasAccess);
        if (hasAccess) {
            next();
        } else {
            alert('접근 권한이 없습니다.');
            next({ name: 'Home' });
        }
    } else {
        next();
    }
});
export default router;