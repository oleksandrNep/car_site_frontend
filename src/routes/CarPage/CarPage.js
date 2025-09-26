import { Carousel, Image,Row, Col, Container } from "react-bootstrap"
const CarPage = () => {
  return (
    <Container>
      <Row>
        <Col md="2">Logo</Col>
        <Col md="8">Text</Col>
      </Row>
      <Row h-50>
        <Col md="8"><Carousel data-interval="false">
        <Carousel.Item index = "0">
          <Image h-50 src = "https://cdn.motor1.com/images/mgl/m6K7e/s1/bmw-e30-m3-by-redux.jpg" />
        </Carousel.Item>
        <Carousel.Item>
          <Image h-50 src = "https://classicsworld.co.uk/wp-content/uploads/sites/6/2021/09/IMG_9606.jpg" />
        </Carousel.Item>
      </Carousel>
      </Col>
        <Col md="8">Text</Col>
      </Row>
      
    </Container>
  )
}
export default CarPage