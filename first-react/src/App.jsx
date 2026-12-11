import { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [products, setProducts] = useState([]);

  useState(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        console.log(data.products)
      })
      .catch((error) => {
        console.log('error', error);
      });
  }, []);

  return (
    <div>
      <h1>List of products</h1>
            {products.map((item) => (
          <div key={item.id}>
          <h3>{item.title}</h3>
          <p>price: {item.price}$</p>
          <img src={item.images}></img>
        </div>
      ))}
    </div>
  );
}

export default App;