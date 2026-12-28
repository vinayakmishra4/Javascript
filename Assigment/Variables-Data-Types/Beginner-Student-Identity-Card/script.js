const studentName = prompt("Enter the student name");
const age = Number(prompt("Enter the student age"));
const collegeName = prompt("Enter the college name");

const studentDetails = {
    studentName,
    age,
    collegeName,
    isEnrolled: true,
    placementCompany: null,
    finalGrade: undefined
};

function displayStudentIdentityCard(student) {
    console.log("========== STUDENT IDENTITY CARD ==========");
    console.log("Student Name:", student.studentName);
    console.log("Age:", student.age);
    console.log("College Name:", student.collegeName);
    console.log("Is Enrolled:", student.isEnrolled);
    console.log("Placement Company:", student.placementCompany);
    console.log("Final Grade:", student.finalGrade);

    console.log("\n========== DATA TYPES ==========");
    console.log("Student Name:", typeof student.studentName);
    console.log("Age:", typeof student.age);
    console.log("College Name:", typeof student.collegeName);
    console.log("Is Enrolled:", typeof student.isEnrolled);
    console.log("Placement Company:", typeof student.placementCompany);
    console.log("Final Grade:", typeof student.finalGrade);
}

displayStudentIdentityCard(studentDetails);