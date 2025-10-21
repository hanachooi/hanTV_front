<template>
  <div id="container">
    <div class="content">
      <div id="movie-container">
        <div class="site-banner-placeholder"></div>

        <div class="movie-player-wrapper">
          <video
            ref="videoPlayer"
            class="hls-video-player"
            controls
            autoplay
            playsinline
            muted
            v-once
          ></video>

          <div v-if="!currentVideoId" class="player-overlay">
            {{ loadingStatus }}
          </div>

          <div class="top-ad-banner">
            업계최대 가입충전 50% <br />
            지금 클릭 누누 보증
          </div>
        </div>

        <div class="movie-header">
          <div class="movie-info">
            <h2>
              <template v-if="programTitle !== '로딩 중...'">
                {{ currentEpisodeTitle }} 다시보기
              </template>
              <template v-else>{{ loadingStatus }}</template>
            </h2>
            <div class="info">
              <span>등록된 날짜 2025-10-16 22:26:34</span>
              <span>|</span>
              <span>조회수 1,150</span>
            </div>
          </div>

          <div class="movie-utility">
            <a
              href="#"
              id="good-button"
              @click.prevent="executeGood"
              rel="nofollow"
            >
              <span class="utility-icon">♡</span>
              <span>좋아요 <em>0</em></span>
            </a>
            <a href="#" @click.prevent="executeShare" rel="nofollow">
              <span class="utility-icon">⤳</span>
              <span>공유</span>
            </a>
            <a href="#" @click.prevent="executeReport" rel="nofollow">
              <span class="utility-icon">⚑</span>
              <span>신고</span>
            </a>
            <a href="#" @click.prevent="viewScrap" rel="nofollow">
              <span class="utility-icon">⚹</span>
              <span>스크랩</span>
            </a>
          </div>
        </div>

        <div class="movie-posted">
          <div class="posted">
            <div class="summary">
              <h2>줄거리</h2>
              <span class="tag">#{{ programTitle }}</span>
            </div>
            <div class="overview">
              <p>
                {{ programDetail.description || "줄거리 정보가 없습니다." }}
              </p>
            </div>
          </div>
        </div>

        <div class="comment-section">
          <div class="comment-header">
            <h2>댓글 보기 ({{ comments.length }})</h2>
          </div>

          <div class="comment-form">
            <input
              type="text"
              v-model="newCommentContent"
              placeholder="댓글을 입력해주세요."
              @keyup.enter="submitComment"
            />
            <button @click="submitComment">등록</button>
          </div>

          <ul class="comment-list">
            <li
              v-for="(comment, index) in comments"
              :key="index"
              class="comment-item"
            >
              <span class="comment-username">{{ comment.userName }}</span>
              <p class="comment-content">{{ comment.content }}</p>
            </li>
            <li v-if="comments.length === 0" class="no-comment">
              등록된 댓글이 없습니다.
            </li>
          </ul>
        </div>

        <div class="movie-episode">
          <div class="movie-episode-header">
            <h2>전체회차</h2>
            <div class="movie-search">
              <input
                type="text"
                id="movie-filter"
                class="custom-text-filter"
                placeholder="에피소드를 검색해주세요"
                v-model="episodeKeyword"
              />
            </div>
          </div>

          <ul class="episode-grid-list">
            <li
              v-for="episode in filteredEpisodes"
              :key="episode.episodeId"
              :class="{ active: episode.episodeId === currentEpisodeId }"
              @click="updateEpisodeQuery(episode.episodeId, episode.title)"
            >
              <div class="thumb">
                <a href="javascript:void(0);">
                  <div class="poster-placeholder">NUUNUU</div>
                </a>
              </div>
              <div class="post-episode">
                <h2>
                  <a
                    href="javascript:void(0);"
                    :class="{ active: episode.episodeId === currentEpisodeId }"
                  >
                    {{ episode.title }}
                  </a>
                </h2>
              </div>
            </li>
          </ul>

          <p
            v-if="
              !programDetail.episodes.length &&
              loadingStatus === '데이터 로딩 완료'
            "
            class="no-data-message"
          >
            현재 프로그램에 등록된 에피소드가 없습니다.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import axios from "axios";
