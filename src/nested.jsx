import Header from "./header/header";
import { Routes, Route  }   from 'react-router-dom'
import Home from "./home/home";
import Pages from "./pages/pages";
import Signup from "./signup/signup";
import Login from "./login/login";
import Footer from "./footer/footer";
const Nested = () => {
    return (
        <>
            <Header />
            <Routes>
                {/* <Navbar /> */}
                <Route path="/" element={
                    <div>
                    <Home />

                    </div>
                } />
                <Route path="/pages" element={<Pages />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />
            </Routes>
            <Footer />
        </>
        
    );
}
export default Nested;