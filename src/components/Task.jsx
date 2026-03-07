import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'

function Task() {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Header>
        Created: 01/03/2026
      </Card.Header>
      <Card.Body>
        <Card.Title>Create Instagram Clone</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          Creator: Maria
        </Card.Subtitle>
        <Card.Subtitle className="mb-2 text-muted">
          Assignee: Madeline
        </Card.Subtitle>
        <Card.Text>
          Use the concepts learnt in Social Media App practical session, and try to create a clone of Instagram
        </Card.Text>
        <Form.Select size="sm">
          <option value="high">🔴 HIGH</option>
          <option value="medium">🟡 MEDIUM</option>
          <option value="low">🔵 LOW</option>
        </Form.Select>
        <Form.Select size="sm" className='mt-2'>
          <option value="todo">TODO</option>
          <option value="inprogress">IN PROGRESS</option>
          <option value="done">DONE</option>
        </Form.Select>
        <div className='d-flex mt-3'>
          <Button variant="primary" size="sm" className='w-100 me-1'>Assign</Button>
          <Button variant="warning" size="sm" className='w-100 me-1'>Edit</Button>
          <Button variant="danger" size="sm" className='w-100 me-1'>Delete</Button>
        </div>
      </Card.Body>
      <Card.Footer>
        Deadline: 31/03/2026
      </Card.Footer>
    </Card>
  );
}

export default Task;