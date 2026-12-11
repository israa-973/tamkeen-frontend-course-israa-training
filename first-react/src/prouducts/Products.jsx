
import ProductItem from "./productItem";
import "./Products.css";
const Products = () => {
  return (
    <div className="products">
      <h3>Products</h3>
      <div>
        <ProductItem title="Product 1" price="$10" stock="5" >
        <p>ytgfy</p>
        </ProductItem>
        <ProductItem title="Product 2" price="$20" stock="6" />
        <ProductItem title="Product 3" price="$30" />
        <ProductItem title="Product 4" price="$40" stock="10" />
      </div>
    </div>
  )
}

export default Products