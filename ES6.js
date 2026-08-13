const studs = [
    {
        name: "Rahul",
        marks: {
            math: 85,
            science: 90,
            english: 80
        },
        rollNo: 101
    },
    {
        name: "Vaishali",
        marks: {
            math: 92,
            science: 88,
            english: 91
        },
        rollNo: 102
    }
];

const projects = [
    {
        name: "Gruvora Living",
        period: "Jul 2026 - Present",
        summary: "A production-ready booking platform with secure auth, real-time chat, PhonePe payments, and webhook verification.",
        tech: ["HTML", "CSS", "JavaScript", "FastAPI", "Redis"],
        link: "https://www.gruvora.com/"
    },
    {
        name: "Gharsetu",
        period: "Apr 2026 - May 2026",
        summary: "A real-estate SaaS platform with FastAPI NLP search, property discovery, and Redis caching for performance.",
        tech: ["React", "FastAPI", "MongoDB", "Redis"],
        link: "https://www.gharsetu.com/"
    },
    {
        name: "VaaniX AI",
        period: "Jan 2026 - Feb 2026",
        summary: "A conversational AI workspace for code generation, document analysis, multilingual interactions, and workflow assistance.",
        tech: ["TypeScript", "Python", "MongoDB", "FastAPI"],
        link: "https://www.vaanix.in/"
    }
];

const skills = [
    "Python",
    "JavaScript",
    "C/C++",
    "FastAPI",
    "React.js",
    "MongoDB",
    "Redis",
    "Tailwind CSS",
    "Socket.IO",
    "Payment Gateway Integration",
    "Critical Thinking",
    "Problem Solving"
];

const projectGrid = document.querySelector("#projectGrid");
const skillCloud = document.querySelector("#skillCloud");
const year = document.querySelector("#year");
const statNodes = document.querySelectorAll("[data-count]");

const buildProjects = () => {
    if (!projectGrid) {
        return;
    }

    projectGrid.innerHTML = projects
        .map((project) => `
            <article class="project-card reveal">
                <p class="eyebrow">${project.period}</p>
                <h4>${project.name}</h4>
                <p>${project.summary}</p>
                <div class="tags">
                    ${project.tech.map((tech) => `<span>${tech}</span>`).join("")}
                </div>
                <p style="margin-top: 16px;"><a href="${project.link}" target="_blank" rel="noreferrer">Open live site</a></p>
            </article>
        `)
        .join("");
};

const buildSkills = () => {
    if (!skillCloud) {
        return;
    }

    skillCloud.innerHTML = skills.map((skill) => `<span class="reveal">${skill}</span>`).join("");
};

const animateCounter = (element) => {
    const target = Number(element.dataset.count || 0);
    const duration = 900;
    const startTime = performance.now();

    const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        element.textContent = Math.floor(progress * target).toString();

        if (progress < 1) {
            requestAnimationFrame(tick);
        } else {
            element.textContent = target.toString();
        }
    };

    requestAnimationFrame(tick);
};

const revealOnScroll = () => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    elements.forEach((element) => observer.observe(element));
};

const highlightNav = () => {
    const navLinks = document.querySelectorAll(".nav a");
    const sections = Array.from(navLinks)
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            navLinks.forEach((link) => link.classList.remove("active"));
            const activeLink = document.querySelector(`.nav a[href="#${entry.target.id}"]`);

            if (activeLink) {
                activeLink.classList.add("active");
            }
        });
    }, {
        threshold: 0.35
    });

    sections.forEach((section) => navObserver.observe(section));
};

document.addEventListener("DOMContentLoaded", () => {
    buildProjects();
    buildSkills();
    revealOnScroll();
    highlightNav();
    statNodes.forEach(animateCounter);

    if (year) {
        year.textContent = `Updated ${new Date().getFullYear()}`;
    }
});


