// BookNote 메인 페이지 JavaScript
// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeMainPage();
});

// 메인 페이지 초기화
function initializeMainPage() {
    console.log('📚 BookNote 메인 페이지가 로드되었습니다!');
}

// 새 독서록 작성 페이지로 이동
function goToWritePage() {
    console.log('✏️ 독서록 작성 페이지로 이동합니다...');
    window.location.href = 'write.html';
}

// 독서록 목록 페이지로 이동
function goToListPage() {
    console.log('📋 독서록 목록 페이지로 이동합니다...');
    window.location.href = 'list.html';
}

