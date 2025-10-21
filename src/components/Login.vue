<template>
  <div class="login-container">
    <div class="login-box">
      <div class="logo-wrapper">
        <img src="@/assets/unun_logo_wh.png" alt="NUUNUU Logo" class="logo-image" />
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <input 
          type="text" 
          v-model="loginForm.userId" 
          placeholder="아이디" 
          required 
          class="input-field" 
        />
        
        <input 
          type="password" 
          v-model="loginForm.password" 
          placeholder="비밀번호" 
          required 
          class="input-field" 
        />
        
        <div class="options">
          <label class="checkbox-container">
            <input type="checkbox" v-model="loginForm.autoLogin" />
            <span class="checkbox-text">자동로그인</span>
          </label>
          <a @click.prevent="goToSignUp" href="javascript:void(0)" class="signup-link">회원가입</a>
        </div>
        
        <button type="submit" class="login-button">
          로그인
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { parseJwt } from '@/utils/auth'; // ✅ 유틸에서 JWT 파싱 가져오기

const router = useRouter();
const API_LOGIN_URL = 'http://localhost:8080/login';

const loginForm = reactive({
  userId: '',
  password: '',
  autoLogin: false,
});

const goToSignUp = () => {
  router.push({ name: 'SignUp' }); 
};

const handleLogin = async () => {
  try {
    const params = new URLSearchParams();
    params.append('userId', loginForm.userId);
    params.append('password', loginForm.password);

    const response = await axios.post(API_LOGIN_URL, params.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });

    const tokenWithBearer = response.headers.authorization || response.data.token;
    if (!tokenWithBearer) throw new Error('토큰이 응답에 없습니다.');

    const token = tokenWithBearer.replace(/^Bearer\s+/i, '');

    const payload = parseJwt(token);
    console.log('JWT Payload:', payload);

    localStorage.setItem('access_token', token);
    localStorage.setItem('user_role', payload?.role || '');
    localStorage.setItem('user_id', loginForm.userId);
    console.log(payload?.role)

    if (loginForm.autoLogin) {
      localStorage.setItem('auto_login', 'true');
    }

    alert('로그인 성공!');
    router.push({ name: 'Home' });

  } catch (error) {
    console.error('로그인 실패:', error.response ? error.response.data : error.message);
    alert('로그인 실패! 아이디와 비밀번호를 확인해주세요.');
  }
};
</script>


<style scoped>
/* 전체 컨테이너 및 배경 */
.login-container {
  display: flex;
  justify-content: center; /* 수평 중앙 정렬 */
  align-items: center;    /* 수직 중앙 정렬 */
  
  /* 💡 수정: App.vue의 main 태그 높이를 100%로 상속받아 사용 */
  min-height: calc(100vh - 80px);
  
  background-color: #121212; 
  color: #fff;
  font-family: Arial, sans-serif;
  
  /* App.vue의 main 태그에서 이미 배경색을 지정했으므로 중복 지정은 제거 가능하지만, 안전을 위해 유지 */
}

/* 로그인 상자 (컨테이너) */
.login-box {
  width: 100%;
  max-width: 400px;
  padding: 20px;
  margin-top: calc(-80px);      /* -40px */
  margin-left: calc(-250px);
  /* text-align: center; 는 제거되어야 합니다. */
}

/* 로고 이미지 컨테이너: 이미지 자체를 중앙에 정렬 */
.logo-wrapper {
  text-align: center; /* 래퍼 내부의 인라인 요소(이미지) 중앙 정렬 */
  margin-bottom: 50px; 
}

/* 로고 이미지 스타일 */
.logo-image {
  height: 100px; 
  width: auto;
  /* 이미지 필터는 원본 이미지에 맞춰 유지 */
}

/* 폼 */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 입력 필드 */
.input-field {
  padding: 15px;
  background-color: #333;
  border: none;
  border-radius: 4px;
  color: #fff;
  font-size: 1rem;
}

.input-field::placeholder {
  color: #aaa;
}

/* 옵션 및 회원가입 링크 컨테이너 */
.options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #ccc;
  margin-bottom: 10px;
}

/* 자동로그인 체크박스 */
.checkbox-container {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.checkbox-container input[type="checkbox"] {
  width: 16px;
  height: 16px;
  margin-right: 5px;
  background-color: #333;
  border: 1px solid #555;
  appearance: none;
}

.checkbox-container input[type="checkbox"]:checked {
  background-color: #dd1717;
}

/* 회원가입 링크 */
.signup-link {
  color: #ccc;
  text-decoration: none;
  transition: color 0.2s;
}

.signup-link:hover {
  color: #fff;
}

/* 로그인 버튼 */
.login-button {
  padding: 15px;
  background-color: #0047b3;
  border: none;
  border-radius: 4px;
  color: #fff;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s;
}

.login-button:hover {
  background-color: #003a8f;
}
</style>