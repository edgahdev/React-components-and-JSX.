import { Container, Row, Col, Card, Button } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import ProductImage from "./components/Image";
import product from "./product";

// ✅ Provide your first name here (leave empty "" to test the fallback)
const firstName = "Liz"; // e.g. "Liz" or "" to show "Hello, there!"

// Optional: avatar shown only if firstName exists
const profileImgUrl = firstName
  ? `https://i.pravatar.cc/120?u=${encodeURIComponent(firstName)}`
  : "";

export default function App() {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={7} lg={6}>
          <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
            <div className="p-3 bg-light">
              <ProductImage />
            </div>
            <Card.Body className="p-4">
              <Name />
              <Price />
              <Description />
              <Button className="mt-2" variant="dark">
                Add to Cart
              </Button>
            </Card.Body>
          </Card>

          {/* Greeting area */}
          <div className="text-center mt-4">
            <h2>Hello, {firstName ? firstName : "there!"}</h2>
            {firstName && (
              <img
                src={profileImgUrl}
                alt="Your profile"
                className="rounded-circle mt-3"
                width={96}
                height={96}
              />
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
}
