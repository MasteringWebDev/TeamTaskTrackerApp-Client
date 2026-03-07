import { Row, Col } from 'react-bootstrap'
import Task from '../components/Task'

function Tasks() {
  return (
    <div>
      <h1 className='display-6 pb-3'>Tasks</h1>
      <Row>
        <Col md={4}>
          <p className='lead fw-bold border rounded py-1 px-3 bg-primary-subtle'>TODO</p>
          <Task />
        </Col>
        <Col md={4}>
          <p className='lead fw-bold border rounded py-1 px-3 bg-warning-subtle'>IN PROGRESS</p>
          <Task />
        </Col>
        <Col md={4}>
          <p className='lead fw-bold border rounded py-1 px-3 bg-success-subtle'>DONE</p>
          <Task />
        </Col>
      </Row>
    </div>
  );
}

export default Tasks;