import Hero from "../Components/Hero";
import LandingFeatures from "../Components/LandingFeatures";
import LandingBreadGallery from "../Components/LandingBreadGallery";

function Landing() {
  return (
    <>
      <Hero reverse={true} />
      <LandingFeatures />
      <LandingBreadGallery/>
    </>
  );
}

export default Landing;