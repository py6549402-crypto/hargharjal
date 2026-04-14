console.log("JS loaded");

// Signup validation
async function validateSignup() {
  console.log("Signup start");

  let name = document.getElementById("name").value;
  let mobile = document.getElementById("mobile").value;
  let password = document.getElementById("password").value;

  try {
    let response = await fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, mobile, password })
    });

    console.log("Response mila");

    let data = await response.text();
    console.log("Server data:", data);

    alert(data);

  } catch (error) {
    console.log("ERROR:", error);
    alert("Server error");
  }

  return false;
}


// Login validation
async function validateLogin() {
  let mobile = document.getElementById("loginMobile").value;
  let password = document.getElementById("loginPassword").value;

  let response = await fetch("http://localhost:5000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ mobile, password })
  });

  let data = await response.json();

  if (data.status === "success") {
    // 🔥 user data save
    localStorage.setItem("user", JSON.stringify(data.user));

    // redirect
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid Login");
  }

  return false;
}

