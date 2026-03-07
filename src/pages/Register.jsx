import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axios from 'axios'
import { useNavigate, Link } from 'react-router';
import AppAlert from '../components/AppAlert';

const API_PREFIX = import.meta.env.VITE_API_PREFIX

function Register() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [department, setDepartment] = useState('')
  const navigate = useNavigate()
  const [showAlert, setShowAlert] = useState(null)

  async function handleRegister() {
    try {
      await axios.post(
        `${API_PREFIX}/users/signup`, 
        { fullName, email, password, department }
      )
      setShowAlert({ type: 'SUCCESS', message: 'You have registered successully. You will be redirected to login now ...' })
      setTimeout(() => {
        navigate('/login')
      }, 1000)
    } catch (error) {
      setShowAlert({ type: 'FAILED', message: error.response.data.message })
      console.log(error)
    }
  }

  return (
    <>
      <h1 className='display-6'>Register</h1>
      <Form
        style={{ width: 'max-content', margin: 'auto' }}
      >
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control type="email" placeholder="Enter you full name"
            autoComplete='off'
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email"
            autoComplete='off'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Form.Text className="text-muted">
            We'll never share your email with anyone else
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" 
            autoComplete='off'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Department</Form.Label>
          <Form.Control type="email" placeholder="Enter you department"
            autoComplete='off'
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
        </Form.Group>
        <Button variant="dark" onClick={handleRegister}>
          Register
        </Button>
      </Form>
      {showAlert && (
        <AppAlert showAlert={showAlert} />
      )}
    </>
  );
}

export default Register;