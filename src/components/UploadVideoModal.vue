<template>
  <div v-if="isOpen" class="modal-backdrop">
    <div class="modal-container">
      <div class="modal-header">
        <h5>새 비디오 업로드</h5>
        <button class="close-btn" @click="emit('close')">&times;</button>
      </div>

      <div class="modal-body">
        <form @submit.prevent="submitVideo">
          
          <!-- 비디오 파일 -->
          <div class="form-group">
            <label>비디오 파일</label>
            <input type="file" @change="handleFileUpload" accept="video/*" required />
          </div>

          <!-- 프로그램 선택 -->
          <div class="form-group">
            <label>프로그램 선택</label>
            <input 
              type="text" 
              v-model="programSearch" 
              placeholder="프로그램 검색" 
              @input="filterPrograms"
              autocomplete="off"
            />
            <ul v-if="filteredPrograms.length" class="dropdown">
              <li 
                v-for="program in filteredPrograms" 
                :key="program.id" 
                @click="selectProgram(program)"
              >
                {{ program.title }}
              </li>
            </ul>
          </div>

          <!-- 비디오 제목 -->
          <div class="form-group">
            <label>비디오 제목</label>
            <input v-model="title" type="text" required />
          </div>

          <!-- 에피소드 번호 -->
          <div class="form-group">
            <label>에피소드 번호</label>
            <input v-model.number="episodeNumber" type="number" required min="1" />
          </div>

          <button type="submit" class="submit-btn" :disabled="isUploading">
            {{ isUploading ? '업로드 중...' : '업로드' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import axios from 'axios';

const props = defineProps({ isOpen: Boolean });
const emit = defineEmits(['close']);

const file = ref(null);
const programId = ref(null);
const title = ref('');
const episodeNumber = ref(null);

const programs = ref([]);
const programSearch = ref('');
const filteredPrograms = ref([]);

const isUploading = ref(false);

// 폼 초기화
const resetForm = () => {
  file.value = null;
  programId.value = null;
  title.value = '';
  episodeNumber.value = null;
  programSearch.value = '';
  filteredPrograms.value = [];
  const fileInput = document.querySelector('input[type="file"]');
  if (fileInput) fileInput.value = '';
}

// 모달 열리면 초기화 + 프로그램 목록 로드
watch(() => props.isOpen, async (val) => {
  if (val) {
    resetForm();
    await fetchPrograms();
  }
});

// 프로그램 목록 가져오기
const fetchPrograms = async () => {
  try {
    const token = localStorage.getItem('access_token');
    const response = await axios.get('http://localhost:8080/programs/summary', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log(response.data);
    programs.value = response.data;
    filteredPrograms.value = [...programs.value];
  } catch (err) {
    console.error('프로그램 목록 로드 실패:', err);
  }
}

// 입력 필터링
const filterPrograms = () => {
  const search = programSearch.value.toLowerCase();
  filteredPrograms.value = programs.value.filter(p => 
    p.title.toLowerCase().includes(search)
  );
}

// 프로그램 선택
const selectProgram = (program) => {
  programId.value = program.id;
  programSearch.value = program.title;
  filteredPrograms.value = [];
}

// 파일 선택
const handleFileUpload = (e) => file.value = e.target.files[0];

// 제출
const submitVideo = async () => {
  if (!file.value || !programId.value || !title.value || !episodeNumber.value) {
    alert('모든 필수 정보를 입력해주세요.');
    return;
  }

  const formData = new FormData();
  formData.append('file', file.value);
  formData.append('program_id', programId.value);
  formData.append('title', title.value);
  formData.append('episodeNumber', episodeNumber.value);

  isUploading.value = true;

  try {
    const token = localStorage.getItem('access_token');
    await axios.post('http://localhost:8080/videos', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    });
    alert('비디오 업로드 완료!');
    emit('close');
  } catch (err) {
    console.error('업로드 실패:', err);
    alert(`업로드 실패: ${err.response?.data || err.message}`);
  } finally {
    isUploading.value = false;
  }
}
</script>


<style scoped>
/* 이전 모달과 일관된 어두운 스타일 */

.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
}

.modal-container {
  background-color: #2c2c2c;
  color: #f0f0f0;
  border-radius: 8px;
  width: 450px; /* 비디오 업로드에 맞게 너비 약간 조정 */
  max-width: 90%;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  animation: fadeIn 0.3s ease-out;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #444;
  padding-bottom: 15px;
  margin-bottom: 20px;
}

.modal-header h5 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 30px;
  cursor: pointer;
  color: #aaa;
  line-height: 1;
  padding: 0;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #fff;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.95rem;
  color: #ccc;
}

.form-group input[type="text"],
.form-group input[type="number"] {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #555;
  border-radius: 4px;
  background-color: #3b3b3b;
  color: #f0f0f0;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;
  outline: none;
}

.form-group input:focus {
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.3);
}

.form-group input[type="file"] {
  color: #ccc;
  border: 1px solid #555;
  border-radius: 4px;
  padding: 8px;
  background-color: #3b3b3b;
  width: 100%;
}


.submit-btn {
  width: 100%;
  padding: 12px;
  margin-top: 10px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background-color: #0056b3;
}

.submit-btn:disabled {
    background-color: #555;
    cursor: not-allowed;
}

.dropdown {
  background-color: #3b3b3b;
  color: #f0f0f0;
  border: 1px solid #555;
  border-radius: 4px;
  max-height: 150px;
  overflow-y: auto;
  padding: 0;
  margin: 0;
  list-style: none;
  position: absolute;
  width: 100%;
  z-index: 1000;
}

.dropdown li {
  padding: 8px 12px;
  cursor: pointer;
}

.dropdown li:hover {
  background-color: #555;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>