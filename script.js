
function checkGrade() {

    let grade = parseInt(document.getElementById("grade").value);

    if (grade < 0 || grade > 100) {
        document.getElementById("result").innerHTML = "Invalid Grade";
    }

    else if (grade >= 90 && grade <= 100) {
        document.getElementById("result").innerHTML = "Excellent";
    }

    else if (grade >= 75 && grade <= 89) {
        document.getElementById("result").innerHTML = "Very Good ";
    }

    else if (grade >= 50 && grade <= 74) {
        document.getElementById("result").innerHTML = "Pass";
    }

    else {
        document.getElementById("result").innerHTML = "Fail";
    }

}