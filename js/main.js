


function validate() {
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class", "alert alert-danger text-center p-3");

    if (user == "" && email == "" && pass == "" && confirm == "") {
        result.innerHTML = "Please Enter your Data in Form";
        return false;
    } else if (user.length < 5 || user.length > 15) {
        result.innerHTML = "Please Enter 5:15 Charactar in Username";
        return false;
    } else if (email.indexOf("@", 3) == -1 || email.indexOf(".com") == -1) {
        result.innerHTML = "Please Enter Valid E-Mali";
        return false;
    } else if (pass.length < 8) {
        result.innerHTML = "Please Enter 8 Character at least in Password";
        return false;
    } else if (pass != confirm) {
        result.innerHTML = "The Passwords Do Not Match.";
        return false;
    }
}