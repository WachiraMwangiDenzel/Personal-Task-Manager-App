function register(event){
    event.preventDefault();

    const username= document.getElementById("username").value ?? "";
    const email= document.getElementById("email").value ?? "";
    const password= document.getElementById("password").value ?? "";

    if (!username || !email || !password){
        alert("Please fill in all fields")
        return;
    }


    let user= [ username, email, password]
    localStorage.setItem("user", JSON.stringify(user));

    if(user){
        document.getElementById("registerContainer").style.display="none";
        document.getElementById("signUp_Message").innerHTML = "Registration successful!";
        // setTimeout(()=> {
        //     window.location.href="index.html"
        // }, 1000);

    }return

}


function login(event){
    event.preventDefault();

    const username=document.getElementsById("username").value ?? "";
    const password=document.getElementsById("username").value ?? "";

    // let storedUser= 
    JSON.parse(localStorage.getItem("user"));

    // if(!storedUser){
    //     document.getElementsById("loginMessage").innerHTML=" No Registered User found!/n Please Register First"
    // }

    let isUser= username === storedUser.username && password === storedUser.password;

    if(isUser){
        document.getElementById("login_message").innerHTML = "Login successful!";
        document.getElementById("registerAuthentication").style.display = "none";
    }else (!isUser);{
        document.getElementById("login_message").innerHTML = "Invalid username or password!";
    }

}

function showSignUp(){
    document.getElementById("registerContaner").style.display="block";
    document.getElementById("signInContainer").style.display="none";
}

function showSignIn(){
    document.getElementById("registerContaner").style.display="none";
    document.getElementById("signInContainer").style.display="block";
}