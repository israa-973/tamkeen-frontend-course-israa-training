import { useEffect, useState } from "react";
import { Alert, Button, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import ProductCard from "../components/PopularProducts/ProductCard/ProductCard";
import LaptopBanner from "../components/LaptopBanner/LaptopBanner";
import "./ProductsPage.css";

const categories = [
  { label: "All categories", value: "all" },
  { label: "Mobile accessories", value: "mobile-accessories" },
  { label: "Laptops", value: "laptops" },
  { label: "Smartphones", value: "smartphones" },
  { label: "Tablets", value: "tablets" },
];

const ProductsPage = ({ cart, onAddToCart, onChangeQuantity, onRemoveFromCart }) => {
  const [productsList, setProductsList] = useState([]);
  const [errMsg, setErrMsg] = useState(null);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");
  const [limit, setLimit] = useState(12);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const skip = (currentPage - 1) * limit;

  function callApi() {
    setLoading(true);
    setErrMsg(null);

    const baseUrl =
      category === "all"
        ? "https://dummyjson.com/products"
        : `https://dummyjson.com/products/category/${category}`;

    const params = new URLSearchParams({ limit, skip, order });
    if (sortBy) {
      params.set("sortBy", sortBy);
    }

    fetch(`${baseUrl}?${params}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load products");
        }
        return res.json();
      })
      .then((data) => {
        setProductsList(data.products);
        setTotalPages(Math.ceil(data.total / limit));
      })
      .catch((err) => {
        setErrMsg(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    callApi();
  }, [category, sortBy, order, limit, currentPage]);

  return (
    <>
      <Container className="py-4">
        <Row>
          <Col lg={2} md={3} xs={5}>
            <div className="filter-heading">
              <h6 className="filter-title">Categories</h6>
              <button
                type="button"
                className="filter-reset"
                onClick={() => {
                  setCategory("all");
                  setCurrentPage(1);
                }}
              >
                Reset
              </button>
            </div>

            {categories.map((item) => (
              <div className="filter-option" key={item.value}>
                <Form.Check
                  type="radio"
                  name="category"
                  id={`category-${item.value}`}
                  label={item.label}
                  checked={category === item.value}
                  onChange={() => {
                    setCategory(item.value);
                    setCurrentPage(1);
                  }}
                />
              </div>
            ))}

          </Col>

          <Col lg={10} md={9} xs={7}>
            <Form>
              <Row>
                <Col lg={4} md={6}>
                  <Form.Group controlId="sortBy" className="mb-3">
                    <Form.Label>Sort by</Form.Label>
                    <Form.Select
                      value={sortBy}
                      onChange={(e) => {
                        setSortBy(e.target.value);
                        setCurrentPage(1);
                      }}
                    >
                      <option value="">Default</option>
                      <option value="title">Title</option>
                      <option value="price">Price</option>
                      <option value="rating">Rating</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col lg={4} md={6}>
                  <Form.Group controlId="order" className="mb-3">
                    <Form.Label>Order</Form.Label>
                    <Form.Select
                      value={order}
                      onChange={(e) => {
                        setOrder(e.target.value);
                        setCurrentPage(1);
                      }}
                    >
                      <option value="asc">Ascending</option>
                      <option value="desc">Descending</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col lg={4} md={6}>
                  <Form.Group controlId="itemsPerView" className="mb-3">
                    <Form.Label>Items per view</Form.Label>
                    <Form.Select
                      value={limit}
                      onChange={(e) => {
                        setLimit(parseInt(e.target.value));
                        setCurrentPage(1);
                      }}
                    >
                      <option value={6}>6 items</option>
                      <option value={12}>12 items</option>
                      <option value={24}>24 items</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
            </Form>

            <div className="d-flex align-items-center gap-3 mb-4">
              <Button
                disabled={currentPage === 1}
                onClick={() => {
                  if (currentPage > 1) {
                    setCurrentPage(currentPage - 1);
                  }
                }}
              >
                Prev
              </Button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <Button
                disabled={currentPage >= totalPages}
                onClick={() => {
                  if (currentPage < totalPages) {
                    setCurrentPage(currentPage + 1);
                  }
                }}
              >
                Next
              </Button>
            </div>

            {errMsg && <Alert variant="danger">Error: {errMsg}</Alert>}

            {loading && <Spinner animation="border" />}

            {!loading && !errMsg && (
              <Row xs={1} md={2} lg={3} className="g-4">
                {productsList.map((product) => (
                  <Col key={product.id}>
                    <ProductCard
                      product={product}
                      onAddToCart={onAddToCart}
                      cartItem={cart.find((item) => item.id === product.id)}
                      onChangeQuantity={onChangeQuantity}
                      onRemoveFromCart={onRemoveFromCart}
                    />
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
      </Container>
      <LaptopBanner />
    </>
  );
};

export default ProductsPage;