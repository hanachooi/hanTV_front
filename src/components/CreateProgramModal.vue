<template>
  <div v-if="isOpen" class="modal-backdrop">
    <div class="modal-container">
      <div class="modal-header">
        <h5>새 프로그램 등록</h5>
        <button class="close-btn" @click="$emit('close')">&times;</button>
      </div>

      <div class="modal-body">
        <form @submit.prevent="submitProgram">
          <div class="form-group">
            <label>제목</label>
            <input v-model="title" type="text" required />
          </div>

          <div class="form-group">
            <label>설명</label>
            <textarea v-model="description" rows="3" required></textarea>
          </div>

          <div class="form-group">
            <label>썸네일</label>
            <input type="file" @change="handleFileUpload" />
          </div>

          <div class="form-group">
            <label>카테고리</label>
            <select v-model="selectedCategory">
              <option disabled value="">선택</option>
              <option v-for="(subs, category) in subCategoriesData" :key="category" :value="category">
                {{ category }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>서브 카테고리</label>
            <select v-model="selectedSubCategory" :disabled="!selectedCategory">
              <option disabled value="">선택</option>
              <option v-for="sub in filteredSubCategories" :key="sub" :value="sub">
                {{ sub.replace(/_/g, ' ') }}
              </option>
            </select>
          </div>

          <button type="submit" class="submit-btn">등록</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'

defineProps({ isOpen: Boolean })
const emit = defineEmits(['close'])

const title = ref('')
const description = ref('')
const thumbnailFile = ref(null)
const selectedCategory = ref('')
const selectedSubCategory = ref('')

const subCategoriesData = {
  영화: ['한국영화', '해외영화', '극장판_애니메이션'],
  방송프로그램: ['드라마', '해외드라마', '예능프로그램', '다큐_시사', '애니메이션'],
  추억의저장소: ['추억의_드라마', '추억의_예능']
}

const filteredSubCategories = computed(() =>
  selectedCategory.value ? subCategoriesData[selectedCategory.value] : []
)

const handleFileUpload = (e) => {
  thumbnailFile.value = e.target.files[0]
}

const submitProgram = async () => {
  try {
    const token = localStorage.getItem('access_token')
    if (!token) throw new Error('로그인이 필요합니다.')
    console.log(localStorage.getItem('user_role'))
    const formData = new FormData()
    formData.append('title', title.value)
    formData.append('description', description.value)
    formData.append('category', selectedCategory.value)
    formData.append('subCategory', selectedSubCategory.value)
    formData.append('thumbnailFile', thumbnailFile.value)

    await axios.post('http://localhost:8080/programs', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`
      }
    })

    alert('프로그램 등록 완료!')
    // 모달 닫기
    emit('close')
  } catch (error) {
    console.error('프로그램 등록 실패:', error.response ? error.response.data : error.message)
    alert('프로그램 등록 실패! 관리자 권한 또는 입력 정보를 확인해주세요.')
  }
}
</script>

<style scoped>
/* 모달 배경: 전체 화면을 덮고 불투명한 검은색으로 */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  /* 더 어둡게 하여 콘텐츠에 집중 */
  background: rgba(0, 0, 0, 0.8); 
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050; /* Bootstrap 모달보다 높게 설정 */
}

/* 모달 컨테이너: 어두운 테마와 어울리도록 */
.modal-container {
  /* 배경을 어둡게 */
  background-color: #2c2c2c; 
  /* 텍스트 색상을 흰색으로 */
  color: #f0f0f0; 
  border-radius: 8px;
  width: 500px; /* 적당한 너비로 조정 */
  max-width: 90%;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  animation: fadeIn 0.3s ease-out;
}

/* 모달 헤더 */
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #444; /* 어두운 구분선 */
  padding-bottom: 15px;
  margin-bottom: 20px;
}

.modal-header h5 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

/* 닫기 버튼 */
.close-btn {
  background: none;
  border: none;
  font-size: 30px;
  cursor: pointer;
  color: #aaa;
  line-height: 1; /* x 모양이 중앙에 오도록 */
  padding: 0;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #fff;
}

/* 폼 그룹 및 레이블 */
.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.95rem;
  color: #ccc;
}

/* 입력 필드 (input, textarea, select) */
.form-group input[type="text"],
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #555; /* 어두운 테두리 */
  border-radius: 4px;
  /* 입력 필드 배경도 어둡게 */
  background-color: #3b3b3b; 
  color: #f0f0f0;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;
  /* 기본 브라우저 포커스 스타일 제거 및 커스텀 스타일 적용 */
  outline: none; 
}

.form-group input[type="text"]:focus,
.form-group textarea:focus,
.form-group select:focus {
  border-color: #007bff; /* 포커스 시 강조 색상 */
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.3);
}

/* Select 필드 화살표 색상 조정 (일부 브라우저에서만 작동) */
.form-group select {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%23ccc' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 12px;
  padding-right: 30px; /* 화살표 공간 확보 */
}

/* 파일 입력 필드 */
.form-group input[type="file"] {
  /* 파일 입력 필드는 스타일링이 까다로워 배경/글자색만 조정 */
  color: #ccc;
  border: 1px solid #555;
  border-radius: 4px;
  padding: 8px;
  background-color: #3b3b3b;
}

/* 비활성화된 Select 필드 */
.form-group select:disabled {
  background-color: #555;
  color: #aaa;
  cursor: not-allowed;
  opacity: 0.7;
}

/* 등록 버튼 */
.submit-btn {
  width: 100%;
  padding: 12px;
  margin-top: 10px;
  background-color: #007bff; /* 파란색 계열 강조 */
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover {
  background-color: #0056b3;
}

/* 애니메이션 */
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