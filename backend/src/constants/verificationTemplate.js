export const VerificationTemplate = `

 <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Verify Your Email</title>
</head>

<body style="margin:0;padding:0;background:#f4f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">

<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f7fb;padding:40px 20px;">
<tr>
<td align="center">

<table role="presentation" width="600" cellspacing="0" cellpadding="0" style="background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.08);">

    <!-- Header -->
    <tr>
        <td style="padding:40px 50px;background:linear-gradient(135deg,#111827,#1f2937);" align="center">

            <div style="display:inline-block;background:#ffffff15;border:1px solid rgba(255,255,255,.15);padding:14px 26px;border-radius:999px;">

                <span style="font-size:30px;font-weight:800;color:#ffffff;letter-spacing:1px;">
                    Auth
                </span>

            </div>

            <h1 style="margin:32px 0 12px;color:#ffffff;font-size:32px;font-weight:700;">
                Verify Your Email
            </h1>

            <p style="margin:0;color:#d1d5db;font-size:16px;line-height:26px;">
                Secure your account and start using Auth.
            </p>

        </td>
    </tr>

    <!-- Content -->
    <tr>
        <td style="padding:50px;">

            <p style="margin:0 0 18px;font-size:18px;color:#111827;">
                Hi,
            </p>

            <p style="margin:0 0 28px;font-size:16px;line-height:28px;color:#4b5563;">
                Thanks for creating your <strong>Auth</strong> account.
                To complete your registration, please verify your email address using the verification code below.
            </p>

            <!-- Verification Code -->

            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                    <td align="center">

                        <div style="
                            display:inline-block;
                            padding:20px 40px;
                            background:#f8fafc;
                            border:2px dashed #d1d5db;
                            border-radius:16px;
                            font-size:40px;
                            font-weight:800;
                            letter-spacing:12px;
                            color:#111827;
                        ">
                            {link}
                        </div>

                    </td>
                </tr>
            </table>

            <p style="margin:30px 0 10px;font-size:15px;color:#6b7280;text-align:center;">
                This verification code expires in
                <strong>10 minutes</strong>.
            </p>

            <hr style="border:none;border-top:1px solid #e5e7eb;margin:40px 0;">

            <p style="margin:0;font-size:15px;line-height:28px;color:#6b7280;">
                If you didn't create an Auth account, you can safely ignore this email.
                No changes will be made to your account.
            </p>

        </td>
    </tr>

    <!-- Footer -->

    <tr>
        <td style="padding:30px;background:#f9fafb;border-top:1px solid #e5e7eb;" align="center">

            <p style="margin:0;font-size:13px;color:#9ca3af;">
                © 2026 Auth. All rights reserved.
            </p>

            <p style="margin:10px 0 0;font-size:13px;color:#9ca3af;">
                Built with security and privacy in mind.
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