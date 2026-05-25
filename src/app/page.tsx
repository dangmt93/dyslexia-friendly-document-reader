"use client";

import { useState } from "react";

export default function Home() {
	const [file, setFile] = useState<File | null>(null);
	const [status, setStatus] = useState("idle");
	const [message, setMessage] = useState("");

	function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
		const selectedFile = event.target.files?.[0];

		if (!selectedFile) return;

		if (selectedFile.type !== "application/pdf") {
			setMessage("Please upload a PDF file.");
			setFile(null);
			return;
		}

		if (selectedFile.size > 10 * 1024 * 1024) {
			setMessage("File must be smaller than 10 MB.");
			setFile(null);
			return;
		}

		setFile(selectedFile);
		setMessage("");
	}

	async function handleTransform() {
		if (!file) {
			setMessage("Please choose a file first.");
			return;
		}

		setStatus("uploading");
		setMessage("");

		const formData = new FormData();
		formData.append("file", file);

		const response = await fetch("/api/upload", {
			method: "POST",
			body: formData,
		});

		const data = await response.json();

		if (!response.ok) {
			setStatus("error");
			setMessage(data.error || "Upload failed.");
			return;
		}

		setStatus("success");
		setMessage(`Upload successful. Upload ID: ${data.uploadId}`);

		console.log("Upload response:", data);
	}

	return (
		<main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 p-8">
			<h1 className="text-3xl font-bold text-gray-900">
				Dyslexia Reader Upload Test
			</h1>

			<input
				type="file"
				accept="application/pdf"
				onChange={handleFileChange}
				className="rounded border bg-white p-3"
			/>

			<button
				onClick={handleTransform}
				disabled={!file || status === "uploading"}
				className="rounded bg-black px-5 py-3 text-white disabled:opacity-50"
			>
				{status === "uploading" ? "Uploading..." : "Transform"}
			</button>

			{message && <p className="text-sm text-gray-700">{message}</p>}
		</main>
	);
}