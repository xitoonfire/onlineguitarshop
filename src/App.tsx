import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import GuitarBrands from "../pages/GuitarBrands.tsx"
import GuitarModels from "../pages/GuitarModels.tsx"
import GuitarDetails from "../pages/GuitarDetails.tsx"
import Layout from "./components/Layout.tsx";

function App() {
 return (
  <BrowserRouter>
  <Layout>
    
      <Routes>
        <Route path="/" element={<GuitarBrands />} />
         <Route path="/models/:brandId" element={<GuitarModels />} />
        <Route path="/details/:brandId/:modelId" element={<GuitarDetails />} />
      </Routes>
    
    </Layout>
    </BrowserRouter>
  );
}

export default App
