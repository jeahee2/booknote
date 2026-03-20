// 로컬스토리지 연동 독서록 목록 JavaScript // 이 파일은 책 데이터를 저장하고 불러오는 기능을 담당한다.

// 로컬스토리지에서 책 데이터 불러오기
function loadBooksFromStorage() { // 책 데이터를 로컬스토리지에서 불러와 배열로 반환하는 함수
    try {
        const stored = localStorage.getItem('bookRecords'); // 로컬스토리지에서 bookRecords 키로 데이터 가져오기
        if (stored) {
            return JSON.parse(stored); // 데이터가 있으면 JSON 문자열을 객체 배열로 변환하여 반환
        }
    } catch (error) {
        console.error('로컬스토리지에서 데이터를 불러오는 중 오류 발생:', error); // 에러 발생 시 콘솔에 출력
    }
    
    // 기본 샘플 데이터 (로컬스토리지에 데이터가 없을 때만) // 샘플 독서록 데이터 3개
    return [
        {
            id: 1,
            title: "해리포터와 마법사의 돌",
            author: "J.K. 롤링",
            pages: 320,
            readDate: "2024-12-15",
            genre: "판타지",
            impression: "정말 흥미진진하고 상상력이 풍부한 책이었어요. 마법의 세계가 너무 생생하게 그려져서 마치 제가 호그와트에 다니는 것 같은 느낌이었습니다.",
            rating: 5
        },
        {
            id: 2,
            title: "데미안",
            author: "헤르만 헤세",
            pages: 280,
            readDate: "2024-12-10",
            genre: "소설",
            impression: "진정한 자아를 찾는다는 것이 무엇인지 깊이 생각해보게 되는 책이었어요. 어른이 되어가는 과정의 혼란과 깨달음이 잘 표현되어 있었습니다.",
            rating: 4
        },
        {
            id: 3,
            title: "코스모스",
            author: "칼 세이건",
            pages: 450,
            readDate: "2024-12-01",
            genre: "과학",
            impression: "우주의 광대함과 아름다움을 느낄 수 있었던 책이에요. 과학에 대한 호기심이 더욱 커졌습니다.",
            rating: 5
        }
    ];
}

// 로컬스토리지에 책 데이터 저장하기
function saveBooksToStorage() { // bookRecords 배열을 로컬스토리지에 저장하는 함수
    try {
        localStorage.setItem('bookRecords', JSON.stringify(bookRecords)); // 배열을 JSON 문자열로 변환하여 저장
    } catch (error) {
        console.error('로컬스토리지에 데이터를 저장하는 중 오류 발생:', error); // 에러 발생 시 콘솔에 출력
    }
}

// 책 데이터 초기화 (로컬스토리지에서 불러오기)
let bookRecords = loadBooksFromStorage(); // 처음 실행 시 기존 데이터를 로드하거나 샘플 데이터를 불러옴

// 페이지 로드 시 실행
document.addEventListener('DOMContentLoaded', function() { // HTML 페이지가 완전히 로드되면 아래 두 함수 실행
    displayBooks(); // 책 목록 출력
    updateStats(); // 통계 출력
});

// 책 목록 화면에 표시
function displayBooks() { // bookRecords 배열의 책들을 화면에 출력
    const booksList = document.getElementById('booksList'); // 책 리스트를 표시할 DOM 요소 가져오기
    if (!booksList) return; // 요소가 없으면 함수 종료
    
    if (bookRecords.length === 0) { // 책이 없을 경우 안내 문구 출력
        booksList.innerHTML = '<p>아직 독서록이 없습니다. 첫 번째 독서록을 작성해보세요! 📚</p>';
        return;
    }
    
    booksList.innerHTML = bookRecords.map(book => createBookCard(book)).join(''); // 책 배열을 HTML로 변환하여 표시
}

// 책 카드 만들기
function createBookCard(book) { // 한 권의 책 정보를 카드 형태로 HTML 문자열로 반환
    const shortImpression = book.impression.length > 100 ? 
        book.impression.substring(0, 100) + '...' : book.impression; // 감상평 100자 넘으면 잘라서 표시
    
    return `     
        <div class="book-card" onclick="showBookDetail(${book.id})">
            <h3>${book.title}</h3>
            <p><strong>저자:</strong> ${book.author}</p>
            <p><strong>장르:</strong> ${book.genre}</p>
            <p><strong>페이지:</strong> ${book.pages}페이지</p>
            <p><strong>읽은 날:</strong> ${book.readDate}</p>
            <p><strong>감상평:</strong> ${shortImpression}</p>
            <button onclick="deleteBook(${book.id}); event.stopPropagation();">삭제</button>
        </div>
    `;
}

