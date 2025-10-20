<template>
  <div id="container">
    <div class="sec-policy-1">
      <div class="inner">
        <a href="https://info.nooo7.tv" target="_blank" class="sec-1">
          안내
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
          주소 변경 안내
        </a>
      </div>
    </div>

    <div class="content">
      <div class="content-banner"></div>

      <div class="player">
        <div class="noonoo-info">
          <div class="site-info">
            <div class="logo">
              <img src="@/assets/unun_logo_bk.png" alt="logo" />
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
                <span class="multi-nw-select-name">Filter</span>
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
                <img :src="item.posterUrl" :title="item.title" alt="poster" />
              </div>
            </a>
            <div class="title">
              <a :href="item.link"><strong>{{ item.title }}</strong></a>
            </div>
            <div v-if="item.star !== undefined" class="star">
              <span>Rating</span><strong>{{ item.star }}</strong>
            </div>
          </li>
        </ul>

        <div class="paging">
          <nav class="pg_wrap">
            <span class="pg">
              <span class="pg_label sound_only">Page</span>
              
              <a v-if="pagination.currentPage > 0" @click.prevent="goToPage(0)" class="pg_page pg_start">First</a>
              <a v-if="pagination.currentPage > 0" @click.prevent="goToPage(pagination.currentPage - 1)" class="pg_page pg_prev">Prev</a>
              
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

              <a v-if="pagination.currentPage < pagination.totalPages - 1" @click.prevent="goToPage(pagination.currentPage + 1)" class="pg_page pg_next">Next</a>
              <a v-if="pagination.currentPage < pagination.totalPages - 1" @click.prevent="goToPage(pagination.totalPages - 1)" class="pg_page pg_end">Last</a>
            </span>
          </nav>
        </div>
      </div>
    </div>

    <div id="footer">
      <div class="notice-content">
        <div class="inner"></div>
      </div>
      <div class="footer-content">
        <div class="link-list">
          <a href="#" class="liner"><span>About</span></a>
          <a href="#" class="liner"><span>Terms</span></a>
          <a href="#" class="liner"><span>Privacy</span></a>
          <a href="#" class="liner"><span>Support</span></a>
          <a href="#" rel="modal:open nofollow" class="liner"><span>Request</span></a>
          <a href="/?device=mobile" class="liner" rel="nofollow"><span>Mobile</span></a>
          <a href="#" class="liner" rel="nofollow"><span>Copyright</span></a>
        </div>
        <div class="copyright">
          <p>Service info. Requests accepted via request page.</p>
          <p>Company: Marti Estudio Address: Caballero 1376, Asunción, Paraguay Contact: +595 985 493322</p>
          <p>Ads contact: @zkkgood</p>
          <p>Copyright © All rights reserved.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, computed, watch } from 'vue';
import axios from 'axios';
import { useProgramStore } from '@/stores/programStore';

const API_BASE_URL = 'http://localhost:8080';
const store = useProgramStore();

const programs = ref([]);
const pagination = reactive({
  totalElements: 0,
  totalPages: 1,
  currentPage: 0,
  size: 30,
});

const currentSubCategory = computed(() => store.currentSubCategory);
const currentCategoryName = computed(() => store.currentCategoryName);

const fetchPrograms = async (page = 0) => {
  try {
    const params = { page: page, size: pagination.size };
    if (currentSubCategory.value) params.subCategory = currentSubCategory.value;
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
    console.error('Error loading programs:', error);
  }
};

const pageNumbers = computed(() => {
  const start = Math.max(0, pagination.currentPage - 4);
  const end = Math.min(pagination.totalPages - 1, pagination.currentPage + 4);
  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);
  return pages;
});

const goToPage = (page) => {
  if (page >= 0 && page < pagination.totalPages) fetchPrograms(page);
};

onMounted(() => { fetchPrograms(0); });

watch(currentSubCategory, (newFilter, oldFilter) => {
    if (newFilter !== oldFilter) {
        console.log(`카테고리 변경 감지: ${oldFilter} -> ${newFilter}. 0페이지 재로드.`);
        fetchPrograms(0);
    }
});
</script>


<style scoped>
@font-face {
    font-family: 'Bold';
    src: url('../assets/NEXONLv1GothicBold.ttf') format('truetype'); 
    font-weight: 700;
}

#container {
    background-color: #121212; 
    min-height: 100vh;
    color: #f0f0f0; 
    
    flex-grow: 1; 
    width: 100%; 
    max-width: none;
    margin: 0;
    
    min-width: 1250px; 
}

.inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px; 
}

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

.logo img {
    height: 15px; 
    width: auto;
    display: block;
}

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

.multi-nw-dropdown {
    position: relative;
}
.multi-nw-select-name {
    color: #c9c9c9;
    font-size: 0.9rem;
}

.movie-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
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
    padding-top: 145%;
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
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-width: 30px; 
    height: 30px;
    margin: 0 1px; 
    padding: 0 8px; 
    border: none; 
    text-decoration: none;
    color: #fff;
    border-radius: 4px;
    font-size: 0.9rem;
    font-family: 'Regular', sans-serif; 
    transition: background-color 0.1s, color 0.1s;
    cursor: pointer;
}

.pg_page {
    background-color: #3c3c3c;
    color: #fff;
    font-family: 'Bold', sans-serif;
}

.pg_current {
    background-color: #007bff;
    color: #fff;
    font-family: 'Bold', sans-serif;
}

.pg_page.pg_next,
.pg_page.pg_end,
.pg_page.pg_start,
.pg_page.pg_prev {
    background-color: #f0f0f0;
    color: #000;
    padding: 0 10px;
    font-family: 'Regular', sans-serif; 
}

.pg a:hover {
    background-color: #555;
    color: #fff;
}

.pg_current:hover {
    background-color: #007bff; 
}

.pg_page.disabled {
    opacity: 0.5;
    cursor: default;
}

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