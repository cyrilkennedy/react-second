
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      <h2>About Us</h2>
      <p className="about-description">
        We are a passionate team dedicated to delivering high-quality solutions 
        that meet our clients’ needs. Our mission is to combine innovation, 
        creativity, and technology to create meaningful experiences.
      </p>

      <div className="about-content">
        <div className="about-card">
          <h3>Our Mission</h3>
          <p>
            To empower individuals and businesses by providing reliable and 
            efficient digital solutions that drive growth and success.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Vision</h3>
          <p>
            To be a leading force in the tech industry, inspiring innovation and 
            shaping the future through cutting-edge technology.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Values</h3>
          <p>
            Integrity, creativity, customer focus, and a commitment to 
            continuous improvement are at the heart of everything we do.
          </p>
        </div>
      </div>
    </div>
  );
};

const Signup = () => {
    return (
        <AboutUs />
    );                                                                                                                  
}
export default Signup;