import Hls from "hls.js";

const API_BASE_URL = "http://localhost:8080";
const route = useRoute();
const router = useRouter();

const programId = ref(route.params.id);
const currentEpisodeId = ref(
  route.query.epi_id ? Number(route.query.epi_id) : null
);

const programTitle = ref("로딩 중...");
const episodeKeyword = ref("");
const loadingStatus = ref("데이터 로딩 중...");
const videoPlayer = ref(null);
let hls = null;

const programDetail = reactive({
  description: "",
  episodes: [],
});

// 댓글 상태
const comments = ref([]);
const newCommentContent = ref("");
const newCommentUserName = ref("admin");

// 현재 선택된 에피소드
const currentEpisode = computed(
  () =>
    programDetail.episodes.find(
      (ep) => ep.episodeId === currentEpisodeId.value
    ) || null
);

const currentVideoId = computed(() => currentEpisode.value?.videoId || null);
const currentEpisodeTitle = computed(
  () => currentEpisode.value?.title || "에피소드 선택 필요"
);
const currentVideoUrl = computed(() =>
  currentVideoId.value
    ? `${API_BASE_URL}/videos/${currentVideoId.value}/index.m3u8`
    : null
);

// ✅ updateEpisodeQuery 추가
const updateEpisodeQuery = (episodeId, episodeTitle) => {
  currentEpisodeId.value = episodeId;
  router.push({
    path: route.path,
    query: { epi_id: episodeId, epi_title: episodeTitle },
  });
};

// 🎬 영상 로드
const loadHlsVideo = (videoUrl) => {
  if (!videoPlayer.value || !videoUrl) return;

  if (hls) hls.destroy();

  const playSafe = () => {
    videoPlayer.value
      .play()
      .catch(() => console.warn("자동재생 불가 (브라우저 정책)"));
  };

  if (videoPlayer.value.canPlayType("application/vnd.apple.mpegurl")) {
    videoPlayer.value.src = videoUrl;
    playSafe();
  } else if (Hls.isSupported()) {
    hls = new Hls();
    hls.loadSource(videoUrl);
    hls.attachMedia(videoPlayer.value);
    hls.on(Hls.Events.MANIFEST_PARSED, playSafe);
  } else {
    console.error("HLS 재생을 지원하지 않는 브라우저입니다.");
  }
};

// 프로그램 상세 조회
const fetchProgramDetail = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/program/${id}`);
    const data = response.data;

    if (data && data.length) {
      programDetail.description = data[0].description || "";
      programDetail.episodes = data.map((item) => ({
        title: item.title,
        episodeId: item.episodeId,
        videoId: item.videoId,
      }));
      programTitle.value = data[0].title.split(" ")[0] || "제목 없음";

      const latestEpisode = programDetail.episodes.reduce((prev, current) =>
        prev.episodeId > current.episodeId ? prev : current
      );

      if (!currentEpisodeId.value) {
        router.replace({
          path: route.path,
          query: {
            epi_id: latestEpisode.episodeId,
            epi_title: latestEpisode.title,
          },
        });
      }

      loadingStatus.value = "데이터 로딩 완료";
    } else {
      loadingStatus.value = "데이터 없음";
    }
  } catch (error) {
    console.error("프로그램 상세 로딩 실패:", error);
    loadingStatus.value = "로딩 실패";
  }
};

// 댓글 관련
const fetchComments = async (episodeId) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/episode/${episodeId}/comments`
    );
    comments.value = response.data;
  } catch (error) {
    console.error("댓글 불러오기 실패:", error);
    comments.value = [];
  }
};

