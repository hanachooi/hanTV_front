<template>
  <header class="header">
    <div class="header-left">
      <img src="@/assets/unun_logo_wh.png" alt="Logo" class="logo" />
      <nav class="nav-menu">
        <a href="/dashboard" class="nav-link">Company</a>
        <a href="/users" class="nav-link">Admin</a>
        <a href="/settings" class="nav-link">Account</a>
      </nav>
    </div>

    <div class="header-right">
      <button @click="goToLogin" class="auth-button login-button">로그인</button>
      <button @click="goToSignUp" class="auth-button signup-button">회원가입</button>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const LOGIN_ROUTE_NAME = 'Login';
const SIGNUP_ROUTE_NAME = 'SignUp'; // 오타 수정

const goToLogin = () => {
  router.push({ name: LOGIN_ROUTE_NAME });
};

const goToSignUp = () => {
  router.push({ name: SIGNUP_ROUTE_NAME });
};
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  background-color: #222121;
  border-bottom: 1px solid #ddd;
}

.header-left {
  display: flex;
  align-items: center;
}

.nav-menu {
  display: flex;
  gap: 15px;
}

.nav-link {
  color: #5a5a5a;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
}

.nav-link:hover {
  color: rgb(221, 11, 11);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.auth-button {
  /* 이미지에 맞춘 배경, 텍스트 색상 및 외곽선 */
  background-color: #313131; /* 이미지와 유사한 어두운 회색 배경 */
  color: #fff;             /* 흰색 텍스트 */
  
  /* 버튼 형태 */
  padding: 10px 20px;
  border: none; 
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  
  /* 모서리 둥글기 제거 */
  border-radius: 0; 
  
  /* 버튼 간 경계선 추가 (버튼이 붙어 보일 때 구분선 역할) */
  border-left: 1px solid #444; 
  
  transition: background-color 0.2s;
}

/* 첫 번째 버튼의 왼쪽 경계선 제거 (로그인 버튼) */
.header-right .auth-button:first-child {
  border-left: none;
}

.auth-button:hover {
  /* 호버 시 색상 약간 밝게 */
  background-color: #444;
}

.logo {
  width: 80px;
  height: 50px;
  display: block;
  margin-right: 20px;
}
</style>
