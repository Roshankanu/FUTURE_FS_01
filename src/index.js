import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './index.css';
import Navbar from './landingPage/Navbar';
import Footer from './landingPage/Footer';
import Homepage from './landingPage/Homepage';
import About from './landingPage/About/About';
import Services from './landingPage/Services/Services';
import Skills from './landingPage/Skills/Skills';
import Qualification from './landingPage/Qualification/Qualification';
import Project from './landingPage/Project/Project';
import Contact from './landingPage/Contact/Contact';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/qualification" element={<Qualification />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </main>
    <Footer />
  </BrowserRouter>
);