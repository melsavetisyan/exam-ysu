import Select from "./components/Select.jsx"
import Container from "./components/Container.jsx";
import { useEffect, useState } from "react";
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import subjects from "../public/subjects.js";
import Bucket from "./components/Bucket.jsx";
import Short from "./components/Short.jsx";
import SelectOption from "./components/SelectOption.jsx";
import { useSelector } from 'react-redux';
import checkResult from '../src/logic/checkResult.js'
import ChooseModal from "./components/ChooseModal.jsx";
import ResultAnswer from './components/ResultAnswer.jsx'

function App() {

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const querySubject = queryParams.get('subject');

  if(!subjects[querySubject])
    return <ChooseModal/>
  const answers = subjects[querySubject].sbj

  useEffect(() => {
    document.body.classList.add('bg-dark', 'text-white');
  }, []);
  const myAnswers = useSelector(state => state.answers);
  const [selectedOption, setSelectedOption] = useState('1')
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  const handleResetStore = () =>{
    window.location.reload();
    setIsModalOpen(false);
  }

  return (
    <div className="d-flex flex-column gap-4 position-relative">
    <div className={isModalOpen ? 'd-none' : 'd-flex flex-column gap-4'}>
      <Container className="d-flex flex-column align-items-center text-center">
        <div className="d-flex flex-column align-items-center text-center gap-4">
          <h1>
            <a
              href="/"
              style={{
                textDecoration: 'none',
                color: 'white',
                fontSize: '32px',
                fontWeight: 'bold',
                display: 'inline-block',
                padding: '10px 20px',
                borderRadius: '12px',
                backgroundColor: '#0d6efd', 
                transition: 'background-color 0.3s ease',
              }}
            >
              {subjects[querySubject]?.name}
            </a>
          </h1>
          <h2>Թեստ</h2>
          <SelectOption
            selected={selectedOption}
            setSelected={setSelectedOption}
          />
        </div>
      </Container>

      {Object.entries(answers).map(([key, item]) => (
        <Container key={key}>
          {item.type === 'select' ? (
            <Select index={key} />
          ) : item.type === 'short' || item.type === 'set' ? (
            <Short index={key}/>
          ) : item.type === 'bucket' ? (
            <Bucket index={key} />
          ) : null}
        </Container>
      ))}

      <div className="d-flex justify-content-center mt-4">
        <button 
          type="button" 
          className="btn btn-primary btn-lg px-5 py-3 fw-bold shadow"
          style={{
            fontSize: '24px',
            borderRadius: '12px',
          }}
          onClick={handleOpenModal}
        >
          Ստուգել
        </button>
      </div>
    </div>

      {isModalOpen && (
        <ResultAnswer
          number={checkResult(myAnswers, selectedOption, answers)}
          onClose={handleCloseModal}
          onReset={handleResetStore}
        />
      )}
    </div>
  )
}
export default App
