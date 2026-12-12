import { Col, Container, Row } from "react-bootstrap";
import { BoxSeamFill, Gem, ShieldLockFill } from "react-bootstrap-icons";
import "./FeaturesBar.css";

const features = [
  {
    id: 1,
    icon: <BoxSeamFill />,
    title: "Free delivery",
    text: "on order above $50,00",
  },
  {
    id: 2,
    icon: <Gem />,
    title: "Best quality",
    text: "best quality in low price",
  },
  {
    id: 3,
    icon: <ShieldLockFill />,
    title: "1 year warranty",
    text: "Avaliable warranty",
  },
];

const FeaturesBar = () => {
  return (
    <Container className="py-4">
      <div className="features-bar">
        <Row className="g-4 justify-content-center">
          {features.map((feature) => (
            <Col key={feature.id} xs={12} md={4}>
              <div className="feature-item">
                <span className="feature-icon" aria-hidden="true">
                  {feature.icon}
                </span>

                <div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-text">{feature.text}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
};

export default FeaturesBar;