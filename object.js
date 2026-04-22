// Finds the HTML paragraph with ID "carInfo" so we can write text to it later
let carInfo = document.getElementById("carInfo");

// Finds the HTML paragraph with ID "status" to show if the car is moving or stopped
let carStatus = document.getElementById("status");

// Defines a reusable function to clear the colors from all buttons
function resetButtonStyles() {
  // Creates a list (NodeList) of every element on the page with the class "car-btn"
  let buttons = document.querySelectorAll(".car-btn");
  
  // Loops through every button found in the list above
  buttons.forEach((btn) => {
    // Removes the background color style
    btn.style.backgroundColor = "";
    // Removes the text color style, returning it to the default
    btn.style.color = "";
  });
}

// Creates an object named 'myCar' to store data and functions related to the car
const myCar = {
  brand: "Toyota",  // Property: the make of the car
  color: "White",   // Property: the paint color
  year: 2026,       // Property: the manufacturing year
  speed: 120,       // Property: how fast it can go
  mileage: 15000,   // Property: total distance traveled

  // Method called when the 'Start' button is clicked
  start: function (event) {
    // Runs the function to clear colors from any other buttons
    resetButtonStyles();
    // Turns the specifically clicked button green
    event.target.style.backgroundColor = "green";
    // Changes the clicked button's text to white
    event.target.style.color = "white";
    // Updates the 'status' paragraph with a message using the car's brand and speed
    carStatus.innerHTML = `This ${this.brand} is starting. It has a top speed of ${this.speed} km/h!`;
  },

  // Method called when the 'Stop' button is clicked
  stop: function (event) {
    // Clears existing button colors
    resetButtonStyles();
    // Turns the specifically clicked button red
    event.target.style.backgroundColor = "red";
    // Changes text to white
    event.target.style.color = "white";
    // Adds 10 to the current mileage value
    this.mileage += 10;
    // Updates the 'status' paragraph with the new mileage
    carStatus.innerHTML = `The car stops. New mileage: ${this.mileage} km.`;
    // Calls the function below to refresh the top info display
    PrintCarInfo();
  },

  // Method called when the 'Reset' button is clicked
  reset: function (event) {
    // Clears existing button colors
    resetButtonStyles();
    // Turns the specifically clicked button orange
    event.target.style.backgroundColor = "orange";
    // Changes text to black
    event.target.style.color = "black";
    // Sets the mileage property back to zero
    this.mileage = 0;
    // Updates the 'status' paragraph to tell the user what happened
    carStatus.innerHTML = `Mileage has been reset to 0.`;
    // Refreshes the top info display to show 0 km
    PrintCarInfo();
  },
};

// Defines a function to display the car's main details in the HTML
function PrintCarInfo() {
  // Uses a "template literal" (backticks) to inject multiple lines of HTML
  carInfo.innerHTML = `
    <strong>Brand:</strong> ${myCar.brand} <br>
    <strong>Color:</strong> ${myCar.color} <br>
    <strong>Mileage:</strong> ${myCar.mileage} km`;
}

// Runs the PrintCarInfo function immediately so the car info is visible as soon as the page loads
PrintCarInfo();

