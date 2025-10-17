<template>
  <div id="app">
    <!-- Header -->
    <header>
      <HeaderBar/>
    </header>

    <div class="layout">
      <!-- Sidebar -->
      <aside>
        <SideBar/>
      </aside>

      <!-- Main Content Area -->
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

</script>

<style scoped>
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

/* --- App 기본 설정 유지 --- */
#app {
  font-family: "Regular", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

/* --- Fixed Header (헤더 고정) --- */
header {
  font-family: "Bold", sans-serif;
  
  /* Fixed Position 적용 */
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px; /* 헤더 높이 가정 */
  z-index: 1000;
  background-color: #333; /* 배경색 설정 */
}

/* --- Layout Wrapper (Header 아래 영역) --- */
.layout {
  display: flex;
  
  /* Fixed Header 높이만큼 아래로 내림 */
  padding-top: 80px; 
  min-height: 100vh;
}

/* --- Fixed Sidebar (사이드바 고정) --- */
aside {
  font-family: "Light", sans-serif;
  
  /* Fixed Position 적용 */
  position: fixed;
  top: 80px; /* Header 아래에서 시작 */
  left: 0;
  width: 250px; /* 사이드바 너비 가정 */
  height: calc(100vh - 60px); /* 화면 높이 - Header 높이 */
  z-index: 900;
  background-color: #222; /* 배경색 설정 */
  overflow-y: auto; /* 내용이 길면 스크롤 가능 */
}

/* --- Main Content (고정 요소 공간 확보 및 스크롤) --- */
main {
  font-family: "Regular", sans-serif;
  flex: 1; /* 남은 공간 모두 차지 */
  
  /* Fixed aside 너비만큼 여백 확보 */
  margin-left: 250px; 
  
  /* 뷰포트 높이에 맞추기 위해 높이와 너비 명시 */
  min-height: calc(100vh - 80px); /* 화면 높이 - Header 높이 */
  width: calc(100% - 250px); /* Fixed Aside 너비를 뺀 나머지 너비 */
  
  /* 메인 콘텐츠는 스크롤이 필요할 수 있습니다. */
  overflow-y: auto; 
}
</style>