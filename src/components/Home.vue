<template>
  <div id="container">
    <div class="sec-policy-1">
      <div class="inner">
        <a href="https://info.nooo7.tv" target="_blank" class="sec-1">
          접속 차단에 관한 새로운 주소 대피관련 안내
          <svg
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            role="img"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            data-icon="ic:outline-keyboard-arrow-right"
            class="iconify iconify--ic"
          >
            <path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6z"></path>
          </svg>
        </a>
      </div>
    </div>
    <div class="sec-policy-2">
      <div class="inner">
        <a href="javascript:void(0);" class="sec-1">
          2023.12.14 공식 도메인 주소가 변경되었습니다 - nooo7.tv 참고 바랍니다.
        </a>
      </div>
    </div>

    <div class="content">
      <div class="content-banner">
      </div>

      <div class="player">
        <div class="noonoo-info">
          <div class="site-info">
            <div class="logo">
              <img src="@/assets/unun_logo_bk.png" alt="사이트 로고" />
            </div>
          </div>
        </div>
      </div>

      <div id="movie-container">
        <div class="movie-header">
           <div class="subject">
            <h2>{{ currentCategoryName }}</h2>
          </div>
          <div class="category">
            <div class="multi-nw-dropdown">
              <div class="multi-select-point">
                <span class="multi-nw-select-name">필터 선택</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="img"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-icon="ic:sharp-keyboard-arrow-down"
                  class="iconify iconify--ic"
                >
                  <path fill="currentColor" d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6l-6-6z"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <ul class="movie-list">
           <li v-for="item in programs" :key="item.id">
            <a :href="item.link" class="thumb">
              <div class="poster">
                <img :src="item.posterUrl" :title="item.title" alt="포스터" />
              </div>
            </a>
            <div class="title">
              <a :href="item.link"><strong>{{ item.title }}</strong></a>
            </div>
            <div v-if="item.star !== undefined" class="star">
              <span>평점</span><strong>{{ item.star }}</strong>
            </div>
          </li>
        </ul>

        <div class="paging">
          <nav class="pg_wrap">
            <span class="pg">
              <span class="pg_label sound_only">페이지 이동</span>
              
              <a v-if="pagination.currentPage > 0" @click.prevent="goToPage(0)" class="pg_page pg_start">맨처음</a>
              <a v-if="pagination.currentPage > 0" @click.prevent="goToPage(pagination.currentPage - 1)" class="pg_page pg_prev">이전</a>
              
              <template v-for="page in pageNumbers" :key="page">
                <strong v-if="page === pagination.currentPage" class="pg_current">{{ page + 1 }}</strong>
                <a 
                  v-else 
                  @click.prevent="goToPage(page)" 
                  class="pg_page"
                >
                  {{ page + 1 }}
                </a>
              </template>

              <a v-if="pagination.currentPage < pagination.totalPages - 1" @click.prevent="goToPage(pagination.currentPage + 1)" class="pg_page pg_next">다음</a>
              <a v-if="pagination.currentPage < pagination.totalPages - 1" @click.prevent="goToPage(pagination.totalPages - 1)" class="pg_page pg_end">맨끝</a>
            </span>
          </nav>
        </div>
      </div> </div> <div id="footer">
      <div class="notice-content">
        <div class="inner">
        </div>
      </div>
      <div class="footer-content">
        <div class="link-list">
          <a href="#" class="liner"><span>사이트 소개</span></a>
          <a href="#" class="liner"><span>이용약관</span></a>
          <a href="#" class="liner"><span>개인정보 취급방침</span></a>
          <a href="#" class="liner"><span>고객센터</span></a>
          <a href="#" rel="modal:open nofollow" class="liner"><span>자료요청</span></a>
          <a href="/?device=mobile" class="liner" rel="nofollow"><span>모바일 버전</span></a>
          <a href="#" class="liner" rel="nofollow"><span>저작권 보호센터</span></a>
        </div>
        <div class="copyright">
          <p>누누티비 서비스는 해외에 설립된 무료 스트리밍 서비스입니다 자료요청은 언제나 환영하며 요청 페이지에서 접수 가능합니다.</p>
          <p>회사명 : Marti Estudio 사업장 주소 : Caballero 1376, Asunción, Paraguay 연락처 : +595 985 493322</p>
          <p>광고문의 : @zkkgood</p>
          <p>Copyright © 누누티비 All right reserved.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, computed } from 'vue';
import axios from 'axios';

// API 기본 URL
const API_BASE_URL = 'http://localhost:8080';

// 상태 관리
const programs = ref([]);
const pagination = reactive({
  totalElements: 0,
  totalPages: 1,
  currentPage: 0,
  size: 30,
});
const currentSubCategory = ref(null); // 현재 선택된 SubCategory 값 (백엔드 enum 이름 그대로)
const currentCategoryName = ref('전체보기'); // 화면에 표시되는 이름

