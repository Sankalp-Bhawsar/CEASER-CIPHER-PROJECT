
// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const inputText = document.getElementById("inputText");
const shiftInput = document.getElementById("shift");
const operation = document.getElementById("operation");

const processBtn = document.getElementById("processBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

const outputText = document.getElementById("outputText");
const statusMessage = document.getElementById("statusMessage");


// =====================================
// 2. CAESAR CIPHER FUNCTION
// =====================================

function caesarCipher(text, shift, mode) {

    let result = "";

    // Decryption ke liye reverse shift
    if (mode === "decrypt") {
        shift = -shift;
    }

    // Har character ko process karo
    for (let char of text) {

        let code = char.charCodeAt(0);

        // Uppercase A-Z
        if (code >= 65 && code <= 90) {

            let newCode = ((code - 65 + shift) % 26 + 26) % 26;

            result += String.fromCharCode(newCode + 65);

        }

        // Lowercase a-z
        else if (code >= 97 && code <= 122) {

            let newCode = ((code - 97 + shift) % 26 + 26) % 26;

            result += String.fromCharCode(newCode + 97);

        }

        // Spaces, numbers aur symbols unchanged
        else {

            result += char;

        }
    }

    return result;
}


// =====================================
// 3. PROCESS BUTTON
// =====================================

processBtn.addEventListener("click", function() {

    const text = inputText.value;
    const shift = Number(shiftInput.value);
    const mode = operation.value;

    // Empty message validation
    if (text.trim() === "") {

        statusMessage.textContent = "Please enter a message!";
        outputText.value = "";
        return;

    }

    // Shift validation
    if (
        shiftInput.value.trim() === "" ||
        !Number.isInteger(shift) ||
        shift < 0 ||
        shift > 25
    ) {

        statusMessage.textContent = "Enter a shift value between 0 and 25!";
        outputText.value = "";
        return;

    }

    // Run Caesar Cipher
    const result = caesarCipher(text, shift, mode);

    // Display output
    outputText.value = result;
    outputText.classList.remove("result-animate");

void outputText.offsetWidth;

outputText.classList.add("result-animate");

    statusMessage.textContent =
        mode === "encrypt"
        ? "Text encrypted successfully!"
        : "Text decrypted successfully!";

});


// =====================================
// 4. CLEAR BUTTON
// =====================================

clearBtn.addEventListener("click", function() {

    inputText.value = "";
    outputText.value = "";
    statusMessage.textContent = "";

    shiftInput.value = 3;
    operation.value = "encrypt";

});


// =====================================
// 5. COPY BUTTON
// =====================================

copyBtn.addEventListener("click", async function() {

    const result = outputText.value;

    if (result === "") {

        statusMessage.textContent = "Nothing to copy!";
        return;

    }

    try {

        await navigator.clipboard.writeText(result);

        statusMessage.textContent = "Result copied successfully!";

    }

    catch (error) {

        statusMessage.textContent = "Copy failed. Please try again.";

    }

});
// Dark / Light Mode with localStorage

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙 Dark Mode";
} else {
    themeToggle.textContent = "☀️ Light Mode";
}

// Toggle theme on click
themeToggle.addEventListener("click", function() {

    const isLightMode = document.body.classList.toggle("light-mode");

    if (isLightMode) {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    }

}); 