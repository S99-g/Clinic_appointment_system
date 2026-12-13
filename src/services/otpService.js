// OTP is not required by the current login flow (password-based).
// This file is a placeholder for future SMS/email OTP login.

function generateOtp(length = 6) {
  let otp = "";
  for (let i = 0; i < length; i++) {
    otp += Math.floor(Math.random() * 10);
  }
  return otp;
}

module.exports = { generateOtp };
