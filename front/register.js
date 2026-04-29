console.log("JS Connected ✅");

document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const role = document.getElementById("role").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  console.log("Sending request...");

  try {
    const res = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        password,
        role
      })
    });

    const data = await res.json();

    console.log(data);
    document.getElementById("msg").innerText = data.message;

  } catch (err) {
    console.log(err);
    document.getElementById("msg").innerText = "Error ❌";
  }
});