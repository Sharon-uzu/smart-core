import logo from './logo.svg';
import './App.css';
import Hero from './Components/Hero';
import AboutSection from './Components/AboutSection';
import Services from './Components/Services';
import Solutions from './Components/Solutions';
import ContactSection from './Components/ContactSection';

function App() {
  return (
    <div className="website">
     
      <Hero/>
      <AboutSection/>
      <Services/>
      {/* <Solutions/> */}
      <ContactSection/>

    </div>
  );
}

export default App;
