import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import UploadResume from './pages/UploadResume';
import Dashboard from './pages/Dashboard';
import Matches from './pages/Matches';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import Applications from './pages/Applications';
import History from './pages/History';
import AdminDashboard from './pages/admin/AdminDashboard';
import CreateJob from './pages/admin/CreateJob';
import ManageJobs from './pages/admin/ManageJobs';
import Applicants from './pages/admin/Applicants';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <Signup /> },
      { 
        path: 'upload', 
        element: <ProtectedRoute><UploadResume /></ProtectedRoute> 
      },
      { 
        path: 'dashboard', 
        element: <ProtectedRoute><Dashboard /></ProtectedRoute> 
      },
      { 
        path: 'matches', 
        element: <ProtectedRoute><Matches /></ProtectedRoute> 
      },
      { path: 'jobs', element: <Jobs /> },
      { path: 'jobs/:id', element: <JobDetails /> },
      { 
        path: 'applications', 
        element: <ProtectedRoute><Applications /></ProtectedRoute> 
      },
      { 
        path: 'history', 
        element: <ProtectedRoute><History /></ProtectedRoute> 
      },
      // Admin routes
      { 
        path: 'admin', 
        element: <AdminRoute><AdminDashboard /></AdminRoute> 
      },
      { 
        path: 'admin/jobs/create', 
        element: <AdminRoute><CreateJob /></AdminRoute> 
      },
      { 
        path: 'admin/jobs', 
        element: <AdminRoute><ManageJobs /></AdminRoute> 
      },
      { 
        path: 'admin/applicants', 
        element: <AdminRoute><Applicants /></AdminRoute> 
      },
    ],
  },
]);

export default router;
