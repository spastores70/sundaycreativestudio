function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

function subscribeUser(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const message = document.getElementById("message");

  message.textContent = `Thank you! ${email} has been added to the builder list.`;

  document.getElementById("email").value = "";
}function downloadPack(event) {
  event.preventDefault();

  const email = document.getElementById("freeEmail").value;
  const message = document.getElementById("downloadMessage");

  message.textContent = `Thank you! Your free starter pack request was received for ${email}.`;

  document.getElementById("freeEmail").value = "";
}function submitContact(event){

event.preventDefault();

const name =
document.getElementById(
"name"
).value;

document.getElementById(
"contactResult"
).textContent =

`Thank you ${name}.
Your message has been received.`;

event.target.reset();

}