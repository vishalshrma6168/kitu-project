
const express = require("express");
const cors = require("cors");
const XLSX = require("xlsx");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

// Excel file location
const dataFolder = path.join(__dirname, "../data");
const excelFile = path.join(dataFolder, "enquiries.xlsx");

if (!fs.existsSync(dataFolder)) {
    fs.mkdirSync(dataFolder, { recursive: true });
}

// Frontend connect
app.use(express.static(path.join(__dirname, "../frontend")));

// Form submit API
app.post("/submit-enquiry", (req, res) => {
    try {
        const {
            name,
            mobile,
            email,
            address,
            course,
            qualification,
            message
        } = req.body;

        if (!name || !mobile || !email || !course) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        let enquiries = [];

        if (fs.existsSync(excelFile)) {
            const workbook = XLSX.readFile(excelFile);
            const sheet = workbook.Sheets["Enquiries"];

            if (sheet) {
                enquiries = XLSX.utils.sheet_to_json(sheet);
            }
        }

        enquiries.push({
            Name: name,
            Mobile: mobile,
            Email: email,
            Address: address,
            Course: course,
            Qualification: qualification,
            Message: message,
            Date: new Date().toLocaleString("en-IN")
        });

        const workbook = XLSX.utils.book_new();
        const worksheet = XLSX.utils.json_to_sheet(enquiries);

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Enquiries"
        );

        XLSX.writeFile(workbook, excelFile);

        res.json({
            success: true,
            message: "Enquiry submitted successfully!"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
