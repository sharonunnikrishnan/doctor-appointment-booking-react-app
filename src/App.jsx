import {
  BrowserRouter,
  Routes,
  Route
}
  from 'react-router-dom';

import Login
  from './pages/Login';

import Doctors
  from './pages/Doctors';

import ProtectedRoute
  from './components/ProtectedRoute';

import BookAppointment
  from './pages/BookAppointment';

import Appointments
  from './pages/Appointments';

function App() {
  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Login />
          }
        />

        <Route
          path="/doctors"
          element={
            <ProtectedRoute>
              <Doctors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/book-appointment"
          element={
            <ProtectedRoute>
              <BookAppointment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;