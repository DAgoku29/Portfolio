import { Container, Row, Col } from "react-bootstrap";
import contactImg from "../assets/img/contact-img.svg";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Contact = () => {
  return (
    <section className="contact" id="connect">
      <Container>
        <Row className="align-items-center">
          <Col size={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) =>
                <img className={isVisible ? "animate__animated animate__zoomIn" : ""} src={contactImg} alt="Contact Us"/>
              }
            </TrackVisibility>
          </Col>
          <Col size={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Get In Touch</h2>
                  <p>For job opportunities, collaborations, or questions about my work, reach me directly:</p>
                  <div className="contact-links">
                    <a className="contact-link" href="mailto:divyanshu.goku@gmail.com">Email me</a>
                    <a className="contact-link" href="https://www.linkedin.com/in/divyanshu-anand-224a8721a/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  </div>
                  <p className="contact-email">divyanshu.goku@gmail.com</p>
                </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
