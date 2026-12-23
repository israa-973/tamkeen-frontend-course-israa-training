import { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';

const Products = () => {

    const[productsList, setProductsList] = useState([])
    const[errMsg, setErrMsg] = useState(null)

    const[searchQuery, setSearchQuery] = useState("")
    const[limit, setLimit] = useState(30)

    const [sortBy, setSortBy] = useState("");
    const [order, setOrder] = useState("asc");

    const sortQuery = sortBy ? `&sortBy=${sortBy}&order=${order}` : "";

    const url = `https://dummyjson.com/products/search?q=${searchQuery}&limit=${limit}${sortQuery}`;
    
    function callApi(){
        fetch(url)
        .then((res)=>{
            if(!res.ok) {
                throw new Error("حدث خطأ ما")
            }
            return res.json()
            
        })
        .then((data)=>{
            console.log(data)

            setProductsList(data.products)
        })
        .catch((err)=>{
            console.log(err)
            setErrMsg( err.message )
        })
    }

    useEffect(()=>{

        callApi()

    }, [searchQuery, limit, sortBy, order]);

  return (
    <>
        <Container>
            <Row>
                <Col sm={12}>
                    <h1>Products</h1>
                </Col>
                <Col sm={12}>
                    <form>
                        <Row>
                            <Col lg={3} md={6}>
                                <div>
                                    <label htmlFor="search">Search</label>
                                    <input 
                                        type="text" 
                                        className='form-control' 
                                        placeholder='Type somthing...'
                                        id="search"

                                        onInput={
                                            ( e )=>{ 
                                                console.log(e)
                                                setSearchQuery( e.target.value ) 
                                        
                                            }
                                        }
                                     />
                                </div>
                            </Col>
                            <Col lg={3} md={6}>
                                <div>
                                    <label htmlFor='limitSelect'>Items per view</label>
                                    <select 
                                        id="limitSelect" 
                                        className='form-select'
                                        onChange={
                                            (e)=>{
                                                setLimit(e.target.value)
                                            }
                                        }
                                    >
                                        <option value="10">10 items</option>
                                        <option value="20">20 items</option>
                                        <option value="30" selected>30 items</option>
                                        <option value="40">40 items</option>
                                        <option value="50">50 items</option>
                                    </select>
                                </div>
                            </Col>
                            <Col lg={3} md={6}>
  <div>
    <label htmlFor="sortBySelect">Sort by</label>
    <select
      id="sortBySelect"
      className="form-select"
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
    >
      <option value="">Default</option>
      <option value="title">Title</option>
      <option value="price">Price</option>
      <option value="rating">Rating</option>
    </select>
  </div>
</Col>

<Col lg={3} md={6}>
  <div>
    <label htmlFor="orderSelect">Order</label>
    <select
      id="orderSelect"
      className="form-select"
      value={order}
      onChange={(e) => setOrder(e.target.value)}
    >
      <option value="asc">Ascending</option>
      <option value="desc">Descending</option>
    </select>
  </div>
</Col>
                        </Row>
                    </form>
                </Col>
                <Col sm={12}> 
                    <Row>
                        {/* {
                            errMsg === null ? PRODUCTS : ERROR
                        } */}

                        {
                            errMsg 
                                ? <Col>
                                    <div className='alert alert-warning'>{errMsg}</div>
                                  </Col> 
                                : <>
                                    {
                                        productsList.map((item)=>(
                                            <Col lg={3} md={6} key={item.id} className='mb-4'>
                                                <div className='product-card d-flex flex-column'>
                                                    <img src={item.thumbnail} alt="" />
                                                    {item.title}

                                                </div>
                                            </Col>
                                        ))
                                    }
                                </>
                        }
                        
                    </Row>
                </Col>

            </Row>
        </Container>
        
    </>
  )
}

export default Products