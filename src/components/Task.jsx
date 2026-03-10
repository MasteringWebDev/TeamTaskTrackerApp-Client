import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import axios from 'axios'

const API_PREFIX = import.meta.env.VITE_API_PREFIX

function Task({ task, currentUser, setEditTask, fetchTasks, users }) {
  const isTaskCreator = task.creator._id == currentUser._id
  const isTaskAssignee = task.assignee?._id == currentUser._id
  const canEdit = isTaskCreator || isTaskAssignee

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
        <Form.Select size="sm"
          disabled={true}
          onChange={(e) => updateTask(task._id, 
            { priority: e.target.value })}
        >
          <option value="">👤 Creator: {task.creator.fullName}</option>
        </Form.Select>
        <Form.Select size="sm" className='mt-2'
          disabled={!canEdit} 
          value={task.assignee?._id} 
          onChange={(e) => updateTask(task._id,
            { assignee: e.target.value }
          )}
        >
          <option value="">👤 Unassigned</option>
          {users.map(u => (
            <option value={u._id} key={u._id}>
              👤 Assignee: {u.fullName}
            </option>
          ))}
        </Form.Select>
        <Card.Text>
          {task.description}
        </Card.Text>
        <Form.Select size="sm"
          disabled={!canEdit} 
          value={task.priority}
          onChange={(e) => updateTask(task._id, 
            { priority: e.target.value })}
        >
          <option value="high">🔴 HIGH</option>
          <option value="medium">🟡 MEDIUM</option>
          <option value="low">🔵 LOW</option>
        </Form.Select>
        <Form.Select size="sm" className='mt-2' 
          disabled={!canEdit}
          value={task.status} 
          onChange={(e) => updateTask(task._id,
            { status: e.target.value }
          )}
        >
          <option value="todo">⏱️ TODO</option>
          <option value="inprogress">⏱️ IN PROGRESS</option>
          <option value="done">⏱️ DONE</option>
        </Form.Select>
        <div className='d-flex mt-3'>
          {canEdit && (
            <Button variant="warning" size="sm" className='w-100 me-1'
              onClick={() => setEditTask(task)}
            >Edit</Button>
          )}
          {isTaskCreator && (
            <Button variant="danger" size="sm" className='w-100 me-1'
              onClick={() => deleteTask(task._id)}
            >Delete</Button>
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