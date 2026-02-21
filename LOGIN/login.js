// function showLogin(){
//     document.getElementById("mainButtons").style.display="none";
//     document.getElementById("formOverlay").style.display="flex";

//     document.getElementById("formBox").innerHTML = `
//         <h2>Login</h2>
//         <input type="email" placeholder="Enter Email" required>
//         <input type="password" placeholder="Enter Password" required>
//         <input type="submit" value="LOGIN">
//         <button class="back-btn" onclick="goBack()">Back</button>
//     `;
// }

// function showSignup(){
//     document.getElementById("mainButtons").style.display="none";
//     document.getElementById("formOverlay").style.display="flex";

//     document.getElementById("formBox").innerHTML = `
//         <h2>Sign Up</h2>
//         <input type="text" placeholder="Full Name" required>
//         <input type="email" placeholder="Enter Email" required>
//         <input type="password" placeholder="Enter Password" required>
//         <select>
//             <option>--Select Role--</option>
//             <option>User</option>
//             <option>Admin</option>
//         </select>
//         <input type="submit" value="REGISTER">
//         <button class="back-btn" onclick="goBack()">Back</button>
//     `;
// }

// function goBack(){
//     document.getElementById("formOverlay").style.display="none";
//     document.getElementById("mainButtons").style.display="block";
// }

function showLogin(){
    document.getElementById("mainButtons").style.display="none";
    document.getElementById("formOverlay").style.display="flex";

    document.getElementById("formBox").innerHTML = `
        <h2>Login</h2>
        <input type="email" id="loginEmail" placeholder="Enter Email" required>
        <input type="password" id="loginPassword" placeholder="Enter Password" required>
        <input type="button" value="LOGIN" onclick="loginUser()">
        <button class="back-btn" onclick="goBack()">Back</button>
    `;
}

function showSignup(){
    document.getElementById("mainButtons").style.display="none";
    document.getElementById("formOverlay").style.display="flex";

    document.getElementById("formBox").innerHTML = `
        <h2>Sign Up</h2>
        <input type="text" id="fullname" placeholder="Full Name" required>
        <input type="email" id="email" placeholder="Enter Email" required>
        <input type="password" id="password" placeholder="Enter Password" required>
        <select id="role">
            <option value="">--Select Role--</option>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
        </select>
        <input type="button" value="REGISTER" onclick="registerUser()">
        <button class="back-btn" onclick="goBack()">Back</button>
    `;
}

function registerUser(){
    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    fetch("register.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `fullname=${fullname}&email=${email}&password=${password}&role=${role}`
    })
    .then(res => res.text())
    .then(data => {
        if(data === "success"){
            alert("Registration Successful!");
            goBack();
        } else {
            alert("Error registering user.");
        }
    });
}

function loginUser(){
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    fetch("login.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `email=${email}&password=${password}`
    })
    .then(res => res.text())
    .then(data => {
        if(data === "Admin"){
            alert("Welcome Admin!");
            // check kung admin to direct to adminpage
            window.location.href = "http://localhost/PROJECT/adminpage/admin.html"; 
        } else if(data === "User"){
            alert("Login Successful!");
            // check kung user to direct to userpage
            window.location.href = "http://localhost/PROJECT/userpage/user.html"; 
        } else {
            alert("Invalid email or password");
        }
    });
}

function goBack(){
    document.getElementById("formOverlay").style.display="none";
    document.getElementById("mainButtons").style.display="block";
}
