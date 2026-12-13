let button = document.getElementById("learnMoreBtn");
let moreInfo = document.getElementById("moreInfo");

button.addEventListener("click", function() {

    if (moreInfo.style.display === "none") {
        moreInfo.style.display = "block";
        button.textContent = "Show Less";
    } else {
        moreInfo.style.display = "none";
        button.textContent = "Learn More About Me";
    }

});
function welcomeVisitor() {
    alert("Welcome to my portfolio! Thank you for visiting.");
}
let welcomeBtn = document.getElementById("welcomeBtn");         
// My interests
const hobbies = [
    "Crocheting",
    "Fashion Designing",
    "Sewing",
    "Modelling",
    "Reading",
    "Web Development",
    "Mobile App Development",
    "Mathematics"
];

// Display interests
let interestList = document.getElementById("interestList");

if (interestList) {
    for (let hobby of hobbies) {
        let listItem = document.createElement("li");

        listItem.textContent = hobby;

        interestList.appendChild(listItem);
    }
}

welcomeBtn.addEventListener("click", welcomeVisitor);
