const submitEmailBtn = document.querySelector("form  .button"),
    emailInput = document.querySelector("form > input"),
    errorMsg = document.querySelector("form > span");


function showEmptyMsg() {
    errorMsg.textContent = "Input field cannot be empty";
    errorMsg.style.display = "block";
    emailInput.style.marginBottom = "8px"
}
function removeEmptyMsg() {
    errorMsg.style.display = "none";
}
function showErorrMsg() {
    errorMsg.textContent = "Please enter a valid email address";
    errorMsg.style.display = "block";
    emailInput.style.marginBottom = "5px"
}
function emailInputvalidation() {
    let inputValue = emailInput.value;
    if (inputValue === "") {
        showEmptyMsg();
    } else {
        removeEmptyMsg();
        let rge = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ig;
        let resultRge = rge.test(inputValue);
        if (resultRge) {
            return true;
        } else {
            showErorrMsg();
        }
    }
}


submitEmailBtn.addEventListener("click", emailInputvalidation);

emailInput.addEventListener("input", removeEmptyMsg)