import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './navbar';
import Hero from './hero';
import SignIn from './signin';
import SignUp from './signup';
import AddWrestler from './add_wrestler';
import AllWrestler from './all_wrestler';
import WrestlerDetail from './wrestler-detail';
import Events from './events';
import EventDetail from './event-detail';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-800">
        <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/add-wrestler" element={
            <ProtectedRoute>
              <AddWrestler />
            </ProtectedRoute>
          } />
          <Route path="/wrestlers" element={<AllWrestler />} />
          <Route path="/all-wrestlers" element={<AllWrestler />} />
          <Route path="/wrestler/:id" element={<WrestlerDetail />} />
          <Route path="/events" element={<Events />} />
          <Route path="/event/:id" element={<EventDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App
