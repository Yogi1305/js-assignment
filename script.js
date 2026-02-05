document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const sex = document.getElementById("sex").value;

  const role = document.querySelector('input[name="role"]:checked');
  const permissions = document.querySelectorAll('input[name="permissions"]:checked');


  if (!email || !password || !sex || !role) {
    alert("All fields must be filled");
    return;
  }

 
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Enter a valid email address");
    return;
  }

 
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
  if (!passwordPattern.test(password)) {
    alert(
      "Password must be at least 6 characters and include uppercase, lowercase and number"
    );
    return;
  }


  if (permissions.length < 2) {
    alert("Select at least 2 permissions");
    return;
  }


  showConfirmation(email, sex, role.value, permissions);
});

function showConfirmation(email, sex, role, permissions) {
  const form = document.getElementById("studentForm");
  form.style.display = "none";

  let permValues = [];
  permissions.forEach(p => permValues.push(p.value));

  const output = document.createElement("div");
  output.innerHTML = `
    <h2>Confirm Details</h2>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Sex:</strong> ${sex}</p>
    <p><strong>Role:</strong> ${role}</p>
    <p><strong>Permissions:</strong> ${permValues.join(", ")}</p>
    <button onclick="confirmData()">Confirm</button>
  `;

  document.body.appendChild(output);
}

function confirmData() {
  alert("Form submitted successfully!");
}
