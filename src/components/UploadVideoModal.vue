<template>
  <div v-if="isOpen" class="modal-backdrop">
    <div class="modal-container">
      <div class="modal-header">
        <h5>새 비디오 업로드</h5>
        <button class="close-btn" @click="$emit('close')">&times;</button>
      </div>

      <div class="modal-body">
        <form @submit.prevent="submitVideo">
          
          <div class="form-group">
            <label>비디오 파일</label>
            <input type="file" @change="handleFileUpload" accept="video/*" required />
          </div>

          <div class="form-group">
            <label>프로그램 ID (program_id)</label>
            <input v-model.number="programId" type="number" required placeholder="영상이 속할 프로그램 ID 입력" />
          </div>

          <div class="form-group">
            <label>비디오 제목</label>
            <input v-model="title" type="text" required />
          </div>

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
import { ref, watch } from 'vue';
import axios from 'axios';

// Props 정의: 모달의 열림 상태를 부모 컴포넌트로부터 받음
const props = defineProps({ 
  isOpen: Boolean 
});
// Emits 정의: 모달을 닫을 때 부모 컴포넌트로 이벤트를 전달
const emit = defineEmits(['close']);

// 폼 데이터 상태
const file = ref(null);
const programId = ref(null); // Long 타입이므로 null로 초기화
const title = ref('');
const episodeNumber = ref(null); // int 타입이므로 null로 초기화

// 로딩 상태
const isUploading = ref(false);

// 폼 초기화 함수
const resetForm = () => {
    file.value = null;
    programId.value = null;
    title.value = '';
    episodeNumber.value = null;
    isUploading.value = false;
    // 파일 input 필드를 수동으로 초기화 (중요)
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) {
        fileInput.value = '';
    }
}

// isOpen 상태 감시: 모달이 열릴 때마다 폼 초기화
watch(() => props.isOpen, (newVal) => {
    if (newVal) {
        resetForm();
    }
});


// 파일 선택 핸들러: @RequestParam("file") 매핑
const handleFileUpload = (e) => {
  file.value = e.target.files[0];
};

// 폼 제출 핸들러: @PostMapping("/videos") 요청
const submitVideo = async () => {
  if (!file.value || !programId.value || !title.value || !episodeNumber.value) {
    alert('모든 필수 정보를 입력해주세요.');
    return;
  }

  const formData = new FormData();
  // @RequestParam("file")
  formData.append('file', file.value);
  // @RequestParam("program_id")
  formData.append('program_id', programId.value); 
  // @RequestParam("title")
  formData.append('title', title.value);
  // @RequestParam("episodeNumber")
  formData.append('episodeNumber', episodeNumber.value);
  // 참고: @AuthenticationPrincipal user는 백엔드에서 자동 처리되므로, 클라이언트에서 보낼 필요 없습니다.

  isUploading.value = true;

  try {
    await axios.post('/videos', formData, {
      headers: {
        // 파일 전송 시 Content-Type은 'multipart/form-data'여야 하지만, 
        // FormData를 사용할 경우 대부분 axios가 자동으로 설정합니다.
        // 명시적으로 작성하지 않아도 됩니다. (작성하면 오히려 문제 발생 가능성 있음)
      },
      // 업로드 진행률을 표시하려면 onUploadProgress를 추가합니다.
      // onUploadProgress: (progressEvent) => {
      //   const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
      //   console.log(`Upload Progress: ${percentCompleted}%`);
      // }
    });

    alert('비디오 업로드 완료!');
    emit('close'); // 성공 시 모달 닫기
    
  } catch (error) {
    console.error('비디오 업로드 실패:', error);
    alert(`비디오 업로드 실패: ${error.response?.data || error.message}`);
  } finally {
    isUploading.value = false;
  }
};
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