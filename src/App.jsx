import { Routes, Route } from 'react-router';
import { TaskList } from './pages/TaskList';
import { Login } from './pages/Login';
import { Regist } from './pages/Regist';
import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route index element={<Login />} />
        <Route path="regist" element={<Regist />} />
        <Route path="todos" element={<TaskList />} />
      </Routes>
    </>
  )
}

export default App
