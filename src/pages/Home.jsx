import { Button } from 'react-bootstrap'
import { useNavigate } from "react-router";
import taskGif from '../assets/task.gif'

function Home(props) {
  let navigate = useNavigate()

  return (
    <div className='text-center'>
      <img src={taskGif} width={100} />
      <h1 className="display-4">
        Welcome to Team Task Manager
      </h1>
      <p className='lead'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa labore impedit consequuntur omnis, quaerat atque deleniti saepe, facere pariatur dolor nisi alias similique mollitia? Tenetur sequi officiis facilis, earum saepe sit dicta incidunt cumque nostrum asperiores? Sit laboriosam reiciendis voluptatum distinctio illo similique aperiam rerum debitis at pariatur. Optio libero quod voluptatum accusantium quia incidunt voluptates aspernatur labore, laboriosam quo provident dolore debitis animi suscipit temporibus veritatis asperiores ipsam quasi quas facere neque eaque facilis? Facilis, nihil! Recusandae, debitis voluptates?
      </p>
      <hr />
      <p className='lead'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat itaque maxime porro voluptatem alias ad ipsum incidunt ullam voluptates. Modi hic id cumque iusto necessitatibus.
      </p>
      <div>
        <Button variant="primary" size="lg" className='mx-1'
          onClick={() => navigate('/register')}
        >
          Register
        </Button>
        <Button variant="dark" size="lg" className='mx-1'
          onClick={() => navigate('/login')}
        >
          Login
        </Button>
      </div>
    </div>
  );
}

export default Home;