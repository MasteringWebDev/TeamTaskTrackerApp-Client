import { useState, useEffect } from 'react'
import { Row, Col } from 'react-bootstrap'
import Task from '../components/Task'
import AddTask from '../components/AddTask'
import EditTask from '../components/EditTask'
import axios from 'axios'

const API_PREFIX = import.meta.env.VITE_API_PREFIX

function Tasks({ currentUser }) {
  const [todoTasks, setTodoTasks] = useState([])
  const [inprogressTasks, setInprogressTasks] = useState([])
  const [doneTasks, setDoneTasks] = useState([])
  const [editTask, setEditTask] = useState(null)
  const [users, setUsers] = useState(null)

  useEffect(() => {
    fetchTasks()
    fetchUsers()
  }, [])

  async function fetchTasks() {
    try {
      const { data } = await axios.get(
        `${API_PREFIX}/tasks`
      )
      setTodoTasks(data.tasks.filter(t => t.status == 'todo'))
      setInprogressTasks(data.tasks.filter(t => t.status == 'inprogress'))
      setDoneTasks(data.tasks.filter(t => t.status == 'done'))
    } catch (error) {
      console.log(error)
    }
  }

  async function fetchUsers() {
    try {
      const { data } = await axios.get(
        `${API_PREFIX}/users`
      )
      setUsers(data.users)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <div className='d-flex justify-content-between align-items-center'>
        <h1 className='display-6 pb-3'>Tasks</h1>
        <AddTask fetchTasks={fetchTasks} />
      </div>
      <Row>
        <Col md={4} style={{ minWidth: '20rem' }}>
          <p className='lead fw-bold border rounded py-1 px-3 bg-primary-subtle'>TODO</p>
          {todoTasks.map(task => (
            <Task 
              key={task._id} 
              task={task} 
              currentUser={currentUser}
              setEditTask={setEditTask}
              fetchTasks={fetchTasks}
              users={users}
            />
          ))}
        </Col>
        <Col md={4} style={{ minWidth: '20rem' }}>
          <p className='lead fw-bold border rounded py-1 px-3 bg-warning-subtle'>IN PROGRESS</p>
          {inprogressTasks.map(task => (
            <Task 
              key={task._id} 
              task={task} 
              currentUser={currentUser}
              setEditTask={setEditTask}
              fetchTasks={fetchTasks}
              users={users}
            />
          ))}
        </Col>
        <Col md={4} style={{ minWidth: '20rem' }}>
          <p className='lead fw-bold border rounded py-1 px-3 bg-success-subtle'>DONE</p>
          {doneTasks.map(task => (
            <Task 
              key={task._id} 
              task={task} 
              currentUser={currentUser}
              setEditTask={setEditTask}
              fetchTasks={fetchTasks}
              users={users}
            />
          ))}
        </Col>
      </Row>
      {editTask && (
        <EditTask 
          task={editTask} 
          setEditTask={setEditTask}
          fetchTasks={fetchTasks} 
        />
      )}
    </div>
  );
}

export default Tasks