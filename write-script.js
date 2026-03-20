// 로컬스토리지에서 책 데이터 불러오기 // 저장된 독서록 리스트를 불러오는 함수
function loadBooksFromStorage() {
    const stored = localStorage.getItem('bookRecords'); // 'bookRecords' 키에 해당하는 데이터 가져오기
    if (stored) {
        return JSON.parse(stored); // 저장된 게 있으면 그걸 꺼내서 사용 (JSON 문자열 → 객체로 변환)
    }
    return []; // 아무것도 없으면 빈 리스트로 시작
}

// 로컬스토리지에 책 데이터 저장하기 // 배열을 로컬스토리지에 저장하는 함수
function saveBooksToStorage(bookRecords) {
    localStorage.setItem('bookRecords', JSON.stringify(bookRecords)); // 문자열로 바꿔서 저장 (객체 → JSON 문자열)
}

// 책 데이터 초기화 (로컬스토리지에서 불러오기)
let bookRecords = loadBooksFromStorage(); // 책 리스트 만들기 (처음에 한 번 불러옴)

// 페이지가 로드되면 실행 // HTML이 다 불러지면 아래 함수들 실행
document.addEventListener('DOMContentLoaded', function() {
    setupStarRating(); // 별점 설정하기
    setTodayDate();    // 오늘 날짜 넣기
});

// 별점 기능 설정 // ★를 클릭했을 때 반응하도록 하는 기능
function setupStarRating() {
    const stars = document.querySelectorAll('.star'); // 별들 찾기 (class="star"인 요소 전부)
    const ratingInput = document.getElementById('rating'); // 숨겨진 점수 칸 (input type="hidden")

    if (stars.length === 0 || !ratingInput) return; // 별이나 점수 칸이 없으면 멈춤

    stars.forEach((star, index) => {
        star.addEventListener('click', function() {
            const rating = index + 1; // 몇 번째 별인지 알아내기 (0부터 시작하므로 +1)
            ratingInput.value = rating; // 숫자로 저장

            stars.forEach((s, i) => {
                if (i < rating) {
                    s.classList.add('active'); // 클릭한 별까지 색칠
                } else {
                    s.classList.remove('active'); // 그 뒤는 색 제거
                }
            });
        });
    });
}

// 오늘 날짜로 설정 // readDate 입력칸에 오늘 날짜를 기본으로 넣는 함수
function setTodayDate() {
    const dateInput = document.getElementById('readDate'); // 날짜 입력칸
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0]; // 2025-06-17 이런 식으로 만들기
        dateInput.value = today; // 날짜 넣기
    }
}

// 폼 제출 처리 // 저장 버튼 누르면 실행되는 함수
function submitForm() {
    // 필수 항목 확인
    const title = document.getElementById('bookTitle').value.trim(); // 제목
    const author = document.getElementById('author').value.trim(); // 저자
    const impression = document.getElementById('impression').value.trim(); // 감상
    const rating = document.getElementById('rating').value; // 별점

    // 빈 칸 검사
    if (!title) {
        alert('책 제목을 입력해주세요!');
        return;
    }
    if (!author) {
        alert('저자를 입력해주세요!');
        return;
    }
    if (!impression) {
        alert('감상평을 입력해주세요!');
        return;
    }
    if (!rating || rating === '0') {
        alert('별점을 선택해주세요!');
        return;
    }

    // 새로운 ID 만들기 // 기존 마지막 id에 +1
    let newId = 1;
    if (bookRecords.length > 0) {
        let lastId = bookRecords[bookRecords.length - 1].id;
        newId = lastId + 1;
    }

    // 책 정보 만들기
    const newBook = {
        id: newId,
        title: title,
        author: author,
        pages: document.getElementById('pages').value || 0,
        readDate: document.getElementById('readDate').value,
        genre: document.getElementById('genre').value,
        rating: parseInt(rating),
        impression: impression,
        createdAt: new Date()
    };

    // 배열에 넣기
    bookRecords.push(newBook);

    // ✨ 로컬스토리지에 저장 (중요!)
    saveBooksToStorage(bookRecords);

    alert('독서록이 저장되었습니다! 📚');

    // 새로운 독서록 작성할지 물어보기
    if (confirm('새로운 독서록을 작성하시겠어요?')) {
        resetForm();
    }
}

// 폼 초기화 // 입력창을 전부 비우고 초기상태로 만드는 함수
function resetForm() {
    if (confirm('정말로 초기화하시겠어요?')) {
        document.getElementById('bookForm').reset(); // 폼 초기화 (input 값들 비움)

        // 별점 초기화
        const stars = document.querySelectorAll('.star');
        stars.forEach(star => {
            star.classList.remove('active'); // 별 아이콘에서 active 제거
        });

        // 점수도 0으로
        document.getElementById('rating').value = '0';

        // 오늘 날짜 넣기
        setTodayDate();

        alert('폼이 초기화되었습니다!');
    }
}

// 저장된 독서록 개수 확인
function getBookCount() {
    return bookRecords.length; // 배열의 길이 = 저장된 책 개수
}

// 저장된 독서록 목록 보기 (콘솔에 출력)
function showBookList() {
    if (bookRecords.length === 0) {
        alert('저장된 독서록이 없습니다.');
        return;
    }

    console.log('=== 저장된 독서록 목록 ==='); // 콘솔 제목
    bookRecords.forEach(book => {
        console.log(`${book.id}. ${book.title} - ${book.author} (⭐${book.rating})`); // 한 줄씩 출력
    });

    alert(`총 ${bookRecords.length}권의 독서록이 있습니다. 콘솔(F12)에서 확인하세요!`); // 알림창
}
