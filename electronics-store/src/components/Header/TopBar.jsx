import { Container, Row, Col } from "react-bootstrap";
import { GeoAlt, Truck } from 'react-bootstrap-icons';

const TopBar = () => {
  return (
    <div className="top-bar bg-white border-bottom small py-1">
      <Container className="top-bar-container">
        <Row className="align-items-center">
          <Col xs={12} md={6} className="help-text text-center text-md-start">
          Need help? Call us: (+98) 0234 456 789
       </Col>
<Col md={6} className="top-bar-links d-none d-md-flex justify-content-end gap-3">
          <a href="#" className="top-bar-link">
            <GeoAlt size={21} />
            <span>Our store</span>
          </a>
          <a href="#" className="top-bar-link">
            <Truck size={22} />
            <span>Track your order</span>
          </a>
       </Col>
       </Row>
      </Container>
    </div>
  );
}

export default TopBar;