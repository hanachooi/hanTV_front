<template>
  <div id="container">
    <div class="content">
      <div id="movie-container">
        
        <div class="site-banner-placeholder">
            </div>

        <div class="movie-player-wrapper">
          <video ref="videoPlayer" class="hls-video-player movie-frame" controls autoplay></video>
          <div v-if="!currentVideoId" class="player-overlay">
            {{ loadingStatus }}
          </div>
          <div class="top-ad-banner">업계최대 가입충전 50% <br/> 지금 클릭 누누 보증</div>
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
            <a href="#" id="good-button" @click.prevent="executeGood" rel="nofollow">
              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="m12.1 18.55l-.1.1l-.11-.1C7.14 14.24 4 11.39 4 8.5C4 6.5 5.5 5 7.5 5c1.54 0 3.04 1 3.57 2.36h1.86C13.46 6 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5c0 2.89-3.14 5.74-7.9 10.05M16.5 3c-1.74 0-3.41.81-4.5 2.08C10.91 3.81 9.24 3 7.5 3C4.42 3 2 5.41 2 8.5c0 3.77 3.4 6.86 8.55 11.53L12 21.35l1.45-1.32C18.6 15.36 22 12.27 22 8.5C22 5.41 19.58 3 16.5 3"/></svg>
              <span>좋아요<em>0</em></span>
            </a>
            <a href="#" rel="modal:open nofollow"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M17 22q-1.25 0-2.125-.875T14 19q0-.15.075-.7L7.05 14.2q-.4.375-.925.588T5 15q-1.25 0-2.125-.875T2 12t.875-2.125T5 9q.6 0 1.125.213t.925.587l7.025-4.1q-.05-.175-.062-.337T14 5q0-1.25.875-2.125T17 2t2.125.875T20 5t-.875 2.125T17 8q-.6 0-1.125-.213T14.95 7.2l-7.025 4.1q.05.175.063.338T8 12t-.012.363t-.063.337l7.025 4.1q.4-.375.925-.587T17 16q1.25 0 2.125.875T20 19t-.875 2.125T17 22m0-2q.425 0 .713-.287T18 19t-.288-.712T17 18t-.712.288T16 19t.288.713T17 20M5 13q.425 0 .713-.288T6 12t-.288-.712T5 11t-.712.288T4 12t.288.713T5 13m12-7q.425 0 .713-.288T18 5t-.288-.712T17 4t-.712.288T16 5t.288.713T17 6m0-1"/></svg><span>공유</span></a>
            <a href="#" rel="modal:open nofollow"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M5 20v-2h1.6l1.975-6.575q.2-.65.738-1.037T10.5 10h3q.65 0 1.188.388t.737 1.037L17.4 18H19v2zm6-12V3h2v5zm5.95 2.475L15.525 9.05l3.55-3.525l1.4 1.4zM18 15v-2h5v2zM7.05 10.475l-3.525-3.55l1.4-1.4l3.55 3.525zM1 15v-2h5v2z"/></svg><span>신고</span></a>
            <a href="javascript:void(0);" @click.prevent="viewScrap" rel="nofollow"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M5 21V3h14v18l-7-3zm2-3.05l5-2.15l5 2.15V5H7zM7 5h10z"/></svg><span>스크랩</span></a>
          </div>
        </div>

        <div class="movie-posted">
          <div class="posted">
            <div class="summary">
              <h2>줄거리</h2>
              <span class="tag">#{{ programTitle }}</span>
            </div>
            <div class="overview">
              <p>{{ programDetail.description || '줄거리 정보가 없습니다.' }}</p>
            </div>
          </div>
        </div>
        
        <div class="comment-section">
            <div class="comment-header">
                <h2>댓글 보기 ({{ comments.length }})</h2>
            </div>

            <div class="comment-form">
                <input type="text" v-model="newCommentContent" placeholder="댓글을 입력해주세요." @keyup.enter="submitComment">
                <button @click="submitComment">등록</button>
            </div>

            <ul class="comment-list">
                <li v-for="(comment, index) in comments" :key="index" class="comment-item">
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
            <h2>전체회차 </h2>
            <div class="movie-search">
              <input type="text" id="movie-filter" class="custom-text-filter" placeholder="에피소드를 검색해주세요" v-model="episodeKeyword">
              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="m19.6 21l-6.3-6.3q-.75.6-1.725.95T9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l6.3 6.3zM9.5 14q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"/></svg>
            </div>
          </div>
          
          <ul class="episode-grid-list">
            <li 
              v-for="episode in filteredEpisodes" 
              :key="episode.episodeId"
              :class="{ 'active': episode.episodeId === currentEpisodeId }"
              @click="updateEpisodeQuery(episode.episodeId, episode.title)" 
            >
              <div class="thumb">
                <a href="javascript:void(0);">
                  <div class="poster-placeholder">NUUNUU</div>
                </a>
              </div>
              <div class="post-episode">
                <h2>
                  <a href="javascript:void(0);" :class="{ 'active': episode.episodeId === currentEpisodeId }">
                    {{ episode.title }}
                  </a>
                </h2>
              </div>
            </li>
          </ul>
           <p v-if="!programDetail.episodes.length && loadingStatus === '데이터 로딩 완료'" class="no-data-message">
              현재 프로그램에 등록된 에피소드가 없습니다.
            </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router'; 
