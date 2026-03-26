const logos = document.querySelector(".companies-carousel");
const logosChildren = logos.querySelectorAll('img');

logosChildren.forEach((logo) => {
  logos.appendChild(logo.cloneNode(true));
})