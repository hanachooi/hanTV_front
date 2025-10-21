<template>
  <div id="container">
    <div class="likes-container">
      <h1 class="page-title">좋아요 누른 목록</h1>

      <div v-if="loading" class="loading-status">데이터를 불러오는 중입니다...</div>
      <div v-else-if="error" class="loading-status error-message">
        목록을 불러오는 데 실패했습니다. 로그인을 확인해주세요.
      </div>
      <div v-else-if="likesList.length === 0" class="no-data-message">
        좋아요를 누른 에피소드가 아직 없습니다.
      </div>

      <div class="header-titles" v-else>
        <div class="info-title">프로그램 ID</div>
        <div class="price-title">에피소드 제목</div>
        <div class="shipping-title">이동</div>
      </div>

      <div v-for="item in likesList" :key="item.likesId" class="cart-item-wrapper">
        <div class="cart-item">
          
          <div class="item-info">
            <div class="thumbnail-wrapper">
              <img 
                :src="getThumbnailUrl(item.programId)" 
                alt="프로그램 썸네일" 
                class="item-thumbnail" 
                @error="handleImageError"
              />
            </div>
            
            <div class="item-details">
              <div class="item-name">Program ID: {{ item.programId }}</div>
              </div>
          </div>

          <div class="item-price">
            <span class="episode-title">{{ item.episodeTitle }}</span>
          </div>

          <div class="item-shipping">
            <button @click="goToDetail(item.programId, item.episodeId)" class="detail-button">
              이동하기
            </button>
            </div>
        </div>
      </div>
      
      <div class="cart-summary-footer">
          <div class="summary-box">
              <span class="summary-label">총 프로그램 개수</span>
              <span class="summary-value">{{ likesList.length }}개</span>
          </div>
          <div class="summary-action-buttons">
              <button class="continue-shopping-btn">계속 시청하기</button>
              <button @click="goToHome" class="purchase-btn">전체 프로그램 보기</button>
          </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';
const router = useRouter();

const likesList = ref([]);
const loading = ref(true);
const error = ref(false);

const getThumbnailUrl = (programId) => {
    return `${API_BASE_URL}/thumbnail/${programId}`;
};

const handleImageError = (event) => {
    // 다크 모드에 맞는 플레이스홀더로 대체 (이미지 대신 텍스트)
    event.target.style.display = 'none';
    const fallbackDiv = document.createElement('div');
    fallbackDiv.className = 'thumbnail-fallback';
    fallbackDiv.textContent = 'NO IMAGE';
    event.target.parentNode.appendChild(fallbackDiv);
};


// 좋아요 목록을 불러오는 함수 (이전 로직과 동일)
const fetchLikesList = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
        loading.value = false;
        error.value = true;
        return;
    }

    try {
        const response = await axios.get(`${API_BASE_URL}/likes`, {
            headers: { 
                Authorization: `Bearer ${token}` 
            }
        });
        likesList.value = response.data;
    } catch (err) {
        console.error("좋아요 목록 로딩 실패:", err);
        error.value = true;
    } finally {
        loading.value = false;
    }
};

// ProgramDetail 페이지로 이동하는 함수
const goToDetail = (programId, episodeId) => {
    router.push({
        name: 'ProgramDetail', 
        params: { id: programId },
        query: { epi_id: episodeId }
    });
};

const goToHome = () => {
    router.push({ name: 'Home' });
};

onMounted(() => {
    fetchLikesList();
});
</script>

<style scoped>
/* 베이스 스타일 */
@font-face {
  font-family: "Bold";
  src: url("../assets/NEXONLv1GothicBold.ttf") format("truetype");
  font-weight: 700;
}

#container {
  /* 다크 모드 배경색 복원 */
  background-color: #121212; 
  min-height: 100vh;
  color: #f0f0f0; /* 밝은 텍스트 */
  width: 100%;
  min-width: 1250px;
  padding: 50px 80px 50px 300px; 
  box-sizing: border-box;
}

