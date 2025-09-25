import React from 'react'
import NavBar from './components/NavBar'
import { Card } from 'react-bootstrap';
import Name from './components/Name';
import Description from './components/Description';
import Price from './components/Price';
import Image from './components/Image';

const App = () => {
  let firstName = "Karim"
  return (
    <>
      {/* Navbar */}
      <NavBar />
      {/* Card */}
      <div className="container d-flex justify-content-center my-3">
        <Card style={{ width: "18rem" }}>
          <Image />
          <Card.Body>
            <Card.Title>
              <Name />
            </Card.Title>
            <Card.Text>
              <Description />
            </Card.Text>
            <Card.Text>
              <Price />
            </Card.Text>
          </Card.Body>
        </Card>
      </div>
      {firstName && (
        <img
          style={{width: "100px", border: "5px solid" , borderRadius: "50%", display: "block", margin: "0 auto"}}
          src="https://static.vecteezy.com/system/resources/thumbnails/005/544/718/small_2x/profile-icon-design-free-vector.jpg"
          alt="profile-pic"
        />
      )}
      <h5 className="text-center">
        {firstName ? `Hello ${firstName}` : "Hello There!"}
      </h5>
    </>
  );
}

export default App