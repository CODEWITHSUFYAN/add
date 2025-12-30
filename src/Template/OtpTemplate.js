const otpEmailTemplate = (email, otp, expiryMinutes = 10) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>OTP Verification</title>
    <style>
      body {
        margin: 0;
        padding: 0;
        background-color: #f4f6f8;
        font-family: Arial, Helvetica, sans-serif;
      }

      .container {
        max-width: 600px;
        margin: 40px auto;
        background: #ffffff;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      }

      .header {
        background-color: #0f172a;
        color: #ffffff;
        padding: 20px;
        text-align: center;
        font-size: 22px;
        font-weight: bold;
      }

      .content {
        padding: 30px;
        color: #333333;
        line-height: 1.6;
      }

      .otp-box {
        margin: 30px 0;
        text-align: center;
      }

      .otp {
        display: inline-block;
        background-color: #f1f5f9;
        color: #0f172a;
        font-size: 28px;
        letter-spacing: 6px;
        padding: 14px 24px;
        border-radius: 6px;
        font-weight: bold;
      }

      .warning {
        margin-top: 20px;
        font-size: 14px;
        color: #dc2626;
      }

      .footer {
        background-color: #f8fafc;
        text-align: center;
        padding: 15px;
        font-size: 12px;
        color: #64748b;
      }
    </style>
  </head>

  <body>
    <div class="container">
      <div class="header">
        Blog App – OTP Verification
      </div>

      <div class="content">
        <p>Hello,</p>

        <p>
          We received a request to verify your email address
          <strong>${email}</strong>.
        </p>

        <p>Please use the following One-Time Password (OTP):</p>

        <div class="otp-box">
          <div class="otp">${otp}</div>
        </div>

        <p>
          This OTP is valid for <strong>${expiryMinutes} minutes</strong>.
          Please do not share this code with anyone.
        </p>

        <p class="warning">
          If you did not request this, please ignore this email.
        </p>

        <p>
          Regards,<br />
          <strong>Blog App Team</strong>
        </p>
      </div>

      <div class="footer">
        © ${new Date().getFullYear()} Blog App. All rights reserved.
      </div>
    </div>
  </body>
  </html>
  `;
};

export default otpEmailTemplate;
