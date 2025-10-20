import './App.css'
import { GoogleLogin, useGoogleLogin, type CredentialResponse } from '@react-oauth/google'



function App() {
  const login = useGoogleLogin({
  onSuccess: codeResponse => console.log(codeResponse),
  flow:"implicit"
})

  return (
    <>
      <button onClick={() => login()}>Sign in with Google 🚀</button>;
    </>
  )
}

export default App
