const mailTemplate = (name) => `

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Welcome to Our Blog</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, Helvetica, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 0;">

        <!-- Main Container -->
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.1);">

          <!-- Header -->
          <tr>
            <td style="background:#111827; padding:24px; text-align:center;">
              <h1 style="color:#ffffff; margin:0; font-size:24px;">
                📝 My Blog Platform
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:30px; color:#333333;">
              <h2 style="margin-top:0; color:#111827;">
                Welcome, ${name} 👋
              </h2>

              <p style="font-size:15px; line-height:1.6;">
                Thank you for joining <strong>My Blog Platform</strong>.
                We’re excited to have you onboard.
              </p>

              <p style="font-size:15px; line-height:1.6;">
                Here you can read insightful articles, publish your own blogs,
                and connect with like-minded readers.
              </p>



              <p style="font-size:14px; color:#555;">
                If you did not create this account, you can safely ignore this email.
              </p>

              <p style="font-size:14px;">
                Regards,<br />
                <strong>My Blog Team</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f1f5f9; padding:20px; text-align:center; font-size:12px; color:#666;">
              © 2025 My Blog Platform. All rights reserved.<br />
              You are receiving this email because you signed up on our platform.
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>



`;

export default mailTemplate