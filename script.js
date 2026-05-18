/* FIREBASE IMPORTS */

import { initializeApp } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getFirestore, collection, addDoc } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuKD4ztVUKJqIXkLOJeaoW8unQRO2CpfI",
  authDomain: "codewithdarwin.firebaseapp.com",
  projectId: "codewithdarwin",
  storageBucket: "codewithdarwin.firebasestorage.app",
  messagingSenderId: "966996214513",
  appId: "1:966996214513:web:eef7685f07122aee7e9f50"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});
const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach((el) => observer.observe(el));

/* TYPING ANIMATION */

const typingText = document.getElementById("typing-text");

const words = [

    "Learn HTML",
    "Learn CSS",
    "Learn Python",
    "Become a Web Developer",
    "Start Your Tech Journey"

];

let wordIndex = 0;

let charIndex = 0;

let isDeleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(isDeleting){

        typingText.textContent =
        currentWord.substring(0, charIndex--);

    }else{

        typingText.textContent =
        currentWord.substring(0, charIndex++);

    }

    let speed = isDeleting ? 50 : 100;

    if(!isDeleting && charIndex === currentWord.length){

        speed = 1500;

        isDeleting = true;

    }else if(isDeleting && charIndex === 0){

        isDeleting = false;

        wordIndex = (wordIndex + 1) % words.length;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();

/* ENROLLMENT FORM */

const enrollmentForm =
document.getElementById("enrollment-form");

enrollmentForm.addEventListener("submit",
async (e) => {

    e.preventDefault();

    const name =
    document.getElementById("name").value;

    const email =
    document.getElementById("email").value;

    const phone =
    document.getElementById("phone").value;

    const course =
    document.getElementById("course").value;

    const classType =
    document.getElementById("class-type").value;

    const message =
    document.getElementById("message").value;

    try{

        await addDoc(collection(db, "students"), {

            name,
            email,
            phone,
            course,
            classType,
            message,
            createdAt: new Date()

        });

        alert("Enrollment Successful!");

        enrollmentForm.reset();

    }catch(error){

        console.error(error);

        alert("Something went wrong.");

    }

});