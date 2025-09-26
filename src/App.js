import logo from './logo.svg';
import './App.css';
import {Route, Routes} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import General from './routes/General/General';
import Cars from './routes/Cars/Cars';
import CarPage from './routes/CarPage/CarPage';

function App() {
  return (
    <Routes>
      <Route path="/" exact element={<General />}/>
      <Route path="/Cars" element={<Cars/>}/>
      {/* <Route path="/CarPage/:id" element={<CarPage/>}/> */}
      <Route path="/CarPage" element={<CarPage/>}/>
    </Routes>
  );
}

export default App;
