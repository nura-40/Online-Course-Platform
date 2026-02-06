// 1. Function to handle the "Order" button click
function handleOrder(button, courseName) {
    // Bedel qoraalka badhanka
    button.innerHTML = "Added to List ✓";
    
    // Bedel midabka badhanka (Cagaar si loo ogaado inuu guulaystay)
    button.style.backgroundColor = "#2ecc71"; 
    button.style.color = "white";
    
    // Fariin yar oo xaqiijin ah
    console.log(courseName + " has been added to the list.");
    
    // Disable badhanka si aan mar kale loo riixin
    button.disabled = true;
}

// 2. Function to handle "Edit Name" on Profile Page
function editProfile() {
    // Weydiiso isticmaalaha magaca cusub
    let newName = prompt("Please enter your new name:");
    
    // Haddii uu qofku wax soo qoro, bedel magaca shaashadda ka muuqda
    if (newName !== null && newName !== "") {
        const nameElement = document.getElementById("user-name");
        if (nameElement) {
            nameElement.innerText = newName;
            alert("Name updated successfully!");
        }
    }
}