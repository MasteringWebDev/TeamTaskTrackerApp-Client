import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import axios from 'axios'

const API_PREFIX = import.meta.env.VITE_API_PREFIX

function EditTask({ task, setEditTask, fetchTasks }) {
  const [show, setShow] = useState(true);
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [deadline, setDeadline] = useState(task.deadline.split("T")[0])
  const [priority, setPriority] = useState(task.priority)
  const [status, setStatus] = useState(task.status)

  const handleClose = () => {
    setShow(false)
    setEditTask(null)
  }

  async function updateTask() {
    try {
      await axios.patch(
        `${API_PREFIX}/tasks/${task._id}`,
        {
          title,
          description,
          deadline,
          priority,
          status
        }
      )
      fetchTasks()
      reset()
      setShow(false)
      setEditTask(null)
    } catch (error) {
      console.log(error)
    }
  }

  function reset() {
    setTitle('')
    setDescription('')
    setDeadline('')
    setPriority('medium')
    setStatus('todo')
  }

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Edit task</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="email"
              placeholder="Task title"
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Form.Group>
          <Form.Group
            className="mb-3"
          >
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={3} 
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Deadline</Form.Label>
            <Form.Control
              type="date"
              placeholder="Task title"
              autoFocus
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Priority</Form.Label>
            <Form.Select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="high">🔴 HIGH</option>
              <option value="medium">🟡 MEDIUM</option>
              <option value="low">🔵 LOW</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="todo">TODO</option>
              <option value="inprogress">IN PROGRESS</option>
              <option value="done">DONE</option>
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="dark" onClick={updateTask}>
          Update
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default EditTask;