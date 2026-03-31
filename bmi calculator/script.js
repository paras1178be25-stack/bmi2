let currentUnit = "metric";

function switchUnit(unit) {
    currentUnit = unit;

    let buttons = document.querySelectorAll(".tabs button");
    buttons.forEach(btn => btn.classList.remove("active"));

    if (unit === "metric") {
        buttons[0].classList.add("active");
        document.getElementById("metricInputs").style.display = "block";
        document.getElementById("imperialInputs").style.display = "none";
    } else {
        buttons[1].classList.add("active");
        document.getElementById("metricInputs").style.display = "none";
        document.getElementById("imperialInputs").style.display = "block";
    }
}

function calculateBMI() {
    let bmi;

    // 🔹 Get values
    if (currentUnit === "metric") {
        let height = document.getElementById("heightCm").value;
        let weight = document.getElementById("weightKg").value;

        if (!height || !weight) {
            alert("Please enter height and weight");
            return;
        }

        height = height / 100; // cm → meter
        bmi = weight / (height * height);

    } else {
        let height = document.getElementById("heightIn").value;
        let weight = document.getElementById("weightLb").value;

        if (!height || !weight) {
            alert("Please enter height and weight");
            return;
        }

        bmi = (weight / (height * height)) * 703;
    }

    bmi = parseFloat(bmi.toFixed(2));

    // 🔹 Category
    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal weight";
    else if (bmi < 29.9) category = "Overweight";
    else category = "Obese";

    // 🔹 Display result
    document.getElementById("bmiValue").innerText = "BMI: " + bmi;
    document.getElementById("bmiCategory").innerText = category;

    // 🔹 Move Indicator (FIXED LOGIC ✅)
    let indicator = document.getElementById("indicator");
    let position = 0;

    if (bmi <= 18.5) {
        position = (bmi / 18.5) * 25;

    } else if (bmi <= 24.9) {
        position = 25 + ((bmi - 18.5) / (24.9 - 18.5)) * 25;

    } else if (bmi <= 29.9) {
        position = 50 + ((bmi - 24.9) / (29.9 - 24.9)) * 25;

    } else {
        position = 75 + ((bmi - 29.9) / 10) * 25;
    }

    // Limit max
    if (position > 100) position = 100;

    indicator.style.left = position + "%";
    
}