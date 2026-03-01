document.addEventListener("DOMContentLoaded", function(){
    let links = document.querySelectorAll(".menu a");
    links.forEach(link=>{
        if(link.href === window.location.href){
            link.classList.add("active");
        }
    });

    checkLogin();
});

function signup() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === ""){
        alert("Fill all fields");
        return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Signup Successful");
    window.location.href = "login.html";
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("userEmail");
    let storedPassword = localStorage.getItem("userPassword");

    if(email === storedEmail && password === storedPassword){
        localStorage.setItem("isLoggedIn","true");
        alert("Login Successful");
        window.location.href="index.html";
    } else {
        alert("Invalid Login");
    }
}

function logout(){
    localStorage.removeItem("isLoggedIn");
    alert("Logged Out");
    window.location.href="login.html";
}

function checkLogin(){
    let isLoggedIn = localStorage.getItem("isLoggedIn");
    if(isLoggedIn){
        document.getElementById("loginLink").style.display="none";
        document.getElementById("signupLink").style.display="none";
        document.getElementById("logoutLink").style.display="inline";
    }
}

function addToCart(name, price, qtyId) {

    let quantity = document.getElementById(qtyId).value;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price,
        quantity: parseInt(quantity)
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " (" + quantity + " Kg) added to cart successfully!");
}
function loadCart(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let output="";
    let subtotal=0;

    cart.forEach((item,index)=>{
        let total=item.price*item.quantity;
        subtotal+=total;

        output+=`
        <p>${item.name} - ₹${item.price} x ${item.quantity}
        <button onclick="removeItem(${index})">Remove</button>
        </p>`;
    });

    let tax=subtotal*0.05;
    let grandTotal=subtotal+tax;

    document.getElementById("cartItems").innerHTML=output;
    document.getElementById("summary").innerHTML=
    `Subtotal: ₹${subtotal}<br>
     Tax (5%): ₹${tax}<br>
     Total: ₹${grandTotal}`;
}

function removeItem(index){
    let cart=JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    loadCart();
}
function searchProduct(){
    let input=document.getElementById("search").value.toLowerCase();
    let products=document.querySelectorAll(".product");

    products.forEach(product=>{
        let name=product.getAttribute("data-name");
        product.style.display=name.includes(input)?"block":"none";
    });
}