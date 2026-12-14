import React from 'react';
import './Home.css';
import Button from '../components/common/Button'; 
import { projectsData } from '../data/projects'; 
import ProjectCard from '../components/projects/ProjectCard'; 
import Stats from '../components/home-sections/Stats'; 
import SectionTitle from '../components/common/SectionTitle';
import TestimonialSection from '../components/home-sections/TestimonialSection'; 
import ServiceSection from '../components/home-sections/ServiceSection';
import ClientSection from '../components/home-sections/ClientSection'; 
import SocialGrid from '../components/home-sections/SocialGrid';


export default function Home() { 
  return (
    <div className="home-page-wrapper"> 
      
      {/* Hero Section */}
      <div className="home-container">
        <h1> 
          IDEAS THAT WIN<br/> DIGITAL THAT PERFORMS
        </h1>
        <h4>
          we transform human thought into strategic advertising that captures attention and drives results
        </h4>
        <div className="button-group">
          <Button text="Explore Work" variant="secondary" onClick={() => window.location.href = "#/work"} />
          <Button text="Get in touch" variant="dark" onClick={() => window.location.href = "#/projects"} />
        </div>
      </div>

      {/* Recent Work Section */}
      <div className="recent-work-section">
        <SectionTitle 
          text={`RECENT\nWORK`} 
          paragraph="Step inside the inner circle of trust, where every review reflects a legacy of growth built together." 
        />
        
        <div className="projects-list">
          {projectsData.map((project) => (
            <ProjectCard 
              key={project.id} 
              title={project.title}
              description={project.description}
              image={project.image}
              reverse={project.reverse}
            />
          ))}
        </div>
      </div> 

      {/* Who We Are Section */}
      <div className="who-we-section">
        <SectionTitle 
          text={`Who \nwe are`}  
          paragraph="Recognized as one of the leading advertising agencies in Nepal, Digitalin delivers result-driven solutions powered by the latest digital marketing innovations, helping brands stay ahead and connect with the right audience."
        />
        
        <p>Our team blends creativity and strategy to craft innovative campaigns and engaging content. Using the latest tools and a collaborative mindset, we turn ideas into impactful digital experiences that help brands stand out.</p>
        
        <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', width: '100%' }}>
          <Button 
            text="About us" 
            variant="secondary" 
            onClick={() => window.location.href = "#/about-us"} 
          />
        </div>
      </div>

      {/* Stats Section */}
      <Stats />

      {/* Partner Love Section */}
      <div className="partner-love-section">
        <SectionTitle 
          text={`PARTNER \nLOVE`} 
          paragraph="Witness the resonance of true connection, our partner's voices carry the strength of our shared victories." 
        />
        <TestimonialSection />
      </div>
      
      {/* Our Services Section */}
      <div className="services-section">
        <SectionTitle text="OUR SERVICES" />
        <ServiceSection />
      </div>
      
      {/* Client Logo Grid Section */}
      <div className="clients-section">
        <ClientSection />
      </div>
       {/* SOCIAL MEDIA SECTION */}
      <div className="social-section">
        <SectionTitle text="OUR SOCIALS" />
        <SocialGrid />
      </div>   
    </div>
  );
}