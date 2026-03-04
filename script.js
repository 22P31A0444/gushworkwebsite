window.addEventListener("scroll", function(){

let header = document.querySelector(".header");

if(window.scrollY > 80){
header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
}else{
header.style.boxShadow = "none";
}

});



const faq = document.querySelectorAll(".faq-question");

faq.forEach(q => {
  q.addEventListener("click", () => {

    const parent = q.parentElement;
    parent.classList.toggle("active");

    const arrow = q.querySelector(".arrow");

    if(parent.classList.contains("active")){
      arrow.textContent = "⌃";
    } else {
      arrow.textContent = "⌄";
    }

  });
});

document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let phone = document.getElementById("phone").value.trim();
let msg = document.getElementById("formMsg");

if(name === "" || email === "" || phone === ""){
msg.style.color = "red";
msg.innerText = "Please fill all required fields";
return;
}

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){
msg.style.color = "red";
msg.innerText = "Enter valid email address";
return;
}

if(phone.length < 10){
msg.style.color = "red";
msg.innerText = "Enter valid phone number";
return;
}

msg.style.color = "green";
msg.innerText = "Form submitted successfully!";

document.getElementById("contactForm").reset();

});