import axios from 'axios';
import Hls from 'hls.js'; 

const API_BASE_URL = "http://localhost:8080";
const route = useRoute();
const router = useRouter(); 

const programId = ref(route.params.id);
const currentEpisodeId = ref(route.query.epi_id ? Number(route.query.epi_id) : null); 

const programTitle = ref("로딩 중...");
const episodeKeyword = ref("");
const loadingStatus = ref("데이터 로딩 중...");

const programDetail = reactive({
    description: "",
    episodes: [], 
});

// --- 댓글 상태 추가 ---
const comments = ref([]);
const newCommentContent = ref('');
const newCommentUserName = ref('admin');

const videoPlayer = ref(null);
let hls = null;

// --- Computed Properties ---

const currentEpisode = computed(() => {
    return (
        programDetail.episodes.find(
            (ep) => ep.episodeId === currentEpisodeId.value
        ) || null
    );
});

const currentVideoId = computed(() => {
    return currentEpisode.value ? currentEpisode.value.videoId : null;
});

const currentEpisodeTitle = computed(() => {
    return currentEpisode.value
        ? currentEpisode.value.title
        : route.query.epi_title || "에피소드 선택 필요";
});

// 템플릿에서 더 이상 '제??화'를 사용하지 않으므로 단순화
const currentEpisodeNumber = computed(() => {
    return "??"; 
});


// HLS 스트림 URL: http://localhost:8080/videos/{video_id}/index.m3u8
const currentVideoUrl = computed(() => {
    if (currentVideoId.value) {
        return `${API_BASE_URL}/videos/${currentVideoId.value}/index.m3u8`;
    }
    return null;
});

const updateEpisodeQuery = (episodeId, episodeTitle) => {
    router.push({
        path: route.path, 
        query: { 
            epi_id: episodeId,
            epi_title: episodeTitle
        }
    });
};

const executeGood = () => { console.log("좋아요 버튼 클릭됨."); };
const viewScrap = () => { console.log("스크랩 버튼 클릭됨."); };

// --- 댓글 목록 불러오기 함수 ---
const fetchComments = async (episodeId) => {
    if (!episodeId) {
        comments.value = [];
        return;
    }
    
    // API 엔드포인트: http://localhost:8080/episode/{episodeId}/comments
    try {
        const response = await axios.get(`${API_BASE_URL}/episode/${episodeId}/comments`);
        comments.value = response.data;
    } catch (error) {
        console.error(`댓글 목록 로딩 중 오류 (Episode ID: ${episodeId}):`, error);
        // API 오류 발생 시 테스트 데이터로 초기화 (optional)
        comments.value = [
             { "content": "로딩 실패: 댓글 테스트 1", "userName": "testuser" },
             { "content": "로딩 실패: 댓글 테스트 2", "userName": "admin" }
        ];
    }
};

