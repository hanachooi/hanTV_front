import { createRouter, createWebHistory } from 'vue-router';
import { checkUserRole } from "@/utils/auth";
import Home from '@/components/Home.vue';
import ProgramDetail from '@/components/ProgramDetail.vue';
import SignUp from '@/components/SignUp.vue';
import Login from '@/components/Login.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/program/:id',
    name: 'ProgramDetail',
    component: ProgramDetail,
    props: true,
  },
  {
    path: '/sign-up',
    name: 'SignUp', // 오타 수정
    component: SignUp,
    props: true,
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    props: true,
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  linkActiveClass: "active",
});

// 페이지 접근 전 접근권한 확인
router.beforeEach((to, from, next) => {
  // 접근 권한이 필요한 경우 체크
  if (to.meta.requiredRoles) {
    const hasAccess = checkUserRole(to.meta.requiredRoles);
    if (hasAccess) {
      next();
    } else {
      alert('Access denied.');
      next({ name: 'Home' });
    }
  } else {
    next();
  }
});

export default router;
