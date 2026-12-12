import { Link } from "react-router";


const ProductsPage = () => {
  return (
    <main className="container py-5">
      <h1>Products</h1>
      <p>The products page will be built here.</p>

      <Link to="/products/1">View example product</Link>
    </main>

  );
  
};


export default ProductsPage;