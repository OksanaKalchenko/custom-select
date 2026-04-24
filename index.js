const dropdown = document.querySelector(".dropdown");
const dropdownButton = document.querySelector(".dropdown__button");
const dropdownButtonText = document.querySelector(".dropdown__button-text");
const dropdownList = document.querySelector(".dropdown__list");
const dropdownListItem = document.querySelectorAll(".dropdown__list-item");

function dropdownToggle() {
  dropdownList.classList.toggle("dropdown__list_visible");
  dropdownButton.classList.toggle("active-button");
  dropdown.classList.toggle("active");
} // открытие/закрытие меню

dropdownButton.addEventListener("click", function (event) {
  event.stopPropagation();
  dropdownToggle();
});

dropdownListItem.forEach(function (item) {
  item.addEventListener("click", function (event) {
    event.stopPropagation();
    dropdownButtonText.textContent = this.textContent;
    dropdownToggle();
  });
}); // изменение текста на кнопке

document.addEventListener("click", function (event) {
  if (
    !dropdown.contains(event.target) &&
    dropdownList.classList.contains("dropdown__list_visible")
  ) {
    dropdownToggle();
  }
}); // если dropdown не содержит элемент по которому кликнули и dropdownList содержит класс видимости (меню открыто)
