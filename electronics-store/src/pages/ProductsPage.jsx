import { useEffect, useState } from "react";
import { Alert, Button, Col, Container, Row, Spinner, Form } from "react-bootstrap";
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

const ProductsPage = ({
  cart,
  onAddToCart,
  onChangeQuantity,
  onRemoveFromCart,
}) => {
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [total, setTotal] = useState(0);
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");
  const [limit, setLimit] = useState(12);
  const [page, setPage] = useState(1);

  const skip = (page - 1) * limit;
  const totalPages = Math.ceil(total / limit);

useEffect(() => {
  setLoading(true);
  setError(null);

  const baseUrl =
    category === "all"
      ? "https://dummyjson.com/products"
      : `https://dummyjson.com/products/category/${category}`;

  const params = new URLSearchParams({ limit, skip, order });
  if (sortBy) {
    params.set("sortBy", sortBy);
  }

  fetch(`${baseUrl}?${params}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load products");
      }
      return response.json();
    })
    .then((data) => {
      setProducts(data.products);
      setTotal(data.total);
    })
    .catch((err) => {
      setError(err.message);
    })
    .finally(() => {
      setLoading(false);
    });
}, [category, sortBy, order, limit, page]);

  return (
    <>
      <Container className="py-4">
        <Row>
          <Col lg={2} md={3} xs={5}>

            <div className="filter-heading">
              <h6 className="filter-title">Categories</h6>
              <button type="button" className="filter-reset">Reset</button>
            </div>
            {categories.map((item) => (
  <div className="filter-option" key={item.value}>
    <Form.Check
      type="checkbox"
      name="category"
      id={`category-${item.value}`}
      label={item.label}
      checked={category === item.value}
      onChange={() => {
        setCategory(item.value);
        setPage(1);
      }}
    />
  </div>
))}
            <div className="filter-heading">
              <h6 className="filter-title">Availability</h6>
            </div>
            <div className="d-flex justify-content-between align-items-center my-2">
              <p className="m-0">0 selected</p>
              <button type="button" className="filter-reset">Reset</button>
            </div>
            <div className="filter-option">
              <Form.Check type="checkbox" label="In stock" />
              <span>5</span>
            </div>
            <div className="filter-option">
              <Form.Check type="checkbox" label="Out of stock" disabled="disabled" />
              <span>0</span>
            </div>

            <div className="filter-heading">
              <h6 className="filter-title">Product type</h6>
            </div>
            <div className="d-flex justify-content-between align-items-center my-2">
              <p className="m-0">0 selected</p>
              <button
  type="button"
  className="filter-reset"
  onClick={() => {
    setCategory("all");
    setPage(1);
  }}
>
  Reset
</button>
            </div>
            <div className="filter-option">
              <Form.Check type="checkbox" label="Smart-watch" />
              <span>5</span>
            </div>

            <div className="filter-heading">
              <h6 className="filter-title">Brand</h6>
            </div>
            <div className="d-flex justify-content-between align-items-center my-2">
              <p className="m-0">0 selected</p>
              <button type="button" className="filter-reset">Reset</button>
            </div>
            <div className="filter-option">
              <Form.Check type="checkbox" label="Smart-watch" />
              <span>5</span>
            </div>

            <div className="filter-heading">
              <h6 className="filter-title">Color</h6>
            </div>
            <div className="d-flex justify-content-between align-items-center my-2">
              <p className="m-0">0 selected</p>
              <button type="button" className="filter-reset">Reset</button>
            </div>
            <div className="color-container d-flex flex-wrap gap-2 mt-2">
              <span className="color-dot" style={{ backgroundColor: "orange" }} />
              <span className="color-dot" style={{ backgroundColor: "red" }} />
              <span className="color-dot" style={{ backgroundColor: "blue" }} />
              <span className="color-dot" style={{ backgroundColor: "gray" }} />
              <span className="color-dot" style={{ backgroundColor: "green" }} />
              <span className="color-dot" style={{ backgroundColor: "purple" }} />
            </div>

            <div className="filter-heading">
              <h6 className="filter-title">Size</h6>
            </div>
            <div className="d-flex justify-content-between align-items-center my-2">
              <p className="m-0">0 selected</p>
              <button type="button" className="filter-reset">Reset</button>
            </div>
            <div className="filter-option">
              <Form.Check type="checkbox" label="S" />
              <span>5</span>
            </div>
            <div className="filter-option">
              <Form.Check type="checkbox" label="M" />
              <span>5</span>
            </div>
            <div className="filter-option">
              <Form.Check type="checkbox" label="L" />
              <span>5</span>
            </div>
            <div className="filter-option">
              <Form.Check type="checkbox" label="XL" />
              <span>5</span>
            </div>

          </Col>

          <Col lg={10} md={9} xs={7}>
          <div className="d-flex flex-wrap gap-2 mb-3">
  <Form.Select
    style={{ width: "auto" }}
    value={sortBy}
    onChange={(e) => {
      setSortBy(e.target.value);
      setPage(1);
    }}
  >
    <option value="">Sort by</option>
    <option value="title">Title</option>
    <option value="price">Price</option>
    <option value="rating">Rating</option>
  </Form.Select>

  <Form.Select
    style={{ width: "auto" }}
    value={order}
    onChange={(e) => {
      setOrder(e.target.value);
      setPage(1);
    }}
  >
    <option value="asc">Ascending</option>
    <option value="desc">Descending</option>
  </Form.Select>

  <Form.Select
    style={{ width: "auto" }}
    value={limit}
    onChange={(e) => {
      setLimit(Number(e.target.value));
      setPage(1);
    }}
  >
    <option value={6}>6 per page</option>
    <option value={12}>12 per page</option>
    <option value={24}>24 per page</option>
  </Form.Select>
</div>
            {error && <Alert variant="danger">Error: {error}</Alert>}

            {loading && <Spinner animation="border" />}

            {!loading && !error && (
  <>
    <Row xs={1} md={2} lg={3} className="g-4">
      {products.map((product) => (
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

    <div className="d-flex flex-wrap justify-content-center align-items-center gap-2 mt-4">
      <Button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Previous
      </Button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
        <Button
          key={num}
          variant={num === page ? "dark" : "outline-dark"}
          onClick={() => setPage(num)}
        >
          {num}
        </Button>
      ))}

      <Button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
        Next
      </Button>
    </div>
  </>
)}
          </Col>
        </Row>
      </Container>
      <LaptopBanner />
    </>
  );
};

export default ProductsPage;