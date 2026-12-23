import { Button, Col, Container, Form, Row } from "react-bootstrap";
import {
  Facebook,
  Google,
  Headphones,
  Send,
  Whatsapp,
} from "react-bootstrap-icons";
import "./Footer.css";

const productLinks = [
  "Brownze arnold",
  "Chronograph blue",
  "Smart phones",
  "Automatic watch",
  "Hair straighteners",
];

const helpLinks = [
  "About us",
  "Contact us",
  "Return policy",
  "Privacy policy",
  "Payment policy",
];

const aboutLinks = [
  "News",
  "Service",
  "Our policy",
  "Customer care",
  "Faq’s",
];

const Footer = () => {
  const handleSubscribe = (event) => {
    event.preventDefault();
  };

  return (
    <footer className="site-footer mt-4">
      <Container>
        <div className="footer-newsletter">
          <h2 className="footer-newsletter-title">Subscribe newsletter</h2>

          <Form className="footer-newsletter-form" onSubmit={handleSubscribe}>
            <Form.Control
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              required
            />

            <Button type="submit" aria-label="Subscribe">
              <Send />
            </Button>
          </Form>

          <div className="footer-support">
            <Headphones aria-hidden="true" />
            <div>
              <span>Call us 24/7 :</span>
              <a href="tel:+620123567789">(+62) 0123 567 789</a>
            </div>
          </div>
        </div>

        <Row className="footer-content g-4">
          <Col xs={12} sm={6} lg={3}>
            <div className="footer-store">
              <a className="footer-logo" href="/" aria-label="EB Store home">
                <strong>EB</strong> <span>Store</span>
              </a>

              <address>
                64 st james boulevard
                <br />
                hoswick , ze2 7z
              </address>

              <div className="footer-socials" aria-label="Social media">
                <a href="#" aria-label="Google">
                  <Google />
                </a>
                <a href="#" aria-label="Facebook">
                  <Facebook />
                </a>
                <a href="#" aria-label="WhatsApp">
                  <Whatsapp />
                </a>
              </div>
            </div>
          </Col>

          <Col xs={12} sm={6} lg={3}>
            <FooterLinkColumn title="Find product" links={productLinks} />
          </Col>

          <Col xs={12} sm={6} lg={3}>
            <FooterLinkColumn title="Get help" links={helpLinks} />
          </Col>

          <Col xs={12} sm={6} lg={3}>
            <FooterLinkColumn title="About us" links={aboutLinks} />
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

const FooterLinkColumn = ({ title, links }) => (
  <div className="footer-link-column">
    <h3>{title}</h3>
    <ul>
      {links.map((link) => (
        <li key={link}>
          <a href="#">{link}</a>
        </li>
      ))}
    </ul>
  </div>
);

export default Footer;