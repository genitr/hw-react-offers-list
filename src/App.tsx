import './App.css'
import offersList from "./data/etsy.json"
import { Listing } from './components/Listing/Listing.tsx'

function App() {
  
  return (
    <div className="container">
      <Listing items={offersList} />
    </div>
  );
}

export default App
