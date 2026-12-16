
import { Link } from "react-router-dom";
import { useState } from "react";

import Layout from "../components/layout/Layout";
import Footer from "../components/layout/Footer";

import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";

function Home() {
  const [user] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("fixpointUser"));
    } catch {
      return null;
    }
  });

  return (
    <Layout>
      <div className="home-page">
        <Hero />

        <Features />

        {/* Call To Action */}
        <section className="cta-section">
          {user ? (
            <>
              <h2>Welcome Back to FixPoint!</h2>

              <p>
                Manage your repair appointments and stay updated
                on your devices, all in one place.
              </p>

              <Link to="/dashboard" className="primary-btn">
                Go to Dashboard
              </Link>
            </>
          ) : (
            <>
              <h2>Ready to Get Started?</h2>

              <p>
                Create your FixPoint account and manage your repair
                appointments in one place.
              </p>

              <Link to="/register" className="primary-btn">
                Create Your Account
              </Link>
            </>
          )}
        </section>

        <Footer />
      </div>
    </Layout>
  );
}

export default Home;
