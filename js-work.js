const input = document.querySelector(".text-input");
const button = document.querySelector(".btn");

button.addEventListener("click", () => {
  button.textContent = input.value;

  button.classList.toggle("active");
});


const mainImage = document.querySelector(".main-image");
mainImage.setAttribute("src", "image-new.jpg");


const link = document.querySelector(".my-link");
link.setAttribute("href", "https://google.com");


const linkImage = document.querySelector(".link-image");
linkImage.setAttribute("alt", "Опис зображення");


const firstListItem = document.querySelector(".my-list li");
firstListItem.textContent = "Новий текст першого елемента";
