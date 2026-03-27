const submitBtn = document.getElementById("submit-btn")
const emailField = document.getElementById("email")
const passwordField =document.getElementById("password")

submitBtn.addEventListener('click', function(){
    const emailUpdated = emailField.value
    const passwordUpdated = passwordField.value
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if(emailUpdated === ""){
        emailField.parentElement.nextElementSibling.textContent = "Email is required"
    }else if(!regex.test(emailUpdated)){
        emailField.parentElement.nextElementSibling.textContent="Please enter a valid email"
    }
    else{
        emailField.parentElement.nextElementSibling.textContent = ""
    }

    if(passwordUpdated === ""){
        passwordField.parentElement.nextElementSibling.textContent = "Password is required"
    } else if(
        passwordUpdated.length < 8){ passwordField.parentElement.nextElementSibling.textContent = "Password requires at least 8 characters"
    } else {
        passwordField.parentElement.nextElementSibling.textContent =""
    }
})