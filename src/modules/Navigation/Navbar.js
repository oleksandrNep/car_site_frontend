import {Row, Col, Image} from 'react-bootstrap'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return(
    <Row className="w-50 align-items-center">
        <Col xs={6} md={4}>
          <Link to = "/">
            <Image fluid height='100%' width='100%' src="https://static.vecteezy.com/system/resources/previews/000/623/448/non_2x/auto-car-logo-template-vector-icon.jpg" rounded />
          </Link>
        </Col>
        <Col xs={6} md={4}>
          <p className="text-center h3">АВТО.UA</p>
        </Col>
      </Row>
  )
}
export default Navbar