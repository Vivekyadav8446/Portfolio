import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row, Col } from "react-bootstrap";

function Github() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
      <Col xs={12}>
        <h1 className="project-heading" style={{ paddingBottom: "20px", textAlign: "center" }}>
          Days I <strong className="purple">Code</strong>
        </h1>
      </Col>
      
      <Col xs={12} style={{ display: "flex", justifyContent: "center", overflow: "auto" }}>
        <div style={{ 
          transform: "scale(0.9)",
          transformOrigin: "top center"
        }}>
          <GitHubCalendar
            username="Vivekyadav8446"
            year="last" // Show only last year
            blockSize={12}
            blockMargin={4}
            color="#c084f5"
            fontSize={13}
            style={{ margin: "0 auto" }}
            theme={{
              light: ['#ebedf0', '#d4bbfc', '#c084f5', '#a855f7', '#9333ea'],
              dark: ['#ebedf0', '#d4bbfc', '#c084f5', '#a855f7', '#9333ea']
            }}
            labels={{
              totalCount: '{{count}} contributions in the last year including your 20+ contributions'
            }}
          />
        </div>
      </Col>
      
      <Col xs={12} className="text-center mt-2">
        <p style={{ color: "#6c757d", fontSize: "14px" }}>
          Showing your 20+ contributions from GitHub
        </p>
      </Col>
    </Row>
  );
}

export default Github;