export const ResetPasswordEmailTemplate = `

 <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Reset Your Password</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;background:#f4f7fb;">
<tr>
<td align="center">

<table role="presentation" width="650" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 20px 60px rgba(15,23,42,.08);">

<!-- HERO -->

<tr>
<td style="background:linear-gradient(135deg,#0f172a,#1e3a8a);padding:60px 50px;text-align:center;">

<div style="display:inline-block;padding:12px 28px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);">

<span style="font-size:34px;font-weight:800;color:#ffffff;">
🔐 Auth
</span>

</div>

<h1 style="margin:30px 0 15px;font-size:40px;font-weight:800;color:#ffffff;">
Reset Your Password
</h1>

<p style="margin:0;font-size:18px;line-height:32px;color:#dbeafe;">
We received a request to reset the password for your Auth account.
If this was you, you can securely create a new password below.
</p>

</td>
</tr>

<!-- HERO IMAGE -->

<tr>
<td>

<img
src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
width="650"
style="display:block;width:100%;border:0;"
alt="Cyber Security">

</td>
</tr>

<!-- BODY -->

<tr>
<td style="padding:55px 50px;">

<h2 style="margin-top:0;color:#111827;font-size:30px;">
Hello 👋
</h2>

<p style="font-size:17px;line-height:32px;color:#4b5563;">

A password reset request was recently submitted for your account.

For your security, password reset links are unique, encrypted, and expire automatically after a short period of time.

If you requested this change, simply click the button below to continue.

</p>

<!-- BUTTON -->

<div style="margin:45px 0;text-align:center;">

<a href="{{RESET_PASSWORD_URL}}"
style="
display:inline-block;
background:#2563eb;
color:#ffffff;
text-decoration:none;
padding:18px 46px;
border-radius:14px;
font-size:17px;
font-weight:700;
box-shadow:0 12px 30px rgba(37,99,235,.35);
">
Reset Password →
</a>

</div>

<p style="font-size:15px;color:#64748b;text-align:center;line-height:28px;">
This secure link will expire in <strong>30 minutes</strong>.
</p>

<hr style="margin:45px 0;border:none;border-top:1px solid #e5e7eb;">

<!-- SECURITY -->

<div style="padding:24px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:18px;">

<h3 style="margin:0 0 15px;color:#111827;font-size:20px;">
🛡️ Your Security Matters
</h3>

<p style="margin:0;color:#64748b;font-size:15px;line-height:30px;">

If you didn't request a password reset, you can safely ignore this email.
Your password will remain unchanged, and no action will be taken unless this secure link is used.

</p>

</div>

<!-- FALLBACK -->

<div style="margin-top:45px;">

<p style="margin:0;color:#111827;font-weight:700;">
Having trouble with the button?
</p>

<p style="margin-top:15px;font-size:15px;color:#64748b;line-height:28px;word-break:break-all;">
Copy and paste this secure link into your browser:
</p>

<p style="margin-top:10px;font-size:14px;color:#2563eb;word-break:break-all;">
{{RESET_PASSWORD_URL}}
</p>

</div>

</td>
</tr>

<!-- WHY AUTH -->

<tr>
<td style="padding:0 50px 55px;">

<div style="padding:30px;border-radius:18px;background:#f9fafb;border:1px solid #e5e7eb;">

<h2 style="margin-top:0;color:#111827;">
Why millions trust Auth
</h2>

<p style="margin:20px 0 0;color:#6b7280;font-size:16px;line-height:30px;">

Auth provides enterprise-grade authentication infrastructure designed for developers and businesses.

From encrypted sessions and secure password management to global infrastructure and modern authentication standards, we help protect every login while delivering a seamless experience for your users.

</p>

</div>

</td>
</tr>

<!-- FOOTER -->

<tr>
<td style="background:#fafafa;border-top:1px solid #e5e7eb;padding:45px;">

<p style="margin:0;text-align:center;font-size:28px;font-weight:800;color:#111827;">
🔐 Auth
</p>

<p style="margin:20px auto 0;max-width:470px;text-align:center;font-size:15px;line-height:28px;color:#6b7280;">
Modern authentication infrastructure built for developers, startups, and enterprises around the world.
</p>

<p style="margin-top:28px;text-align:center;font-size:13px;color:#9ca3af;">
© 2026 Auth. All rights reserved.
</p>

<p style="margin-top:10px;text-align:center;font-size:13px;color:#9ca3af;">
This security email was sent because a password reset was requested for your account.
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