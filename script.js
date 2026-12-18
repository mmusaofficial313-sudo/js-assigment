// Part 1: JavaScript Tasks (Chapters 40–45)
// Task 40 — Switch Statements


// function showPrice() {
//     var choice = Number(prompt("Enter food number (1-3):"));
//     var price;

//     switch (choice) {
//         case 1:
//             price = "Burger = Rs. 500";
//             break;

//         case 2:
//             price = "Pizza = Rs. 1200";
//             break;

//         case 3:
//             price = "Biryani = Rs. 350";
//             break;

//         default:
//             price = "Invalid selection!";
//     }

//     document.getElementById("result").innerText = price;
// }




//Task 41 — While Loop


// let i = 1;

// while (i <= 20) {
//     document.write(i + "<br>");
//     i++;
// }




//Task 42 — Do While Loop

// var password;

// do {
//     password = prompt("Enter password:");
// }
// while (password !== "12345");

// alert("Correct Password!");



// Task 43 — Placing Scripts



// console.log("Welcome to my website!");


// Task 44 — Events: Link

// document.getElementById("myLink").addEventListener("click", function (event) {

//     event.preventDefault();

//     document.getElementById("result").innerText =
//         "You clicked the link!";

// });



//Task 45 — Events: Button


// function changeText() {

//     document.getElementById("message").innerText =
//         "Text has been changed!";

// }






//Mini-Assignment A — Restaurant Ordering System

// function orderFood() {

//     let choice;
//     let total = 0;
//     let order = "";

//     while (true) {

//         choice = Number(prompt(
//             "Enter food number (1-3), or 0 to finish:"
//         ));

//         if (choice === 0) {
//             break;
//         }

//         let price = 0;
//         let item = "";

//         switch (choice) {

//             case 1:
//                 item = "Burger";
//                 price = 500;
//                 break;

//             case 2:
//                 item = "Pizza";
//                 price = 1200;
//                 break;

//             case 3:
//                 item = "Biryani";
//                 price = 350;
//                 break;

//             default:
//                 alert("Invalid selection!");
//                 continue;
//         }

//         total += price;

//         order += item + " - Rs. " + price + "<br>";

//     }

//     document.getElementById("summary").innerHTML =
//         order + "<b>Total Bill: Rs. " + total + "</b>";

// }





//Part 2 — Events, Forms & DOM (Chapters 46–50)

// Task 46 — Events: Mouse


// function changeColor() {
//     document.getElementById("box").style.backgroundColor = "yellow";
// }

// function originalColor() {
//     document.getElementById("box").style.backgroundColor = "lightblue";
// }



// Task 47 — Events: Fields

// document.getElementById("name").addEventListener("input", function () {

//     document.getElementById("result").innerText =
//         this.value;

// });




// Task 48 — Focus & Blur Events


// let input = document.getElementById("username");

// input.addEventListener("focus", function () {
//     input.style.border = "2px solid green";
//     document.getElementById("error").innerText = "";
// });

// input.addEventListener("blur", function () {

//     input.style.border = "2px solid gray";

//     if (input.value.trim() === "") {
//         document.getElementById("error").innerText =
//             "Name is required!";
//     }
// });






// Task 49 — Reading Field Values


// document.getElementById("myForm").addEventListener("submit", function (event) {

//     event.preventDefault();

//     let name = document.getElementById("name").value;
//     let email = document.getElementById("email").value;
//     let password = document.getElementById("password").value;

//     document.getElementById("result").innerText =
//         "Name: " + name + " | Email: " + email;

//     console.log("Registration successful");
// });




//Task 50 — Setting Field Values



// function updateName() {

//     document.getElementById("name").value = "Ali";

// }



//Mini-Assignment B — Interactive Registration Form


// let nameInput = document.getElementById("name");
// let emailInput = document.getElementById("email");
// let passwordInput = document.getElementById("password");

// nameInput.addEventListener("input", function () {
//     document.getElementById("liveName").innerText =
//         "Your Name: " + nameInput.value;
// });

// function validateField(input, errorId, message) {

//     input.addEventListener("focus", function () {
//         input.style.border = "2px solid green";
//     });

//     input.addEventListener("blur", function () {

//         if (input.value.trim() === "") {
//             document.getElementById(errorId).innerText = message;
//             input.style.border = "2px solid red";
//         } else {
//             document.getElementById(errorId).innerText = "";
//             input.style.border = "2px solid green";
//         }
//     });
// }

// validateField(nameInput, "nameError", "Name is required");
// validateField(emailInput, "emailError", "Email is required");
// validateField(passwordInput, "passwordError", "Password is required");

// document.getElementById("registrationForm").addEventListener("submit", function (event) {

//     event.preventDefault();

//     document.getElementById("summary").innerText =
//         "Name: " + nameInput.value +
//         " | Email: " + emailInput.value;

