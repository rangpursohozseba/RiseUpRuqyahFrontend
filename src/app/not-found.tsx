
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Home,
    SearchX,
} from "lucide-react";

export default function NotFound() {
    const router = useRouter();

    return (
        <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#F8FAFB] px-5 py-20">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-orange/10 blur-3xl" />

            <div className="relative mx-auto max-w-xl text-center">

                {/* Icon */}
                <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-white shadow-lg">
                    <SearchX size={42} className="text-primary" strokeWidth={1.5} />
                </div>

                {/* Error Code */}
                <h1 className="font-heading text-8xl font-bold tracking-tight text-primary sm:text-9xl">
                    404
                </h1>

                {/* Message */}
                <div className="mt-5">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange">
                        Page Not Found
                    </span>

                    <h2 className="mt-3 font-heading text-3xl font-bold text-primary sm:text-4xl">
                        Lost Your Way?
                    </h2>

                    <p className="mt-5 text-base leading-8 text-gray-600">
                        দুঃখিত! আপনি যে পৃষ্ঠাটি খুঁজছেন সেটি খুঁজে পাওয়া যায়নি।
                        পৃষ্ঠাটি সরানো হয়েছে, নাম পরিবর্তন করা হয়েছে অথবা
                        সাময়িকভাবে উপলব্ধ নেই।
                    </p>
                </div>

                {/* Actions */}
                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-1 hover:bg-primary-dark"
                    >
                        <Home size={17} />
                        Back to Home
                        <ArrowRight size={16} />
                    </Link>

                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-white"
                    >
                        <ArrowLeft size={17} />
                        Go Back
                    </button>
                </div>

                {/* Footer Text */}
                <div className="mt-12 border-t border-gray-200 pt-7">
                    <p className="font-heading text-lg font-semibold text-maroon">
                        Rise Up Ruqyah
                    </p>
                    <p className="mt-1 text-xs tracking-wider text-gray-500">
                        KNOW · HEAL · LIVE BETTER
                    </p>
                </div>
            </div>
        </main>
    );
}
