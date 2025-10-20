const items = [
  {
    image: "https://res.cloudinary.com/dt5j6n0hy/image/upload/DoEasyVideo_qrxzkf.gif",
    link: "https://www.do-easy-tuch.de/shop-ec/"
  },
  {
    image: "https://res.cloudinary.com/dt5j6n0hy/image/upload/ameliebildgross_iet03m.gif",
    link: "https://www.mix-dich-gluecklich.de/shop-ec/"
  },
  {
    image: "https://res.cloudinary.com/dt5j6n0hy/image/upload/DoEasyVideo_ue5ypm.gif",
    link: "https://www.do-easy-tuch.de/"
  }
];

const activeIndex = 1; // 0 = erstes, 1 = zweites, 2 = drittes
const selected = items[activeIndex];

const container = document.currentScript.parentNode;

const linkElement = document.createElement('a');
linkElement.href = selected.link;
linkElement.target = "_blank";

const imgElement = document.createElement('img');
imgElement.src = selected.image;
imgElement.style.maxWidth = "100%";
imgElement.style.height = "auto";
imgElement.style.display = "block";
imgElement.style.margin = "0 auto";

linkElement.appendChild(imgElement);
container.appendChild(linkElement);
