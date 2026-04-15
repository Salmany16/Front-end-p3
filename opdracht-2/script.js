// Maak een variabele aan genaamd: subtractButtons en selecteer alle buttons met de klasse subtract.
// Maak een variabele aan genaamd: addButtons en selecteer alle buttons met de klasse add.

// Maak een variabele aan genaamd: counterEl en selecteer het div element met het id counter.
// Maak een variabele aan genaamd: counterVal en selecteer het innerHTML attribuut van de counterEl variabele.
// - - Omdat counterVal een variabele is die moet veranderen moeten we "let" gebruiken in plaats van "const"

const buttons = document.querySelectorAll("#buttons button");
const counterEl = document.querySelector("#counter");

let counterVal = parseInt(counterEl.innerHTML);

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    let value = parseInt(button.value);

    if (button.classList.contains("subtract")) {
      counterVal -= value;
    } else {
      counterVal += value;
    }

    counterEl.innerHTML = counterVal;
  });
});
