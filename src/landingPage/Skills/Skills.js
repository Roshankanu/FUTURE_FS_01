import React from 'react';
import LinearProgressSection from './LinearProgress';
import CircularProgressSection from './CircularProgress';
import CircularProfSkillsSection from './CircularProfSkills';

export default function Skills() {
  return (
    <section className="section-block">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">Capabilities</div>
          <h2 className="serviceHeading">
            My <span>Skills</span>
          </h2>
          <p className="section-subtitle">
            Technologies, programming fundamentals, and collaborative skills I use to ship dependable web applications.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-lg-6">
            <LinearProgressSection title="Technical Skills" />
          </div>

          <div className="col-12 col-lg-6 d-flex flex-column gap-4">
            <CircularProgressSection title="MERN Stack" />
            <CircularProfSkillsSection title="Professional Skills" />
          </div>
        </div>
      </div>
    </section>
  );
}