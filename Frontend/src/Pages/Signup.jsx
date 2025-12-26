const Signup =  () => {
    return (
        <>
        <form>
            <Link to="/Home.jsx">skip</Link>
            <label>name</label>
            <input type="text"></input>
            <label>email : </label>
            <input type="text"></input>
            <label>password : </label>
            <input type="text"></input>
            <label>confirm password : </label>
            <input type="text"></input>
            <button type="submit">Sign In </button>
            <Link to="/Signin">Already have a account ? Sign In</Link>
        </form>
        </>
    )
} 

export default Signup;