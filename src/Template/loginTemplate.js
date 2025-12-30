const loginAlertTemplate = ( email, loginTime ) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Login Alert</title>
</head>
<body style="margin:0; padding:0; background:#f4f6f8; font-family:Arial, Helvetica, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 0;">

        <table width="600" cellpadding="0" cellspacing="0"
          style="background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.1);">

          <!-- Header -->
          <tr>
            <td style="background:#0f172a; padding:20px; text-align:center;">
              <h2 style="color:#ffffff; margin:0;">My Blog Platform</h2>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:30px; color:#333;">
              <h3>Hello,</h3>

              <p style="font-size:15px;">
                A successful login was detected for the account:
              </p>

              <p style="font-size:14px; background:#f8fafc; padding:12px; border-radius:6px;">
                <strong>Email:</strong> ${email}
              </p>

              <p style="font-size:14px; background:#f8fafc; padding:12px; border-radius:6px;">
                <strong>Login Time:</strong> ${loginTime}
              </p>

              <p style="font-size:14px; color:#b91c1c;">
                If this wasn’t you, please reset your password immediately.
              </p>

              <p style="font-size:14px;">
                Regards,<br/>
                <strong>My Blog Security Team</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f1f5f9; padding:15px; text-align:center; font-size:12px;">
              © 2025 My Blog Platform
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;
};

export default loginAlertTemplate;
