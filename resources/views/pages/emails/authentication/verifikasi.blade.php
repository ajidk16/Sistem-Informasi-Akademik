<!DOCTYPE html>
<html lang="id" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width"/>
    <meta http-equiv="X-UA-Compatible" content="IE=edge"/>
    <title>Verifikasi Email SIAKAD</title>

    <!--[if mso]>
    <xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml>
    <![endif]-->

    <style>
        /* Reset & base */
        body,table,td,div,p,a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
        body { margin:0; padding:0; background:#f3f4f6; color:#111827; }
        img { border:0; outline:none; text-decoration:none; display:block; }
        a { color:#2563eb; text-decoration:none; }
        .appleLink a { color:inherit !important; text-decoration:none !important; }

        /* Container */
        .wrapper { width:100%; table-layout:fixed; background:#f3f4f6; padding:24px 12px; }
        .container { max-width:600px; margin:0 auto; }
        .card { background:#ffffff; border-radius:14px; overflow:hidden; box-shadow:0 6px 18px rgba(17,24,39,.06); }

        /* Header */
        .brand { background:#1e40af; color:#fff; padding:20px 24px; }
        .brand h1 { margin:0; font-size:18px; font-weight:700; letter-spacing:.3px; }

        /* Body */
        .content { padding:28px 24px; font-family:Arial, Helvetica, sans-serif; }
        .h-title { font-size:20px; line-height:1.4; margin:0 0 8px; font-weight:700; color:#0f172a; }
        .lead { font-size:15px; line-height:1.8; margin:0 0 18px; color:#334155; }
        .btn-wrap { text-align:center; padding:10px 0 22px; }

        /* Bulletproof button (non-VM L) */
        .btn {
            background:#2563eb; border-radius:10px; display:inline-block;
            padding:14px 22px; font-weight:700; font-size:16px; color:#ffffff !important;
        }

        .hint { font-size:12px; color:#6b7280; line-height:1.7; }
        .divider { height:1px; background:#e5e7eb; margin:20px 0; }

        /* Footer */
        .footer { background:#f8fafc; padding:14px 18px; text-align:center; font-size:12px; color:#6b7280; }

        /* Mobile */
        @media only screen and (max-width:480px){
            .content { padding:22px 18px; }
            .h-title { font-size:18px; }
            .lead { font-size:14px; }
            .btn { width:100% !important; text-align:center !important; }
            .brand h1 { font-size:16px; }
        }

        /* Prefers dark mode (supported clients) */
        @media (prefers-color-scheme: dark) {
            body, .wrapper { background:#0b1220 !important; }
            .card { background:#0f172a !important; box-shadow:none !important; }
            .brand { background:#0b5bd3 !important; }
            .h-title, .lead { color:#e5e7eb !important; }
            .footer { background:#0b1220 !important; color:#9ca3af !important; }
            .divider { background:#1f2937 !important; }
        }
    </style>
</head>

<body>
<!-- Preheader (hidden in most clients) -->
<div style="display:none; max-height:0; overflow:hidden; opacity:0; mso-hide:all;">
    Verifikasi email Anda untuk mengaktifkan akun SIAKAD.
</div>

<center class="wrapper">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" class="container">
        <tr>
            <td>
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" class="card">
                    <!-- Header -->
                    <tr>
                        <td class="brand">
                            <!-- Optional logo -->
                            <!-- <img src="https://your-logo.png" width="120" height="auto" alt="SIAKAD" style="margin-bottom:8px;"> -->
                            <h1>SIAKAD • Sistem Informasi Akademik</h1>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td class="content">
                            <p class="h-title">Halo <span style="font-weight:800;">{{ $user->name ?? 'Pengguna' }}</span>,</p>
                            <p class="lead">
                                Terima kasih telah mendaftar di <b>SIAKAD</b>. Untuk mengaktifkan akun Anda,
                                silakan verifikasi alamat email ini dengan menekan tombol berikut:
                            </p>

                            <!-- Bulletproof CTA (VML for Outlook) -->
                            <div class="btn-wrap">
                                <!--[if mso]>
                  <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="{{ $url }}" arcsize="12%" strokecolor="#2563eb" fillcolor="#2563eb" style="height:44px;v-text-anchor:middle;width:280px;">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:700;">
                      ✔ Verifikasi Email Saya
                    </center>
                  </v:roundrect>
                  <![endif]-->

                                <a class="btn" href="{{ $url }}"> Verifikasi Email Saya</a>

                            </div>

                            <div class="divider"></div>

                            <p class="lead" style="margin-top:0;">
                                Link verifikasi ini berlaku selama <b>60 menit</b>. Jika Anda tidak merasa membuat akun di SIAKAD,
                                abaikan email ini.
                            </p>

                            <p class="hint">
                                Tidak bisa menekan tombol? Salin dan tempel tautan ini ke peramban Anda:<br>
                                <span style="word-break:break-all;">{{ $url }}</span>
                            </p>

                            <p class="lead" style="margin-top:16px;">
                                Salam hangat,<br>
                                <b>Admin SIAKAD</b>
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td class="footer">
                            © {{ date('Y') }} SIAKAD Kampus. Semua Hak Dilindungi.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</center>
</body>
</html>
