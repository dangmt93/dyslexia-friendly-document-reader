"use client";

import { JSX } from "react";
import { ArrowLeft, Settings } from "lucide-react";
import { useRouter } from "next/navigation";


/**
 * The reader page: summary and full document.
 *
 * @returns {JSX.Element} The reader page component.
 */
export default function ReaderPage(): JSX.Element {
    const router = useRouter();

    return (
        <main className="min-h-screen bg-zinc-100 text-zinc-900">
            {/* Top Bar */}
            <header className="sticky top-0 z-10 border-b border-zinc-300 bg-zinc-100/95 backdrop-blur">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-zinc-700 hover:text-zinc-950"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        Back
                    </button>

                    {/* <h1 className="text-xl font-semibold">Reader View</h1> */}

					{/* TODO: This is a placeholder for settings. Implement reader settings (in header) */}
                    <button className="text-zinc-700 hover:text-zinc-950">
                        <Settings className="h-6 w-6" />
                    </button>
                </div>
            </header>

			{/* Main Content */}
            <div className="mx-auto max-w-5xl px-6 py-10">
                <h2 className="mb-4 text-2xl font-semibold">Summary</h2>
                {/* Summary Section */}
                <section className="mb-10 rounded-2xl border border-zinc-300 bg-white p-6 shadow-sm">
                    <p className="text-lg leading-8">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Integer posuere erat a ante venenatis dapibus posuere
                        velit aliquet. Curabitur blandit tempus porttitor. Sed
                        posuere consectetur est at lobortis.
                    </p>
                </section>

                {/* Full Document Section */}
                <h2 className="mb-6 text-2xl font-semibold">Full Document</h2>
                <section className="rounded-2xl border border-zinc-300 bg-white p-8 shadow-sm">
                    <article className="space-y-6 text-xl leading-10 tracking-wide">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Praesent commodo cursus magna, vel scelerisque
                            nisl consectetur et. Donec id elit non mi porta
                            gravida at eget metus. Cras mattis consectetur purus
                            sit amet fermentum.
                        </p>

                        <p>
                            Maecenas faucibus mollis interdum. Aenean lacinia
                            bibendum nulla sed consectetur. Vestibulum id ligula
                            porta felis euismod semper. Nulla vitae elit libero,
                            a pharetra augue.
                        </p>

                        <p>
                            Donec ullamcorper nulla non metus auctor fringilla.
                            Etiam porta sem malesuada magna mollis euismod.
                            Curabitur blandit tempus porttitor. Integer posuere
                            erat a ante venenatis dapibus posuere velit aliquet.
                        </p>

                        <p>
                            Fusce dapibus, tellus ac cursus commodo, tortor
                            mauris condimentum nibh, ut fermentum massa justo
                            sit amet risus. Morbi leo risus, porta ac
                            consectetur ac, vestibulum at eros.
                        </p>
                    </article>
                </section>
            </div>
        </main>
    );
}
