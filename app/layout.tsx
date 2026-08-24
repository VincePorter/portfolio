import { Navbar } from "@/app/components";

import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className="">
            <head>
                <title>Vince Porter</title>
                <link rel="icon" type="image/x-icon" href="logo.png" />
                <meta name="author" content="Vince Porter" />
                <meta name="description" content="My personal portfolio." />
            </head>
            <body className="bg-primary flex min-h-full flex-col">
                <Navbar />
                {children}
            </body>
        </html>
    );
}
