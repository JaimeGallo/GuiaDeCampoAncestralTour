import { motion } from "framer-motion";
import Hero from "../components/sections/Hero";
import Agroturismo from "../components/sections/Agroturismo";
import ComprasParaElMercado from "../components/sections/ComprasParaElMercado";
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
      <div id="agroturismo">
        <Agroturismo />
      </div>
      <div id="compras-para-el-mercado">
        <ComprasParaElMercado />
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
