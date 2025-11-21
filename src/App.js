import { useState } from 'react';
import './App.css';
import About1 from './components/About1';
import Navbar from './components/Navbar';
import TextForm from './components/Textform';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";


function App() {
  const [mode, setMode] = useState('dark');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type

    })
    setTimeout(() => {
      setAlert(null)
    }, 1500);
  }

  const removeBodyClasses = () => {
    document.body.classList.remove("bg-light")
    document.body.classList.remove("bg-dark")
    document.body.classList.remove("bg-warning")
    document.body.classList.remove("bg-danger")
    document.body.classList.remove("bg-success")
  }

  const toggleMode = (cls) => {
    removeBodyClasses();
    console.log(cls);
    document.body.classList.add('bg-' + cls)
    if (mode === "light") {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode has been enabled", "success");
      // document.title = 'TextUtils - Dark Mode';
      // setInterval(()=>{     These are used for the promotion of their apps
      //   document.title = "TextUtilis is amazing Mode";
      // },2000)
      //  setInterval(()=>{
      //   document.title = "Install TextUtilis now";
      // },1500)
    }
    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("light mode has been enabled", "success");
      // document.title = 'TextUtils - Light Mode';
    }
  };
  return (
    <>
    <Router>
      <Navbar tittle="TextUtils" mode={mode} toggleMode={toggleMode} aboutText="About TextUtils" />
      {/* <Navbar/> */}
      <Alert alert={alert} />
      <div className='container my-3'>
        {/* /users --> Component 1
        /users/home --> Component 2  */}
        <Routes>
          <Route  exact path="/about1"  element = {<About1 mode={mode}/>} >
          </Route>
          <Route exact path="/"
          element = {<TextForm showAlert={showAlert} heading="Try TextUtils - Word counter, chracter counter, Remove extra spaces " mode={mode} />} >
          </Route>
        </Routes>
        </div>
        </Router>
    </>
  );
}

export default App;
