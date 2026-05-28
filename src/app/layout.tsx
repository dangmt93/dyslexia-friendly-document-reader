import type { Metadata } from "next";
import { customFont } from "../lib/fonts";
import "./globals.css";


export const metadata: Metadata = {
	title: "Dyslexia Reader App",
	description: "A web application designed to assist individuals with dyslexia in reading and comprehending text more easily.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`h-full antialiased ${customFont.variable}`}>
			<body className="min-h-full flex flex-col">{children}</body>
		</html>
	);
}
