function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

/* ================= CONTACT FORM SUBMISSION (UPDATED) ================= */

document.getElementById("contactForm")?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
        name: this.name.value,
        email: this.email.value,
        phone: this.phone.value,
        course: this.course.value,
        message: this.message.value
    };

    try {
        const response = await fetch("/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert("✅ Thank you! Your enquiry has been submitted successfully.");
            this.reset();
        } else {
            alert("❌ Submission failed. Please try again.");
        }
    } catch (error) {
        alert("❌ Server error. Please try again later.");
    }
});

/* ================= FADE-IN SECTIONS & BACK TO TOP ================= */

const sections = document.querySelectorAll('.section');
const backBtn = document.getElementById('backToTop');

function checkSectionVisibility() {
    const triggerBottom = window.innerHeight / 5 * 4;
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < triggerBottom) {
            section.classList.add('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ================= HERO BUTTON HOVER ================= */

const heroButton = document.querySelector('.hero button');
if (heroButton) {
    heroButton.addEventListener('mouseenter', () => {
        heroButton.style.transform = 'scale(1.05)';
    });
    heroButton.addEventListener('mouseleave', () => {
        heroButton.style.transform = 'scale(1)';
    });
}

/* ================= COURSE BUTTON HOVER ================= */

const courseButtons = document.querySelectorAll('.course-box button');
courseButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'scale(1.05)';
        btn.style.opacity = '0.9';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'scale(1)';
        btn.style.opacity = '1';
    });
});

/* ================= SCROLL EVENT ================= */

window.addEventListener('scroll', () => {
    checkSectionVisibility();
    if (backBtn) {
        backBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
    }
});

/* ================= INITIAL CHECK ================= */

checkSectionVisibility();

/* ===================== COURSE DETAILS DATA ===================== */

const courseDetails = {
    "Web Development": {
        duration: "6 Months",
        eligibility: "10+2 / Any Graduate",
        tools: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
        syllabus: [
            "HTML5 & CSS3",
            "JavaScript ES6",
            "Responsive Design",
            "React Basics",
            "Backend with Node",
            "Project Deployment"
        ]
    },
    "Python Programming": {
        duration: "4 Months",
        eligibility: "Any Graduate",
        tools: ["Python", "Django", "Flask"],
        syllabus: [
            "Python Basics",
            "OOPS",
            "File Handling",
            "Django Framework",
            "Mini Projects"
        ]
    }
};

function openCourseDetails(courseName) {
    const modal = document.getElementById("courseDetailsModal");
    modal.style.display = "block";

    const data = courseDetails[courseName];
    document.getElementById("cd-title").innerText = courseName;
    document.getElementById("cd-desc").innerHTML = `
        <div class="cd-section">
            <h4>Duration</h4>
            <p>${data.duration}</p>
        </div>
        <div class="cd-section">
            <h4>Eligibility</h4>
            <p>${data.eligibility}</p>
        </div>
        <div class="cd-section">
            <h4>Tools</h4>
            <ul class="cd-list">${data.tools.map(t => `<li>${t}</li>`).join("")}</ul>
        </div>
        <div class="cd-section">
            <h4>Syllabus</h4>
            <ul class="cd-list">${data.syllabus.map(s => `<li>${s}</li>`).join("")}</ul>
        </div>
    `;
}

function closeCourseDetails() {
    document.getElementById("courseDetailsModal").style.display = "none";
}

/* ===================== COURSE PAGE REDIRECT ===================== */

function viewDetails(courseName) {
    window.location.href =
        "course-details.html?course=" + encodeURIComponent(courseName);
}

/* ===================== QUICK ENQUIRY DATA ===================== */

const courseData = {
    "Web Development": { duration: "3 Months", fees: "₹15,000" },
    "Python Programming": { duration: "2 Months", fees: "₹12,000" },
    "Data Science": { duration: "4 Months", fees: "₹25,000" },
    "Java Programming": { duration: "3 Months", fees: "₹14,000" },
    "Android Development": { duration: "3 Months", fees: "₹16,000" },
    "Graphic Designing": { duration: "2 Months", fees: "₹10,000" },
    "Digital Marketing": { duration: "2 Months", fees: "₹12,000" },
    "React JS": { duration: "2.5 Months", fees: "₹18,000" },
    "Cyber Security": { duration: "3 Months", fees: "₹20,000" },
    "Machine Learning": { duration: "4 Months", fees: "₹28,000" },
    "Cloud Computing": { duration: "3 Months", fees: "₹22,000" },
    "Artificial Intelligence": { duration: "4 Months", fees: "₹30,000" }
};

function openQuickEnquiry(courseName) {
    document.getElementById("quickEnquiryModal").style.display = "block";
    document.getElementById("qe-course").innerText =
        "Course Selected: " + courseName;

    document.getElementById("qe-duration").innerText =
        "Duration: " + courseData[courseName].duration;
    document.getElementById("qe-fees").innerText =
        "Fees: " + courseData[courseName].fees;
}

function closeQuickEnquiry() {
    document.getElementById("quickEnquiryModal").style.display = "none";
}

/* ===================== QUICK ENQUIRY SUBMISSION (UPDATED) ===================== */

async function submitQuickEnquiry() {
    const name = document.getElementById("qe-name").value;
    const email = document.getElementById("qe-email").value;
    const phone = document.getElementById("qe-phone").value;

    const course = document.getElementById("qe-course").innerText
        .replace("Course Selected:", "").trim();

    if (!name || !email || !phone) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch("/enquiry", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, phone, course })
        });

        if (response.ok) {
            alert("✅ Enquiry submitted successfully!");
            document.getElementById("qe-name").value = "";
            document.getElementById("qe-email").value = "";
            document.getElementById("qe-phone").value = "";
            closeQuickEnquiry();
        } else {
            alert("❌ Failed to submit enquiry");
        }
    } catch (error) {
        alert("❌ Server error. Please try again later.");
    }
}
