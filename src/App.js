
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
// import TextForm from './components/TextForm';




function App() {
  return (
    <>
    {/* <Navbar title="textUtils" textabout="About textUtils" setting="Go to settings"/> */}
    <Navbar title="textUtils" textabout="About textUtils" setting="Go to settings"/>
       <div className="container bg-dark text-white p-4">
       {/* <TextForm heading="Fill the registration form"/> */}
       <About/>
    </div>

   
    </>

  );
}

export default App;
