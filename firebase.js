import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBUqlbDkNQMqz4w0F-t6HczGIbJftwZqwY",
    authDomain: "booknote-42004.firebaseapp.com",
    projectId: "booknote-42004",
    storageBucket: "booknote-42004.firebasestorage.app",
    messagingSenderId: "219434286592",
    appId: "1:219434286592:web:1cadab68c478492c01a2e5",
    measurementId: "G-NQ2TTSS1G7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app); 
const db = getFirestore(app);

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.style.display = 'none';
        el.textContent = '';
    });
}

window.switchTab = function(tab) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const tabButtons = document.querySelectorAll('.tab-button');

    tabButtons.forEach(btn => btn.classList.remove('active'));

    if (tab === 'login') {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        tabButtons[0].classList.add('active');
    } else {
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
        tabButtons[1].classList.add('active');
    }
    clearErrors(); 
}

document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    clearErrors();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        
    } catch (error) {
        // 로그인 실패 시 에러 메시지 표시 (UI 피드백 추가)
        showError('loginPasswordError', '이메일 또는 비밀번호가 올바르지 않습니다.');
        return;
    }
    
    window.location.href = 'booknote.html';
});

document.getElementById('signupForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    clearErrors();

    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value; 

    // 1. 비밀번호 일치 여부 확인
    if (password !== confirmPassword) {
        showError('confirmPasswordError', '비밀번호가 일치하지 않습니다.');
        return;
    }
    
    // 2. Firebase 최소 비밀번호 길이 (6자) 확인
    if (password.length < 6) {
        showError('signupPasswordError', '비밀번호는 최소 6자 이상이어야 합니다.');
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        await setDoc(doc(db, "users", user.uid), {
            email: email,
            createdAt: new Date()
        });
        
    } catch (error) {
        if (error.code === 'auth/invalid-email') {
            showError('signupEmailError', '유효하지 않은 이메일 형식입니다.');
        } else if (error.code === 'auth/email-already-in-use') {
            showError('signupEmailError', '이미 사용 중인 이메일입니다.');
        } else if (error.code === 'auth/weak-password') {
            showError('signupPasswordError', '비밀번호는 6자 이상이어야 합니다.');
        } else {
             showError('signupPasswordError', '회원가입 중 오류가 발생했습니다. 다시 시도해 주세요.'); 
        }
        return;
    }
    
    // 회원가입 성공 시 탭 전환 및 폼 초기화
    window.switchTab('login');
    document.getElementById('signupForm').reset();
});

document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        const errorElement = document.getElementById(this.id + 'Error');
        if (errorElement) { errorElement.style.display = 'none'; }
    });
});