import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Coaching from "@/pages/Coaching";
import LifeTransitions from "@/pages/LifeTransitions";
import GriefCoaching from "@/pages/GriefCoaching";
import Groups from "@/pages/Groups";
import Events from "@/pages/Events";
import Resources from "@/pages/Resources";
import Blog from "@/pages/Blog";
import GiftCertificates from "@/pages/GiftCertificates";
import BookCall from "@/pages/BookCall";
import Contact from "@/pages/Contact";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Terms from "@/pages/Terms";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/coaching" element={<Coaching />} />
        <Route path="/life-transitions-coaching" element={<LifeTransitions />} />
        <Route path="/grief-coaching" element={<GriefCoaching />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/events" element={<Events />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/gift-certificates" element={<GiftCertificates />} />
        <Route path="/book" element={<BookCall />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
