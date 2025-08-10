import './App.css';
import Dashboard from './component/dashboard/Dashboard';
import Login from './component/login/Login';
import Register from './component/register/Register';
import Player from './component/Player/Player';
import Tournament from './component/Tournament/Tournament';
import Results from './component/results/Results';
import RegisterTournament from './component/Tournament/RegisterTournament';
import Registration from './component/registration/Registration'
import Profile from './component/profil/profile';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/register',
    element: <Register />
  },
  {
    path: '/dashboard',
    element: <Dashboard />,
    children: [ 
      {
        path: 'tournament',
        element: <Tournament />,

      },
      {
        path: 'player',
        element: <Player /> 
      },
      {
        path: 'results',
        element: <Results /> 
      },
      {
        path: 'registration',
        element: <Registration /> 
      },
      {
        path: 'profile',
        element: <Profile /> 
      },

      {
        index: true,
        element: <Navigate to="tournament" replace /> // Redirection par défaut
      }

    ]
  },
  {
    path: '*',
    element: <div><h1>404 - Page non trouvée</h1></div>
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
