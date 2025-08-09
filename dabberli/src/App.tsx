import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'

const Home = lazy(() => import('./pages/Home'))
const Login = lazy(() => import('./pages/auth/Login'))
const Signup = lazy(() => import('./pages/auth/Signup'))
const Marketplace = lazy(() => import('./pages/Marketplace'))
const RequestDetails = lazy(() => import('./pages/RequestDetails'))
const CreateRequest = lazy(() => import('./pages/CreateRequest'))
const Profile = lazy(() => import('./pages/Profile'))
const Verification = lazy(() => import('./pages/Verification'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const Messages = lazy(() => import('./pages/Messages'))
const Notifications = lazy(() => import('./pages/Notifications'))
const NotFound = lazy(() => import('./pages/misc/NotFound'))
const Help = lazy(() => import('./pages/misc/Help'))
const About = lazy(() => import('./pages/misc/About'))
const Contact = lazy(() => import('./pages/misc/Contact'))
const Privacy = lazy(() => import('./pages/misc/Privacy'))
const Terms = lazy(() => import('./pages/misc/Terms'))
const FAQ = lazy(() => import('./pages/misc/FAQ'))

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Suspense fallback={<div className="p-6 text-center">جارِ التحميل...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/requests/:id" element={<RequestDetails />} />
              <Route path="/create-request" element={<CreateRequest />} />
              <Route path="/profile/:id" element={<Profile />} />
              <Route path="/verification" element={<Verification />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/help" element={<Help />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
