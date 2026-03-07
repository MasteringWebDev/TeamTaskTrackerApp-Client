import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';

function AppAlert({ showAlert }) {
  const [show, setShow] = useState(true);

  setTimeout(() => {
    setShow(false)
  }, 1000)

  if (show) {
    return (
      <Alert 
        variant={showAlert.type == 'SUCCESS' ? "success" : "danger"}
        onClose={() => setShow(false)} dismissible
        style={{
          position: 'absolute',
          top: '4.5em',
          right: '2em'
        }}
      >
        {showAlert.message}
      </Alert>
    );
  }
  return <></>;
}

export default AppAlert;