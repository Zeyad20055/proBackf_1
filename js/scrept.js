function fetchData() {
  const url = "http://localhost:5000/getUser";

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      document.body.innerHTML += data
        .map((user) => {
          return `
             <div class="user-card">
  <div class="user-card-header">
    <div class="user-avatar">${user.name.slice(0, 2).toUpperCase()}</div>
    <div>
      <p class="user-name">${user.name}</p>
      <span class="user-role-badge">${user.role}</span>
    </div>
  </div>
  <div class="user-fields">
    <div class="user-field">
      <span class="field-label">Email</span>
      <span class="field-value">${user.email}</span>
    </div>
    <div class="user-field">
      <span class="field-label">Age</span>
      <span class="field-value">${user.age}</span>
    </div>
  </div>
  <button class="delete-btn" onclick="deleteUser('${user._id}', this)">Delete</button>
</div>
                `;
        })
        .join("");
    })
    .catch((err) => console.log(err));
}

document.getElementById("btn").addEventListener("click", fetchData);
function deleteUser(id, btn) {
  fetch(`http://localhost:5000/deletOne/${id}`, { method: "DELETE" })
    .then(async (res) => {
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to delete user");
      }

      // حذف العنصر من الـ UI
      btn.parentElement.remove();
    })
    .catch((err) => console.log(err));
}
