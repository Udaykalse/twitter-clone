import Expolre from "./components/expolre/Expolre";
import Home from "./components/home/Home";
import Navigation from "./components/navigation/Sidebar";

function App() {
  return (
    <div className="flex gap-4 text-gray-700">
      <Navigation />
      <Home />
      <Expolre />

    </div>
  )
}

export default App
