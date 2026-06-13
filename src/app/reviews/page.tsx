"use client";

import { JSX, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import type { Review } from "@/types/db";

const MAX_NAME_LENGTH = 255;
const MAX_ROLE_LENGTH = 255;
const MAX_REVIEW_LENGTH = 255;
const REVIEW_AUTO_CYCLE_MS = 5000;
const REVIEW_TRANSITION_MS = 300;

export default function ReviewsPage(): JSX.Element {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [reviewerName, setReviewerName] = useState("");
    const [role, setRole] = useState("");
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
    const [isReviewFading, setIsReviewFading] = useState(false);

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

    useEffect(() => {
        if (reviews.length <= 1) {
            return;
        }

        const intervalId = window.setInterval(() => {
            setIsReviewFading(true);

            window.setTimeout(() => {
                setCurrentReviewIndex((currentIndex) =>
                    currentIndex === reviews.length - 1 ? 0 : currentIndex + 1,
                );

                setIsReviewFading(false);
            }, REVIEW_TRANSITION_MS);
        }, REVIEW_AUTO_CYCLE_MS);

        return () => {
            window.clearInterval(intervalId);
        };
    }, [reviews.length]);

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
            setCurrentReviewIndex(0);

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

    const currentReview = reviews[currentReviewIndex];

    function changeReview(nextIndex: number) {
        if (reviews.length === 0 || isReviewFading) {
            return;
        }

        const normalisedIndex =
            ((nextIndex % reviews.length) + reviews.length) % reviews.length;

        if (normalisedIndex === currentReviewIndex) {
            return;
        }

        setIsReviewFading(true);

        window.setTimeout(() => {
            setCurrentReviewIndex(normalisedIndex);
            setIsReviewFading(false);
        }, REVIEW_TRANSITION_MS);
    }

    function goToPreviousReview() {
        changeReview(currentReviewIndex - 1);
    }

    function goToNextReview() {
        changeReview(currentReviewIndex + 1);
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
                            <p className="text-lg">No reviews have been added yet.</p>
                        </div>
                    ) : (
                        <div className="mx-auto max-w-4xl">
                            <article
                                    className={`relative flex min-h-[26rem] flex-col rounded-3xl border-2 border-[var(--highlight)] bg-white p-8 shadow-sm transition-all duration-300 ease-in-out ${
                                        isReviewFading ? "scale-[0.98] opacity-0" : "scale-100 opacity-100"
                                    }`}
                                >
                                <div className="mb-6 flex items-center justify-between gap-4">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--highlight)]/15">
                                        <Quote className="h-8 w-8 text-[var(--highlight)]" />
                                    </div>

                                    <div className="flex gap-1 text-[var(--highlight)]">
                                        {Array.from({ length: currentReview.rating }).map(
                                            (_, index) => (
                                                <Star
                                                    key={`filled-${index}`}
                                                    className="h-6 w-6 fill-current"
                                                />
                                            ),
                                        )}

                                        {Array.from({ length: 5 - currentReview.rating }).map(
                                            (_, index) => (
                                                <Star
                                                    key={`empty-${index}`}
                                                    className="h-6 w-6"
                                                />
                                            ),
                                        )}
                                    </div>
                                </div>

                                <p className="max-h-40 overflow-y-auto text-2xl leading-10 text-[var(--text)]">
                                    “{currentReview.comment}”
                                </p>

                                <div className="mt-auto border-t border-[var(--highlight)] pt-5">
                                    <p className="font-sans text-xl font-semibold">
                                        {currentReview.reviewer_name}
                                    </p>

                                    <p className="font-sans text-sm text-[var(--text)]/70">
                                        {currentReview.role}
                                    </p>

                                    <p className="mt-2 font-sans text-xs text-[var(--text)]/60">
                                        {new Date(currentReview.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </article>

                            <div className="mt-6 flex items-center justify-center gap-4">
                                <button
                                    type="button"
                                    onClick={goToPreviousReview}
                                    className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--highlight)] bg-white text-[var(--highlight)] transition hover:bg-[var(--highlight)] hover:text-white"
                                    aria-label="Previous review"
                                >
                                    <ChevronLeft className="h-7 w-7" />
                                </button>

                                <div className="font-sans text-sm font-semibold text-[var(--text)]/70">
                                    {currentReviewIndex + 1} of {reviews.length}
                                </div>

                                <button
                                    type="button"
                                    onClick={goToNextReview}
                                    disabled={isReviewFading}
                                    className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--highlight)] bg-white text-[var(--highlight)] transition hover:bg-[var(--highlight)] hover:text-white"
                                    aria-label="Next review"
                                >
                                    <ChevronRight className="h-7 w-7" />
                                </button>
                            </div>

                            <div className="mt-5 flex justify-center gap-2">
                                {reviews.map((review, index) => (
                                    <button
                                        key={review.id}
                                        type="button"
                                        onClick={() => changeReview(index)}
                                        className={`h-3 rounded-full transition-all ${
                                            index === currentReviewIndex
                                                ? "w-8 bg-[var(--highlight)]"
                                                : "w-3 bg-[var(--highlight)]/35"
                                        }`}
                                        aria-label={`Go to review ${index + 1}`}
                                    />
                                ))}
                            </div>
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
