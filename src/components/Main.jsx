import Button from "./Button";

export default function Main({isModalOpen, openModal, children}) {
  return (
    <>
        <h1 className="title">Universal Modal Component</h1>
        <Button className="button" onClick={openModal}>Open Modal</Button>
        
        {isModalOpen && children}
    
    </>
  )
}
