function findStudentById(studentId, callback) {
    setTimeout(() => {
        if (!studentId) {
            callback(new Error("Student ID is required"));
            return;
        }
        const student = [
            {
                id: studentId,
                name: "Ahmed",
                age: 21
            }
        ];
        callback(null, student[0]);
    }, 1000);
}
findStudentById("ST101", function (error, student) {
    if (error) {
        console.error("Error:", error.message);
    } else {
        console.log("Student Found:", student);
    }
});