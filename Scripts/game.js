$(window).scroll(function(){
  $('.toTop').toggleClass('show',$(window).scrollTop()>=$('.product').offset().top)
})
$('.toTop').click(()=>{
  $('html , body').animate({scrollTop: 0},400)
})

let lastScroll = 0
$(window).scroll(function(){
  let currentScroll = $(this).scrollTop()
  if(currentScroll <= 0){
    $('nav').removeClass('show')
    lastScroll = currentScroll
    return
  }
  if(currentScroll > lastScroll){
    $('nav').addClass('hide').removeClass('show')
  }else{
    $('nav').removeClass('hide').addClass('show')
  }
  lastScroll = currentScroll
})

container = document.querySelector('.product .container')
let storedData = localStorage.getItem('products')
const static = [
  {
  proName : " Uncharted 4: A Thief's End ",
  proPrice:50,
  proCat:"Action",
  proImage:'./Images/84c61b9c3d82d9e804daceeb978ffff9.webp'
  },
  {
  proName : " Clair Obscur: Expedition 33",
  proPrice:60,
  proCat:"Action",
  proImage:'./Images/ClairObscurExpedition33Artwork.jpg'
  },
  {
  proName : "Red Dead Redemption 2",
  proPrice: 60,
  proCat: "Action",
  proImage:'./Images/296e788aaa4f4c9c65ebbf87f31ef68d.webp'
  },
  {
  proName : "God of War Ragnarök",
  proPrice: 60,
  proCat: "Action",
  proImage:'./Images/images.jpg'
  },
  {
  proName : "Spider-Man: Miles Morales",
  proPrice: 60,
  proCat: "Action",
  proImage:'./Images/download.jpg'
  },
  {
  proName : "the last of us remastered",
  proPrice: 60,
  proCat: "Action",
  proImage:'./Images/afca124bf35229da8841d24ab2ca8c0f.webp'
  },
  {
  proName : "Cyberpunk 2077",
  proPrice: 60,
  proCat: "Action",
  proImage:'./Images/bf0109c447eed4535b5775416ff7580d.webp'
  },
  {
  proName : "Ghost of Tsushima",
  proPrice: 60,
  proCat: "Action",
  proImage:'./Images/bd40ba07b99a4e35640c1b68e58e31d4.jpg'
  },
]
let data
if(storedData){
  data = JSON.parse(storedData)
}else{
  data = static
}

let cards = data.map((item)=>{
        return`<div class="card wow animate__animated animate__slideInUp">
                    <div class="card-image">
                        <img src="${item.proImage}" alt="">
                    </div>
                    <div class="card-text">
                        <div class="price">
                            <span>${item.proCat}</span>
                            <span>$ ${item.proPrice}</span>
                        </div>
                        <p>${item.proName}</p>
                    </div>
                    <div class="circle delete">
                        <i class="fa-solid fa-arrow-up"></i>
                    </div>
                </div>`
                console.log(item.proImage);
    }).join(' ')
    container.innerHTML = cards
    
