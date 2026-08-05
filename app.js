const form = document.getElementById("ticketForm");
const output = document.getElementById("jsonOutput");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  output.textContent = "Clasificador en construcción";
});