// 작품 목록 불러오기
const fetchPrograms = async (page = 0, subCategory = null) => {
  try {
    const params = {
      page: page,
      size: pagination.size,
    };

    if (subCategory) {
      params.subCategory = subCategory; // enum 값 그대로 전달
    }

    const response = await axios.get(`${API_BASE_URL}/programs`, { params });
    const data = response.data;

    programs.value = data.content.map(item => ({
      id: item.id,
      title: item.title,
      posterUrl: `${API_BASE_URL}/thumbnail/${item.id}`,
      link: `/program/${item.id}`,
      star: undefined,
    }));

    pagination.totalElements = data.totalElements;
    pagination.totalPages = data.totalPages;
    pagination.currentPage = data.number;
    pagination.size = data.size;
  } catch (error) {
    console.error('작품 목록 로딩 중 오류:', error);
  }
};

// 페이지 번호 계산
const pageNumbers = computed(() => {
  const start = Math.max(0, pagination.currentPage - 4);
  const end = Math.min(pagination.totalPages - 1, pagination.currentPage + 4);
  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);
  return pages;
});

// 페이지 이동
const goToPage = (page) => {
  if (page >= 0 && page < pagination.totalPages) {
    fetchPrograms(page, currentSubCategory.value);
  }
};

// 카테고리 변경 함수
const changeCategory = (subCategory, displayName) => {
  currentSubCategory.value = subCategory;
  currentCategoryName.value = displayName;
  fetchPrograms(0, subCategory);
};

// 컴포넌트 마운트 시 기본 전체보기 로드
onMounted(() => {
  fetchPrograms();
});

// 전역 이벤트 버스 or props로 연결 가능
// 여기서는 예시로 window 이벤트로 연결
window.changeSubCategory = changeCategory;
</script>

<style scoped>
/* 폰트 정의: 기존 사용자의 Bold 폰트 정의를 유지합니다. */
@font-face {
    font-family: 'Bold';
    /* 실제 경로에 맞게 수정하세요 */
    src: url('../assets/NEXONLv1GothicBold.ttf') format('truetype'); 
    font-weight: 700;
}

/* --- 전체 컨테이너 (#container) --- */
#container {
    background-color: #121212; 
    min-height: 100vh;
    color: #f0f0f0; 
    
    flex-grow: 1; 
    width: 100%; 
    max-width: none;
    margin: 0;
    
    /* 고정 폭 최소 너비 설정 유지 */
    min-width: 1250px; 
}

/* --- 내부 콘텐츠 (푸터/공지) 중앙 정렬을 위한 설정 --- */
.inner {
    max-width: 1200px; /* 공지사항과 푸터는 중앙 정렬된 너비 유지 */
    margin: 0 auto;
    padding: 0 20px; 
}

/* --- 공지사항/정책 섹션 (스타일 유지) --- */
.sec-policy-1 {
    background-color: #333; 
}
.sec-policy-2 {
    background-color: #222; 
}
.sec-policy-1 .sec-1,
.sec-policy-2 .sec-1 {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px 0;
    color: #f0f0f0;
    text-decoration: none;
    font-size: 0.9rem;
}
.sec-policy-1 svg {
    margin-left: 5px;
}

/* --- 플레이어/로고 섹션 --- */
.player {
    background-color: #1e1e1e;
    padding: 10px 0;
    margin-bottom: 20px;
}
.player .noonoo-info .site-info {
    max-width: none;
    margin: 0;
    padding: 0 10%; 
}

/* 🎯 로고 이미지 크기 조정 */
.logo img {
    height: 15px; 
    width: auto;
    display: block;
}

/* --- 영화 컨테이너 및 헤더 (#movie-container) --- */
#movie-container {
    max-width: none; 
    margin: 0;      
    padding: 0 10% 50px; 
}

.movie-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    border-bottom: 2px solid #333;
    padding-bottom: 10px;
}

.movie-header .subject h2 {
    font-family: 'Bold', sans-serif;
    font-size: 2rem;
    color: #ffffff;
    margin: 0;
}

/* --- 드롭다운/필터 (Placeholder 스타일) --- */
.multi-nw-dropdown {
    position: relative;
}
.multi-nw-select-name {
    color: #c9c9c9;
    font-size: 0.9rem;
}

