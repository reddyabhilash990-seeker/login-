document.getElementById("button").addEventListener("click", onclick);

function onclick(){
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    if(username==="" || password===""){
        alert("please fill the username and password!");
        return;
    }
    alert(`Username:${username} \n Password:${password} 
        \n "Successfully login!"`);
}    