const submitComment = async () => {
  const content = newCommentContent.value.trim();
  if (!content) return;

  const token = localStorage.getItem("access_token");
  if (!token) return alert("로그인이 필요합니다.");

  try {
    await axios.post(
      `${API_BASE_URL}/episode/${currentEpisodeId.value}/comments`,
      null,
      {
        params: { content },
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    newCommentContent.value = "";
    await fetchComments(currentEpisodeId.value);
  } catch (error) {
    console.error("댓글 등록 실패:", error);
    alert("댓글 등록에 실패했습니다.");
  }
};

const executeGood = async () => {
  if (!currentEpisodeId.value) return alert("에피소드를 먼저 선택해주세요.");

  const token = localStorage.getItem("access_token");
  if (!token) return alert("로그인이 필요합니다.");

  try {
    await axios.post(
      `${API_BASE_URL}/episode/${currentEpisodeId.value}/likes`,
      null, // RequestBody 없음
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert("좋아요가 등록되었습니다.");

  } catch (error) {
    console.error("좋아요 등록 실패:", error);
    alert("좋아요 등록에 실패했습니다.");
  }
};

//////////////////////////////////////////// 수정 해야함 //////////////////////////////////////////
const viewScrap = () => console.log("스크랩 클릭");

const filteredEpisodes = computed(() => {
  const keyword = episodeKeyword.value.toLowerCase().trim();
  return programDetail.episodes
    .filter((e) => e.title.toLowerCase().includes(keyword))
    .sort((a, b) => b.episodeId - a.episodeId);
});

// Watchers
watch(
  () => route.query.epi_id,
  (newEpisodeId) => {
    if (newEpisodeId) currentEpisodeId.value = Number(newEpisodeId);
  },
  { immediate: true }
);

watch(currentEpisodeId, (newId) => {
  if (newId) fetchComments(newId);
});

watch(currentVideoUrl, (newUrl) => {
  if (newUrl) loadHlsVideo(newUrl);
});

onMounted(() => fetchProgramDetail(programId.value));
</script>


<style scoped>
@font-face {
  font-family: "Bold";
  src: url("../assets/NEXONLv1GothicBold.ttf") format("truetype");
  font-weight: 700;
}

#container {
  background-color: #121212;
  min-height: 100vh;
  color: #f0f0f0;
  width: 100%;
  min-width: 1250px;
}

.content {
  padding-top: 0;
}

#movie-container {
  margin: 0;
  padding: 0 200px 200px 200px;
}

.site-banner-placeholder {
  width: 100%;
  height: 10px;
  margin-bottom: 20px;
}

.movie-player-wrapper {
  position: relative;
  width: 100%;
  margin-bottom: 20px;
  padding-top: 56.25%;
  background: #000;
}

.hls-video-player {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #000;
}

.player-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.8);
  color: #fff;
  font-size: 1.2rem;
  z-index: 10;
}

.top-ad-banner {
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 20px;
  text-align: right;
  font-size: 1.5rem;
  font-family: "Bold", sans-serif;
  z-index: 10;
  pointer-events: none;
  line-height: 1.3;
}

.movie-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #333;
  padding-bottom: 15px;
  margin-bottom: 20px;
}

.movie-header h2 {
  font-family: "Bold", sans-serif;
  font-size: 1.5rem;
  color: white;
  margin: 0;
}

.movie-header .info {
  font-size: 0.8rem;
  color: #999;
  margin-top: 5px;
}

.movie-utility {
  display: flex;
  /* ⭐ 수정: 버튼(a 태그) 사이의 간격을 넓힙니다. (스크린샷에 맞춰 30px로 설정) */
  gap: 30px; 
  margin-right: 30px;
}

.movie-utility a {
  /* 아이콘/텍스트를 세로로 배열 */
  display: flex;
  flex-direction: column; 
  align-items: center; /* 가로 중앙 정렬 */
  
  color: #fff;
  text-decoration: none;
  font-size: 0.8rem;
  transition: color 0.2s;
}

