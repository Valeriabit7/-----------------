let btn = document.querySelector('.register-btn');

btn.onclick = function(e) {
    e.preventDefault();

    let name = document.getElementById('name').value;
    let phone = document.getElementById('phone').value;
    let pass = document.getElementById('password').value;
    let pass2 = document.getElementById('confirm-password').value;
    let chek = document.getElementById('agree-terms').checked;

    if(!name) {
        alert('напишите имя');
        return;
    }
    if(!phone) {
        alert('Введите номер телефона');
        return;
    }
    if(!pass) {
        alert('Придумайте пароль');
        return;
    }
    if(pass.length < 6) {
        alert('Придумайте пароль от 6 символов');
        return;
    }
    if(pass != pass2) {
        alert('Пароли не совпадают');
        return;
    }
    if(!chek) {
        alert('Поставьте галочку');
        return;
    }
    
    let user = {
        "имя": name,
        "телефон": phone,
        "пароль": pass,
        "дата": new Date().toDateString()
    };
    
    console.log(JSON.stringify(user));
    
    localStorage.setItem('user', JSON.stringify(user));
    
    alert('Вы зарегистрированы');
    window.location.href = 'login.html';   
};