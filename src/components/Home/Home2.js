import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatarr.png"; // Make sure this path is correct
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
 
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I'm passionate about programming and constantly expanding my skills in web development.
              <br />
              <br />I'm proficient in
              <i>
                <b className="purple"> C++, C#, JavaScript, and Python. </b>
              </i>
              <br />
              <br />
              My focus areas include building &nbsp;
              <i>
                <b className="purple">Web Applications and Solutions </b> with expertise in{" "}
                <b className="purple">
                  Frontend Development.
                </b>
              </i>
              <br />
              <br />
              I enjoy creating responsive and efficient applications using 
              <i>
                <b className="purple"> React.js</b>
              </i>
              &nbsp; along with modern web technologies like
              <i>
                <b className="purple"> HTML5, CSS3, and Bootstrap</b>
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img 
                src={myImg} 
                className="img-fluid" 
                alt="avatar" 
                style={{
                  maxWidth: "100%",
                  height: "auto",
                  borderRadius: "50%",
                  border: "3px solid #854CE6",
                  boxShadow: "0 0 20px rgba(133, 76, 230, 0.6)"
                }}
              />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Vivekyadav8446"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
             </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/vivek-yadav-69013136a/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;