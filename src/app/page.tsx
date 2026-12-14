
import HeroSection from "@/components/home/hero-section";
import LatestBlogs from "@/components/home/latest-blogs";
import AboutSection from "@/components/home/about-section";

export default function HomePage() {
    return (
        <main>
            <HeroSection />
            <LatestBlogs />
            <AboutSection />
        </main>
    );
}