// });

// document.getElementById("registrationForm").addEventListener("reset", function () {

//     document.getElementById("summary").innerText = "";
//     document.getElementById("liveName").innerText = "";
//     document.getElementById("nameError").innerText = "";
//     document.getElementById("emailError").innerText = "";
//     document.getElementById("passwordError").innerText = "";

// });





//Part 3 — DOM Manipulation (Chapters 51–55)


//Task 51 — Reading and Setting Paragraph Text



// function changeText() {

//     let oldText = document.getElementById("para").innerText;

//     console.log("Old Text: " + oldText);

//     document.getElementById("para").innerText =
//         "This is updated paragraph.";

// }






//Task 52 — Multiple Paragraphs


// function updateParagraph() {

//     document.getElementById("p2").innerText =
//         "Second paragraph has been changed!";

// }




// Task 53 — The DOM



// function showElements() {

//     let heading = document.getElementById("heading");

//     console.log(heading.innerText);

//     let paragraphs = document.getElementsByTagName("p");

//     for (let i = 0; i < paragraphs.length; i++) {

//         console.log(paragraphs[i].innerText);

//     }
// }




//Task 54 — Finding Children



// function showChildren() {

//     let parent = document.getElementById("parent");

//     let children = parent.children;

//     for (let i = 0; i < children.length; i++) {

//         console.log(children[i].innerText);

//     }
// }






// Task 55 — Finding Siblings



// function showSiblings() {

//     let item = document.getElementById("middle");

//     console.log("Previous: " + item.previousElementSibling.innerText);

//     console.log("Next: " + item.nextElementSibling.innerText);

// }




// Mini-Assignment C — Dynamic FAQ Section


// function toggleAnswer(question) {

//     let parent = question.parentElement;

//     let answer = question.nextElementSibling;

//     if (answer.style.display === "none") {
//         answer.style.display = "block";
//     } else {
//         answer.style.display = "none";
//     }

//     console.log("Parent:", parent);

//     console.log("Next sibling:", question.nextElementSibling);

// }







// Part 4 — DOM Manipulation & Dynamic Content (Chapters 56–60)
// Task 56 — Finding Parents



// function findParents() {

//     let paragraph = document.getElementById("child");

//     let parent = paragraph.parentElement;

//     let grandparent = parent.parentElement;

//     console.log("Parent:", parent.tagName);

//     console.log("Grandparent:", grandparent.tagName);

//}



// Task 57 — Finding Parents (Product Card)




// function showProduct(button) {

//     let card = button.parentElement;

//     let title = card.querySelector("h3").innerText;

//     let price = card.querySelector("p").innerText;

//     document.getElementById("result").innerText =
//         title + " - " + price;

// }








// Task 58 — Finding Children




// function showChildren() {

//     let list = document.getElementById("myList");

//     console.log("First Child:", list.firstChild);

//     console.log("Last Child:", list.lastChild);

//     console.log("All Child Nodes:", list.childNodes);

//     console.log("First Element:", list.firstElementChild);

//     console.log("Last Element:", list.lastElementChild);

// }





//Task 59 — Finding Siblings




// function selectItem(item) {

//     let siblings = item.parentElement.children;

//     for (let i = 0; i < siblings.length; i++) {
//         siblings[i].classList.remove("active");
//     }

//     item.classList.add("active");

//     console.log("Previous:", item.previousElementSibling);

//     console.log("Next:", item.nextElementSibling);

// }







// Task 60 — DOM Summary Practice




// function updateElements() {

//     let parent = document.getElementById("parent");

//     let first = document.getElementById("first");

//     let second = document.getElementById("second");

//     let third = document.getElementById("third");

//     console.log("Parent:", first.parentElement);

//     console.log("Children:", parent.children);

//     console.log("Previous Sibling:", second.previousElementSibling);

//     console.log("Next Sibling:", second.nextElementSibling);

//     first.innerText = "Updated First Child";

//     second.innerText = "Updated Second Child";

//     third.innerText = "Updated Third Child";

// }








//Mini-Assignment D — Dynamic Product Listing Page


// let total = 0;

// function addToCart(button) {

//     // Finding Parent
//     let card = button.parentElement;

//     // Finding Children
//     let children = card.children;

//     let productName = children[0].innerText;

//     let productPrice = children[1].innerText;

//     let price = Number(productPrice.replace("Price: Rs. ", ""));

//     // Finding Siblings
//     console.log("Previous:", button.previousElementSibling);

//     console.log("Next:", button.nextElementSibling);

//     // Adding Product to Cart
//     let cart = document.getElementById("cart");

//     let item = document.createElement("li");

//     item.innerText = productName + " - Rs. " + price;

//     cart.appendChild(item);

//     // Calculating Total
//     total = total + price;

//     document.getElementById("total").innerText =
//         "Total: Rs. " + total;

// }
