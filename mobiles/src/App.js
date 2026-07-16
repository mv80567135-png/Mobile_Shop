import "./App.css"
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";
import BestSeller from "./Seller";
import Mobiles from "./Mobiles";
import Brands from "./Brands";
import Accessories from "./Accessories";

function App(){
  return(
    <BrowserRouter>
        <nav>
          <Link className="nav" to="/BestSeller" >Best Seller</Link> <b>|</b>
          <Link className="nav" to="/Mobiles">5G Mobiles</Link> <b>|</b>
          <Link className="nav" to="/Brands">Top Brands</Link> <b>|</b>
          <Link className="nav" to="/Accessories">Accessories</Link> <b>|</b>
        </nav>
        
        <Routes>
          <Route path="/BestSeller" element={<BestSeller/>}/>
          <Route path="/Mobiles" element={<Mobiles/>}/>
          <Route path="/Brands" element={<Brands/>}/>
          <Route path="/Accessories" element={<Accessories/>}/>
        </Routes>
    </BrowserRouter>
  )
}
export default App;


