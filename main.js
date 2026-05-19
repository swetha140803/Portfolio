const roles = [
  "Frontend Developer",
  "Web Developer",
  "Angular Beginner"
];



let roleIndex = 0;

let characterIndex = 0;

let currentText = "";



const typingText = document.getElementById("typing-text");



function typeText() {

  if (characterIndex < roles[roleIndex].length) {

    currentText += roles[roleIndex].charAt(characterIndex);

    typingText.textContent = currentText;

    characterIndex++;

    setTimeout(typeText, 100);

  }

  else {

    setTimeout(eraseText, 1200);

  }

}



function eraseText() {

  if (characterIndex > 0) {

    currentText = currentText.slice(0, -1);

    typingText.textContent = currentText;

    characterIndex--;

    setTimeout(eraseText, 50);

  }

  else {

    roleIndex++;

    if (roleIndex >= roles.length) {

      roleIndex = 0;

    }

    setTimeout(typeText, 500);

  }

}


document.addEventListener("DOMContentLoaded", () => {

  typeText();

});
const menuIcon = document.getElementById("menu-icon");

const navbar = document.querySelector(".navbar");



menuIcon.onclick = () => {

navbar.classList.toggle("active");

};