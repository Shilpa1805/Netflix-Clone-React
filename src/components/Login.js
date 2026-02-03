const Login = () => {
  return (
    <div className="login">
      <div className="holder">
        <h1 className="text-white">Sign In</h1>
        <br />
        <form>
          <input 
            className="form-control" 
            type="email" 
            placeholder="Email" 
          />
          <input 
            className="form-control" 
            type="password" 
            placeholder="Password" 
          />
          <button className="btn btn-danger btn-block">Sign In</button>
          <br />
          <div className="form-check">
            <input 
              className="form-check-input" 
              type="checkbox" 
              value="" 
              id="flexCheckDefault" 
            />
            <label 
              className="form-check-label text-white" 
              htmlFor="flexCheckDefault"
            >
              Remember Me
            </label>
          </div>
        </form>
        <br />
        <br />
        <div className="login-form-other">
          <div className="login-signup-now">
            New to Netflix? &nbsp;
            <a className="" target="_self" href="/">
              Sign up now
            </a>
            .
          </div>
        </div>
      </div>
      <div className="shadow"></div>
      <img 
        className="concord-img vlv-creative" 
        src="https://assets.nflxext.com/ffe/siteui/vlv3/79fe83d4-7ef6-4181-9439-46db72599559/web/IN-en-20221017-popsignuptwoweeks-perspective_alpha_website_large.jpg" 
        alt="" 
      />
    </div>
    );

};

export default Login;