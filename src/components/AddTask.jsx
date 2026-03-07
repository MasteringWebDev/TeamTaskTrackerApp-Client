import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import axios from 'axios'

const API_PREFIX = import.meta.env.VITE_API_PREFIX

function AddTask({ fetchTasks  }) {
  const [show, setShow] = useState(false);
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [deadline, setDeadline] = useState('')
  const [priority, setPriority] = useState('medium')
  const [status, setStatus] = useState('todo')

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  async function addTask() {
    try {
      await axios.post(
        `${API_PREFIX}/tasks`,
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
    <>
      <Button variant="dark" onClick={handleShow}>
        Add task
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add task</Modal.Title>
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
          <Button variant="dark" onClick={addTask}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AddTask;