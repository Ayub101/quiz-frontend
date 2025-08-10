import React from 'react'
import { useDispatch ,useSelector} from 'react-redux'
import { fetchUserData, signOut } from '../middleware/authThunk'
import { isTokenExpired,getTokenSub } from '../utils/VerifyJwt'
import { getAllQuestion,getUserQuiz} from '../service/apiCall'
import { useEffect,useState} from 'react'
import { getToken } from '../utils/HelperFunctions'
import { useNavigate } from 'react-router-dom'
import Card from '../components/cards'
import '../css/Home.css'
export const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [quizInfo,setQuizInfo] = useState([]);
  const {token, userData, loading} = useSelector((state) => state.auth);
  let userQuizFetch = async(id)=>{
    try{
      let response = await getUserQuiz(token,id);
      console.log(response?.data);
      setQuizInfo(response?.data)
    }catch(error){
      console.log(error)
    }
  }
  let userFetch = async()=>{
    if(!userData.id && (token || getToken()) && (!isTokenExpired(token) ||!isTokenExpired(getToken()))){
      dispatch(fetchUserData());
    }
  }
  useEffect(()=>{
  userFetch();
  if(userData.id && quizInfo.length==0){
    userQuizFetch(userData.id)
    //console.log(userData.id)
  }
  console.log(userData)
  },[token])
  
  
  const handleQuestions = async ()=>{
    try{
      let data = await getAllQuestion(token);
      console.log(data?.data);
    }catch(error){
      console.log(error)
    }
  }
  const handleSignout= ()=>{
    dispatch(signOut())
    navigate("/login")

  }
  return (
    <div>
        <h2>Home</h2>
        <div>
         
        </div>
        <div>
            <button onClick={handleSignout}>Sign Out</button>
        </div>
        <div>
            <button onClick={handleQuestions}>Verify</button>
            {/* imageUrl={card.imageUrl} */}
        </div>
    </div>
    /*<div className="card-container">
    {quizInfo.map((card, index) => (
      <Card key={index}  title={card.quizTitle} noQuestions={card.noQuestions} />
    ))}
  </div>*/

  )
}
