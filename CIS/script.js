// CHECK LOGIN
let username = localStorage.getItem("username");

if (username) {
    document.getElementById("profileText").innerText = username;
} else {
    document.getElementById("profileText").innerText = "Login";
}

// PROFILE CLICK
document.getElementById("profileBox").addEventListener("click", function() {
    if (!username) {
        let name = prompt("Enter your name to login:");
        if (name) {
            localStorage.setItem("username", name);
            document.getElementById("profileText").innerText = name;
            username = name;
        }
    } else {
        alert("Logged in as " + username);
    }
});

// PRODUCT DETAILS FUNCTION
function showDetails(product) {

    document.getElementById("detailsSection").style.display = "block";
    document.getElementById("productTitle").innerText = product;

    let description = "";
    let suggestions = [];

    if (product === "Phone") {
        description = "High performance smart phone with great camera.";
        suggestions = ["Charger", "Phone Cover", "Earphones"];
    }

    if (product === "Shoes") {
        description = "Comfortable running shoes.";
        suggestions = ["Socks", "Sports T-shirt", "Cap"];
    }

    if (product === "Chair") {
        description = "Comfortable office chair.";
        suggestions = ["Table", "Cushion", "Lamp"];
    }

    document.getElementById("productDescription").innerText = description;

    let list = document.getElementById("suggestions");
    list.innerHTML = "";

    suggestions.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        list.appendChild(li);
    });

    window.scrollTo({
        top: document.getElementById("detailsSection").offsetTop,
        behavior: "smooth"
    });
}