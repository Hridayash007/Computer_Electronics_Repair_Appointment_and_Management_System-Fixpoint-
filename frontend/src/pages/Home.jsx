
import { Link } from "react-router-dom";

import Layout from "../components/layout/Layout";
import Footer from "../components/layout/Footer";

import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";

function Home() {
  return (
    <Layout>
      <div className="home-page">
        <Hero />

        <Features />

        {/* Call To Action */}
        <section className="cta-section">
          <h2>Ready to Get Started?</h2>

          <p>
            Create your FixPoint account and manage your repair
            appointments in one place.
          </p>

          <Link to="/register" className="primary-btn">
            Create Your Account
          </Link>
        </section>

        <Footer />
      </div>
    </Layout>
  );
}

export default Home;
