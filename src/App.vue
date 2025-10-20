<template>
  <div id="app">
    <header v-if="showHeaderSidebar">
      <HeaderBar/>
    </header>

    <div class="layout">
      <aside v-if="showHeaderSidebar">
        <SideBar/>
      </aside>

      <main>
        <router-view/>
      </main>
    </div>
  </div>
</template>

<script setup>
import HeaderBar from "@/components/HeaderBar.vue";
import SideBar from "@/components/SideBar.vue";
import { useRoute } from "vue-router";
import { computed } from "vue";

const route = useRoute();

const showHeaderSidebar = computed(() => {
  return !['Login', 'SignUp'].includes(route.name); // 👈 'SignUp'으로 되어 있음
});

// 이 컴포넌트에는 추가적인 스크립트 로직이 필요하지 않습니다.
</script>

<style scoped>
/* 폰트 정의는 그대로 유지합니다 */
@font-face {
  font-family: "Bold";
  src: url("assets/NEXONLv1GothicBold.ttf") format("truetype");
  font-weight: 700;
}
@font-face {
  font-family: "Light";
  src: url("assets/NEXONLv1GothicLight.ttf") format("truetype");
  font-weight: 300;
}
@font-face {
  font-family: "Regular";
  src: url("assets/NEXONLv1GothicRegular.ttf") format("truetype");
  font-weight: 400;
}

/* --- App 기본 설정 --- */
#app {
  font-family: "Regular", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /* text-align: center; (제거: 콘텐츠는 왼쪽 정렬이 일반적) */
  /* color: #2c3e50; (제거: dark theme이므로) */
  background-color: #121212; /* 페이지 전체 배경색 */
  min-width: 1250px; /* 최소 너비 유지 */
}

/* --- Fixed Header --- */
header {
  font-family: "Bold", sans-serif;
  
  /* Fixed Position 적용 */
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px; /* 🚨 헤더 높이 통일 */
  z-index: 1000;
  background-color: #222121; /* HeaderBar 컴포넌트의 배경색과 일치하도록 조정 */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

/* --- Layout Wrapper (Header 아래 영역) --- */
.layout {
  display: flex;
  
  /* Fixed Header 높이만큼 아래로 내림 */
  padding-top: 80px; 
  min-height: 100vh;
}

/* --- Fixed Sidebar --- */
aside {
  font-family: "Light", sans-serif;
  
  /* Fixed Position 적용 */
  position: fixed;
  /* 🚨 top: 80px로 변경하여 헤더 아래에서 시작하도록 통일 */
  top: 80px; 
  left: 0;
  width: 250px; /* 사이드바 너비 유지 */
  /* 🚨 height: calc(100vh - 80px)로 변경하여 헤더 높이에 맞춤 */
  height: calc(100vh - 80px); 
  z-index: 900;
  background-color: #1e1e1e; /* SidebarComponent의 배경색과 일치하도록 조정 */
  overflow-y: auto; 
}

/* --- Main Content (고정 요소 공간 확보 및 스크롤) --- */
main {
  font-family: "Regular", sans-serif;
  flex: 1; 
  
  /* Fixed aside 너비만큼 여백 확보 (메인 콘텐츠가 aside 옆에서 시작) */
  margin-left: 250px; 
  
  /* 높이는 뷰포트 높이와 상관없이 콘텐츠 길이에 따라 늘어나도록 min-height만 사용 */
  min-height: calc(100vh - 80px); 
  /* width는 flex: 1; 이 처리하므로 제거 (너비 명시는 스크롤바 문제를 유발할 수 있음) */
  
  /* 메인 콘텐츠의 배경색 */
  background-color: #121212; 
  /* router-view가 내용을 채우므로 별도 overflow-y: auto는 main에서 제거 */
}
</style>