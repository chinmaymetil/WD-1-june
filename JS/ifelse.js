//Temperature
let temperature = 35;

if (temperature > 30) {
    console.log("It's too hot outside!");
} else {
    console.log("Weather is pleasant.");
}

// bank balance
let balance = 2000;

if (balance >= 10000) {
    console.log("You have enough money.");
} else {
    console.log("Low balance, please deposit.");
}


//Voting
let age = 22;

if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}


//Signal
let signal = "green";

if (signal == "green") {
    console.log("Go");
} else {
    console.log("Stop");
}

//Number
let a = 30;
let b = 20;

if (a > b) {
    console.log("a is greater");
} else {
    console.log("b is greater");
}


//else if 
let x = 24  //prompt("Enter First No")
let y = 12  //prompt("Enter Second No")
let z = 45   //prompt("Enter Third No")

if(x>y&&x>z){
    console.log("This is Greater than y and z " +x)
}
else if(y>x&&z>y){
    console.log("This is Greater than x and z " +y)
}
else if(z>x&&z>y){
    console.log("This is Greater than x and y " +z)
}

//Battery
let battery = 10;

if (battery > 80) {
    console.log("Battery Full");
} else if (battery > 50) {
    console.log("Battery Medium");
} else if (battery > 20) {
    console.log("Battery Low");
} else {
    console.log("Battery Dead");
}

//Grade
let marks = 95;

if (marks >= 90) {
    console.log("Grade: A+");
} else if (marks >= 75) {
    console.log("Grade: A");
} else if (marks >= 50) {
    console.log("Grade: B");
} else {
    console.log("Fail");
}


//Health
let health = 55;

if (health > 80) {
    console.log("Player is Strong");
} else if (health > 50) {
    console.log("Player is Okay");
} else if (health > 20) {
    console.log("Player is Weak");
} else {
    console.log("Player is Critical");
}

//Speed
let speed = 45;

if (speed > 100) {
    console.log("Too Fast");
} else if (speed > 60) {
    console.log("Normal Speed");
} else {
    console.log("Slow Speed");
}

//Switch Case
//Game Level
let level = 4;

switch(level) {
    case 1:
        console.log("Beginner");
        break;
    case 2:
        console.log("Medium");
        break;
    case 3:
        console.log("Advanced");
        break;
    default:
        console.log("Unknown level");
}

//Subject Choice
let subject = "Math";

switch(subject) {
    case "Math":
        console.log("You chose Mathematics");
        break;
    case "Science":
        console.log("You chose Science");
        break;
    case "English":
        console.log("You chose English");
        break;
    default:
        console.log("Other subject");
}


//Temp
let temp = "Hot";
switch(temp) {
    case "Cold":
        console.log("Wear jacket");
        break;
    case "Cool":
        console.log("Comfortable");
        break;
    case "Hot":
        console.log("Turn on fan");
        break;
    default:
        console.log("Invalid temperature");
}


//Data Plan
let plan = "Gold";

switch(plan) {
    case "Silver":
        console.log("1 GB data");
        break;
    case "Gold":
        console.log("5 GB data");
        break;
    case "Platinum":
        console.log("Unlimited data");
        break;
    default:
        console.log("Invalid plan");
}


// Criket Match
let format = "T20";

switch(format) {
    case "Test":
        console.log("5 days match");
        break;
    case "ODI":
        console.log("50 overs match");
        break;
    case "T20":
        console.log("20 overs match");
        break;
    default:
        console.log("Unknown format");
}
