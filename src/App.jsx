import Label from './components/Label'
import Input from './components/Input'
import './App.css'

export default function App() {
  return (
    <div className="container">
      <p className="subtitle">Please enter your details</p>
      <h2 className="title">Welcome back</h2>

      <form className="form">
        <div className="form-group">
          <Label htmlFor="email">Email address</Label>
          <Input type="email" id="email" placeholder="Enter your email" />
        </div>

        <div className="form-group">
          <Label htmlFor="password">Password</Label>
          <Input type="password" id="password" placeholder="Enter your password" />
        </div>

        <div className="options">
          <label>
            <input type="checkbox" /> Remember for 30 days
          </label>
          <a href="#" className="forgot">Forgot password?</a>
        </div>

        <button type="submit" className="btn-primary">Sign in</button>

        <button type="button" className="btn-google">
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            alt="Google"
            className="google-icon"
          />
          Sign in with Google
        </button>

        <p className="signup">
          Don’t have an account? <a href="#">Sign up</a>
        </p>
      </form>
    </div>
  )
}
