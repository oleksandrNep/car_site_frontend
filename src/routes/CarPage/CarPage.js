import React from "react"
import { useParams } from "react-router-dom"
import { Carousel, Image, Row, Col, Container, Card, Button } from "react-bootstrap"
import NET from './../../network'

const CarPage = () => {
  const { id } = useParams()
  const [car, setCar] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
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
    const fetchCar = async () => {
      try {
        const response = await fetch(`${NET.APP_URL}/cars/${id}`)
        if (response.status === 200) {
          const result = await response.json()
          setCar(result)
        }
      } catch (e) {
        console.log(e)
      } finally {
        setLoading(false)
      }
    }
    fetchCar()
  }, [id])

  if (loading) return <div>Завантаження...</div>
  if (!car) return <div>Автомобіль не знайдено</div>

  const getPhotos = () => {
    if (!car.photos) return []
    
    return [
      car.photos.photo1, 
      car.photos.photo2, 
      car.photos.photo3, 
      car.photos.photo4,
      car.photos.photo5, 
      car.photos.photo6, 
      car.photos.photo7, 
      car.photos.photo8
    ].filter(photo => photo !== null && photo !== '')
  }

  const photos = getPhotos()

  return (
    <Container className="my-4">
      <Row className="mb-4">
        <Col>
          <h1>{car.brand} {car.model} {car.year}</h1>
          <h3 className="text-primary">${car.price}</h3>
        </Col>
      </Row>

      <Row>
        <Col md={8}>
          {photos.length > 0 ? (
            <Carousel data-interval="false" className="mb-4">
              {photos.map((photo, index) => (
                <Carousel.Item key={index}>
                  <Image 
                    src={photo} 
                    fluid
                    style={{ height: 'auto', objectFit: 'cover', width: '100%' }}
                    alt={`${car.brand} ${car.model} - фото ${index + 1}`}
                  />
                </Carousel.Item>
              ))}
            </Carousel>
          ) : (
            <div className="text-center p-5 border rounded">
              <p>Фото відсутні</p>
            </div>
          )}
        </Col>

        <Col md={4}>
          <Card>
            <Card.Header>
              <h5>Інформація про авто</h5>
            </Card.Header>
            <Card.Body>
              <p><strong>Марка:</strong> {car.brand}</p>
              <p><strong>Модель:</strong> {car.model}</p>
              <p><strong>Рік:</strong> {car.year}</p>
              <p><strong>Ціна:</strong> ${car.price}</p>
              <p><strong>Ціна: </strong>{convertPrice(car.price) && (<>{convertPrice(car.price)} грн</>)}</p>
            </Card.Body>
          </Card>

          <Card className="mt-3">
            <Card.Header>
              <h5>Опис</h5>
            </Card.Header>
            <Card.Body>
              <p>{car.description}</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default CarPage