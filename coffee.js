let next = document.getElementById("next");
let prev = document.getElementById("prev");
let carousel = document.querySelector('.carousel');
let items = document.querySelectorAll('.carousel .item');
let countitem = items.length;

let active = 1;
let other_1 = null;
let other_2 = null;

next.onclick = function () {
    carousel.classList.remove('prev');
    carousel.classList.add('next');

    active = active + 1 >= countitem ? 0 : active + 1;
    other_1 = active - 1 < 0 ? countitem - 1 : active - 1;
    other_2 = active + 1 >= countitem ? 0 : active + 1;

    changeSlider();
}

prev.onclick = function () {
    carousel.classList.remove('next');
    carousel.classList.add('prev');

    active = active - 1 < 0 ? countitem - 1 : active - 1;
    other_1 = active + 1 >= countitem ? 0 : active + 1;
    other_2 = other_1 + 1 >= countitem ? 0 : other_1 + 1;

    changeSlider();
}

const changeSlider = function () {
    let itemOldact = document.querySelector('.carousel .item.active');
    if (itemOldact) itemOldact.classList.remove('active');

    let itemoldoth1 = document.querySelector('.carousel .item.other_1');
    if (itemoldoth1) itemoldoth1.classList.remove('other_1');

    let itemoldoth2 = document.querySelector('.carousel .item.other_2');
    if (itemoldoth2) itemoldoth2.classList.remove('other_2');

    items.forEach(element => {
        element.querySelector('.image img').style.animation = 'none';
        element.querySelector('.image figcaption').style.animation = 'none';
        void element.offsetWidth;
        element.querySelector('.image img').style.animation = '';
        element.querySelector('.image figcaption').style.animation = '';
    });

    items[active].classList.add('active');
    items[other_1].classList.add('other_1');
    items[other_2].classList.add('other_2');

    clearInterval(autoplay);
    autoplay = setInterval(function () {
        next.click();
    }, 5000)
}

let autoplay = setInterval(function () {
    next.click();
}, 5000)

//key operations

document.onkeydown = function (key) {
    switch (key.keyCode) {
        case 37:
            prev.click();
            break;
        case 38:
            next.click();
            break;
        case 39:
            next.click();
            break;
        case 40:
            prev.click();
            break;
    }
};

const about = document.querySelector('about');
const li3 = document.querySelector('li:nth-child(3)');
const li2 = document.querySelector('li:nth-child(2)');
const menu = document.querySelector('.menu')

about.style.display = 'none';

li3.addEventListener('click', (event) => {
    event.stopPropagation();
    about.style.display = about.style.display == 'block' ? 'none' : 'block';
    menu.style.display='none';
    coffee.style.display='none';
});

document.addEventListener('click', (event) => {
    if (!event.target.closest('.about') && about.style.display !== 'block') {
      about.style.display = 'none';
    }
  });

menu.style.display = 'none';

li2.addEventListener('click', (event) => {
    event.stopPropagation();
    menu.style.display = menu.style.display == 'grid' ? 'none' : 'grid';
    about.style.display='none';
    coffee.style.display='none';
});

document.addEventListener('click', (event) => {
    if (!event.target.closest('.menu') && menu.style.display !== 'grid') {
      menu.style.display = 'none';
    }
});

const img1=document.querySelector('.menu .menuimg:nth-child(1)');
const img2=document.querySelector('.menu .menuimg:nth-child(2)');
const img3=document.querySelector('.menu .menuimg:nth-child(3)');
const img4=document.querySelector('.menu .menuimg:nth-child(4)');

img1.onclick=function(){
    active=0;
    other_1=active-1>=0 ? active-1 : countitem-1;
    other_2=active+1<countitem ? active+1: 0;
    changeSlider();
}
img2.onclick=function(){
    active=1;
    other_1=active-1>=0 ? active-1 : countitem-1;
    other_2=active+1<countitem ? active+1: 0;
    changeSlider();
}
img3.onclick=function(){
    active=2;
    other_1=active-1>=0 ? active-1 : countitem-1;
    other_2=active+1<countitem ? active+1: 0;
    changeSlider();
}
img4.onclick=function(){
    active=3;
    other_1=active-1>=0 ? active-1 : countitem-1;
    other_2=active+1<countitem ? active+1: 0;
    changeSlider();
}

const search=document.getElementById('search');

const matcha=document.getElementById('matcha')
const caffe=document.getElementById('caffe')
const strawberry=document.getElementById('strawberry')
const unicorn=document.getElementById('unicorn')

const coffee = document.querySelector('coffee');
const li1 = document.querySelector('li:nth-child(1)');

coffee.style.display='none';

li1.addEventListener('click',(event)=>{
    event.stopPropagation();
    coffee.style.display= coffee.style.display==='flex'?'none':'flex';
    menu.style.display='none';
    about.style.display='none';

});

search.onclick=function(){
    if(matcha.checked){
        active=0;
        other_1=active-1>=0 ? active-1 : countitem-1;
        other_2=active+1<countitem ? active+1: 0;
        changeSlider();
    }
    if(caffe.checked){}
        active=1;
        other_1=active-1>=0 ? active-1 : countitem-1;
        other_2=active+1<countitem ? active+1: 0;
        changeSlider();
    if(strawberry.checked){
        active=2;
        other_1=active-1>=0 ? active-1 : countitem-1;
        other_2=active+1<countitem ? active+1: 0;
        changeSlider();
    }
    if(unicorn.checked){
        active=3;
        other_1=active-1>=0 ? active-1 : countitem-1;
        other_2=active+1<countitem ? active+1: 0;
        changeSlider();
    }
}

//Shopping Cart

const cartbtns = document.querySelectorAll('.item .cart , .item.active .cart , .item.other_1 .cart , .item.other_2 .cart,.mob');

const cart = document.querySelector('.shopping span');
let count=0;

cartbtns.forEach(element =>{
    element.onclick=function(){
    if(count>=99){
        window.alert('Too many drinks');
    }
    else{
        count++;
        cart.innerHTML=count;
    }
}
});

