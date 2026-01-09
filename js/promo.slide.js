$(function(){
    document.querySelector('.mpromo_btn1').addEventListener('click',function(){
    document.querySelector('.promo_container').style.transform = 'translate(0vw)'; })

    document.querySelector('.mpromo_btn2').addEventListener('click',function(){
    document.querySelector('.promo_container').style.transform = 'translate(-100vw)'; })

    document.querySelector('.mpromo_btn3').addEventListener('click',function(){
    document.querySelector('.promo_container').style.transform = 'translate(-200vw)';})

    document.querySelector('.mpromo_btn4').addEventListener('click',function(){
    document.querySelector('.promo_container').style.transform = 'translate(-300vw)';})
})