// --- 댓글 달기 더미 함수 ---
const submitComment = () => {
    if (!newCommentContent.value.trim()) return;

    const submittedComment = {
        userName: newCommentUserName.value,
        content: newCommentContent.value.trim(),
    };

    comments.value.unshift(submittedComment);
    newCommentContent.value = ''; 
    console.log('댓글 작성됨 (더미):', submittedComment);
};


const loadHlsVideo = (videoUrl) => {
    if (!videoPlayer.value || !videoUrl) return;

    if (hls) {
        hls.destroy();
    }

    if (videoPlayer.value.canPlayType("application/vnd.apple.mpegurl")) {
        videoPlayer.value.src = videoUrl;
        videoPlayer.value.play();
    } else if (Hls.isSupported()) {
        hls = new Hls();
        hls.loadSource(videoUrl);
        hls.attachMedia(videoPlayer.value);
        hls.on(Hls.Events.MANIFEST_PARSED, function () {
            videoPlayer.value.play();
        });
    } else {
        console.error("HLS 재생을 지원하지 않는 브라우저입니다.");
    }
};

const fetchProgramDetail = async (id) => {
    if (!id) {
        loadingStatus.value = "프로그램 ID가 유효하지 않습니다.";
        return;
    }
    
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
            
            const latestEpisode = programDetail.episodes.reduce((prev, current) => {
                return (prev.episodeId > current.episodeId) ? prev : current;
            });
            
            if (!currentEpisodeId.value) {
                router.replace({ 
                    path: route.path, 
                    query: { 
                        epi_id: latestEpisode.episodeId,
                        epi_title: latestEpisode.title
                    }
                });
            }
            loadingStatus.value = "데이터 로딩 완료";

        } else {
            programTitle.value = "데이터 없음";
            loadingStatus.value = "데이터 로딩 완료";
        }
    } catch (error) {
        console.error("프로그램 상세 정보 로딩 중 오류:", error);
        programTitle.value = "로딩 오류";
        loadingStatus.value = "데이터 로딩 실패";
    }
};

const filteredEpisodes = computed(() => {
    const keyword = episodeKeyword.value.toLowerCase().trim();
    const filtered = programDetail.episodes.filter((episode) =>
        episode.title.toLowerCase().includes(keyword)
    );
    return filtered.sort((a, b) => b.episodeId - a.episodeId); 
});

watch(() => route.query.epi_id, (newEpisodeId) => {
    if (newEpisodeId) {
        currentEpisodeId.value = Number(newEpisodeId);
    } 
}, { immediate: true }); 

watch(currentEpisodeId, (newId) => {
    if (newId) {
        fetchComments(newId);
    }
});

watch(currentVideoUrl, (newUrl) => {
    if (newUrl) {
        loadHlsVideo(newUrl);
    }
});

onMounted(() => {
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
    font-family: 'Bold', sans-serif;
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
    font-family: 'Bold', sans-serif;
    font-size: 1.5rem;
    margin: 0;
}

.movie-header .info {
    font-size: 0.8rem;
    color: #999;
    margin-top: 5px;
}

.movie-utility {
    display: flex;
    gap: 20px; 
}

.movie-utility a {
    display: flex;
    flex-direction: column; 
    align-items: center;
    color: #fff;
    text-decoration: none;
    font-size: 0.8rem;
}

.movie-utility a svg {
    margin-bottom: 5px;
    width: 1.2em;
    height: 1.2em;
}


.movie-posted {
    margin-bottom: 40px;
    padding-bottom: 20px;
    border-bottom: 1px solid #333;
}

.movie-posted .summary h2 {
    font-family: 'Bold', sans-serif;
    font-size: 1.3rem;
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
    border-bottom: 1px solid #333;
}

.comment-header h2 {
    font-family: 'Bold', sans-serif;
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
    font-family: 'Bold', sans-serif;
    font-size: 1.3rem;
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
    font-family: 'Bold', sans-serif;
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