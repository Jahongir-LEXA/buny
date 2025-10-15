// Parolni tekshirish funksiyasi
function checkPassword() {
    const correctPassword = "71"; // Sizning parolingiz: 71
    const inputElement = document.getElementById('password-input');
    const errorMessage = document.getElementById('error-message');
    const passwordScreen = document.getElementById('password-screen');
    const videoScreen = document.getElementById('video-screen');
    const videoElement = videoScreen.querySelector('video');

    const enteredPassword = inputElement.value.trim();

    errorMessage.textContent = ''; 
    inputElement.classList.remove('shake'); 

    if (enteredPassword === correctPassword) {
        passwordScreen.classList.remove('active');
        videoScreen.classList.add('active');
        videoElement.play().catch(error => {
            console.log("Video avtomatik ishga tushmadi. Foydalanuvchi o'zi ishga tushirishi kerak.", error);
        });

    } else {
        errorMessage.textContent = "Parol xato";
        inputElement.classList.add('shake');
        inputElement.focus();
        setTimeout(() => {
            inputElement.classList.remove('shake');
        }, 500);
    }
}

document.getElementById('password-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        checkPassword();
    }
});