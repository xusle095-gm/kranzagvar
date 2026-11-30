
// 1. Өнөөдрийн он сар өдөр, цаг
function tick(){var d=new Date(),p=n=>String(n).padStart(2,"0");
document.getElementById("today").textContent=d.getFullYear()+" оны "+(d.getMonth()+1)+" сарын "+d.getDate()+" өдөр";
document.getElementById("clock").textContent=p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds());}
tick();setInterval(tick,1000);
// 2. Гарчиг үсэг үсгээр бичигдэх хөдөлгөөн
var t=document.getElementById("typed");
if(t){var s=t.dataset.text,i=0;(function f(){t.textContent=s.slice(0,i++);if(i<=s.length)setTimeout(f,70)})();}
// 3. Тоо өсөх хөдөлгөөн
document.querySelectorAll(".count").forEach(function(e){var n=+e.dataset.n,c=0,st=Math.ceil(n/60);
var id=setInterval(function(){c+=st;if(c>=n){c=n;clearInterval(id)}e.textContent=c},30)});
// 4. Хэрэглэгч бүртгэх, нэвтрэх (localStorage)
var users=JSON.parse(localStorage.getItem("users")||"[]");
var rf=document.getElementById("regForm");
if(rf)rf.onsubmit=function(e){e.preventDefault();var u=ru.value.trim();
 if(users.some(x=>x.u==u)){msg.textContent="Энэ нэр бүртгэлтэй байна.";return}
 users.push({u:u,e:re.value,p:rp.value});localStorage.setItem("users",JSON.stringify(users));
 msg.className="text-success";msg.textContent="Амжилттай бүртгэгдлээ! Нэвтэрнэ үү.";setTimeout(()=>location="login.html",1200)};
var lf=document.getElementById("loginForm");
if(lf)lf.onsubmit=function(e){e.preventDefault();
 var f=users.find(x=>x.u==lu.value&&x.p==lp.value);
 if(f){localStorage.setItem("current",f.u);location="index.html"}else msg.textContent="Нэр эсвэл нууц үг буруу байна."};
var cur=localStorage.getItem("current");
if(cur)document.getElementById("userbox").innerHTML='<i class="bi bi-person-check-fill"></i> Сайн уу, '+cur+' | <a href="#" id="out">Гарах</a>',
 document.getElementById("out").onclick=function(){localStorage.removeItem("current");location="index.html"};
// 5. Захиалгын форм
var of=document.getElementById("orderForm");
if(of)of.onsubmit=function(e){e.preventDefault();alert("Таны захиалга хүлээн авлаа. Бид тантай удахгүй холбогдоно!");of.reset()};
