import React from 'react';
import Home from './Home/Home';
import About from './About/About';
import Services from './Services/Services';
import Skills from './Skills/Skills';
import Qualification from './Qualification/Qualification';
import Project from './Project/Project';
import Contact from './Contact/Contact';

function Homepage() {
  return (
    <>
      <Home />
      <About />
      <Services />
      <Skills />
      <Qualification />
      <Project />
      <Contact />
    </>
  );
}

export default Homepage;