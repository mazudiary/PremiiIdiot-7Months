const passwordInput = document.getElementById('password-input');
const unlockBtn = document.getElementById('unlock-btn');
const errorPopup = document.getElementById('error-popup');
const inputContainer = document.getElementById('input-container');
const lockEmoji = document.getElementById('lock-emoji');
const togglePasswordBtn = document.getElementById('toggle-password');
const eyeIcon = document.getElementById('eye-icon');

// Correct password
const correctPassword = "20025";

// Toggle password visibility
togglePasswordBtn.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    eyeIcon.innerText = type === 'password' ? '👁️' : '🙈';
});

function handleUnlock() {
    const val = passwordInput.value.trim();
    
    if (val === correctPassword) {
        // Success Animation
        lockEmoji.innerText = "🔓";
        unlockBtn.innerText = "Opening...";
        unlockBtn.classList.remove('from-pink-500');
        unlockBtn.classList.add('from-green-500', 'to-emerald-600');
        
        setTimeout(() => {
            window.location.href = 'seven_months.html';
        }, 800);
    } else {
        // Error Logic
        errorPopup.classList.remove('hidden');
        inputContainer.classList.add('shake');
        passwordInput.classList.add('border-red-500/50');
        
        // Haptic Feedback (vibrate if mobile)
        if (navigator.vibrate) navigator.vibrate(100);

        setTimeout(() => {
            errorPopup.classList.add('hidden');
            inputContainer.classList.remove('shake');
            passwordInput.classList.remove('border-red-500/50');
        }, 2000);
        
        passwordInput.value = '';
        passwordInput.focus();
    }
}

// Event Listeners
unlockBtn.addEventListener('click', handleUnlock);
passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUnlock();
});

// Focus on start
window.onload = () => passwordInput.focus();