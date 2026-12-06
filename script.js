const bth1=document.getElementById('reg_bth');
const bth2=document.getElementById('login_bth');
if (bth1){
    bth1.addEventListener('click',()=>{
        confirm('Регистрация успешна');
    });
}
if (bth2){
    bth2.addEventListener('click',()=>{
        confirm('Вход успешен');
    });
}

