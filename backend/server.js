require('dotenv').config();
const express = require('express');
const cors = require('cors');
const twilio = require('twilio');

const app = express();
app.use(cors());
app.use(express.json());

// Twilio credentials from environment variables
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID;

const client = twilio(accountSid, authToken);

// POST /api/send-otp
app.post('/api/send-otp', async (req, res) => {
    const { phone } = req.body;

    if (!phone) {
        return res.status(400).json({ error: 'Phone number is required.' });
    }

    try {
        await client.verify.v2
            .services(verifyServiceSid)
            .verifications.create({ to: phone, channel: 'sms' });

        console.log(`OTP sent to ${phone}`);
        res.json({ success: true, message: 'OTP sent successfully.' });
    } catch (error) {
        console.error('Twilio Verify error:', error.message);
        res.status(500).json({ error: 'Failed to send OTP. ' + error.message });
    }
});

// POST /api/verify-otp
app.post('/api/verify-otp', async (req, res) => {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
        return res.status(400).json({ error: 'Phone and OTP are required.' });
    }

    try {
        const check = await client.verify.v2
            .services(verifyServiceSid)
            .verificationChecks.create({ to: phone, code: otp });

        if (check.status === 'approved') {
            console.log(`OTP verified for ${phone}`);
            res.json({ success: true, message: 'Phone number verified successfully!' });
        } else {
            res.status(400).json({ error: 'Invalid OTP. Please try again.' });
        }
    } catch (error) {
        console.error('Twilio Verify error:', error.message);
        res.status(500).json({ error: 'Verification failed. ' + error.message });
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
