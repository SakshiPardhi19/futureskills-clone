import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Milestones from "./components/Milestones";
import Explore from "./components/Explore";
import PopularCourses from "./components/PopularCourses";
import Certification from "./components/Certification";
import Videos from "./components/Videos";
import Learners from "./components/Learners";
import StayUpdated from "./components/StayUpdated";
import Partners from "./components/Partners";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Floating from "./components/Floating";
import AuthModal from "./components/AuthModal";

function App() {
  // auth = { mode: "signup" | "login", context?: course name } or null when closed
  const [auth, setAuth] = useState(null);
  const openAuth = (mode, context) => setAuth({ mode, context });

  return (
    <>
      <Header onAuth={openAuth} />
      <main>
        <Hero onAuth={openAuth} />
        <About />
        <Stats />
        <div className="grey">
          <Milestones />
          <Explore />
          <PopularCourses onAuth={openAuth} />
        </div>
        <Certification onAuth={openAuth} />
        <div className="grey">
          <Videos />
          <Learners />
          <StayUpdated />
          <Partners />
        </div>
        <FAQ />
      </main>
      <Footer />
      <Floating />
      {auth && (
        <AuthModal
          key={auth.mode}
          mode={auth.mode}
          context={auth.context}
          onClose={() => setAuth(null)}
          onSwitch={(mode) => setAuth({ mode })}
        />
      )}
    </>
  );
}

export default App;