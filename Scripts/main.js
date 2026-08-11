// function initSlickSliders() {
//   $('.slider, .slider-1, .slider-2').each(function () {
//     if ($(this).hasClass('slick-initialized')) {
//       $(this).slick('unslick');
//     }
//   });
$(document).ready(function () {
  initSlickSliders();
});

  $('.slider').slick({
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: '.latest .prev',
    nextArrow: '.latest .next',
    autoplay: false,
    infinite: true,
    adaptiveHeight: true,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 1 } },
      { breakpoint: 992, settings: { slidesToShow: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } }
    ]
  });

  $('.slider-1').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: '.team .prev-1',
    nextArrow: '.team .next-1',
    autoplay: false,
    infinite: true,
    centerMode: false,
    adaptiveHeight: true,
    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 3 } },
      { breakpoint: 1200, settings: { slidesToShow: 2 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } }
    ]
  });

  $('.slider-2').slick({
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    adaptiveHeight: true,
    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 5 } },
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } }
    ]
  });






gsap.registerPlugin(ScrollTrigger)

ScrollTrigger.normalizeScroll(true)

let t1 = gsap.timeline({
  scrollTrigger:{
    trigger:'.plane',
    start: 'top top',
    end: '+=1200',
    pin:true ,
    pinType:'transform',
    scrub:1.2,
  }
})
t1.from('.card-1:nth-child(1)',{
  y:300,
  opacity:0,
  duration:1
})
t1.from('.card-1:nth-child(2)',{
  y:300,
  opacity:0,
  duration:1
})
t1.from('.card-1:nth-child(3)',{
  y:300,
  opacity:0,
  duration:1
})




$(window).scroll(function(){
  $('.toTop').toggleClass('show',$(window).scrollTop()>=$('.About').offset().top)
})
$('.toTop').click(()=>{
  $('html , body').animate({scrollTop: 0},400)
})


let lastScroll = 0
$(window).scroll(function(){
  let currentScroll = $(this).scrollTop()
  if(currentScroll > lastScroll){
    $('nav').addClass('hide')
  }else{
    $('nav').removeClass('hide')
  }
  lastScroll = currentScroll
})


$('.box').click(function(){
  $('.popup').css('display','flex').hide().fadeIn()
  $('.video')[0].play()
})

$('.popup').click(function(e){
  if(e.target == this){
    $('.video')[0].pause()
    $('.video')[0].currentTime = 0
    $(this).fadeOut()
  }
})


setTimeout(function(){
  
  let counter = document.querySelectorAll('.counter')

counter.forEach((ele ,index)=>{
  let target= +ele.dataset.target
  let count =0
  let interval = setInterval(()=>{
    count++
    if(index == [2]){
      ele.innerHTML = `${count} M+`
    }else{
      ele.innerHTML = `${count} +`
    }
    if( count >= target){
      clearInterval(interval)
    }
  },10)
})
},2000)

$('.title').click(function () {
  const sec = $(this).next('.sec');
  sec.slideToggle();
  $('.sec').not(sec).slideUp();
});


$('.menuHandler').click(function(){
  $('.menu').addClass('active')
})
$('.close').click(function(){
  $('.menu').removeClass('active')
})