// 통계 업데이트
 function updateStats() { // 전체 책 수와 평균 별점을 계산하여 화면에 표시
     const totalBooks = bookRecords.length; // 총 독서록 수

    // 통계 표시
    const totalBooksEl = document.getElementById('totalBooks'); // 총 책 수 표시할 요소
    
    if (totalBooksEl) totalBooksEl.textContent = totalBooks; // 총 책 수 표시
}

// 책 상세 정보 보기
function showBookDetail(id) { // 책 카드 클릭 시 상세 정보 alert로 출력
    const book = bookRecords.find(b => b.id === id); // id에 해당하는 책 찾기
    if (!book) return; // 없으면 종료
    
    //const stars = '★'.repeat(book.rating) + '☆'.repeat(5 - book.rating); // 별점 시각화
    
    const detail = ` // 책 정보를 보기 좋게 정리한 문자열
📚 ${book.title}
✍️ 저자: ${book.author}
📖 장르: ${book.genre}
📄 페이지: ${book.pages}페이지
📅 읽은 날: ${book.readDate}

💭 감상평:
${book.impression}
    `;
    
    alert(detail); // 알림창으로 상세 정보 출력
}

// 책 삭제
function deleteBook(id) { // 특정 id의 책을 삭제하는 함수
    const book = bookRecords.find(b => b.id === id); // 책 찾기
    if (!book) return;
    
    if (confirm(`"${book.title}" 독서록을 삭제하시겠어요?`)) { // 사용자 확인창
        bookRecords = bookRecords.filter(b => b.id !== id); // 해당 책 제외한 새 배열로 덮어쓰기
        saveBooksToStorage(); // 로컬스토리지에 저장
        displayBooks(); // 목록 다시 출력
        updateStats(); // 통계 다시 계산
        alert('독서록이 삭제되었습니다.'); // 알림창
    }
}

// 책 검색
function searchBooks() { // 제목, 저자, 장르로 책을 검색하는 함수
    const searchInput = document.getElementById('searchInput'); // 검색창 요소
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim(); // 입력값을 소문자로 변환하고 공백 제거
    
    if (searchTerm === '') { // 입력값이 없으면 전체 목록 표시
        displayBooks();
        return;
    }
    
    const filteredBooks = bookRecords.filter(book => 
        book.title.toLowerCase().includes(searchTerm) || // 제목 포함
        book.author.toLowerCase().includes(searchTerm) || // 저자 포함
        book.genre.toLowerCase().includes(searchTerm) // 장르 포함
    );
    
    const booksList = document.getElementById('booksList'); // 결과를 표시할 요소
    if (!booksList) return;
    
    if (filteredBooks.length === 0) {
        booksList.innerHTML = '<p>검색 결과가 없습니다. 🔍</p>'; // 결과 없음 문구
        return;
    }
    
    booksList.innerHTML = filteredBooks.map(book => createBookCard(book)).join(''); // 결과 표시
}

function addBook(newBook) { // 새 책을 배열에 추가하는 함수
    const newId = bookRecords.length > 0 ? Math.max(...bookRecords.map(b => b.id)) + 1 : 1; // 새 id 부여
    newBook.id = newId;
    bookRecords.push(newBook); // 배열에 추가
    saveBooksToStorage(); // 저장
    displayBooks(); // 목록 갱신
    updateStats(); // 통계 갱신
}

// 전체 독서록 개수 반환
function getTotalBooks() {
    return bookRecords.length; // 배열 길이 반환
}

// 모든 데이터 초기화
function clearAllBooks() { // 모든 독서록 삭제 함수
    if (confirm('정말로 모든 독서록을 삭제하시겠어요?')) { // 사용자 확인
        bookRecords = []; // 배열 비우기
        saveBooksToStorage(); // 저장소 반영
        displayBooks(); // 목록 초기화
        updateStats(); // 통계 초기화
        alert('모든 독서록이 삭제되었습니다.'); // 알림
    }
}
