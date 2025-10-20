<template>
  <div class="signup-container">
    <div class="signup-box">
      <div class="logo-wrapper">
        <img src="@/assets/unun_logo_wh.png" alt="NUUNUU Logo" class="logo-image" />
      </div>

      <form @submit.prevent="handleSignUp" class="signup-form">
        <input 
          type="text" 
          v-model="signUpForm.userId" 
          placeholder="아이디를 입력해주세요" 
          required 
          class="input-field" 
        />
        
        <input 
          type="password" 
          v-model="signUpForm.password" 
          placeholder="비밀번호를 입력해주세요" 
          required 
          class="input-field" 
        />
        
        <input 
          type="password" 
          v-model="passwordConfirm" 
          placeholder="비밀번호를 다시 입력해주세요" 
          required 
          class="input-field" 
        />
        
        <input 
          type="text" 
          v-model="signUpForm.name" 
          placeholder="닉네임을 입력해주세요" 
          required 
          class="input-field" 
        />
        
        <input 
          type="email" 
          v-model="signUpForm.email" 
          placeholder="이메일을 입력해주세요" 
          required 
          class="input-field" 
        />
        
        <button type="submit" class="signup-button">
          회원가입
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const router = useRouter();

const API_SIGNUP_URL = 'http://localhost:8080/sign-up';

const signUpForm = reactive({
  userId: '',
  email: '',
  name: '', 
  password: '',
  role: 'USER', 
});

const passwordConfirm = ref('');

const handleSignUp = async () => {
  if (signUpForm.password !== passwordConfirm.value) {
    alert('비밀번호가 일치하지 않습니다.');
    return;
  }

  const signUpDTO = {
    userId: signUpForm.userId,
    email: signUpForm.email,
    name: signUpForm.name,
    password: signUpForm.password,
    role: signUpForm.role,
  };

  try {
    await axios.post(API_SIGNUP_URL, signUpDTO);
    alert('회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.');
    router.push({ name: 'Login' });
  } catch (error) {
    const errorMessage = error.response ? error.response.data.message || '알 수 없는 오류가 발생했습니다.' : error.message;
    alert('회원가입 실패: ' + errorMessage);
  }
};
</script>

<style scoped>
.signup-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 80px);
  background-color: #121212; 
  color: #fff;
  font-family: Arial, sans-serif;
}

.signup-box {
  width: 100%;
  max-width: 450px; 
  padding: 40px;
  margin-top: calc(-80px);
  margin-left: calc(-250px);   
}

.logo-wrapper {
  text-align: center;
  margin-bottom: 30px; 
}

.logo-image {
  height: 100px; 
  width: auto;
}

.signup-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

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

.signup-button {
  padding: 15px;
  background-color: #0047b3; 
  border: none;
  border-radius: 4px;
  color: #fff;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 10px;
}

.signup-button:hover {
  background-color: #003a8f;
}
</style>
