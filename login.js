import { auth, db } from "./firebase.js";


import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
updateProfile
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


import {
doc,
setDoc,
getDoc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";



const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");




// إنشاء حساب

document.getElementById("registerBtn").addEventListener("click", async ()=>{


if(!name.value || !email.value || !phone.value || !password.value){

alert("يرجى تعبئة جميع البيانات");

return;

}



try{


const userCredential =
await createUserWithEmailAndPassword(
auth,
email.value,
password.value
);



await updateProfile(
userCredential.user,
{
displayName:name.value
}
);



await setDoc(
doc(db,"users",userCredential.user.uid),
{

name:name.value,

email:email.value,

phone:phone.value

}

);



alert("✅ تم إنشاء الحساب بنجاح");


window.location.href="index.html";



}catch(error){


alert(error.message);


}



});






// تسجيل الدخول

document.getElementById("loginBtn").addEventListener("click", async ()=>{


if(!email.value || !password.value){

alert("أدخل البريد الإلكتروني وكلمة المرور");

return;

}



try{


const userCredential =
await signInWithEmailAndPassword(
auth,
email.value,
password.value
);



const uid =
userCredential.user.uid;



const userDoc =
await getDoc(
doc(db,"users",uid)
);



if(userDoc.exists()){


const userData =
userDoc.data();



alert(`

✅ تم تسجيل الدخول بنجاح


أهلاً ${userData.name} 👋


📧 البريد:
${userData.email}


📱 الرقم:
${userData.phone}

`);




}else{


alert("تم تسجيل الدخول ولكن بيانات المستخدم غير موجودة");


}



window.location.href="index.html";



}catch(error){


alert("❌ البريد الإلكتروني أو كلمة المرور غير صحيحة");


}



});