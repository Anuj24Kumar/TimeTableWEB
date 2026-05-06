import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import SchedulerForm from './pages/SchedulerForm';
import GeneratedTimetable from './pages/GeneratedTimetable';
import SavedTimetables from './pages/SavedTimetables';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/scheduler" element={<SchedulerForm />} />
          <Route path="/generated" element={<GeneratedTimetable />} />
          <Route path="/saved" element={<SavedTimetables />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
