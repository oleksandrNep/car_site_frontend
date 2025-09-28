import React from 'react';
import logo from './logo.svg';
import './App.css';
import {Route, Routes} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import General from './routes/General/General';
import Cars from './routes/Cars/Cars';
import CarPage from './routes/CarPage/CarPage';
import Navbar from './modules/Navigation/Navbar';
import { Container} from 'react-bootstrap';
import ContextData from './context/Data/ContextData';
import ReducerData from './context/Data/ReducerData';
import StateData from './context/Data/StateData';

function App() {
  const [stateData, dispatchData] = React.useReducer(ReducerData, StateData)
  return (
    <Container>
      <ContextData.Provider value={{stateData, dispatchData}}>
        <Navbar></Navbar>
        <Routes>
          {/* <Route path="/" exact element={<General />}/> */}
          <Route path="/" exact element={<Cars/>}/>
          {/* <Route path="/CarPage/:id" element={<CarPage/>}/> */}
          <Route path="/CarPage" element={<CarPage/>}/>
          <Route path="/car/:id" element={<CarPage />} />
        </Routes>
      </ContextData.Provider>
    </Container>
  );
}

export default App;
