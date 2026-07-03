import './style.css';

const buttons = document.querySelectorAll<HTMLButtonElement>(".tab-btn");
const contents = document.querySelectorAll<HTMLElement>(".tab-content");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    contents.forEach((content) => content.classList.add("hidden"));

    buttons.forEach((btn) => {
      btn.classList.remove("border-b-2", "border-blue-600", "text-blue-600", "bg-white");
      btn.classList.add("text-gray-600");
    });

    const target = document.getElementById(button.dataset.tab!);
    target?.classList.remove("hidden");

    button.classList.add("border-b-2", "border-blue-600", "text-blue-600", "bg-white");
    button.classList.remove("text-gray-600");
  });
});