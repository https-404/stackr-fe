import { BrowserRouter, Routes, Route } from 'react-router'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<div>Home</div>} />
          <Route path='/about' element={<div>About</div>} />
          <Route path='/contact' element={<div>Contact</div>} />
          <Route path='*' element={<div>404</div>} />
          <Route path='/login' element={<div>Login</div>} />
          <Route path='/register' element={<div>Register</div>} />
          <Route path='/forgot-password' element={<div>Forgot Password</div>} />
          <Route path='/reset-password' element={<div>Reset Password</div>} />
          <Route path='/verify-email' element={<div>Verify Email</div>} />
          <Route path='/verify-email-success' element={<div>Verify Email Success</div>} />
          <Route path='/verify-email-failed' element={<div>Verify Email Failed</div>} />
          <Route path='/verify-email-expired' element={<div>Verify Email Expired</div>} />
          <Route path='/dashboard' element={<div>Dashboard</div>} />
          <Route path='/profile' element={<div>Profile</div>} />
          <Route path='/settings' element={<div>Settings</div>} />
          <Route path='/logout' element={<div>Logout</div>} />
          <Route path='/logout-success' element={<div>Logout Success</div>} />
          <Route path='/logout-failed' element={<div>Logout Failed</div>} />
          <Route path='/logout-expired' element={<div>Logout Expired</div>} />
          <Route path='/logout-cancelled' element={<div>Logout Cancelled</div>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
