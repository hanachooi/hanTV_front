<template>
  <header class="header">
    <div class="header-left">
      <img src="@/assets/unun_logo_wh.png" alt="Logo" class="logo" />

      <!-- 로그인 후 admin이면 nav-menu 노출 -->
      <nav v-if="isLoggedIn && userRole === 'ROLE_ADMIN'" class="nav-menu">
        <a href="#" @click.prevent="openCreateProgramModal" class="nav-link">Program</a>
        <a href="#" @click.prevent="openUploadVideoModal" class="nav-link">Video</a>
        <a href="/settings" class="nav-link">Account</a>
      </nav>

      <!-- 프로그램/비디오 모달 -->
      <CreateProgramModal
        :isOpen="isCreateProgramModalOpen"
        @close="closeCreateProgramModal"
      />
      <UploadVideoModal
        :isOpen="isUploadVideoModalOpen"
        @close="closeUploadVideoModal"
      />
    </div>

    <div class="header-right">
      <!-- 로그인 안된 경우 -->
      <template v-if="!isLoggedIn">
        <button @click="goToLogin" class="auth-button login-button">로그인</button>
        <button @click="goToSignUp" class="auth-button signup-button">회원가입</button>
      </template>

      <!-- 로그인 된 경우 -->
      <template v-else>
        <span :style="{ color: 'white', fontSize: '16px', fontWeight: 'bold', marginRight: '20px' }">{{ userId }}님 환영합니다!</span>
        <button @click="logout" class="logout-button">로그아웃</button>
      </template>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import CreateProgramModal from '@/components/CreateProgramModal.vue'
import UploadVideoModal from '@/components/UploadVideoModal.vue'

const router = useRouter()

const LOGIN_ROUTE_NAME = 'Login'
const SIGNUP_ROUTE_NAME = 'SignUp'

// 로그인/회원가입 이동
const goToLogin = () => router.push({ name: LOGIN_ROUTE_NAME })
const goToSignUp = () => router.push({ name: SIGNUP_ROUTE_NAME })

const isCreateProgramModalOpen = ref(false)
const openCreateProgramModal = () => (isCreateProgramModalOpen.value = true)
const closeCreateProgramModal = () => (isCreateProgramModalOpen.value = false)

const isUploadVideoModalOpen = ref(false)
const openUploadVideoModal = () => (isUploadVideoModalOpen.value = true)
const closeUploadVideoModal = () => (isUploadVideoModalOpen.value = false)

const isLoggedIn = ref(false)
const userRole = ref('')
const userId = ref('')

const logout = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('user_role')
  localStorage.removeItem('user_id')
  localStorage.removeItem('auto_login')

  isLoggedIn.value = false
  userRole.value = ''
  userId.value = ''

  router.push({ name: 'Home' })
}

// 로컬스토리지에서 로그인 정보 확인
onMounted(() => {
  const token = localStorage.getItem('access_token')
  const role = localStorage.getItem('user_role')
  const id = localStorage.getItem('user_id')

  if (token) {
    isLoggedIn.value = true
    userRole.value = role
    userId.value = id
  }
})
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

.logout-button {
  background: none;
  border: none;
  color: white;
  font-size: 14px;
  cursor: pointer;
  font-weight: 500;
  padding: 0; /* 글씨만 보이도록 패딩 제거 */
}

.logout-button:hover {
  text-decoration: underline; /* 호버 시 밑줄 */
}
</style>
