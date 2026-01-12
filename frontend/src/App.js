import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import StudentList from './pages/StudentList';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/edit/:id" element={<EditStudent />} />
      </Routes>
    </Router>
  );
}

export default App;
