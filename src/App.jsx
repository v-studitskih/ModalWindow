import { useState } from "react";
import "./index.css";
import Main from "./components/Main";
import Modal from "./components/Modal";
import Button from "./components/Button";



function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function closeModal() {
    setIsModalOpen(false)
  }

  function openModal() {
    setIsModalOpen(true)
  }

  function alertCloseModal() {
    alert('OK')
    setIsModalOpen(false)
  }



  return (
    <div className="app">
      <Main isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} closeModal={closeModal} alertCloseModal={alertCloseModal} openModal={openModal}>
        <Modal closeModal={closeModal} alertCloseModal={alertCloseModal} title="Confirm Your Action" content="Are you sure you want to proceed? This action cannot be undone." showButton>
          <Button className="closeButton" onClick={closeModal}>&times;</Button>
          <Button onClick={closeModal} className="secondaryButton">Cancel</Button>
            <Button className="primaryButton" onClick={alertCloseModal}>Yes, Continue</Button>
        </Modal>
      </Main>
    </div>
  );
}

export default App;