/* ⭐ 수정된 아이콘 스타일링: 아이콘 정렬을 방해했던 마진을 제거합니다. ⭐ */
.movie-utility .utility-icon {
  font-size: 1.2rem; /* 아이콘 크기는 유지 */
  margin-bottom: 3px; /* 아이콘과 텍스트 간 간격 유지 */
  margin-right: 0; /* 🚨 중요: 아이콘을 밀어내던 마진을 제거하여 중앙 정렬을 복구 */
  line-height: 1; 
  color: #fff; 
  font-weight: normal;
}

/* 텍스트 스타일링 */
.movie-utility a span {
    display: block; 
    font-size: 0.8rem;
    margin-top: 0;
    color: #f0f0f0;
}

/* ❌ movie-utility a svg { ... } 섹션은 제거합니다 */

.movie-posted {
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 1px solid #333;
}

.movie-posted .summary h2 {
  font-family: "Bold", sans-serif;
  font-size: 1.3rem;
  color: white;
  margin: 0 0 10px 0;
}

.movie-posted .summary .tag {
  color: #999;
  font-size: 0.9rem;
}

.movie-posted .overview p {
  margin-top: 15px;
  line-height: 1.6;
  color: #c9c9c9;
}

.comment-section {
  margin-bottom: 40px;
  padding-bottom: 20px;
  color: white;
  border-bottom: 1px solid #333;
}

.comment-header h2 {
  font-family: "Bold", sans-serif;
  font-size: 1.3rem;
  margin: 0 0 15px 0;
}

.comment-form {
  display: flex;
  margin-bottom: 20px;
  gap: 10px;
}

.comment-form input {
  flex-grow: 1;
  padding: 10px;
  background-color: #333;
  border: 1px solid #444;
  color: #fff;
  border-radius: 4px;
}

.comment-form button {
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s;
}

.comment-form button:hover {
  background-color: #0056b3;
}

.comment-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.comment-item {
  padding: 10px 0;
  border-top: 1px solid #2e2e2e;
}

.comment-item:first-child {
  border-top: none;
}

.comment-username {
  font-weight: bold;
  color: #ffc107;
  margin-right: 10px;
  font-size: 0.9rem;
}

.comment-content {
  margin: 5px 0 0 0;
  line-height: 1.4;
  color: #c9c9c9;
}

.no-comment {
  padding: 15px 0;
  text-align: center;
  color: #777;
}

.movie-episode-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.movie-episode-header h2 {
  font-family: "Bold", sans-serif;
  font-size: 1.3rem;
  color: white;
  margin: 0;
}

.movie-search {
  position: relative;
  display: flex;
  align-items: center;
}

.movie-search input {
  background-color: #333;
  border: 1px solid #444;
  color: #fff;
  padding: 8px 15px;
  border-radius: 4px;
}

.movie-search svg {
  margin-left: -25px;
  z-index: 1;
  color: #999;
  cursor: pointer;
}

.episode-grid-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.episode-grid-list li {
  background: transparent;
  cursor: pointer;
}

.episode-grid-list li.active .poster-placeholder {
  border: 2px solid #fff;
}

.episode-grid-list .thumb {
  position: relative;
  overflow: hidden;
  border-radius: 4px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  padding-top: 56.25%;
  transition: opacity 0.2s;
}
.episode-grid-list .thumb:hover {
  opacity: 0.8;
}

.poster-placeholder {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-family: "Bold", sans-serif;
  font-size: 2rem;
  opacity: 0.7;
  border-radius: 4px;
  border: 2px solid transparent;
}

.episode-grid-list h2 {
  margin: 0;
}

.episode-grid-list a {
  text-decoration: none;
  color: #f0f0f0;
  font-size: 1rem;
  display: block;
  margin-top: 10px;
}

.episode-grid-list a:hover {
  color: #007bff;
}

.no-data-message {
  color: #999;
  padding: 20px 0;
  text-align: center;
}
</style>