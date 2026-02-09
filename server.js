// server.js

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const nodemailer = require("nodemailer");

const Contact = require("./models/Contact");
const Enquiry = require("./models/Enquiry");

const app = express();
const PORT = 5000;

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

/* ================= MONGODB ================= */
mongoose
    .connect(
        "mongodb+srv://admin:admin123@cluster0.us0zokx.mongodb.net/skillnest?retryWrites=true&w=majority"
    )
    .then(() => console.log("✅ MongoDB Atlas Connected"))
    .catch((err) => console.log("❌ MongoDB Connection Error:", err));

/* ================= MAIL CONFIG ================= */
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "shyamapalanivel@gmail.com",
        pass: "fret pwok jluu xwvd"
    }
});

/* ================= ALL COURSE DETAILS (WITH BENEFITS) ================= */
const courses = {
    "Web Development": {
        duration: "3 Months",
        fees: "₹15,000",
        benefits: [
            "Build real-world websites",
            "Strong frontend fundamentals",
            "Project-based learning",
            "Placement guidance"
        ],
        curriculum: [
            "HTML, CSS, JavaScript",
            "React.js Basics",
            "Git & GitHub",
            "Final Capstone Project"
        ]
    },
    "Python Programming": {
        duration: "2 Months",
        fees: "₹12,000",
        benefits: [
            "Easy-to-learn programming language",
            "Strong logic building",
            "Used in AI & Data Science",
            "Hands-on projects"
        ],
        curriculum: [
            "Python Basics",
            "Data Structures",
            "OOP Concepts",
            "Projects & Applications"
        ]
    },
    "Data Science": {
        duration: "4 Months",
        fees: "₹25,000",
        benefits: [
            "High-demand career",
            "Work with real datasets",
            "Analytics & ML exposure",
            "Industry-oriented projects"
        ],
        curriculum: [
            "Analytics",
            "Machine Learning Basics",
            "Python for DS",
            "Final Projects"
        ]
    },
    "Java Programming": {
        duration: "3 Months",
        fees: "₹14,000",
        benefits: [
            "Object-oriented mastery",
            "Backend development skills",
            "Widely used in enterprises",
            "Strong foundation for Spring"
        ],
        curriculum: [
            "Core Java",
            "OOP Concepts",
            "Java Projects"
        ]
    },
    "Android Development": {
        duration: "3 Months",
        fees: "₹16,000",
        benefits: [
            "Build Android apps",
            "Google Play ready projects",
            "Industry tools exposure",
            "Real-time app development"
        ],
        curriculum: [
            "Java & Kotlin",
            "Android Studio",
            "App Development Projects"
        ]
    },
    "Graphic Designing": {
        duration: "2 Months",
        fees: "₹10,000",
        benefits: [
            "Creative skill development",
            "Freelancing opportunities",
            "UI/UX design basics",
            "Industry design tools"
        ],
        curriculum: [
            "Photoshop",
            "Illustrator",
            "Figma",
            "UI/UX Basics"
        ]
    },
    "Digital Marketing": {
        duration: "2 Months",
        fees: "₹12,000",
        benefits: [
            "Work on live campaigns",
            "Business growth strategies",
            "Freelancing opportunities",
            "Brand marketing skills"
        ],
        curriculum: [
            "SEO",
            "SEM",
            "Social Media Marketing",
            "Content Marketing"
        ]
    },
    "React JS": {
        duration: "2.5 Months",
        fees: "₹18,000",
        benefits: [
            "Modern frontend framework",
            "High-paying skill",
            "Component-based development",
            "Industry projects"
        ],
        curriculum: [
            "React Basics",
            "Frontend Development",
            "Projects with React"
        ]
    },
    "Cyber Security": {
        duration: "3 Months",
        fees: "₹20,000",
        benefits: [
            "Ethical hacking skills",
            "Security analyst preparation",
            "High demand field",
            "Hands-on labs"
        ],
        curriculum: [
            "Network Security",
            "Ethical Hacking",
            "Security Projects"
        ]
    },
    "Machine Learning": {
        duration: "4 Months",
        fees: "₹28,000",
        benefits: [
            "AI-based career path",
            "Predictive model building",
            "Real-world ML use cases",
            "Advanced Python usage"
        ],
        curriculum: [
            "ML Algorithms",
            "Real-world Projects",
            "Python for ML"
        ]
    },
    "Cloud Computing": {
        duration: "3 Months",
        fees: "₹22,000",
        benefits: [
            "Cloud deployment skills",
            "DevOps exposure",
            "AWS/Azure knowledge",
            "Enterprise-ready training"
        ],
        curriculum: [
            "AWS",
            "Azure",
            "GCP Deployment",
            "Cloud Projects"
        ]
    },
    "Artificial Intelligence": {
        duration: "4 Months",
        fees: "₹30,000",
        benefits: [
            "Future-ready career",
            "AI system development",
            "Deep learning exposure",
            "Research-based projects"
        ],
        curriculum: [
            "Neural Networks",
            "AI Systems",
            "Projects in AI"
        ]
    }
};

/* ================= CONTACT FORM ================= */
app.post("/contact", async (req, res) => {
    try {
        const contact = new Contact(req.body);
        await contact.save();

        await transporter.sendMail({
            from: '"SkillNest Institute" <shyamapalanivel@gmail.com>',
            to: req.body.email,
            subject: "Contact Received - SkillNest Institute",
            html: `
                <h2>Thank You for Contacting Us 📩</h2>
                <p>Dear <b>${req.body.name}</b>,</p>
                <p>We have received your message.</p>
                <p>Our team will contact you shortly.</p>
                <br>
                <p>Regards,<br><b>SkillNest Institute</b></p>
            `
        });

        res.status(201).json({
            success: true,
            message: "Contact form submitted successfully"
        });

    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

/* ================= ENQUIRY FORM ================= */
app.post("/enquiry", async (req, res) => {
    try {
        const enquiry = new Enquiry(req.body);
        await enquiry.save();

        const courseInfo = courses[req.body.course] || {};

        await transporter.sendMail({
            from: '"SkillNest Institute" <shyamapalanivel@gmail.com>',
            to: req.body.email,
            subject: "Course Enquiry Received - SkillNest Institute",
            html: `
                <h2>Course Enquiry Confirmation 📚</h2>
                <p>Dear <b>${req.body.name}</b>,</p>
                <p>You have enquired about <b>${req.body.course}</b>.</p>

                <p><strong>Duration:</strong> ${courseInfo.duration || "N/A"}</p>
                <p><strong>Fees:</strong> ${courseInfo.fees || "N/A"}</p>

                <p><strong>Benefits:</strong></p>
                <ul>
                    ${(courseInfo.benefits || []).map(b => `<li>${b}</li>`).join("")}
                </ul>

                <p><strong>Curriculum:</strong></p>
                <ul>
                    ${(courseInfo.curriculum || []).map(c => `<li>${c}</li>`).join("")}
                </ul>

                <p>Our team will contact you shortly.</p>
                <br>
                <p>Regards,<br><b>SkillNest Institute</b></p>
            `
        });

        res.status(201).json({
            success: true,
            message: "Enquiry submitted successfully"
        });

    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

/* ================= SERVER ================= */
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
