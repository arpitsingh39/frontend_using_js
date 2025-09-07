 const btnRed = document.getElementById("redColorButton");

  btnRed.addEventListener("click", function () {
    btnRed.style.backgroundColor = "red";
  });


  const btnBlue = document.getElementById("blueColorButton");

  btnBlue.addEventListener("click", function () {
    btnBlue.style.backgroundColor = "blue";
  });


const btnGreen = document.getElementById("greenColorButton");

  btnGreen.addEventListener("click", function () {
    btnGreen.style.backgroundColor = "green";
  });


const btnYellow = document.getElementById("yellowColorButton");

  btnYellow.addEventListener("click", function () {
    btnYellow.style.backgroundColor = "yellow";
  });


function greetUser() {
    const userName = document.getElementById("nameInput").value;  // <-- take value from input

    const heading = document.getElementById("greeting");

    if (userName.trim() !== "") {
        heading.textContent = "Hello, " + userName;
    } else {
        heading.textContent = "Hello";
    }
}
