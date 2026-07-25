// ======================
// المنتجات
// ======================

const products = [

{
name:" ساعة ذكية   ",
price:199,
oldPrice:249,
discount:20,
category:" ساعات ",
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMfrduF8c4xgZG0evaBucAMK5aiilLngmGIuLy3fEapw&s=10"
},

{
name:"سماعة بلوتوث",
price:149,
category:"إلكترونيات",
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaBagDcqWnwlDIJ-8Dn7apsn-1l3Ry0PHgsVvPJwGBrQ&s=10"
},

{
name:" كيبورد العاب",
price:249,
oldPrice:249,
category:"الكترونيات",
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsW78hR2qIwhNb2h-4_oCLRVJLvb8h-JhMbEYHL2t-RQ&s=10"
}

];



// ======================
// البحث
// ======================

function searchProducts(){

const search = document.getElementById("search");

if(!search) return;


const value = search.value.toLowerCase();


document.querySelectorAll(".product").forEach(product=>{


const name = product.dataset.name.toLowerCase();


product.style.display =
name.includes(value)
?
"block"
:
"none";


});


}





// ======================
// السلة
// ======================


function addToCart(id){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let product = products[id];

let existing = cart.find(
item => item.name === product.name
);


if(existing){

existing.quantity = (existing.quantity || 1) + 1;

}else{


cart.push({

...product,

quantity:1

});


}


localStorage.setItem(
"cart",
JSON.stringify(cart)
);


updateCounters();


alert("🛒 تمت إضافة المنتج إلى السلة");


}





// ======================
// المفضلة
// ======================


let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];



function addFavorite(id){


const product = products[id];



const exists = favorites.some(
item => item.name === product.name
);



if(exists){

alert("❤️ المنتج موجود بالفعل");

return;

}



favorites.push(product);



localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);



updateCounters();



let hearts =
document.querySelectorAll(".heart");


if(hearts[id]){

hearts[id].innerHTML="❤️";

}



alert("❤️ تمت الإضافة للمفضلة");


}






// ======================
// تحديث العدادات
// ======================


function updateCounters(){


let cart =
JSON.parse(localStorage.getItem("cart")) || [];


let fav =
JSON.parse(localStorage.getItem("favorites")) || [];



const cartCount =
document.getElementById("cartCount");


const favCount =
document.getElementById("favCount");



if(cartCount){

cartCount.innerHTML = cart.length;

}



if(favCount){

favCount.innerHTML = fav.length;

}


}


updateCounters();





// ======================
// الأقسام
// ======================


function filterCategory(category){


document.querySelectorAll(".product")
.forEach((card,index)=>{


if(products[index].category === category){

card.style.display="block";

}else{

card.style.display="none";

}


});


}





function showAllProducts(){


document.querySelectorAll(".product")
.forEach(card=>{

card.style.display="block";

});


}





// ======================
// الأقسام العلوية
// ======================


function showOffers(){


document.querySelectorAll(".product")
.forEach(card=>{


if(card.dataset.sale === "true"){

card.style.display="block";

}else{

card.style.display="none";

}


});


}




function showBestSelling(){


document.querySelectorAll(".product")
.forEach(card=>{


card.style.display="block";


});


alert("🔥 الأكثر مبيعاً");


}





function showNewProducts(){


document.querySelectorAll(".product")
.forEach((card,index)=>{


if(index === 0){

card.style.display="block";

}else{

card.style.display="none";

}


});


}






// ======================
// الترحيب
// ======================


const user =
JSON.parse(localStorage.getItem("user"));

const welcome =
document.getElementById("welcome");


if(user && welcome){

welcome.innerHTML =
`مرحبًا ${user.name} 👋`;

}