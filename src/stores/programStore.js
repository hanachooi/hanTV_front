// src/stores/programStore.js

import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useProgramStore = defineStore('program', () => {
    // 현재 선택된 서브 카테고리 (백엔드 enum 값, 필터링에 사용됨, '전체보기'는 null)
    const currentSubCategory = ref(null); 
    // 현재 선택된 메뉴의 화면 표시 이름 (UI 표시에 사용됨)
    const currentCategoryName = ref('전체보기'); 
    
    // 카테고리 변경 시 true로 설정되어 Home 컴포넌트의 watch를 트리거합니다.
    const isCategoryChanged = ref(false); 

    /**
     * 카테고리를 변경하고 상태를 저장합니다.
     * @param {string | null} subCategory - 백엔드 SubCategory enum 값 (예: '한국영화', '전체보기' 등 상위 메뉴는 null)
     * @param {string} displayName - 화면에 표시될 메뉴 이름 (예: '한국영화')
     */
    const changeCategory = (subCategory, displayName) => {
        currentSubCategory.value = subCategory;
        currentCategoryName.value = displayName;
        
        // 상태가 변경되었음을 Home 컴포넌트에 알림
        isCategoryChanged.value = true; 
    };
    
    /**
     * Home 컴포넌트에서 데이터를 불러온 후 변경 플래그를 초기화합니다.
     */
    const resetChangeFlag = () => {
        isCategoryChanged.value = false;
    };

    return { 
        currentSubCategory, 
        currentCategoryName, 
        isCategoryChanged,
        changeCategory,
        resetChangeFlag
    };
});