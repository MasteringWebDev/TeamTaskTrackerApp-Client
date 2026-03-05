import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../assets/logo.png';
import { NavLink, useNavigate } from 'react-router'
import axios from 'axios'

const API_PREFIX = import.meta.env.VITE_API_PREFIX

function AppNavbar({ currentUser, setCurrentUser }) {
  const navigate = useNavigate()

  async function logout() {
    try {
      await axios.post(
        `${API_PREFIX}/users/logout`
      )
      setCurrentUser(null)
      alert(data.message)
      navigate('/login') // to check
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary" bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          <img
            alt=""
            src={logo}
            width="30"
            height="30"
            className="d-inline-block align-top"
          />{' '}
          Team Task Manager
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/about">About</Nav.Link>
            <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
          </Nav>
          <Nav>
            {currentUser ? (
              <>
                <Nav.Link href="#deets">
                  Hi, {currentUser.fullName}
                </Nav.Link>
                <Nav.Link onClick={logout}>Logout</Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/register">Register</Nav.Link>
                <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;