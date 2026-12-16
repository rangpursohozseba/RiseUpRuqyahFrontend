import Link from "next/link";
import {
    ArrowRight,
} from "lucide-react";
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
} from "react-icons/fa";
import CopyrightYear from "@/components/layout/copyright-year";
import Image from "next/image";

const quickLinks = [
    {label: "Home", href: "/"},
    {label: "Blog", href: "/blogs"},
    {label: "About Us", href: "/about"},
    {label: "Contact", href: "/contact"},
];

export default function SiteFooter() {
    return (
        <footer className="w-full bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-start">
                {/* Brand */}
                <div className="h-full flex md:justify-center items-center gap-3 sm:col-span-2 lg:col-span-1">
                    <Image
                        src="/Rise.png"
                        width={300}
                        height={300}
                        alt="Rise Up Ruqyah"
                        className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-contain shrink-0"
                    />
                    <div className="flex flex-col justify-center items-start">
                        <span className="text-primary-foreground text-lg sm:text-xl font-bold leading-tight">
                          Rise Up Ruqyah
                        </span>
                        <span className="text-secondary-foreground/90 font-semibold text-xs mt-0.5">
                          Know · Heal · Live Better
                        </span>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="space-y-3">
                    <h2 className="text-lg sm:text-xl font-bold">Quick Links</h2>
                    <ul className="space-y-1.5 text-sm sm:text-base">
                        {quickLinks.map((link, index) => (
                            <li key={index}>
                                <Link
                                    href={link.href}
                                    className="hover:text-accent transition-colors"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Follow Us */}
                <div className="space-y-3">
                    <h2 className="text-lg sm:text-xl font-bold">Follow Us</h2>
                    <div className="flex flex-wrap gap-2.5">
                        <a
                            href="#"
                            aria-label="Facebook"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#1877F2]"
                        >
                            <FaFacebookF size={17}/>
                        </a>

                        <a
                            href="#"
                            aria-label="Instagram"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gradient-to-tr hover:from-yellow-400 hover:to-pink-600"
                        >
                            <FaInstagram size={19}/>
                        </a>

                        <a
                            href="#"
                            aria-label="YouTube"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-red-600"
                        >
                            <FaYoutube size={19}/>
                        </a>
                    </div>
                </div>

                {/* Stay Connected */}
                <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                    <h2 className="text-lg sm:text-xl font-bold">Stay Connected</h2>
                    <p className="text-sm text-primary-foreground/90">Get the latest updates</p>
                    <div className="flex w-full max-w-sm rounded-full border-2 border-secondary mt-2 overflow-hidden bg-white">
                        <input
                            className="w-full min-w-0 flex-1 bg-white text-secondary font-semibold text-sm sm:text-base px-4 py-2 outline-none"
                            type="email"
                            placeholder="Your Email"
                        />
                        <button
                            aria-label="Subscribe"
                            className="flex shrink-0 justify-center items-center bg-secondary text-secondary-foreground hover:bg-secondary/90 px-4 py-2 transition-colors"
                        >
                            <ArrowRight size={22}/>
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="py-4 border-t border-primary-foreground/20">
                <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left text-sm">
                    <CopyrightYear/>
                    <div>
                        <span>Built with</span>
                        <span> * </span>
                        <span>for better Ummah</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}