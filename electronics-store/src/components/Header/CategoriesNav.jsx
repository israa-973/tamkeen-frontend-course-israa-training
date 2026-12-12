import { Container, Navbar, Nav, NavDropdown, Button } from "react-bootstrap"; 

const CategoriesNav = () => {
  return (
    <Navbar expand="lg" className="categories-nav border-bottom p-0">
      <Container className="categories-container">
        <Button className="browse-btn rounded-0 py-3 px-4 me-3">
          Browse categories
        </Button>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <NavDropdown title="Catalog" id="catalog-dropdown">
              <NavDropdown.Item href="#">Laptops</NavDropdown.Item>
              <NavDropdown.Item href="#">Cameras</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#">Blog</Nav.Link>
            <NavDropdown title="Pages" id="pages-dropdown">
              <NavDropdown.Item href="./pages/ProductsPage">Products</NavDropdown.Item>
              <NavDropdown.Item href="./pages/ProductDetailsPage">ProductDetails</NavDropdown.Item>
              <NavDropdown.Item href="./pages/CartPage">Cart</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#">About us</Nav.Link>
          </Nav>
          <span className="return-text fw-bold">30 Days Free Return</span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};  

export default CategoriesNav;