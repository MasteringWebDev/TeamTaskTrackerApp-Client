import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axios from 'axios'
import { useNavigate } from 'react-router';

const API_PREFIX = import.meta.env.VITE_API_PREFIX

function Login({ setCurrentUser }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  async function handleLogin() {
    try {
      const { data } = await axios.post(
        `${API_PREFIX}/users/login`, 
        { email, password}
      )
      alert(data.message)
      setCurrentUser(data.user)
      navigate('/tasks')
    } catch (error) {
      alert(error.message)
      console.log(error)
    }
  }

  return (
    <>
      <h1 className='display-6'>Login</h1>
      <Form
        style={{ width: 'max-content', margin: 'auto' }}
      >
        <Form.Group className="mb-3" controlId="formBasicEmail">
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

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" 
            autoComplete='off'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>
        <Button variant="dark" onClick={handleLogin}>
          Login
        </Button>
      </Form>
    </>
  );
}

export default Login;