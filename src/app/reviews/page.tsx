"use client";

import { JSX, useEffect, useState } from "react";
import type { Review } from "@/types/db";

const MAX_NAME_LENGTH = 255;
const MAX_ROLE_LENGTH = 255;
const MAX_REVIEW_LENGTH = 255;

export default function ReviewsPage(): JSX.Element {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [reviewerName, setReviewerName] = useState("");
    const [role, setRole] = useState("");
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadReviews() {
            try {
                const response = await fetch("/api/reviews");
                const data = await response.json();

                if (!response.ok) {
                    console.error("Failed to load reviews:", data.error);
                    setMessage("Failed to load reviews.");
                    return;
                }

                setReviews(data.reviews);
            } catch (error) {
                console.error("Failed to fetch reviews:", error);
                setMessage("Failed to load reviews.");
            } finally {
                setIsLoading(false);
            }
        }

        loadReviews();
    }, []);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setMessage("");
        setIsSubmitting(true);

        try {
            const response = await fetch("/api/reviews", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    reviewer_name: reviewerName,
                    role,
                    rating,
                    comment,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.error || "Failed to add review.");
                return;
            }

            setReviews((currentReviews) => [data.review, ...currentReviews]);

            setReviewerName("");
            setRole("");
            setRating(5);
            setComment("");
            setMessage("Review added successfully.");
        } catch (error) {
            console.error("Failed to submit review:", error);
            setMessage("Something went wrong while submitting your review.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="min-h-screen bg-[var(--background)] px-6 py-12 text-[var(--text)]">
            <div className="mx-auto max-w-6xl">
                <section className="rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-8">
                    <p className="mb-3 font-sans text-sm font-semibold tracking-wide uppercase">
                        User Reviews
                    </p>

                    <h1 className="font-sans text-4xl font-bold">
                        What users say about reLEXIA
                    </h1>

                    <p className="mt-5 max-w-3xl text-lg leading-8">
                        Share feedback about the reader layout, colour themes,
                        hard word highlighting, and document experience.
                    </p>
                </section>

                <section className="mt-10">
                    <h2 className="mb-6 font-sans text-3xl font-bold">
                        Reviews
                    </h2>

                    {isLoading ? (
                        <div className="rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-6">
                            <p className="text-lg">Loading reviews...</p>
                        </div>
                    ) : reviews.length === 0 ? (
                        <div className="rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-6">
                            <p className="text-lg">
                                No reviews have been added yet.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {reviews.map((review) => (
                                <article
                                    key={review.id}
                                    className="rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-6"
                                >
                                    <div className="mb-4 font-sans text-xl">
                                        {"★".repeat(review.rating)}
                                        {"☆".repeat(5 - review.rating)}
                                    </div>

                                    <p className="text-lg leading-8">
                                        “{review.comment}”
                                    </p>

                                    <div className="mt-6 border-t border-[var(--highlight)] pt-4">
                                        <p className="font-sans text-lg font-semibold">
                                            {review.reviewer_name}
                                        </p>

                                        <p className="font-sans text-sm">
                                            {review.role}
                                        </p>

                                        <p className="mt-2 font-sans text-xs opacity-70">
                                            {new Date(
                                                review.created_at,
                                            ).toLocaleDateString()}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-8">
                    <h2 className="font-sans text-3xl font-bold">
                        Add a review
                    </h2>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                        <div className="grid gap-5 md:grid-cols-2">
                            <label className="flex flex-col gap-2">
                                <span className="font-sans font-medium">
                                    Name
                                </span>
                                <input
                                    value={reviewerName}
                                    onChange={(event) =>
                                        setReviewerName(event.target.value)
                                    }
                                    maxLength={MAX_NAME_LENGTH}
                                    placeholder="Enter your name"
                                    className="rounded-xl border border-[var(--highlight)] bg-white px-4 py-3 text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                                />

                                <p className="font-sans text-sm opacity-70">
                                    {reviewerName.length}/{MAX_NAME_LENGTH}{" "}
                                    characters
                                </p>
                            </label>

                            <label className="flex flex-col gap-2">
                                <span className="font-sans font-medium">
                                    Role
                                </span>
                                <input
                                    value={role}
                                    onChange={(event) =>
                                        setRole(event.target.value)
                                    }
                                    maxLength={MAX_ROLE_LENGTH}
                                    placeholder="e.g. Student"
                                    className="rounded-xl border border-[var(--highlight)] bg-white px-4 py-3 text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                                />

                                <p className="font-sans text-sm opacity-70">
                                    {role.length}/{MAX_ROLE_LENGTH} characters
                                </p>
                            </label>
                        </div>

                        <label className="flex flex-col gap-2">
                            <span className="font-sans font-medium">
                                Rating
                            </span>
                            <select
                                value={rating}
                                onChange={(event) =>
                                    setRating(Number(event.target.value))
                                }
                                className="rounded-xl border border-[var(--highlight)] bg-white px-4 py-3 text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                            >
                                <option value={5}>5 stars</option>
                                <option value={4}>4 stars</option>
                                <option value={3}>3 stars</option>
                                <option value={2}>2 stars</option>
                                <option value={1}>1 star</option>
                            </select>
                        </label>

                        <label className="flex flex-col gap-2">
                            <span className="font-sans font-medium">
                                Review
                            </span>
                            <textarea
                                value={comment}
                                onChange={(event) =>
                                    setComment(event.target.value)
                                }
                                maxLength={MAX_REVIEW_LENGTH}
                                placeholder="Write your review here..."
                                className="min-h-32 rounded-xl border border-[var(--highlight)] bg-white px-4 py-3 text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                            />
                            <p className="font-sans text-sm opacity-70">
                                {comment.length}/{MAX_REVIEW_LENGTH} characters
                            </p>
                        </label>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-xl border border-[var(--highlight)] bg-[var(--highlight)] px-6 py-3 font-sans font-semibold text-[var(--background)] transition hover:opacity-90 disabled:opacity-60"
                        >
                            {isSubmitting ? "Submitting..." : "Submit Review"}
                        </button>

                        {message ? (
                            <p className="font-sans text-sm">{message}</p>
                        ) : null}
                    </form>
                </section>
            </div>
        </main>
    );
}
