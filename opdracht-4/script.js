// EventListener toegevoegd aan closeButton
const modalElement = document.querySelector("div#modal");

const openButton = document.querySelector("button#open-modal");

openButton.addEventListener("click", () => {
  modalElement.style.display = "flex";
  setTimeout(() => {
    modalElement.classList.add("visible");
  }, 5);
});

const closeButton = document.querySelector("div#close-modal");

closeButton.addEventListener("click", () => {
  modalElement.classList.remove("visible");
  setTimeout(() => {
    modalElement.style.display = "none";
  }, 1200);
});
