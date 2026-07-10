import dotenv from "dotenv";

dotenv.config();

export const passwordResetDoneMailTemplate = `

 <!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Password Updated</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;background:#f4f7fb;">
<tr>
<td align="center">

<table width="650" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 20px 60px rgba(15,23,42,.08);">

<!-- HERO -->

<tr>
<td align="center" style="padding:60px 50px;background:linear-gradient(135deg,#0f172a,#16a34a);">

<div style="display:inline-block;padding:12px 28px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);">

<span style="font-size:34px;font-weight:800;color:#ffffff;">
🔐 Auth
</span>

</div>

<div style="font-size:72px;margin-top:35px;">
✅
</div>

<h1 style="margin:20px 0 15px;font-size:42px;font-weight:800;color:#ffffff;">
Password Updated
</h1>

<p style="margin:0;color:#d1fae5;font-size:18px;line-height:32px;">
Your account is now protected with your new password.
</p>

</td>
</tr>

<!-- IMAGE -->

<tr>
<td>

<img
src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1400&q=80"
width="650"
style="display:block;width:100%;"
alt="Success">

</td>
</tr>

<!-- CONTENT -->

<tr>
<td style="padding:55px 50px;">

<h2 style="margin-top:0;font-size:30px;color:#111827;">
Hello {{NAME}} 👋
</h2>

<p style="margin-top:25px;font-size:17px;color:#4b5563;line-height:32px;">

This email confirms that your <strong>Auth</strong> account password has been successfully updated.

Your new password is now active, and all future sign-ins will require your new credentials.

</p>

<!-- SUCCESS CARD -->

<div style="margin:40px 0;padding:28px;background:#ecfdf5;border:1px solid #bbf7d0;border-radius:18px;">

<h3 style="margin:0;font-size:22px;color:#166534;">
✅ Password Successfully Changed
</h3>

<p style="margin-top:15px;font-size:15px;color:#166534;line-height:28px;">

Your account security has been updated successfully.

No further action is required.

</p>

</div>

<!-- SECURITY -->

<div style="padding:30px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:18px;">

<h3 style="margin-top:0;color:#111827;">
🛡️ Security Notice
</h3>

<p style="margin:18px 0 0;color:#64748b;font-size:15px;line-height:30px;">

If you made this change, you can safely ignore this email and continue using your account.

If you **did not** change your password, your account may have been compromised.

Immediately reset your password again and contact our support team as soon as possible.

</p>

</div>

<!-- ACCOUNT TIPS -->

<div style="margin-top:45px;">

<h3 style="color:#111827;">
Keep Your Account Secure
</h3>

<ul style="padding-left:20px;color:#4b5563;line-height:32px;font-size:15px;">

<li>Never share your password with anyone.</li>

<li>Use a strong and unique password.</li>

<li>Enable Two-Factor Authentication whenever available.</li>

<li>Avoid signing in on shared or public devices.</li>

</ul>

</div>

</td>
</tr>

<!-- CTA -->

<tr>
<td align="center" style="padding:0 50px 60px;">

<a href="${process.env.CLIENT_BASE_URL}/login"
style="
display:inline-block;
padding:18px 42px;
background:#2563eb;
color:#ffffff;
text-decoration:none;
font-size:17px;
font-weight:700;
border-radius:14px;
box-shadow:0 12px 30px rgba(37,99,235,.35);
">
Go to Login →
</a>

</td>
</tr>

<!-- FOOTER -->

<tr>
<td style="background:#fafafa;padding:45px;border-top:1px solid #e5e7eb;">

<p style="margin:0;text-align:center;font-size:28px;font-weight:800;color:#111827;">
🔐 Auth
</p>

<p style="margin:20px auto 0;max-width:480px;text-align:center;font-size:15px;line-height:30px;color:#6b7280;">

Auth delivers secure authentication infrastructure for modern applications, helping developers and businesses protect millions of users every day.

</p>

<p style="margin-top:28px;text-align:center;font-size:13px;color:#9ca3af;">
© 2026 Auth. All rights reserved.
</p>

<p style="margin-top:12px;text-align:center;font-size:13px;color:#9ca3af;">
This email was sent because your account password was successfully changed.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>

</html>
`