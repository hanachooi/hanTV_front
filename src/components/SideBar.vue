<template>
  <div class="sidebar">
    <ul class="nav">
      <li>
        <a class="nav-link top-level-menu" href="/">
          <img src="@/assets/home-icon.png" alt="홈" class="icon" />
          홈
        </a>
      </li>
      <li>
        <a class="nav-link top-level-menu active-menu" href="/">
          <img src="@/assets/all-icon.png" alt="전체보기" class="icon" />
          전체보기
        </a>
      </li>
      <li>
        <a class="nav-link top-level-menu star-menu" href="/popular">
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
        <li><a class="nav-link submenu" href="/movie/korea">한국영화</a></li>
        <li><a class="nav-link submenu" href="/movie/foreign">해외영화</a></li>
        <li><a class="nav-link submenu" href="/movie/animation">[극장판] 애니메이션</a></li>
      </ul>
    </div>

    <div class="menu-group">
      <div class="menu-header">
        <img src="@/assets/tv-icon.png" alt="방송프로그램 아이콘" class="header-icon" />
        방송프로그램
      </div>
      <ul class="nav submenu-group">
        <li><a class="nav-link submenu" href="/tv/drama">드라마</a></li>
        <li><a class="nav-link submenu" href="/tv/foreign-drama">해외드라마</a></li>
        <li><a class="nav-link submenu" href="/tv/entertainment">예능프로그램</a></li>
        <li><a class="nav-link submenu" href="/tv/documentary">다큐/시사</a></li>
        <li><a class="nav-link submenu" href="/tv/animation">애니메이션</a></li>
      </ul>
    </div>

    <div class="menu-group">
      <div class="menu-header">
        <img src="@/assets/past-icon.png" alt="추억의 저장소 아이콘" class="header-icon" />
        추억의 저장소
      </div>
      <ul class="nav submenu-group">
        <li><a class="nav-link submenu" href="/archive/drama">추억의 드라마</a></li>
        <li><a class="nav-link submenu" href="/archive/entertainment">추억의 예능</a></li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
/* 폰트 정의: 기존 사용자의 Bold 폰트 정의를 유지합니다. */
@font-face {
  font-family: 'Bold';
  /* 실제 경로에 맞게 수정하세요 */
  src: url('../assets/NEXONLv1GothicBold.ttf') format('truetype'); 
  font-weight: 700;
}

.sidebar {
  /* 배경색 및 기본 설정 */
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
  /* 목록 항목들을 세로로 정렬 */
  display: flex;
  flex-direction: column; 
}

/* 일반 링크 및 서브 메뉴 링크 스타일 (기본 가로 정렬) */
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

/* --- 상위 레벨 메뉴 스타일 (홈, 전체보기, 인기영상) --- */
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
  /* 상위 메뉴 아이콘 필터 제거 유지 */
  margin-right: 15px; 
  margin-bottom: 0; 
}


/* --- 메뉴 헤더 (구분선) 스타일: 큰 카테고리 --- */
.menu-group {
  margin-top: 15px;
}

/* 상위 메뉴와 구분되도록 경계선 추가 */
.nav:first-of-type + .menu-group {
    border-top: 1px solid #333;
}

.menu-header {
  font-family: 'Bold', sans-serif;
  font-size: 14px;
  color: lightgray; /* 헤더 텍스트 색상 (회색) */
  padding: 15px 20px 5px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* **새로운 스타일**: 메뉴 헤더에 삽입된 img 아이콘 스타일 */
.header-icon {
    width: 16px;
    height: 16px;
    /* 필터 제거 유지 */
}

/* **제거**: 기존의 ::before 가상 요소 관련 스타일은 이제 필요 없습니다. */
/* .menu-header::before { ... } */
/* .movie-icon::before { ... } */
/* .tv-icon::before { ... } */
/* .archive-icon::before { ... } */

/* --- 서브 메뉴 들여쓰기: 작은 카테고리 --- */
.submenu-group {
  gap: 5px; 
}

.submenu {
  padding-left: 55px; /* 이미지와 유사하게 들여쓰기 */
  font-size: 14px;
  color: #c9c9c9; /* 서브 메뉴 텍스트 색상 */
}
</style>