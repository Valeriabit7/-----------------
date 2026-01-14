let loginBtn = document.getElementById('logBtn');

loginBtn.onclick = function() {
    let phone = document.getElementById('loginPhone').value;
    let pass = document.getElementById('logpassword').value;

    if(!phone || !pass) {
        alert('Введите телефон и пароль');
        return;
    }

    let saved = localStorage.getItem('user');
    
    if(saved) {
        let user = JSON.parse(saved);
        
        if(user.телефон == phone && user.пароль == pass) {
            alert('Вход выполнен!');
            window.location.href = 'index.html';
        } else {
            alert('Неверный телефон или пароль');
        }
    } else {
        alert('Нет зарегистрированных аккаунтов');
    }
};