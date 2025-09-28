import React from "react"
import {Container, Col, Row, Card, Button} from "react-bootstrap"
import { Link } from "react-router-dom"
import ContextData from "../../context/Data/ContextData"
import NET from './../../network'

const Cars = () => {
  const {stateData, dispatchData} = React.useContext(ContextData)
  const [exchangeRate, setExchangeRate] = React.useState(null)

  React.useEffect(() => {
    const fetchExchangeRate = async () => {
      try {
        const response = await fetch(`${NET.APP_URL}/api/exchange-rate`)
        if (response.ok) {
          const result = await response.json()
          setExchangeRate(result.usd_rate)
        }
      } catch (e) {
        console.log('Помилка отримання курсу:', e)
      }
    }
    fetchExchangeRate()
  }, [])

  const convertPrice = (priceUsd) => {
    if (!exchangeRate) return null
    return (priceUsd * exchangeRate).toFixed(0)
  }

  React.useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch(`${NET.APP_URL}/cars`)
        if (response.status === 200){
          const result = await response.json()
          dispatchData({
            type: "FETCH_CARS",
            payload: result
          })
        }
      } catch(e){
        console.log(e)
      }
    }
    fetchCars()
  }, [])

const getFirstPhoto = (car) => {
  if (!car.photos || !car.photos.photo1 || car.photos.photo1.trim() === "") {
    return "https://t4.ftcdn.net/jpg/01/21/53/81/360_F_121538146_ZpKn9IVqDh972zdUfrJou9DahQcUvLgK.jpg";
  }
  
  return car.photos.photo1;
};

  return (
    <Container className="h-100">
      <Row className="justify-content-md-center">
        {stateData.cars && stateData.cars.length > 0 ? (
          stateData.cars.map((car) => (
            <Col key={car.id} xs={12} md={6} lg={4} className="mb-4">
              <Card style={{ height: '100%' }}>
                <Card.Img 
                  variant="top" 
                  src={getFirstPhoto(car)} 
                   className="img-fluid"
                  // style={{ height: '', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.src = "https://cdn3.riastatic.com/photosnew/auto/photo/bmw_x6__598829138hd.webp";
                  }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>
                    {car.brand} {car.model} {car.year}
                  </Card.Title>
                  <Card.Text>
                    <strong>Ціна: ${car.price}
                    {convertPrice(car.price) && (
                      <> = {convertPrice(car.price)} грн</>
                    )}</strong>
                  </Card.Text>
                  <Card.Text className="flex-grow-1">
                    {car.description && car.description.length > 100 
                      ? `${car.description.substring(0, 100)}...` 
                      : car.description}
                  </Card.Text>
                  <Button 
                    as={Link} 
                    to={`/car/${car.id}`}
                    variant="primary" 
                    className="mt-auto"
                  >
                    Розгорнути об'яву
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <p>Немає доступних автомобілів</p>
          </Col>
        )}
      </Row>
    </Container>
  )
}

export default Cars