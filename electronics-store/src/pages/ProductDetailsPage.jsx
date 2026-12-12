import { Link, useParams } from "react-router";

const ProductDetailsPage = () => {
  const { id } = useParams();

  return (
    <main className="container py-5">
      <h1>Product details</h1>
      <p>Product ID: {id}</p>

      <Link to="/products">Back to products</Link>
    </main>
  );
};

export default ProductDetailsPage;