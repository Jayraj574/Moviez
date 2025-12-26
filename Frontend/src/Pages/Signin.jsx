import { Link } from "react-router-dom";

const Signin = () => {
  return (
    <>
      <div>
        <form>
          {/*<Link to="/Home.jsx">skip</Link>*/}
          <div>
            <label>email : </label>
            <input type="text"></input>
          </div>
          <div>
            <label>password : </label>
            <input type="text"></input>
          </div>
          <button type="submit">Sign In </button>
          {/*<Link to="/Signup.jsx">Don,t have a account , Signup</Link>*/}
        </form>
      </div>
    </>
  );
};

export default Signin;
