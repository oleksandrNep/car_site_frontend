import React from "react"
import {Container, Col, Row, Card, Button, Image, Text} from "react-bootstrap"
import CarPage from "../CarPage/CarPage"
import ContextData from "../../context/Data/ContextData"
const Cars = () => {
  const {stateData} = React.useContext(ContextData);
  console.log(stateData)
  return (
    <Container className="h-100">
      <Row className="justify-content-md-center">
        <Col>
            <Card style={{ height:'100%' }}>
              <Card.Img variant="top" src="https://cdn3.riastatic.com/photosnew/auto/photo/bmw_x6__598829138hd.webp" />
              <Card.Body>
                <Card.Title>{stateData.text}BMW X6 2020</Card.Title>
                <Card.Text>
                  Київ
                </Card.Text>
                <Button variant="primary" >Розгорнути об'яву</Button>
              </Card.Body>
            </Card>
        </Col>
        <Col>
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
        </Col>
        <Col>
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
        </Col>
      </Row>
    </Container>
  )
}
export default Cars