let image = document.querySelector('#image')
let name = document.querySelector('#name')
let price = document.querySelector('#price')
let category = $('#category')
let form = document.querySelector('.crud-form')
container = document.querySelector('.product .container')
let btn = document.querySelector('btn')
let data
let storedData = localStorage.getItem('products')
if(storedData){
    data = JSON.parse(storedData)
}else{
 data = []
}
form.onsubmit = function(e){
    e.preventDefault()
    let proName = name.value.trim().toUpperCase()
    let proCat = $('#category').val()
    let proPrice = +price.value.trim()
    let file = image.files[0]
    let reader = new FileReader() 
    reader.onload = function(){
            const productData = {
            proName , proPrice ,proCat,proImage:reader.result
            }
            data.push(productData)
            localStorage.setItem('products' , JSON.stringify(data))
            form.reset()
            displayProducts()
        }
        reader.readAsDataURL(file)
    }
function displayProducts(){
    let cards = data.map((item , index)=>{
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
                    <div onclick="deleteProduct(${index})" class="circle delete">
                        <i class="fa-solid fa-x"></i>
                    </div>
                </div>`
    }).join(' ')
    container.innerHTML = cards 
}
displayProducts()

function deleteProduct(index){
data.splice(index , 1)
if(!data.length){
    localStorage.removeItem('products')
}else{
    localStorage.setItem('products', JSON.stringify(data))
}
displayProducts()
}


$(window).on("load",function(){
    setTimeout(function(){
        $(".loader").fadeOut(800);
    },1000)
});