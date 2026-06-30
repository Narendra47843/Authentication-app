// ==============================
// LOAD USER DATA
// ==============================

// Login/Register se saved data
const user = JSON.parse(localStorage.getItem("loggedInUser"));
const profile = JSON.parse(localStorage.getItem("profile"));


// ==============================
// HERO SECTION
// ==============================

if (user) {

    const userName = document.getElementById("userName");

    if (userName) {
        userName.textContent = user.name;
    }

}


// ==============================
// ABOUT SECTION
// ==============================

if (profile) {

    document.getElementById("aboutName").textContent =
        profile.name || "User";

    document.getElementById("aboutBio").textContent =
        profile.bio || "No Bio Added";

    document.getElementById("aboutEmail").textContent =
        profile.email || "Not Available";

    document.getElementById("aboutPhone").textContent =
        profile.phone || "Not Available";

    document.getElementById("aboutLocation").textContent =
        profile.location || "India";

}



// ==============================
// CONTACT SECTION
// ==============================

if (profile) {

    document.getElementById("contactEmail").textContent =
        profile.email || "";

    document.getElementById("contactPhone").textContent =
        profile.phone || "";

    document.getElementById("contactLocation").textContent =
        profile.location || "";

}
// ==============================
// PROFILE IMAGE
// ==============================

if (profile) {

    const profileImage = document.getElementById("profileImage");

    if (profile.photo) {
        profileImage.src = profile.photo;
    }

}



// ==============================
// GITHUB LINK
// ==============================

if (profile && profile.github) {

    document.getElementById("githubLink").href = profile.github;

    document.getElementById("githubBtn").href = profile.github;

}



// ==============================
// LINKEDIN LINK
// ==============================

if (profile && profile.linkedin) {

    document.getElementById("linkedinLink").href = profile.linkedin;

    document.getElementById("linkedinBtn").href = profile.linkedin;

}



// ==============================
// DOWNLOAD RESUME
// ==============================

const resumeBtn = document.querySelector(".primary-btn");

if (resumeBtn && profile && profile.resume) {

    resumeBtn.href = profile.resume;

    resumeBtn.setAttribute("download", "");

}



// ==============================
// OPEN LINKS IN NEW TAB
// ==============================

const socialLinks = document.querySelectorAll(".social-icons a");

socialLinks.forEach(link => {

    link.setAttribute("target", "_blank");

});

document.querySelectorAll(".contact-btn").forEach(link => {

    link.setAttribute("target", "_blank");

});
// ==============================
// THEME TOGGLE
// ==============================

const themeBtn = document.querySelector(".theme-toggle");

let darkMode = true;

themeBtn.addEventListener("click", () => {

    if (darkMode) {

        document.documentElement.style.setProperty("--bg", "#f5f5f5");
        document.documentElement.style.setProperty("--card", "#ffffff");
        document.documentElement.style.setProperty("--white", "#111111");
        document.documentElement.style.setProperty("--text", "#444444");

        document.body.style.background = "#f5f5f5";

        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

    } else {

        document.documentElement.style.setProperty("--bg", "#0b0f19");
        document.documentElement.style.setProperty("--card", "#131b2f");
        document.documentElement.style.setProperty("--white", "#ffffff");
        document.documentElement.style.setProperty("--text", "#b8c1d9");

        document.body.style.background = "#0b0f19";

        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

    darkMode = !darkMode;

});



// ==============================
// BACK TO TOP BUTTON
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});



// ==============================
// SMOOTH ACTIVE NAV LINK
// ==============================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});
// ==============================
// LOGIN CHECK
// ==============================

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!loggedInUser) {

    window.location.href = "index.html";

}



// ==============================
// LOGOUT
// ==============================

const logoutBtn = document.getElementById("logout");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function (e) {

        e.preventDefault();

        localStorage.removeItem("loggedInUser");

        alert("Logged Out Successfully!");

        window.location.href = "index.html";

    });

}



// ==============================
// PROFILE COMPLETION
// ==============================

const profileStatus = document.getElementById("profileStatus");

if (profileStatus && profile) {

    if (

        profile.name &&
        profile.bio &&
        profile.phone &&
        profile.github &&
        profile.linkedin

    ) {

        profileStatus.innerHTML = "✅ Profile Complete";

    }

    else {

        profileStatus.innerHTML = "⚠ Complete Your Profile";

    }

}



// ==============================
// DYNAMIC SKILLS
// ==============================

const skillsContainer = document.querySelector(".skills-container");

if (profile && profile.skills) {

    skillsContainer.innerHTML = "";

    profile.skills.forEach(skill => {

        skillsContainer.innerHTML += `

        <div class="skill-card">

            <i class="fa-solid fa-code"></i>

            <h3>${skill}</h3>

        </div>

        `;

    });

}



// ==============================
// DYNAMIC PROJECTS
// ==============================

const projectsContainer = document.querySelector(".projects-container");

if (profile && profile.projects) {

    projectsContainer.innerHTML = "";

    profile.projects.forEach(project => {

        projectsContainer.innerHTML += `

        <div class="project-card">

            <h3>${project.title}</h3>

            <p>${project.description}</p>

        </div>

        `;

    });

}
// ==========================
// PROFILE PHOTO
// ==========================

const profileImage = document.getElementById("profileImage");
const defaultIcon = document.getElementById("defaultIcon");

// const profile = JSON.parse(localStorage.getItem("profile"));

if (profile && profile.photo) {

    profileImage.src = profile.photo;

    profileImage.style.display = "block";

    defaultIcon.style.display = "none";

}