<!doctype html>
<html lang="id">

<head>
    <meta charset="utf-8">
    <title>@yield('title', 'Siakad')</title>
    <style>
        * {
            font-family: DejaVu Sans, Arial, Helvetica, sans-serif;
        }

        body {
            font-size: 11px;
            color: #111;
        }

        .title {
            font-weight: 700;
            text-align: center;
            font-size: 14px;
            margin-bottom: 8px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        th,
        td {
            border: 1px solid #d1d5db;
            padding: 6px 4px;
            vertical-align: top;
        }

        th {
            font-weight: 700;
            background: #f3f4f6;
        }

        .status {
            display: inline-block;
            padding: 2px 6px;
            border-radius: 999px;
            background: #374151;
            color: #fff;
            font-weight: 600;
            font-size: 10px;
        }

        .muted {
            opacity: .75;
        }
    </style>
</head>

<body>
    <div class="title">@yield('title', 'Siakad')</div>
    @yield('content')
</body>

</html>
