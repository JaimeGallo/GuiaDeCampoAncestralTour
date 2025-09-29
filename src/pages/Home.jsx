import { motion } from "framer-motion";
import Hero from "../components/sections/Hero";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import PueblosSection from "../components/sections/PueblosSection";
import Testimonials from "../components/sections/Testimonials";
import PlanYourTrip from "../components/sections/PlanYourTrip";
import BlogSection from "../components/sections/BlogSection";
import CTA from "../components/sections/CTA";

const Home = () => {
  return (
    <div className="min-h-screen">
      <div id="inicio">
        <Hero />
      </div>
      <div id="experiencias">
        <WhyChooseUs />
      </div>
      <div id="pueblos">
        <PueblosSection />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="plan-your-trip">
        <PlanYourTrip />
      </div>
      <div id="blog">
        <BlogSection />
      </div>
      <div id="contact">
        <CTA />
      </div>
    </div>
  );
};

export default Home;
