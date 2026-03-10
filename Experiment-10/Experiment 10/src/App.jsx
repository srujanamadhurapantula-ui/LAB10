import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import ProductReviews from './pages/ProductReviews';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Experiment2 from './pages/Experiment2/App';
import Experiment3 from './pages/Experiment3/App';
import Experiment4 from './pages/Experiment4/App';
import Experiment5 from './pages/Experiment5/App';
import Experiment6 from './pages/Experiment6/App';
import Experiment7 from './pages/Experiment7/App';
import Experiment8 from './pages/Experiment8/App';
import ComponentTest2 from './pages/ComponentTest2/App';
import LabEvaluation from './pages/LabEvaluation/App';

const App = () => {
  console.log('Current Environment:', import.meta.env.VITE_ENV_MODE);
  console.log('API URL:', import.meta.env.VITE_API_URL);

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />}>
            <Route path="reviews" element={<ProductReviews />} />
          </Route>
          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <Contact />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/experiment-2" element={<Experiment2 />} />
          <Route path="/experiment-3" element={<Experiment3 />} />
          <Route path="/experiment-4" element={<Experiment4 />} />
          <Route path="/experiment-5" element={<Experiment5 />} />
          <Route path="/experiment-6/*" element={<Experiment6 />} />
          <Route path="/experiment-7/*" element={<Experiment7 />} />
          <Route path="/experiment-8" element={<Experiment8 />} />
          <Route path="/component-test" element={<ComponentTest2 />} />
          <Route path="/lab-eval" element={<LabEvaluation />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
