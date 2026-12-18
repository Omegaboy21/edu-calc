const nameInput = document.getElementById("studentName");
const math = document.getElementById("math");
const english = document.getElementById("english");
const biology = document.getElementById("biology");
const chemistry = document.getElementById("chemistry");
const physics = document.getElementById("physics");
const calcBtn = document.getElementById("calBtn");
const resetBtn = document.getElementById("reset");

const totalScore = document.getElementById("totalScore");
const averageScore = document.getElementById("averageScore");
const grade = document.getElementById("grade");
const remark = document.getElementById("remark");

// Create or target the PASS/FAIL element if it exists in HTML, or grab the info box container
const resultInfoBox =
  document.querySelector(".result-info") || document.querySelector("#result-info-box");
// (Make sure you have an element for Pass/Fail status, e.g., id="passFailStatus")
const passFailStatus = document.getElementById("passFailStatus") || remark;

calcBtn.addEventListener("click", function () {
  // Issue 03: Student name validation - stop if name is empty
  const studentName = nameInput.value.trim();
  if (studentName === "") {
    alert("Please enter the student's name before calculating!");
    nameInput.focus();
    return;
  }

  // Issue 02: Every subject must have a score (check for empty strings explicitly)
  if (
    math.value.trim() === "" ||
    english.value.trim() === "" ||
    biology.value.trim() === "" ||
    chemistry.value.trim() === "" ||
    physics.value.trim() === ""
  ) {
    alert(`Please fill in all 5 subject scores, ${studentName}!`);
    return;
  }

  const mathResult = Number(math.value);
  const englishResult = Number(english.value);
  const biologyResult = Number(biology.value);
  const chemistryResult = Number(chemistry.value);
  const physicsResult = Number(physics.value);

  // Score range validation (0 to 100)
  const scores = [mathResult, englishResult, biologyResult, chemistryResult, physicsResult];
  if (scores.some((score) => isNaN(score) || score < 0 || score > 100)) {
    alert("All scores must be valid numbers between 0 and 100!");
    return;
  }

  // Calculate Total and Average
  const total = mathResult + englishResult + biologyResult + chemistryResult + physicsResult;
  const average = total / 5;

  // Issue 01: Correct Grading System (A: 80-100, B: 70-79, C: 60-69, D: 50-59, F: 0-49)
  let calculatedGrade = "";
  let calculatedRemark = "";
  let status = "";

  if (average >= 80) {
    calculatedGrade = "A";
    calculatedRemark = `Outstanding performance, ${studentName}! 🎉`;
    status = "PASS";
  } else if (average >= 70) {
    calculatedGrade = "B";
    calculatedRemark = `Very good job, ${studentName}! 👏`;
    status = "PASS";
  } else if (average >= 60) {
    calculatedGrade = "C";
    calculatedRemark = `Good effort, ${studentName}. Keep improving! 👍`;
    status = "PASS";
  } else if (average >= 50) {
    calculatedGrade = "D";
    calculatedRemark = `Fair result, ${studentName}. You passed.`;
    status = "PASS";
  } else {
    calculatedGrade = "F";
    calculatedRemark = `Needs improvement, ${studentName}. Don't give up! 💪`;
    status = "FAIL";
  }

  // Display results
  totalScore.textContent = total + " / 500";
  averageScore.textContent = average.toFixed(2) + "%";
  grade.textContent = calculatedGrade;
  remark.textContent = calculatedRemark;

  // Issue 04: Display separate PASS/FAIL status (Assuming an element with id="passFail" exists)
  const passFailElement = document.getElementById("passFail");
  if (passFailElement) {
    passFailElement.textContent = status;
    passFailElement.className = status === "PASS" ? "status-pass" : "status-fail";
  }
});

// 4. Reset Button functionality with instruction restoration
if (resetBtn) {
  resetBtn.addEventListener("click", function () {
    nameInput.value = "";
    math.value = "";
    english.value = "";
    biology.value = "";
    chemistry.value = "";
    physics.value = "";

    totalScore.textContent = "—";
    averageScore.textContent = "—";
    grade.textContent = "—";
    remark.textContent = "Enter your details and click 'Calculate Result' to see your grade.";

    const passFailElement = document.getElementById("passFail");
    if (passFailElement) {
      passFailElement.textContent = "—";
      passFailElement.className = "";
    }
  });
}