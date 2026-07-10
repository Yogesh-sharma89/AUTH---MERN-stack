import dotenv from "dotenv"
dotenv.config();


export const welcomeEmailTemplate = `

 <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Welcome to Auth</title>
</head>

<body style="margin:0;padding:0;background:#f3f6fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;background:#f3f6fb;">
<tr>
<td align="center">

<table role="presentation" width="650" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 15px 50px rgba(15,23,42,.08);">

<!-- HERO -->

<tr>
<td style="background:linear-gradient(135deg,#0f172a,#1e3a8a);padding:60px 50px;text-align:center;">

<div style="display:inline-block;background:rgba(255,255,255,.1);padding:12px 28px;border-radius:999px;border:1px solid rgba(255,255,255,.15);">

<span style="color:#ffffff;font-size:34px;font-weight:800;letter-spacing:1px;">
🔐 Auth
</span>

</div>

<h1 style="margin:30px 0 15px;color:#ffffff;font-size:42px;font-weight:800;">
Welcome aboard.
</h1>

<p style="margin:0;color:#dbeafe;font-size:18px;line-height:32px;">
Your journey toward secure, seamless authentication starts today.
We're excited to have you with us.
</p>

</td>
</tr>

<!-- HERO IMAGE -->

<tr>
<td style="background:#ffffff;padding:0;">

<img
src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
width="650"
style="display:block;width:100%;max-width:650px;border:0;"
alt="Modern Technology">

</td>
</tr>

<!-- INTRO -->

<tr>
<td style="padding:55px 50px;">

<h2 style="margin:0;color:#111827;font-size:30px;">
Hello {name} 👋
</h2>

<p style="margin:25px 0 0;font-size:17px;line-height:32px;color:#4b5563;">

Thank you for joining <strong>Auth</strong>.

We built Auth with one simple mission:

<strong>Make authentication secure, modern, and effortless for developers and businesses.</strong>

Whether you're building your first application or scaling to millions of users, Auth helps you focus on creating amazing products while we take care of identity, security, and authentication.

</p>

</td>
</tr>

<!-- FEATURES -->

<tr>
<td style="padding:0 50px 40px;">

<h2 style="color:#111827;font-size:26px;margin-bottom:30px;">
What you can do with Auth
</h2>

<table width="100%" cellpadding="0" cellspacing="0">

<tr>

<td width="50%" valign="top" style="padding-right:18px;">

<div style="padding:24px;border:1px solid #e5e7eb;border-radius:18px;">

<div style="font-size:40px;">🛡️</div>

<h3 style="margin:18px 0 10px;">
Enterprise Security
</h3>

<p style="margin:0;color:#6b7280;line-height:28px;">
Protect users with industry-standard authentication, encrypted sessions, and modern security practices.
</p>

</div>

</td>

<td width="50%" valign="top">

<div style="padding:24px;border:1px solid #e5e7eb;border-radius:18px;">

<div style="font-size:40px;">⚡</div>

<h3 style="margin:18px 0 10px;">
Lightning Fast
</h3>

<p style="margin:0;color:#6b7280;line-height:28px;">
Authenticate users in milliseconds with globally optimized infrastructure.
</p>

</div>

</td>

</tr>

<tr>
<td colspan="2" height="20"></td>
</tr>

<tr>

<td width="50%" valign="top" style="padding-right:18px;">

<div style="padding:24px;border:1px solid #e5e7eb;border-radius:18px;">

<div style="font-size:40px;">🌍</div>

<h3 style="margin:18px 0 10px;">
Global Infrastructure
</h3>

<p style="margin:0;color:#6b7280;line-height:28px;">
Reliable authentication experiences for users anywhere in the world.
</p>

</div>

</td>

<td width="50%" valign="top">

<div style="padding:24px;border:1px solid #e5e7eb;border-radius:18px;">

<div style="font-size:40px;">💻</div>

<h3 style="margin:18px 0 10px;">
Developer First
</h3>

<p style="margin:0;color:#6b7280;line-height:28px;">
Simple APIs, elegant SDKs, and excellent documentation to help you integrate in minutes.
</p>

</div>

</td>

</tr>

</table>

</td>
</tr>

<!-- SECOND IMAGE -->

<tr>
<td>

<img
src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80"
width="650"
style="display:block;width:100%;"
alt="Technology">

</td>
</tr>

<!-- WHY -->

<tr>
<td style="padding:55px 50px;">

<h2 style="margin-top:0;color:#111827;">
Why thousands of developers choose Auth
</h2>

<p style="font-size:17px;line-height:32px;color:#4b5563;">

Modern applications deserve modern authentication.

Auth combines security, scalability, and exceptional developer experience into one platform—allowing you to launch faster without compromising user trust.

Our infrastructure is built to grow with your product, whether you have ten users or ten million.

</p>

</td>
</tr>

<!-- CTA -->

<tr>
<td style="padding:0 50px 60px;text-align:center;">

<a href="${process.env.CLIENT_BASE_URL}/dashboard"
style="
display:inline-block;
padding:18px 38px;
background:#2563eb;
color:#ffffff;
text-decoration:none;
font-size:17px;
font-weight:700;
border-radius:12px;
">
Go to Dashboard →
</a>

<p style="margin-top:25px;color:#6b7280;font-size:15px;">
Need help getting started?
Our support team is always happy to help.
</p>

</td>
</tr>

<!-- FOOTER -->

<tr>
<td style="background:#fafafa;padding:45px;border-top:1px solid #e5e7eb;">

<p style="margin:0;text-align:center;font-size:26px;font-weight:800;color:#111827;">
🔐 Auth
</p>

<p style="margin:18px auto 0;max-width:480px;text-align:center;font-size:15px;line-height:28px;color:#6b7280;">
Building the future of secure authentication with a developer-first experience,
enterprise-grade security, and infrastructure you can trust.
</p>

<p style="margin-top:30px;text-align:center;font-size:13px;color:#9ca3af;">
© 2026 Auth. All rights reserved.
</p>

<p style="margin-top:12px;text-align:center;font-size:13px;color:#9ca3af;">
You're receiving this email because you created an Auth account.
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