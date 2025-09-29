import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import tu from "../../Assets/Projects/tu.png";

import gs from "../../Assets/Projects/gs.png";
import Allin from "../../Assets/Projects/allinone.png";

import hms from "../../Assets/Projects/hms.png";
import ai from "../../Assets/Projects/ai.png";


function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>


         <Col md={4} className="project-card">
  <ProjectCard
    imgPath={ai}
    isBlog={false}
    title="AI AppointmentScheduling"
    description="A comprehensive web application for managing medical appointments with AI-powered chatbot booking interface and automated email notifications.
    
🤖 AI Chatbot for natural language appointment booking.
👨‍⚕️ Doctor availability checking with real-time slot tracking.
📧 Automatic email confirmation upon successful booking."
    ghLink="https://github.com/Vivekyadav8446/aitools"  
    demoLink="https://aiappointmentscheduling.bsite.net/"
  />
</Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Allin}
              isBlog={false}
              title="All In One"
              description="A powerful web-based image processing tool that allows you to perform various operations on images quickly and easily. Built with modern web technologies, this tool helps you resize, compress, convert, and apply filters to your images—all in one place!."
              ghLink="https://github.com/Vivekyadav8446/allinone"
              demoLink="https://allinone-imagetool.netlify.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hms}
              isBlog={false}
              title="Hospital Management System"
              description="The Hospital Management System is a comprehensive web-based solution designed to streamline healthcare operations by providing three distinct access panels for administrators, doctors, and patients. This integrated platform enhances efficiency in patient care, medical records management, and hospital administration."
              ghLink="https://github.com/Vivekyadav8446/hospital-management"
              demoLink="https://hpm.infinityfreeapp.com/index.php?i=1"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={gs}
              isBlog={false}
              title="Grace Services"
              description="Commercial property management website for food courts, hotels, ad spaces, and rentals. Features listings, inquiries, and service showcases."
              ghLink="https://github.com/Vivekyadav8446/grace-services"
              demoLink="https://graceservice.netlify.app/"              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={tu}
              isBlog={false}
              title="TextUtils"
              description="TextUtils - Online Text Analysis Tool A lightweight web utility for counting words, characters, and reading time. Features real-time text preview and analysis.."
              ghLink="https://github.com/Vivekyadav8446/Textutils"
              demoLink="https://textutils-psi-bice.vercel.app/"
            />
          </Col>

            
          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
