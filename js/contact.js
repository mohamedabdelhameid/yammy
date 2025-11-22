let nameUser = document.getElementById("nameInput");
let emailUser = document.getElementById("emailInput");
let phoneUser = document.getElementById("phoneInput");
let passwordUser = document.getElementById("passwordInput");
let rePasswordUser = document.getElementById("rePasswordInput");
let allInputs = document.querySelectorAll("#contactDiv input");


let clearData = () => {
  nameUser.value = "";
  emailUser.value = "";
  phoneUser.value = "";
  passwordUser.value = "";
  rePasswordUser.value = "";
  document.getElementById("ageUser").value = 0;
};

let validationName = () => {
  const nameRegex = /^[A-z][\sA-z0-9_\-\']{2,}$/;

  if (nameRegex.test(nameUser.value)) {
    document
      .getElementById("nameNotValid")
      .classList.replace("d-block", "d-none");
    return true;
  } else {
    document
      .getElementById("nameNotValid")
      .classList.replace("d-none", "d-block");
    return false;
  }
};

let validationEmail = () => {
  const emailRegex = /^[A-Za-z0-9_]{2,}@[A-Za-z_]{2,}.[a-z]{2,}$/;

  if (emailRegex.test(emailUser.value)) {
    document
      .getElementById("emailNotValid")
      .classList.replace("d-block", "d-none");
    return true;
  } else {
    document
      .getElementById("emailNotValid")
      .classList.replace("d-none", "d-block");
    return false;
  }
};

let validationPhone = () => {
  const phoneRegex = /^01[0|1|2|5][0-9]{2,8}/;

  if (phoneRegex.test(phoneUser.value)) {
    document
      .getElementById("numberNotValid")
      .classList.replace("d-block", "d-none");
    return true;
  } else {
    document
      .getElementById("numberNotValid")
      .classList.replace("d-none", "d-block");
    return false;
  }
};

let validationPassword = () => {
  const passwordRegex = /^[A-Za-z0-9][A-z0-9_\-\@']{2,20}$/;

  if (passwordRegex.test(passwordUser.value)) {
    document
      .getElementById("passwordNotValid")
      .classList.replace("d-block", "d-none");
    return true;
  } else {
    document
      .getElementById("passwordNotValid")
      .classList.replace("d-none", "d-block");
    return false;
  }
};

let validationRePassword = () => {
  if (passwordUser.value === rePasswordUser.value) {
    document
      .getElementById("rePasswordNotValid")
      .classList.replace("d-block", "d-none");
    return true;
  } else {
    document
      .getElementById("rePasswordNotValid")
      .classList.replace("d-none", "d-block");
    return false;
  }
};


function checkValidation() {
  if (
    validationName() &&
    validationEmail() &&
    validationPassword() &&
    validationPhone() &&
    validationRePassword()
  ) {
    document.getElementById("submit").classList.remove("disabled");
  } else {
    document.getElementById("submit").classList.add("disabled");
  }
}

allInputs.forEach((input) => {
  input.addEventListener("input", () => {
    checkValidation();
  });
});

function sendContactMessage() {
  if (
    validationName() &&
    validationEmail() &&
    validationPassword() &&
    validationPhone() &&
    validationRePassword() &&
    nameUser.value.trim() != "" &&
    emailUser.value.trim() != "" &&
    passwordUser.value.trim() != "" &&
    phoneUser.value.trim() != ""
  ) {
    document
      .getElementById("messageAccepted")
      .classList.replace("d-none", "d-block");
    clearData();
  } else {
    document
      .getElementById("messageAccepted")
      .classList.replace("d-block", "d-none");
  }
}

document.getElementById("submit").onclick = (e) => {
  e.preventDefault();
  sendContactMessage();
  setTimeout(()=>{
    document
      .getElementById("messageAccepted")
      .classList.replace("d-block", "d-none");
  },3000)
};
