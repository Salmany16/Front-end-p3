const photoEl = document.querySelector("img.profile-photo");
const educationListEl = document.querySelector(".education ul");

photoEl.src = "img/pf.jpg";

const educationArr = [
  {
    title: "ICT MBO Niv 4",
    duration: "sept. 2023 - jun. 2027",
    school: "MBO Utrecht",
    description: "In expedita minus ex ullam, suscipit animi ratione...",
  },
  {
    title: "Middelbaar onderwijs",
    duration: "sept. 2019 - jul. 2023",
    school: "Gelobe College",
    description: "In expedita minus ex ullam, suscipit animi ratione...",
  },
];

educationArr.forEach((edu) => {
  const newItem = document.createElement("li");

  newItem.innerHTML = `
    <h4>${edu.title}</h4>
    <span class="duration">${edu.duration}</span><br>
    <span class="school">${edu.school}</span>
    <p>${edu.description}</p>
  `;

  educationListEl.appendChild(newItem);
});
