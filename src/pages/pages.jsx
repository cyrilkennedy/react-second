import './Pages.css';
const Pages = () => {
    return (
        <div className="pages-page">
            {/* <h2>Our Pages</h2> */}
            <p className="pages-description">
                Explore our different sections designed to meet your needs. 
                Whether you’re looking for information, services, or resources, 
                you’ll find it here.
            </p>

            <div className="pages-content">
                <div className="pages-card">
                    <h3> Our Mission</h3>
                    <p>
                        Your starting point for everything we offer — discover our 
                        mission, vision, and latest updates.
                    </p>
                </div>

                <div className="pages-card">
                    <h3> Growth 📈</h3>
                    <p>
                        Learn more about our journey, values, and the passionate 
                        team behind our success.
                    </p>
                </div>

                <div className="pages-card">
                    <h3> Any complain 🤷 </h3>
                    <p>
                        Reach out to us for inquiries, feedback, or support. 
                        We’d love to hear from you.
                    </p>
                </div>

                <div className="pages-card">
                    <h3>Services</h3>
                    <p>
                        A detailed look at what we provide — from consultation to 
                        full-scale project execution.
                    </p>
                </div>
                <div className="pages-card">
                    <h3> Projects </h3>
                    <p>
                        We have wide range of initiatives involving information systems and technology on all aspects of tech.
                    </p>
                </div>
                <div className="pages-card">
                    <h3>Our Team </h3>
                    <p>
                        the feeling of unity, belonging, and shared purpose among members of a group
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Pages;