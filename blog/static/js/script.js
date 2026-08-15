const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("show");

    });

}

const passwordToggle = document.getElementById("passwordToggle");
const passwordInput = document.getElementById("password");

if (passwordToggle && passwordInput) {

    passwordToggle.addEventListener("click", function () {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            passwordToggle.textContent = "Hide";

        } else {

            passwordInput.type = "password";
            passwordToggle.textContent = "Show";

        }

    });

}

const registerPassword =
    document.getElementById("registerPassword");

const confirmPassword =
    document.getElementById("confirmPassword");

const registerPasswordToggle =
    document.getElementById("registerPasswordToggle");

const confirmPasswordToggle =
    document.getElementById("confirmPasswordToggle");


if (registerPasswordToggle && registerPassword) {

    registerPasswordToggle.addEventListener("click", function () {

        if (registerPassword.type === "password") {

            registerPassword.type = "text";
            registerPasswordToggle.textContent = "Hide";

        } else {

            registerPassword.type = "password";
            registerPasswordToggle.textContent = "Show";

        }

    });

}


if (confirmPasswordToggle && confirmPassword) {

    confirmPasswordToggle.addEventListener("click", function () {

        if (confirmPassword.type === "password") {

            confirmPassword.type = "text";
            confirmPasswordToggle.textContent = "Hide";

        } else {

            confirmPassword.type = "password";
            confirmPasswordToggle.textContent = "Show";

        }

    });

}

const passwordMessage =
    document.getElementById("passwordMessage");

const registerForm =
    document.getElementById("registerForm");


function checkPasswords() {

    if (
        !registerPassword ||
        !confirmPassword ||
        !passwordMessage
    ) {
        return true;
    }


    if (confirmPassword.value === "") {

        passwordMessage.textContent = "";
        passwordMessage.className = "password-message";

        return true;

    }


    if (registerPassword.value !== confirmPassword.value) {

        passwordMessage.textContent =
            "Passwords do not match.";

        passwordMessage.className =
            "password-message error";

        return false;

    }


    passwordMessage.textContent =
        "Passwords match.";

    passwordMessage.className =
        "password-message success";

    return true;
}


if (registerPassword && confirmPassword) {

    registerPassword.addEventListener(
        "input",
        checkPasswords
    );

    confirmPassword.addEventListener(
        "input",
        checkPasswords
    );

}


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function (event) {

            if (!checkPasswords()) {

                event.preventDefault();

            }

        }
    );

}

const postForm =
    document.getElementById("postForm");

const postTitle =
    document.getElementById("postTitle");

const postBody =
    document.getElementById("postBody");

const titleCounter =
    document.getElementById("titleCounter");

const bodyCounter =
    document.getElementById("bodyCounter");

const publishButton =
    document.getElementById("publishButton");


if (postTitle && titleCounter) {

    function updateTitleCounter() {

        titleCounter.textContent =
            `${postTitle.value.length} / 150`;

    }


    postTitle.addEventListener(
        "input",
        updateTitleCounter
    );

    updateTitleCounter();

}


if (postBody && bodyCounter) {

    function updateBodyCounter() {

        bodyCounter.textContent =
            `${postBody.value.length} / 5000`;

    }


    postBody.addEventListener(
        "input",
        updateBodyCounter
    );

    updateBodyCounter();

}


if (postForm && postTitle && postBody) {

    postForm.addEventListener(
        "submit",
        function (event) {

            const title =
                postTitle.value.trim();

            const body =
                postBody.value.trim();


            // Prevent empty title/body

            if (title === "" || body === "") {

                event.preventDefault();

                alert(
                    "Please fill in both the title and content."
                );

                return;

            }


            // Prevent multiple submissions

            if (publishButton) {

                publishButton.disabled = true;

                publishButton.textContent =
                    "Publishing...";

            }

        }
    );

}

const loadingForms =
    document.querySelectorAll(
        'form[data-loading="true"]'
    );


loadingForms.forEach(function (form) {

    form.addEventListener(
        "submit",
        function () {

            const button =
                form.querySelector(
                    'button[type="submit"]'
                );


            if (button) {

                button.disabled = true;

                button.textContent =
                    "Please wait...";

            }

        }
    );

});

const logoutLinks =
    document.querySelectorAll(
        'a[href="/logout/"]'
    );


logoutLinks.forEach(function (logoutLink) {

    logoutLink.addEventListener(
        "click",
        function (event) {

            const confirmed =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (!confirmed) {

                event.preventDefault();

            }

        }
    );

});

console.log(
    "SimpleBlog JavaScript is working!"
);