import NotFoundView from "@/components/NotFoundView";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

export default function GlobalNotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <NotFoundView variant="public" />
      </main>
      <SiteFooter />
    </div>
  );
}
