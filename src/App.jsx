import "./App.css";
import Notes from "./apps/notes/Notes";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import AuthProvider from "./components/context/auth-context";
import Todos from "./apps/todos/Todos";
import TodosProvider from ".././src/components/context/todos-context";
import Card from "./apps/card/Card";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <TodosProvider>
        <Navbar/>
        <Routes>
          <Route path="/card" element={<Card/>}/>
          <Route path="/" element={<Home/>} />
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/about" element={<About />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/todos" element={< Todos/>}/>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
        </TodosProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;