import "./Hero.css";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa";
function Hero({reverse=false}){
    return(
        <section className={`hero ${reverse ? "reverse" : ""}`}>
            <div className="hero-text">
                <p>FRESH BREAD & BAKED GOODS</p>
                <h1>Baked fresh daily by
                <br/> bakers with passion</h1>
                
                <p className="info">
                    <FaLocationDot/>
                    254 W 27ST, NEW YORK,NY 10011</p>
                <p className="info">
                    <FaPhone/>
                    (212) 123-4567</p>
                <p>Monday - Wednesday 9am - 7pm</p>
                <p>Thursday - Saturday 9am - 8pm</p>
                <p>Sunday 9am - 6pm</p>

                <button>VIEW PRODUCTS</button>
            </div>
            <div className="hero-image">
            <img src="hero.jpg" alt="man image"/>
            </div>  
        </section>
    );
}
export default Hero;