.likes-container {
  width: 100%;
  max-width: 900px;
  margin: 0;
  /* 콘텐츠 배경색을 다크 모드에 맞게 조정 */
  background-color: #222; 
  padding: 40px 30px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
}

.page-title {
  font-family: "Bold", sans-serif;
  font-size: 2rem;
  color: #f0f0f0;
  margin-bottom: 25px;
  padding-left: 10px;
}

/* ------------------- 헤더 타이틀 ------------------- */
.header-titles {
  display: flex;
  font-size: 0.95rem;
  font-weight: 600;
  color: #aaa;
  border-bottom: 1px solid #444; /* 다크 모드 구분선 */
  padding-bottom: 15px;
  margin-bottom: 20px;
}

.info-title { width: 45%; padding-left: 120px; } 
.price-title { width: 35%; text-align: center; }
.shipping-title { width: 20%; text-align: center; }

/* ------------------- 아이템 목록 ------------------- */
.cart-item-wrapper {
    border-bottom: 1px solid #333; /* 다크 모드 행 구분선 */
}

.cart-item {
  display: flex;
  align-items: flex-start;
  padding: 20px 0;
}

.item-info {
  display: flex;
  width: 45%;
  padding-right: 20px;
}

.thumbnail-wrapper {
  width: 100px;
  height: 60px; /* 썸네일 크기 조정 */
  margin-right: 20px;
  border: 1px solid #444;
  border-radius: 4px;
  overflow: hidden;
  flex-shrink: 0;
}

.item-thumbnail {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 이미지 로딩 실패 시 대체 스타일 */
.thumbnail-fallback {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #333;
    color: #888;
    font-size: 0.8rem;
}

.item-details {
  display: flex;
  flex-direction: column;
  justify-content: center; /* ⭐ 정렬 수정: 세로 중앙 정렬 */
}

.item-name {
  font-size: 1rem;
  font-weight: 600;
  color: #f0f0f0;
  margin-bottom: 5px;
}

.item-delivery-date {
  font-size: 0.8rem;
  color: #888;
}

/* 2. 에피소드 제목 (가격 위치) */
.item-price {
  width: 35%;
  /* ⭐ 정렬 수정: 세로 중앙 정렬 및 텍스트 정렬 */
  display: flex;
  align-items: center;
  justify-content: center; 
  text-align: center;
}

.episode-title {
    font-size: 1rem;
    color: #f0f0f0;
    font-weight: 500;
}

/* 3. 이동하기 버튼 (배송비 위치) */
.item-shipping {
  width: 20%;
  text-align: center;
  /* ⭐ 정렬 수정: 세로 중앙 정렬 및 텍스트 정렬 */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.detail-button {
  padding: 8px 18px;
  background-color: #A93226; /* 파란색 유지 */
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background-color 0.2s;
}

.detail-button:hover {
  background-color: #0056b3;
}


/* ------------------- 총계 및 하단 버튼 ------------------- */
.cart-summary-footer {
    padding: 30px 0 0;
}

.summary-box {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    border-top: 1px solid #444; /* 구분선 */
    padding-top: 20px;
    margin-bottom: 30px;
    font-size: 1.1rem;
}

.summary-label {
    color: #aaa;
    margin-right: 20px;
}

.summary-value {
    color: #f0f0f0;
    font-family: "Bold", sans-serif;
    font-size: 1.2rem;
}

.summary-action-buttons {
    display: flex;
    justify-content: center;
    gap: 15px;
}

.continue-shopping-btn, .purchase-btn {
    padding: 12px 30px;
    font-size: 1rem;
    border-radius: 4px;
    cursor: pointer;
    font-family: "Bold", sans-serif;
}

.continue-shopping-btn {
    /* 계속 시청하기 (흰색 배경에 파란 테두리) */
    background: #222; 
    color: #A93226;
    border: 1px solid #A93226;
}

.purchase-btn {
    /* ⭐ 수정: 전체 프로그램 보기 버튼을 이쁜 빨강으로 변경 ⭐ */
    background: #A93226; /* 밝고 이쁜 빨강 */
    color: white;
    border: none;
}

.purchase-btn:hover {
    background: #A93226;
}
</style>