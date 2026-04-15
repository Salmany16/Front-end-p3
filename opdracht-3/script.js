// Functie om te laten zien dat iemand aan het typen is
function show_talking(person, text) {
  let talkElement = document.getElementById(person + "-talks");

  // als er tekst is: laat de drie puntjes zien
  if (text.length > 0) {
    talkElement.classList.add("visible");
  } else {
    talkElement.classList.remove("visible");
  }
}

// Functie om een bericht te laten zien in de telefoon
function show_message(person, text) {
  // selecteer de conversation container
  let conversation = document.getElementById("conversation");

  // maak een nieuw div element
  let message = document.createElement("div");

  // voeg classes toe
  message.classList.add("message");
  message.classList.add(person);

  // zet de tekst erin
  message.textContent = text;

  // voeg bericht toe aan conversation
  conversation.appendChild(message);

  // typing indicator uitzetten
  let talkElement = document.getElementById(person + "-talks");
  talkElement.classList.remove("visible");
}

// selecteer alle input velden
let textInputs = document.querySelectorAll("input");

// loop door alle inputs
textInputs.forEach(function (input) {
  // persoon ophalen (p1 of p2)
  let person = input.getAttribute("person");

  // luisteren naar typen
  input.addEventListener("input", function () {
    show_talking(person, input.value);
  });

  // luisteren naar verandering
  input.addEventListener("change", function () {
    // bericht tonen
    show_message(person, input.value);

    // input leeg maken
    input.value = "";

    // Typing uitschakelen
    show_talking(person, "");
  });
});
