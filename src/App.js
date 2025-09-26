import logo from './logo.svg';
import './App.css';
import Product from "./component/redux/Product"
import ProductForm from './component/redux/ProductForm';
import Login from './component/redux/Login';
import { Route,Routes } from 'react-router-dom';
import PrivateRoute from './component/redux/PrivateRoute';
import Navbar from './component/redux/Navbar';
function App() {
  return (
    <div>


<Navbar/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/products"
          element={
            <PrivateRoute>
               <Product/>
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Login />} />
      </Routes>
    

     
      {/* <ProductForm/> */}
    </div>
  );
}

export default App;
