import Nav from "./sections/Nav.jsx";
import Hero from "./sections/Hero.jsx";
import PlatformOverview from "./sections/PlatformOverview.jsx";
import Features from "./sections/Features.jsx";
import Roles from "./sections/Roles.jsx";
import Workflow from "./sections/Workflow.jsx";
import Security from "./sections/Security.jsx";
import FinalCta from "./sections/FinalCta.jsx";
import Footer from "./sections/Footer.jsx";

/**
 * Public, unauthenticated landing page for Nivora Care.
 * Mounted at "/" — every interactive element links to a real route or a
 * real section anchor; authenticated areas are untouched.
 */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f7f6f3] antialiased">
      <Nav />
      <main>
        <Hero />
        <PlatformOverview />
        <Features />
        <Roles />
        <Workflow />
        <Security />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
