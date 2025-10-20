<template>
  <div class="sidebar">
    <ul class="nav">
      <li>
        <a
          href="javascript:void(0)"
          class="nav-link top-level-menu"
          :class="{ 'active-menu': currentMenu === '홈' }"
          @click="selectMenu('홈', null)"
        >
          <img src="@/assets/home-icon.png" alt="홈" class="icon" />
          홈
        </a>
      </li>
      <li>
        <a
          href="javascript:void(0)"
          class="nav-link top-level-menu"
          :class="{ 'active-menu': currentMenu === '전체보기' }"
          @click="selectMenu('전체보기', null)"
        >
          <img src="@/assets/all-icon.png" alt="전체보기" class="icon" />
          전체보기
        </a>
      </li>
      <li>
        <a
          href="javascript:void(0)"
          class="nav-link top-level-menu"
          :class="{ 'active-menu': currentMenu === '인기영상' }"
          @click="selectMenu('인기영상', null)"
        >
          <img src="@/assets/star-icon.png" alt="인기영상" class="icon" />
          인기영상
        </a>
      </li>
    </ul>

    <div class="menu-group">
      <div class="menu-header">
        <img src="@/assets/movie-icon.png" alt="영화 아이콘" class="header-icon" />
        영화
      </div>
      <ul class="nav submenu-group">
        <li>
          <a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '한국영화' }" @click="selectMenu('한국영화', '한국영화')">한국영화</a>
        </li>
        <li>
          <a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '해외영화' }" @click="selectMenu('해외영화', '해외영화')">해외영화</a>
        </li>
        <li>
          <a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '극장판_애니메이션' }" @click="selectMenu('극장판_애니메이션', '극장판_애니메이션')">애니메이션</a>
        </li>
      </ul>
    </div>

    <div class="menu-group">
      <div class="menu-header">
        <img src="@/assets/tv-icon.png" alt="방송프로그램 아이콘" class="header-icon" />
        방송프로그램
      </div>
      <ul class="nav submenu-group">
        <li><a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '드라마' }" @click="selectMenu('드라마', '드라마')">드라마</a></li>
        <li><a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '해외드라마' }" @click="selectMenu('해외드라마', '해외드라마')">해외드라마</a></li>
        <li><a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '예능프로그램' }" @click="selectMenu('예능프로그램', '예능프로그램')">예능프로그램</a></li>
        <li><a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '다큐_시사' }" @click="selectMenu('다큐_시사', '다큐_시사')">다큐/시사</a></li>
        <li><a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '애니메이션' }" @click="selectMenu('애니메이션', '애니메이션')">애니메이션</a></li>
      </ul>
    </div>

    <div class="menu-group">
      <div class="menu-header">
        <img src="@/assets/past-icon.png" alt="추억의 저장소 아이콘" class="header-icon" />
        추억의 저장소
      </div>
      <ul class="nav submenu-group">
        <li><a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '추억의_드라마' }" @click="selectMenu('추억의_드라마', '추억의_드라마')">추억의 드라마</a></li>
        <li><a href="javascript:void(0)" class="nav-link submenu" :class="{ 'active-menu': currentMenu === '추억의_예능' }" @click="selectMenu('추억의_예능', '추억의_예능')">추억의 예능</a></li>
      </ul>
    </div>
  </div>
</template>


<script setup>

import { useProgramStore } from '@/stores/programStore';
import { ref, onMounted } from 'vue'; 
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia'; 

const store = useProgramStore();
const router = useRouter();

const { currentCategoryName } = storeToRefs(store);
const currentMenu = ref('전체보기');
onMounted(() => {
    currentMenu.value = currentCategoryName.value;
});

const HOME_ROUTE_NAME = 'Home';

const selectMenu = (menuName, subCategory) => {
    currentMenu.value = menuName;

    let finalSubCategory = subCategory;
    let finalDisplayName = menuName;

    if (menuName === '홈') {
        finalSubCategory = null;
        finalDisplayName = '전체보기'; 
    } else if (menuName === '전체보기' || menuName === '인기영상') {
        finalSubCategory = null;
    }

    store.changeCategory(finalSubCategory, finalDisplayName);

    if (router.currentRoute.value.name !== HOME_ROUTE_NAME) {
        router.push({ name: HOME_ROUTE_NAME });
    }
}
</script>

<style scoped>
@font-face {
  font-family: 'Bold';
  src: url('../assets/NEXONLv1GothicBold.ttf') format('truetype'); 
  font-weight: 700;
}

.sidebar {
  width: 250px;
  background-color: #1e1e1e; 
  color: #c9c9c9;
  height: calc(100vh-80px);
  display: flex;
  flex-direction: column;
  padding-top: 20px;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.5);
}

.nav {
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column; 
}

.nav-link {
  display: flex;
  align-items: center;
  flex-direction: row; 
  padding: 10px 20px;
  color: inherit;
  text-decoration: none;
  font-size: 15px;
  transition: background-color 0.2s;
}

.top-level-menu {
  padding: 10px 20px; 
  font-size: 16px; 
  font-family: 'Bold', sans-serif;
  color: #ffffff; 
}

.nav-link:hover {
  background-color: #2a2a2a;
}

.active-menu {
  background-color: #2a2a2a;
  color: #ffffff;
}

.icon {
  width: 20px;
  height: 20px;
  margin-right: 15px; 
  margin-bottom: 0; 
}


.menu-group {
  margin-top: 15px;
}

.nav:first-of-type + .menu-group {
    border-top: 1px solid #333;
}

.menu-header {
  font-family: 'Bold', sans-serif;
  font-size: 14px;
  color: lightgray;
  padding: 15px 20px 5px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.header-icon {
    width: 16px;
    height: 16px;
}
.submenu-group {
  gap: 5px; 
}

.submenu {
  padding-left: 55px;
  font-size: 14px;
  color: #c9c9c9;
}
</style>