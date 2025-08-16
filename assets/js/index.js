// *Розширена версія

// Дана інформація про користувача в об'єкті:
const user = {
  firstName: "Test",
  lastName: "Testovych",
  profilePhoto:
    "https://cdn.pixabay.com/photo/2015/11/16/14/43/cat-1045782_640.jpg",
  birthday: new Date("2000-05-16"),
  nickname: "super dev",
  likesCount: 10,
};

// Реалізувати обробку наступних подій:
// при натисканні на кнопку "Завантажити" додати інфо про користувача в <article></article>
// при натисканні на сердечко перефарбувати його в червоний колір.
// при наведенні на дату народження показувати кількість повних років.
// * стилізувати картку

const btn = document.querySelector("#loadBtn");

function loadBtnHandler(e) {
  const card = document.querySelector("#userCard");
  card.style.display = "flex";

  const img = document.querySelector(".profilePhoto");
  img.src = user.profilePhoto;
  img.alt = "user photo";

  const name = document.querySelector(".name");
  name.textContent = `${user.firstName} ${user.lastName}`;

  const birthday = document.querySelector(".birthday");
  currentBirthday();

  function currentBirthday() {
    birthday.textContent = user.birthday.toLocaleDateString("uk-UA");
  }

  function calcAgeHandler(e) {
    const today = new Date();
    const birthdayDate = user.birthday;
    let age = today.getFullYear() - birthdayDate.getFullYear();
    e.target.textContent = `${age} років`;
    e.target.style.textDecoration = "underline";
  }

  birthday.addEventListener("mouseenter", calcAgeHandler);

  function resetBirthdayHandler(e) {
    currentBirthday();
    e.target.style.textDecoration = "none";
  }
  birthday.addEventListener("mouseleave", resetBirthdayHandler);

  const nickname = document.querySelector(".nickname");
  nickname.textContent = user.nickname;

  document.querySelector(".count").textContent = user.likesCount;

  const heartIcon = document.querySelector(".fa-heart");

  function clickLikeHandler(e) {
    this.classList.toggle("liked");
  }

  heartIcon.addEventListener("click", clickLikeHandler);
}

btn.addEventListener("click", loadBtnHandler);
