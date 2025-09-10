const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromPhone = process.env.TWILIO_PHONE_NUMBER;

let client = null;
if (accountSid && authToken) {
    client = twilio(accountSid, authToken);
}

/**
 * Send SMS notification via Twilio
 * @param {string} toPhone - Recipient phone number in E.164 format
 * @param {string} message - Message content
 * @returns {Promise} - Resolves with message SID or rejects with error
 */
const sendSmsNotification = async (toPhone, message) => {
    if (!client) {
        throw new Error('Twilio client not configured');
    }
    if (!toPhone || !message) {
        throw new Error('Phone number and message are required');
    }
    try {
        const msg = await client.messages.create({
            body: message,
            from: fromPhone,
            to: toPhone
        });
        return msg.sid;
    } catch (error) {
        console.error('Error sending SMS:', error);
        throw error;
    }
};

module.exports = {
    sendSmsNotification
};
