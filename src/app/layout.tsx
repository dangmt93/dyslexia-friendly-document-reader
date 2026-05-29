import type { Metadata } from "next";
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
		<html lang="en" data-theme="warm_cream_matrix" className="h-full antialiased">
			<body className="min-h-full flex flex-col">{children}</body>
		</html>
	);
}
