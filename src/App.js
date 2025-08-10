import logo from './logo.svg';
//import './App.css';
import { BrowserRouter as Router, Routes, Route,Navigate } from 'react-router-dom';
import QuizPage from './pages/QuizPage';
import LoginPage from './pages/LoginPage';
import CreateUser from './pages/CreateUser';
import history from './utils/history';
import { Home } from './pages/Home';
import PrivateRoutes from './components/PrivateRoutes';
import { useSelector ,useDispatch} from 'react-redux';
import { isTokenExpired } from './utils/VerifyJwt';
import { useState,useEffect } from 'react';
import { fetchUserData } from './middleware/authThunk';
function App() {
  const {token, userData,loading } = useSelector((state) => state.auth);
  const [showHome,setShowHome] = useState(false); 
  const dispatch = useDispatch(); 
  if(token && !isTokenExpired(token) && !showHome){
    //console.log('shoe')
    console.log(showHome)
    setShowHome(true)
    if(!userData.id){
      console.log('data')
      dispatch(fetchUserData())
    }
    
    console.log(userData)
  }
  // useEffect(()=>{
  //   let startUp =()=> {
  //     if(!userData.id){
  //       console.log('data')
  //       dispatch(fetchUserData())
  //     }
      
  // }
  // startUp()
  // },[])

  useEffect(()=>{
    if(token && !isTokenExpired(token)){
      //console.log('shoe')
      console.log(userData)
      //setShowHome(!showHome)
      //console.log(showHome)
    }
  },[userData])
  
  

  return(
    <>
    
    {/* <QuizPage/>
    <LoginPage/> */}
    <Router >
      <Routes>
        <Route>
          <Route exact path="/" element={showHome ? <Home /> : <Navigate replace to={"/login"}/>} />
          <Route exact path="/home/:userId" element={ showHome? <Home /> : <Navigate replace to={"/login"}/>} />
        </Route>
        <Route exact path="/quiz/:quizId" element={ showHome? <QuizPage/> :<Navigate replace to={"/login"}/>} />
        {/* <Route path="/quiz/:quizId" element={<QuizPage />} /> */}
        <Route exact path="/login" element={<LoginPage />} />
        <Route exact path="/create-user" element={<CreateUser />} />
        {/* <PrivateRoute path="/home">
            <Home/>
        </PrivateRoute>
         */}
        {/* You can add a default or home route if needed */}
        {/* <Route path="/" element={<HomePage />} /> */}
      </Routes>
    </Router>
    </>
  )
  // return (
  //   <div className="App">
  //     <header className="App-header">
  //       <img src={logo} className="App-logo" alt="logo" />
  //       <p>
  //         Edit <code>src/App.js</code> and save to reload.
  //       </p>
  //       <a
  //         className="App-link"
  //         href="https://reactjs.org"
  //         target="_blank"
  //         rel="noopener noreferrer"
  //       >
  //         Learn React
  //       </a>
  //     </header>
  //   </div>
  // );
}

export default App;
