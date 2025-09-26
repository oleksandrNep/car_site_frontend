import {Container, Col, Row, Card, Button} from "react-bootstrap"
import CarPage from "../CarPage/CarPage"
const Cars = () => {
  return (
    <Row>
      <Col>
        <Container>
          <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" src="https://cdn3.riastatic.com/photosnew/auto/photo/bmw_x6__598829138hd.webp" />
            <Card.Body>
              <Card.Title>BMW X6 2020</Card.Title>
              <Card.Text>
                Київ
              </Card.Text>
              <Button variant="primary" >Розгорнути об'яву</Button>
            </Card.Body>
          </Card>
        </Container>
      </Col>
    </Row>
  )
}
export default Cars