// MENU DATA (12 Real Food Items)
const menuItems = [
 { name: "Maggie", image: "images/Maggie.jpg" },
 { name: "Rasmalai", image: "images/rasmalaai.jpg" },
 { name: "Pasta", image: "images/pasta.jpg" },
 { name: "Paneer Naan", image: "images/paneer_naan.jpg" },
 { name: "Balusaahi", image: "images/balusaahi.jpg" },
 { name: "Chilli Potato", image: "images/chilli_potato.jpg" },
 { name: "Sandwich", image: "images/sandwich.jpg" },
 { name: "Noodles", image: "images/noodles.jpg" },
 { name: "Pizza", image: "images/pizza.jpg" },
 { name: "Coffee", image: "images/coffee.jpg" },
 { name: "Biryani", image: "images/biryani.jpg" },
 { name: "Burger", image: "images/burger.jpg" },
 { name: "Roll", image: "images/roll.jpg" }
];


// RENDER MENU ITEMS
const menuContainer = document.getElementById("menuContainer");
if(menuContainer){
  menuItems.forEach(item => {
  const div = document.createElement("div");
  div.className = "menu-item";
  div.innerHTML = `
    <img src="${item.image}" alt="${item.name}" />
    <h3>${item.name}</h3>
    <p>₹${item.price}</p>
    <button class="orderBtn" data-name="${item.name}" data-price="${item.price}">Order Now</button>
  `;
  menuContainer.appendChild(div);
});


// ORDER PROCESS
const orderPopup = document.getElementById("orderPopup");

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("orderBtn")) {
    if (!localStorage.getItem("loggedIn")) {
      alert("Please login first to order.");
      window.location.href = "login.html";
      return;
    }

    const food = e.target.dataset.name;
    const price = e.target.dataset.price;
    const qty = prompt(`How many plates of ${food}?`);
    if(!qty) return;
    const address = prompt("Enter your delivery address");
    if(!address) return;

    orderPopup.innerHTML = `<div class='popup-box'>Thanks for ordering <b>${food}</b>!<br>Only Cash On Delivery Available.</div>`;
    orderPopup.classList.remove("hidden");

    setTimeout(()=>orderPopup.classList.add("hidden"), 2500);
  }
});

// LOGIN SYSTEM
const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    localStorage.setItem("loggedIn", true);
    alert("Login Successful");
    window.location.href = "index.html";
  });
}

// FEEDBACK
const feedbackForm = document.getElementById("feedbackForm");
if(feedbackForm){
  feedbackForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    alert("Thanks for your feedback!");
  });
}

// JOB APPLY
const jobButtons = document.querySelectorAll(".applyBtn");
jobButtons.forEach(btn =>{
  btn.addEventListener("click", ()=>{
    const name = prompt("Enter your full name");
    const email = prompt("Enter your email");
    const address = prompt("Enter your address");
    const date = new Date();
    date.setDate(date.getDate() + Math.floor(Math.random()*5)+1);

    alert(`Thanks for applying!\nInterview Address: Chandigarh Sector 17 Star City Delicious Bite\nInterview Date: ${date.toDateString()}`);
  });
});
// JOB APPLICATION SYSTEM
document.getElementById("jobForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("jobName").value.trim();
  let email = document.getElementById("jobEmail").value.trim();
  let address = document.getElementById("jobAddress").value.trim();

  if (name === "" || email === "" || address === "") {
    alert("Please fill all fields.");
    return;
  }

  // Generate Interview Date (within next 3 days)
  let today = new Date();
  let interviewDate = new Date(today);
  interviewDate.setDate(today.getDate() + Math.floor(Math.random() * 3) + 1);

  // Generate Random Time (10 AM - 5 PM)
  let hour = Math.floor(Math.random() * 7) + 10;
  let minutes = Math.floor(Math.random() * 60);

  // Format
  let finalDate = interviewDate.toDateString();
  let finalTime = `${hour}:${minutes.toString().padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"}`;

  let popup = document.getElementById("jobPopup");
  popup.innerHTML = `
    <h3>Application Submitted ✅</h3>
    <p><strong>${name}</strong>, Your Interview Details:</p>
    <p>Date: <b>${finalDate}</b></p>
    <p>Time: <b>${finalTime}</b></p>
    <button class="btn" onclick="this.parentElement.classList.add('hidden')">OK</button>
  `;
  popup.classList.remove("hidden");

  document.getElementById("jobForm").reset();
});
// JOB APPLY BUTTON CLICK
document.querySelectorAll(".apply-btn").forEach(btn => {
  btn.addEventListener("click", function () {
    let job = this.getAttribute("data-job");

    let name = prompt("Enter your Name:");
    if (!name) return;

    let email = prompt("Enter your Email:");
    if (!email) return;

    let address = prompt("Enter your Address:");
    if (!address) return;

    // Interview Date
    let today = new Date();
    let interviewDate = new Date();
    interviewDate.setDate(today.getDate() + Math.floor(Math.random() * 3) + 1);

    // Time
    let hour = Math.floor(Math.random() * 7) + 10;
    let minutes = Math.floor(Math.random() * 60);

    let finalTime = `${hour}:${minutes.toString().padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"}`;

    let popup = document.getElementById("jobPopup");
    popup.innerHTML = `
      <h3>Application Submitted ✅</h3>
      <p><b>Job Applied:</b> ${job}</p>
      <p><b>Name:</b> ${name}</p>
      <p><b>Interview Location:</b><br> Chandigarh Sector 17<br> Star City Delicious Bite</p>
      <p><b>Date:</b> ${interviewDate.toDateString()}</p>
      <p><b>Time:</b> ${finalTime}</p>
      <button class="btn" onclick="this.parentElement.classList.add('hidden')">OK</button>
    `;
    popup.classList.remove("hidden");
  });
});
