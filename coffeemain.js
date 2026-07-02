const hexbtn = document.querySelector(".hex-btn");
const hexColorValue = document.querySelector(".hex-color-value");
const hexColorContainer = document.querySelector(".hex-color-container");

const rgbbtn = document.querySelector("#rgb-btn");
const rgbColorValue = document.querySelector(".rgb-color-value");
const rgbColorContainer = document.querySelector(".rgb-color-container");

const cpyhex = document.querySelector(".copy-hex");
const cpyrgb = document.querySelector(".copy-rgb");

//create random hex color
hexbtn.addEventListener("click", () => {
  let characterSet = "0123456789ABCDEF";
  let hexColorOutput = "";

  for (let i = 0, charSetLength = characterSet.length; i < 6; ++i) {
    hexColorOutput += characterSet.charAt(
      // characterSet[ Math.floor(Math.random()*charSetLength) ]

      Math.floor(Math.random() * charSetLength),
    );
  }

  hexColorValue.textContent = `#${hexColorOutput}`;
  hexColorContainer.style.backgroundColor = `#${hexColorOutput}`;
  hexbtn.style.color = `#${hexColorOutput}`;
});
//RGB color generator

const redslider = document.querySelector("#red");
const greenslider = document.querySelector("#Green");
const blueslider = document.querySelector("#Blue");

let redvalue = 0;
let greenvalue = 0;
let bluevalue = 0;

function updatetextdisplay() {
  rgbColorValue.textContent = `rgb(${redvalue}, ${greenvalue}, ${bluevalue})`;
}
redslider.addEventListener("input", (event) => {
  redvalue = event.target.value;
  updatetextdisplay();
});
greenslider.addEventListener("input", (event) => {
  greenvalue = event.target.value;
  updatetextdisplay();
});
blueslider.addEventListener("input", (evnet) => {
  bluevalue = evnet.target.value;
  updatetextdisplay();
});

rgbbtn.addEventListener("click", () => {
  rgbColorContainer.style.backgroundColor = `rgb(${redvalue}, ${greenvalue}, ${bluevalue})`;
  rgbbtn.style.color = `rgb(${redvalue}, ${greenvalue}, ${bluevalue})`;
});

cpyhex.addEventListener("click", () => {
  let x = hexColorValue.textContent;
  navigator.clipboard.writeText(x);
  console.log("copied");
});
cpyrgb.addEventListener("click", () => {
  let y = `rgb(${redvalue}, ${greenvalue}, ${bluevalue})`;
  navigator.clipboard.writeText(y);
  console.log("copied");
});