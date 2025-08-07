import './Home.css';
const Home =()=>{
    return(
        <>





    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Our Website</h1>
        <p>
          Discover, explore, and connect with everything we have to offer.
          We’re here to make your experience seamless and enjoyable.
        </p>
        <button className="hero-btn">Get Started</button>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>Fast & Reliable</h3>
          <p>
            Our services are built to deliver speed, efficiency, 
            and top-notch performance.
          </p>
        </div>

        <div className="feature-card">
          <h3>Secure</h3>
          <p>
            We take your privacy seriously and ensure your data is always protected.
          </p>
        </div>

        <div className="feature-card">
          <h3>24/7 Support</h3>
          <p>
            Got questions? Our friendly team is available anytime to assist you.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Join Us Today!</h2>
        <p>Sign up now and become part of our growing community.</p>
        <button className="cta-btn">Sign Up</button>
      </section>
    </div>
        </>
    );
}
export default Home;