
document.getElementById("calculate").addEventListener("click", function() {

    let name = document.getElementById("name").value;

    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);
    let m4 = Number(document.getElementById("m4").value);
    let m5 = Number(document.getElementById("m5").value);

    let result = document.getElementById("result");

    if (name.trim() === "") {
        result.innerHTML = "Please enter student name.";
        return;
    }

    let marks = [m1, m2, m3, m4, m5];

    if (marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
        result.innerHTML = "Please enter valid marks between 0 and 100 in all subjects.";
        return;
    }

    let total = m1 + m2 + m3 + m4 + m5;
    let percentage = total / 5;

    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 40) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    result.innerHTML =
        "<h3>Student Result</h3>" +
        "Name: " + name + "<br>" +
        "Total Marks: " + total + " / 500<br>" +
        "Percentage: " + percentage.toFixed(2) + "%<br>" +
        "Grade: " + grade;
});
