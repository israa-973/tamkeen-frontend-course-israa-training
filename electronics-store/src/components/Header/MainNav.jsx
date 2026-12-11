import { Container, Row, Col, InputGroup, Form, Button } from "react-bootstrap";
import { Person, Heart, Cart } from 'react-bootstrap-icons';

const MainNav = () => {
  return (
    <div className="main-nav py-3 text-white">
      <Container>
        <Row className="align-items-center g-2">
          <Col xs={4} lg={2}>
            <a href="/" className="fs-4 fw-bold">
              <strong className="EB-logo">EB</strong> Store
            </a> </Col>
            <Col xs={12} lg={5}className="order-3 order-md-2">
            <InputGroup className="bg-white rounded-4">
              <Form.Control className="rounded-4 border-0 py-3" type="search" placeholder="Search any things" />
              <Button className="search-btn rounded-4">Search</Button>
            </InputGroup>
          </Col>
          <Col xs={8} lg={5} className="order-2 order-md-3 d-flex justify-content-end gap-3 small">
            <a href="/signin">
            <Person size={22} />Sign in
          </a>
          <a href="/wishlist">
            <Heart size={22} />
            <span className="cart-count">0</span>
            Wishlist
          </a>
          <a href="/cart">
            <Cart size={22} />
            <span className="cart-count">0</span>
            cart
          </a>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default MainNav;