const productItem = ({ title, price, stock= "out of stock", children }) => {
  return (
    <div>
      <h4>{title}</h4>
      <p>Price:{price}</p>
      <p>Stock: {stock}</p>
        {children}
    </div>
  )
}

export default productItem