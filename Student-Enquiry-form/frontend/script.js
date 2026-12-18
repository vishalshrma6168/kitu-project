
const form = document.getElementById("enquiryForm");
const result = document.getElementById("result");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const enquiryData = {
        name: document.getElementById("name").value,
        mobile: document.getElementById("mobile").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value,
        course: document.getElementById("course").value,
        qualification: document.getElementById("qualification").value,
        message: document.getElementById("message").value
    };

    try {

        result.innerText = "Submitting...";

        const response = await fetch("/submit-enquiry", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(enquiryData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Submission failed");
        }

        result.innerText = data.message;
        result.style.color = "green";

        form.reset();

    } catch (error) {

        result.innerText = error.message;
        result.style.color = "red";

        console.log(error);
    }

});
