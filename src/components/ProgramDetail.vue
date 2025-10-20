<template>
  <div id="container">
    <div class="content">
      <div id="movie-container">
        <div class="movie-header">
          <div class="subject">
            <h2>{{ programTitle }}</h2>
            <p v-if="programDetail.description" class="description">{{ programDetail.description }}</p>
          </div>
        </div>

        <div v-if="programDetail.episodes.length" class="episode-list-wrapper">
          <h3>전체 회차 (총 {{ programDetail.episodes.length }}개)</h3>
          <ul class="episode-detail-list">
            <li v-for="episode in programDetail.episodes" :key="episode.episodeId">
              <router-link :to="`/program/${programId}/episode/${episode.episodeId}`">
                <strong>{{ episode.title }}</strong> (Video ID: {{ episode.videoId }})
              </router-link>
            </li>
          </ul>
        </div>

        <div v-else class="no-data">
          <p>프로그램 정보 또는 에피소드가 없습니다.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';
const route = useRoute();
const programId = ref(null);

// 프로그램 제목은 에피소드 제목 중 첫 번째 항목 기준으로 사용 가능
const programTitle = ref('로딩 중...');

const programDetail = reactive({
  description: '',
  episodes: [], // title, episodeId, videoId만
});

const fetchProgramDetail = async (id) => {
  if (!id) return;

  try {
    const response = await axios.get(`${API_BASE_URL}/program/${id}`);
    console.log('프로그램 상세 정보 응답', response);
    const data = response.data;

    if (data && data.length) {
      // 첫 번째 항목의 description만 프로그램 설명으로 사용
      programDetail.description = data[0].description || '';

      // episodes 리스트 구성
      programDetail.episodes = data.map(item => ({
        title: item.title,
        episodeId: item.episodeId,
        videoId: item.videoId
      }));

      // 프로그램 제목은 첫 번째 에피소드 제목에서 추출 (원하면 다른 방법으로도 가능)
      programTitle.value = data[0].title.split(' ')[0] || '제목 없음';
    } else {
      programTitle.value = '프로그램을 찾을 수 없습니다';
    }
  } catch (error) {
    console.error('프로그램 상세 정보 로딩 중 오류:', error);
    programTitle.value = '데이터 로딩 오류';
  }
};

onMounted(() => {
  programId.value = route.params.id;
  fetchProgramDetail(programId.value);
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
  width: 100%;
  min-width: 1250px;
}

.inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.sec-policy-1 { background-color: #333; }
.sec-policy-2 { background-color: #222; }
.sec-policy-1 .sec-1, .sec-policy-2 .sec-1 {}

.player {
  background-color: #1e1e1e;
  padding: 10px 0;
  margin-bottom: 20px;
}
.player .noonoo-info .site-info {
  padding: 0 10%;
}
.logo img { height: 15px; width: auto; display: block; }

#movie-container {
  margin: 0;
  padding: 0 10% 50px 10%;
}

.movie-header {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  margin-bottom: 30px;
  border-bottom: 2px solid #333;
  padding-bottom: 10px;
}

.movie-header .subject h2 {
  font-family: 'Bold', sans-serif;
  font-size: 2rem;
  color: #fff;
  margin: 0 0 10px 0;
}
.movie-header .subject .description {
  font-size: 1rem;
  color: #c9c9c9;
  margin: 0;
}

.episode-list-wrapper {
  margin-top: 30px;
}
.episode-list-wrapper h3 {
  font-family: 'Bold', sans-serif;
  color: #fff;
  margin-bottom: 15px;
}
.episode-detail-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.episode-detail-list li {
  padding: 10px 0;
  border-bottom: 1px solid #333;
}
.episode-detail-list li a {
  color: #f0f0f0;
  text-decoration: none;
  font-size: 1.1rem;
  display: block;
}
.episode-detail-list li a:hover {
  color: #007bff;
}

#footer {
  background-color: #1e1e1e;
  color: #999;
  padding: 30px 0;
  margin-top: 50px;
  font-size: 0.9rem;
}
</style>
