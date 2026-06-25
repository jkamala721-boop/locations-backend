require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/join-waitlist", async (req, res) => {

    const { fullName, email, role } = req.body;
const existingRecord = await axios.get(
    `https://api.airtable.com/v0/${process.env.BASE_ID}/waitlist`,
    {
        headers: {
            Authorization:
                `Bearer ${process.env.AIRTABLE_TOKEN}`
        },
        params: {
            filterByFormula: `LOWER({Email Address})='${email.toLowerCase()}'`
        }
    }
);

if (existingRecord.data.records.length > 0) {

    return res.status(400).json({
        success: false,
        message: "Email already registered"
    });

}
    try {

        const response = await axios.post(

            `https://api.airtable.com/v0/${process.env.BASE_ID}/waitlist`,

            {
                fields: {
                    "Full Name": fullName,
                    "Email Address": email,
                    "Role": role
                }
            },

            {
                headers: {
                    Authorization:
                        `Bearer ${process.env.AIRTABLE_TOKEN}`
                }
            }

        );

        res.json({
            success: true
        });

   } catch (error) {

    console.log(
        "BASE ID:",
        process.env.BASE_ID
    );

    res.status(500).json({
        success: false
    });

}

});
app.get("/waitlist-count", async (req, res) => {

    try {

        const response = await axios.get(
            `https://api.airtable.com/v0/${process.env.BASE_ID}/waitlist`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.AIRTABLE_TOKEN}`
                }
            }
        );

        res.json({
            count: response.data.records.length
        });

    } catch (error) {

        res.status(500).json({
            error: "Failed to get count"
        });

    }

});
app.listen(3000, () => {

    console.log(
        "LocationOS backend running on port 3000"
    );

});
