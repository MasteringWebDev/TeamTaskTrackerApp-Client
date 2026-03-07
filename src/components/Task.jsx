import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import axios from 'axios'

const API_PREFIX = import.meta.env.VITE_API_PREFIX

function Task({ task, currentUser, setEditTask, fetchTasks }) {
  const isTaskCreator = task.creator._id == currentUser._id

  let backgroundColor = 'bg-primary-subtle'
  if(task.status == 'inprogress') {
    backgroundColor = 'bg-warning-subtle'
  } else if(task.status == 'done') {
    backgroundColor = 'bg-success-subtle'
  }

  async function deleteTask(taskId) {
    try {
      await axios.delete(
        `${API_PREFIX}/tasks/${taskId}`
      )
      fetchTasks()
    } catch (error) {
      console.log(error)
    }
  }

  async function updateTask(taskId, data) {
    try {
      await axios.patch(
        `${API_PREFIX}/tasks/${taskId}`,
        data
      )
      fetchTasks()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <Card
      className='mt-3'
      style={{ width: '18rem' }}>
      <Card.Header>
        Created: {new Date(task.createdAt).toLocaleDateString()}
      </Card.Header>
      <Card.Body 
        className={`${backgroundColor}`}
      >
        <Card.Title>{task.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          Creator: {task.creator.fullName}
        </Card.Subtitle>
        <Card.Subtitle className="mb-2 text-muted">
          Assignee: Unassigned
        </Card.Subtitle>
        <Card.Text>
          {task.description}
        </Card.Text>
        <Form.Select size="sm"
          disabled={!isTaskCreator} 
          value={task.priority}
          onChange={(e) => updateTask(task._id, 
            { priority: e.target.value })}
        >
          <option value="high">🔴 HIGH</option>
          <option value="medium">🟡 MEDIUM</option>
          <option value="low">🔵 LOW</option>
        </Form.Select>
        <Form.Select size="sm" className='mt-2' 
          disabled={!isTaskCreator}
          value={task.status} 
          onChange={(e) => updateTask(task._id,
            { status: e.target.value }
          )}
        >
          <option value="todo">TODO</option>
          <option value="inprogress">IN PROGRESS</option>
          <option value="done">DONE</option>
        </Form.Select>
        <div className='d-flex mt-3'>
          <Button variant="primary" size="sm" className='w-100 me-1'>Assign</Button>
          {isTaskCreator && (
            <>
              <Button variant="warning" size="sm" className='w-100 me-1'
                onClick={() => setEditTask(task)}
              >Edit</Button>
              <Button variant="danger" size="sm" className='w-100 me-1'
                onClick={() => deleteTask(task._id)}
              >Delete</Button>
            </>
          )}
        </div>
      </Card.Body>
      <Card.Footer>
        Deadline: {new Date(task.deadline).toLocaleDateString()}
      </Card.Footer>
    </Card>
  );
}

export default Task;