/* --- 프로그램 리스트 (그리드) --- */
.movie-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    
    /* 🎯 수정 1: auto-fit 대신 auto-fill 사용 및 minmax로 최소 너비 보장 */
    /* 컨테이너에 들어갈 수 있는 만큼 열을 만들되, 최소 220px 너비를 가진 열을 생성합니다. */
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    
    /* 🎯 수정 2: 아이템들이 왼쪽부터 차례로 정렬되도록 변경 */
    /* justify-content: space-between; ⬅️ 이 줄을 삭제하거나 주석 처리합니다. */
    /* grid-template-columns의 1fr이 남은 공간을 채우므로, 이 속성은 필요 없습니다. */
    
    /* 🎯 수정 3: 원하는 간격 20px 유지 */
    gap: 30px 20px; 
}

.movie-list li {
    text-align: left;
}

.movie-list li .thumb {
    display: block;
    overflow: hidden;
    border-radius: 4px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
    position: relative;
    padding-top: 145%; /* 포스터 세로 비율 유지 */
}

.movie-list li .poster {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.movie-list li .poster img {
    width: 100%;
    height: 100%; 
    object-fit: cover; 
    display: block;
    transition: transform 0.3s;
}
.movie-list li .poster img:hover {
    transform: scale(1.05);
}

.movie-list li .title a {
    color: #f0f0f0;
    text-decoration: none;
    font-size: 1.1rem;
    overflow: hidden;
    display: block;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-weight: 500; 
}
.movie-list li .star {
    margin-top: 5px;
    font-size: 0.9rem;
    color: #999;
}
.movie-list li .star strong {
    color: #ffc107; 
    margin-left: 5px;
}

/* --- 페이지네이션 (최종 수정) --- */
.paging {
    text-align: center;
    margin-top: 50px;
}

.pg_wrap {
    display: inline-block;
}

.pg {
    display: flex;
    justify-content: center;
    align-items: center;
}

/* 🎯 수정: "페이지 이동" 텍스트를 시각적으로 숨김 (스크린 리더 전용) */
.pg_label.sound_only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
}

.pg a, .pg strong {
    /* 공통 스타일: 버튼 크기 및 폰트 */
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-width: 30px; 
    height: 30px;
    /* 🎯 수정: 버튼 간격을 1px로 줄여 버튼들이 붙어 보이도록 함 */
    margin: 0 1px; 
    padding: 0 8px; 
    border: none; 
    text-decoration: none;
    color: #fff;
    border-radius: 4px; /* 개별 버튼의 둥근 모서리 유지 */
    font-size: 0.9rem;
    font-family: 'Regular', sans-serif; /* 숫자 버튼은 굵은 글씨 제거 */
    transition: background-color 0.1s, color 0.1s;
    cursor: pointer;
}

/* 1. 기본 페이지 버튼 스타일 (2, 3, 5-10번) */
.pg_page {
    background-color: #3c3c3c; /* 어두운 회색 배경 */
    color: #fff;
    font-family: 'Bold', sans-serif; /* 숫자 버튼은 이미지처럼 굵게 유지 */
}

/* 2. 현재 활성 페이지 (1번) */
.pg_current {
    background-color: #007bff; /* 파란색 배경 */
    color: #fff;
    font-family: 'Bold', sans-serif;
}

/* 3. 이미지 속 '4번'처럼 보이는 스타일 (제거) */
/* 이 스타일은 제거하고 4번 버튼은 .pg_page의 기본 스타일을 따릅니다. */

/* 4. '다음', '맨끝' 버튼 스타일 (흰색 배경) */
.pg_page.pg_next,
.pg_page.pg_end,
.pg_page.pg_start,
.pg_page.pg_prev {
    background-color: #f0f0f0;
    color: #000;
    padding: 0 10px;
    /* 🎯 수정: '다음', '맨끝' 버튼의 폰트는 이미지처럼 굵은 글씨 제거 */
    font-family: 'Regular', sans-serif; 
}

/* 5. 호버 효과 */
.pg a:hover {
    background-color: #555;
    color: #fff;
}
/* 🎯 이미지 속 4번처럼 흰색 배경을 원하시면, 호버 효과를 다음과 같이 변경하세요. */
/* .pg_page:not(.pg_next):not(.pg_end):hover { 
    background-color: #f0f0f0; 
    color: #000;
} */

.pg_current:hover {
    background-color: #007bff; 
}

/* 6. 비활성화된 버튼 */
.pg_page.disabled {
    opacity: 0.5;
    cursor: default;
}
/* --- 푸터 --- */
#footer {
    background-color: #1e1e1e;
    color: #999;
    padding: 30px 0;
    margin-top: 50px;
    font-size: 0.9rem;
}

.footer-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.link-list {
    margin-bottom: 20px;
}
.link-list a {
    color: #999;
    text-decoration: none;
    margin-right: 15px;
    transition: color 0.2s;
}
.link-list a:hover {
    color: #f0f0f0;
}

.copyright p {
    font-size: 0.8rem;
    margin: 5px 0;
    line-height: 1.5;
}
</style>