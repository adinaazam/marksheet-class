function calculateResult() {

    var name = document.getElementById("name").value;
    var eng = parseInt(document.getElementById("eng").value) || 0;
    var math = parseInt(document.getElementById("math").value) || 0;
    var comp = parseInt(document.getElementById("comp").value) || 0;

    var total = 300;
    var obtained = eng + math + comp;
    var percentage = (obtained / total) * 100;

    var grade;

    if (percentage >= 80) {
        grade = "A+";
    } 
    else if (percentage >= 70) {
        grade = "A";
    } 
    else if (percentage >= 60) {
        grade = "B";
    } 
    else if (percentage >= 50) {
        grade = "C";
    } 
    else {
        grade = "Fail";
    }

    document.getElementById("resultBox").innerHTML =
        "Name: " + name + "<br>" +
        "Total Marks: " + total + "<br>" +
        "Obtained Marks: " + obtained + "<br>" +
        "Percentage: " + percentage.toFixed(2) + "%<br>" +
        "Grade: " + grade;
}