import {useState, useName } from "react"
import { Button, Col, Container, Row } from "react-bootstrap";

const Contact = () => {
  const[exist, setExist] = useState(null)
  const[number, setNumber] = useState(10)
  const[name, setName] = useName("Alex")

  setName ("sara")
  if(exist){
    return(
      <div>
        <h1>exist</h1>
      </div>
    )
  }


  if(number===10)
  { return( <Container>
<Row>
  <Col>
  {name} has a cat</Col>
</Row>
  </Container>)
} else {
  return(    
<Container>
<Row>
  <Col>
  {name} has a dog</Col>
</Row>
  </Container>)
}
  
}

export default Contact;