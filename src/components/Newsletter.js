import { Col, Row } from "react-bootstrap";

export const Newsletter = () => {

  return (
      <Col lg={12}>
        <div className="newsletter-bx wow slideInUp">
          <Row>
            <Col lg={12} md={6} xl={5}>
              <h3>Download my resume!</h3>
            </Col>
            <Col md={6} xl={7}>
              <div className="new-email-bx">
                <a
                  className="resume-download"
                  href="https://drive.google.com/uc?export=download&id=1q8BcoFWNxLpQ4cZBn7CGBfWWvpZ1V9pG"
                  target="_blank"
                  rel="noreferrer"
                >
                  Download Resume
                </a>
              </div>
            </Col>
          </Row>
        </div>
      </Col>
  )
}
