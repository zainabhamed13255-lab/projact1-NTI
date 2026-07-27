const form = document.getElementById("form");
const output = document.getElementById("output");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const student = {

        studentName: document.getElementById("name").value,

        email: document.getElementById("email").value,

        course: document.getElementById("course").value,

        status: "pending"

    };

    localStorage.setItem("student", JSON.stringify(student));

    message.innerHTML="Registration saved locally for the Day 1 demo.";

    output.innerHTML=JSON.stringify(student,null,2);

});

const saved=localStorage.getItem("student");

if(saved){

    output.innerHTML=JSON.stringify(JSON.parse(saved),null,2);

}