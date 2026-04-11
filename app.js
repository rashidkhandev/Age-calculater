let birthYear = prompt("Enter your birth year:");

if (birthYear === null || birthYear === "" || isNaN(birthYear)) {
    alert("Invalid input! Please enter a valid year.");
} else {
    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;
    
    alert("Your age is: " + age);
}