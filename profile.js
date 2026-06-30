// ========================================
// GET FORM ELEMENTS
// ========================================

const profileForm = document.getElementById("profileForm");

const photo = document.getElementById("photo");
const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const locationInput = document.getElementById("location");
const bio = document.getElementById("bio");

const skills = document.getElementById("skills");

const github = document.getElementById("github");
const linkedin = document.getElementById("linkedin");
const portfolio = document.getElementById("portfolio");

const resume = document.getElementById("resume");

const project1 = document.getElementById("project1");
const projectDesc1 = document.getElementById("projectDesc1");

const project2 = document.getElementById("project2");
const projectDesc2 = document.getElementById("projectDesc2");

const project3 = document.getElementById("project3");
const projectDesc3 = document.getElementById("projectDesc3");



// ========================================
// LOAD OLD PROFILE
// ========================================

const savedProfile = JSON.parse(localStorage.getItem("profile"));

if (savedProfile) {

    name.value = savedProfile.name || "";
    email.value = savedProfile.email || "";
    phone.value = savedProfile.phone || "";
    locationInput.value = savedProfile.location || "";
    bio.value = savedProfile.bio || "";

    skills.value = savedProfile.skills ?
        savedProfile.skills.join(", ") : "";

    github.value = savedProfile.github || "";
    linkedin.value = savedProfile.linkedin || "";
    portfolio.value = savedProfile.portfolio || "";

}
// ========================================
// SAVE PROFILE
// ========================================

profileForm.addEventListener("submit", function (e) {

    e.preventDefault();

    // Projects Array

    const projects = [

        {
            title: project1.value,
            description: projectDesc1.value
        },

        {
            title: project2.value,
            description: projectDesc2.value
        },

        {
            title: project3.value,
            description: projectDesc3.value
        }

    ];



    // Skills Array

    const skillsArray = skills.value
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");



    // Profile Object

    const profile = {

        name: name.value,
        email: email.value,
        phone: phone.value,
        location: locationInput.value,
        bio: bio.value,

        photo: photoData,

        github: github.value,
        linkedin: linkedin.value,
        portfolio: portfolio.value,

        skills: skillsArray,

        projects: projects

    };



    // Save in LocalStorage

    localStorage.setItem("profile", JSON.stringify(profile));



    alert("Profile Saved Successfully!");



    window.location.href = "dashboard.html";

});
// ========================================
// PROFILE PHOTO PREVIEW
// ========================================

let photoData = "";

photo.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        photoData = e.target.result;

    };

    reader.readAsDataURL(file);

});



// ========================================
// LOAD SAVED PHOTO
// ========================================

if (savedProfile && savedProfile.photo) {

    photoData = savedProfile.photo;

}



// ========================================
// FORM VALIDATION
// ========================================

profileForm.addEventListener("submit", function (e) {

    if (name.value.trim() === "") {

        alert("Please Enter Your Name");

        e.preventDefault();

        return;

    }

    if (email.value.trim() === "") {

        alert("Please Enter Email");

        e.preventDefault();

        return;

    }

    if (phone.value.trim() === "") {

        alert("Please Enter Phone Number");

        e.preventDefault();

        return;

    }

});



// ========================================
// SAVE PHOTO IN LOCALSTORAGE
// ========================================

profileForm.addEventListener("submit", function () {

    const profile = JSON.parse(localStorage.getItem("profile"));

    profile.photo = photoData;

    localStorage.setItem("profile", JSON.stringify(profile));

});



// ========================================
// AUTO FILL LOGIN EMAIL
// ========================================

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (loggedInUser && !email.value) {

    email.value = loggedInUser.email;

}