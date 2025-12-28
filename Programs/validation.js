function validate() {

    function gotoNextSteps () {
    if (userFound) {
        alert("Login successful! Welcome");
        sessionStorage.setItem("user",emailId1);
        return true;
    } else {
        alert("Invalid username or password. Please try again.");
        return false;
    }
        }
    
    let user1 = {emailId:"raj@gmail.com",password:"raj@123"};
    let user2 = {emailId:"ravi@gmail.com",password:"ravi@123"};
    let user3 = {emailId:"paramesh@gmail.com",password:"paramesh@123"};
    let user4 = {emailId:"padmesh@gmail.com",password:"padmesh@123"};
    let user5 = {emailId:"mahesh@gmail.com",password:"mahesh@123"};
    let users =  [];
    users.push(user1);
    users.push(user2);
    users.push(user3);
    users.push(user4)
    users.push(user5)

    let emailId1 = document.getElementById("emailId").value
    let formPassword1 = document.getElementById("password").value

    // Check if the entered credentials match any in the array
    const userFound = users.find(user => 
        user.emailId === emailId1 && user.password === formPassword1
);

    gotoNextSteps();
}

function resetForm(){
    window.location.href="login.html";
}