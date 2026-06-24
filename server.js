require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/join-waitlist", async (req, res) => {

    const { fullName, email, role } = req.body;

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
axios.get(
    `https://api.airtable.com/v0/${process.env.BASE_ID}/Waitlist`,
    {
        headers: {
            Authorization: `Bearer ${process.env.AIRTABLE_TOKEN}`
        }
    }
)
.then(response => {
    console.log("TOKEN CAN SEE BASES:");
    console.log(response.data);
})
.catch(error => {
    console.log("TOKEN ERROR:");
    console.log(error.response?.data);
});
app.listen(3000, () => {

    console.log(
        "LocationOS backend running on port 3000"
    );

});