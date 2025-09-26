import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProfileSelector from './components/ProfileSelector.jsx';
import Dashboard from './components/Dashboard.jsx';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<ProfileSelector />} />
          <Route path="/dashboard/:profile" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;