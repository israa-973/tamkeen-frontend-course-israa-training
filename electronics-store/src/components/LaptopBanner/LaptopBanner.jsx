import { Button, Col, Container, Row } from "react-bootstrap";
import "./LaptopBanner.css";

const LaptopBanner = () => {
  return (
    <Container className="laptop-banner-container">
      <Row className="laptop-banner align-items-center">
        <Col md={6}>
        </Col>
        <Col md={6} className="laptop-banner-content">
          <span className="laptop-banner-label">New laptop</span>
          <h2>Sale up to 50% off</h2>
          <p>12 inch hd display</p>
          <Button className="laptop-banner-button">Shop now</Button>
        </Col>
      </Row>
    </Container>
  );
};

export default LaptopBanner;