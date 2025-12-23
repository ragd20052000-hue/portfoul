// Dark Mode
const darkModeBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode");
}

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "darkMode",
    document.body.classList.contains("dark-mode")
      ? "enabled"
      : "disabled"
  );
});

// Projects Data
const projects = [
  { title: "Portfolio Website", category: "web", description: "Personal portfolio using HTML, CSS, JS." },
  { title: "Calculator", category: "web", description: "Simple JavaScript calculator." },
  { title: "AI Chatbot", category: "python", description: "AI chatbot using Python." },
  { title: "Logo Design", category: "design", description: "Creative logo design project." }
];

const projectContainer = document.getElementById("projectContainer");

function displayProjects(list) {
  projectContainer.innerHTML = "";
  list.forEach(project => {
    const div = document.createElement("div");
    div.className = "project";
    div.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>`;
    projectContainer.appendChild(div);
  });
}

function filterProjects(category) {
  if (category === "all") {
    displayProjects(projects);
  } else {
    displayProjects(projects.filter(p => p.category === category));
  }
}

displayProjects(projects);

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";

  if (name.value.trim() === "") {
    document.getElementById("nameError").textContent = "Name is required";
    valid = false;
  }

  if (email.value.trim() === "" || !email.value.includes("@")) {
    document.getElementById("emailError").textContent = "Valid email is required";
    valid = false;
  }

  if (message.value.trim() === "") {
    document.getElementById("messageError").textContent = "Message is required";
    valid = false;
  }

  if (valid) {
    alert("Message sent successfully!");
    this.reset();
  }
});
