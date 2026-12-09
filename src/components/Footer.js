import { Container, Row, Col } from "react-bootstrap";
import { Newsletter } from "./Newsletter";
import logo from "../assets/img/logo.svg";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";
import git2 from "../assets/img/githubsvg.svg";
import portLogo from "../assets/img/Portfolio Logo.png";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Newsletter />
          <Col size={12} sm={6}>
            <img src={portLogo} alt="Portfolio Logo" />
          </Col>
          <Col size={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://www.linkedin.com/in/divyanshu-anand-224a8721a/" target="_blank" rel="noreferrer">
                <img src={navIcon1} alt="Icon" />
              </a>
              <a href="https://github.com/DAgoku29" target="_blank" rel="noreferrer">
                <img src={git2} alt="Icon" className="git2-icon" />
              </a>
              <a href="https://www.instagram.com/_divya_ansh_29_/" target="_blank" rel="noreferrer">
                <img src={navIcon3} alt="Icon" />
              </a>
            </div>
            <p>Copyright 2026. All Rights Reserved</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
