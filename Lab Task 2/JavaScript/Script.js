console.log("JS Connected");
// Login Validation
let Attempt = 0;
let LockTime = 0;
function collect_data()
{
    console.log("Login Button Clicked");
    let IsValidUsername = collect_username();
    let IsValidPassword = collect_password();
    if(IsValidUsername == false || IsValidPassword == false)
    {
        return false;
    }
    let CurrentTime = new Date().getTime();
    if(CurrentTime < LockTime)
    {
        document.getElementById("Result").innerHTML = "You are locked for 5 minutes.";
        console.log("Account Locked");
        return false;
    }
    let Username = document.getElementById("username").value;
    let Password = document.getElementById("password").value;
    console.log("Username :", Username);
    console.log("Password :", Password);

   if(Username == "AIUB" && Password == "$_student")
    {
    document.getElementById("Result").innerHTML = "Successfully Logged In";
    document.getElementById("Result").style.color = "green";
    console.log("Successfully Logged In");
    Attempt = 0;
    return false;
}

    Attempt++;
    console.log("Failed Attempt :", Attempt);
    if(Attempt == 1)
    {
        document.getElementById("Result").innerHTML = "You have 3 attempts left.";
        document.getElementById("Result").style.color = "red";
    }
    else if(Attempt == 2)
    {
        document.getElementById("Result").innerHTML = "You have 2 attempts left.";
        document.getElementById("Result").style.color = "red";
    }
    else if(Attempt == 3)
    {
        document.getElementById("Result").innerHTML = "You have 1 attempt left. You are locked for 5 minutes.";
        document.getElementById("Result").style.color = "red";
        LockTime = CurrentTime + (5 * 60 * 1000);
        console.log("You are Locked For 5 Minutes");
    }
    return false;
}

function collect_username()
{
    let Username = document.getElementById("username").value;
    document.getElementById("UsernameError").innerHTML = "";
    if(Username == "")
    {
        document.getElementById("UsernameError").innerHTML = "Can not be Empty";
        console.log("Username Empty");
        return false;
    }
    console.log("Username :", Username);
    return true;
}
function collect_password()
{
    let Password = document.getElementById("password").value;
    document.getElementById("PasswordError").innerHTML = "";
    if(Password == "")
    {
        document.getElementById("PasswordError").innerHTML = "Enter Password";
        console.log("Password Empty");
        return false;
    }
    console.log("Password :", Password);
    return true;
}