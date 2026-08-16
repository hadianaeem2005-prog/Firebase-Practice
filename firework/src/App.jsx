import { Route, Routes } from 'react-router-dom';
//import app, { db } from "./utils/firebase.js";
import {getAuth} from 'firebase/auth';
import Home from './components/home.jsx';
import Get from './components/get.jsx';
//import User from './components/user.jsx';
import app,{database} from './utils/firebase.js';
import Register from './components/register.jsx';
import Login from './components/login.jsx';
import AuthHOC from './utils/AuthHOC.jsx';
import LogOut from './components/logOut.jsx';
import AuthProviderCompo, { AuthContext } from './utils/AuthContext.jsx';
import StorageCompo from './utils/storage.jsx';

const auth = getAuth(app);




function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>} />
     <Route path="/get" element={<AuthHOC><Get/></AuthHOC>} />
     <Route path='/register' element={<Register/>}/>
     <Route path='/login' element={<Login/>}/>
     <Route path='/signOut' element={<LogOut/>}/>
     <Route path='/upload' element={<StorageCompo/>}/>
       {/*<Route path='/user/:id' element={<User/>}/>*/}
    </Routes>
    </>
  )
}

export default App;
