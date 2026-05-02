const fetchBtn = document.querySelector("#fetchBtn");
const userBox = document.querySelector("#userBox");
const searchInput = document.querySelector("#searchInput");
const btnDelete = document.querySelector(".delBtn");

let allUsers = []; // Userlarni saqlab turish uchun ro'yxat

// Ma'lumotlarni API dan olib kelish
async function fetchData() {
  try {
    const response = await fetch("https://randomuser.me/api/?results=16");
    const data = await response.json();
    allUsers = data.results;
    renderUsers(allUsers);
  } catch (error) {
    console.log("Xatolik yuz berdi:", error);
  }
}

// Userlarni ekranga chiqarish funksiyasi
function renderUsers(usersList) {
  userBox.innerHTML = "";

  usersList.forEach((user) => {
    const card = document.createElement("div");
    card.classList.add("div");

    card.innerHTML = `
      <img src="${user.picture.large}" alt="user">
      <h3>${user.name.first} ${user.name.last}</h3>
      <p>📧 ${user.email}</p>
      <p>📍 ${user.location.country}</p>
    `;
    userBox.appendChild(card);
  });
}

searchInput.addEventListener("input", (e) => {
  const text = e.target.value.toLowerCase();

  const filteredUsers = allUsers.filter((user) => {
    const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
    return fullName.includes(text);
  });

  renderUsers(filteredUsers);
});

fetchBtn.addEventListener("click", () => {
  fetchData();
});

btnDelete.addEventListener("click", () => {
  allUsers = [];
  userBox.innerHTML = "";
  searchInput.value = "";
});

fetchData();
