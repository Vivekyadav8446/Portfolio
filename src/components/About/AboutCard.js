import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hello! I'm <span className="purple">Vivek Yadav</span>, an aspiring IT professional from <span className="purple">Ulhasnagar, Maharashtra</span>.
            <br /><br />
            Currently Complet my <span className="purple">Bachelor of Science in Information Technology</span> at Mumbai University, I'm passionate about programming and web development.
            <br /><br />
            I enjoy transforming ideas into functional solutions and continuously expanding my technical skills.
          </p>

          <h5 style={{ marginTop: "20px", color: "#c084f5" }}>
            When I'm not coding, I love to:
          </h5>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Explore new technologies
            </li>
            <li className="about-activity">
              <ImPointRight /> Work on personal projects
            </li>
            <li className="about-activity">
              <ImPointRight /> Contribute to open source
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)", marginTop: "20px" }}>
            "Building solutions that make an impact through code"
          </p>
          <footer className="blockquote-footer">Vivek Yadav</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;