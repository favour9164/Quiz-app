import { Link, Links, useNavigate } from "react-router-dom";
import Navbar from "../../component/navbar";
import { useReducer } from "react";

const initialState = {
  fullname: "",
  email: "",
  password: "",
  confirmPassword: "",
  errors: {},
};

function reducer(state, action) {
  switch (action.type) {
    case "Detail":
      return {
        ...state,
        [action.field]: action.value,
        errors: { ...state.errors, [action.field]: "" },
      };

    case "SET_ERRORS":
      return { ...state, errors: action.errors };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

function Createnewaccount() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate()

  // handle typing
  const handleChange = (e) => {
    dispatch({
      type: "Detail",
      field: e.target.name,
      value: e.target.value,
    });
  };

  // check errors
  const validateForm = () => {
    const errors = {};

    if (!state.fullname.trim()) {
      errors.fullname = "Please enter your full name";
    }

    if (!state.email.trim()) {
      errors.email = "Please enter your email";
    } else if (!/\S+@\S+\.\S+/.test(state.email)) {
      errors.email = "Enter a valid email";
    }

    if (!state.password.trim()) {
      errors.password = "Enter a password";
    } else if (state.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    if (state.confirmPassword !== state.password) {
      errors.confirmPassword = "Passwords do not match";
    }

    return errors;
  };

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      dispatch({ type: "SET_ERRORS", errors });
      return;
    }

    alert("Signup successful!");

    console.log("Form submitted:", state);
    setTimeout(()=>{
      navigate("/homepage")
    },2000)
     
    dispatch({ type: "RESET" });
  };

  // check if all fields are filled
  const isFormComplete =
    state.fullname && state.email && state.password && state.confirmPassword;

  return (
    <>
      <div className="bg-[#FCE4EC] min-h-screen">
        <Navbar />

        <div className="w-[420px] bg-white rounded shadow-xl ml-[150px] mt-4 p-4">
          <div className="flex gap-20 m-4 text-2xl">
            <Link to="/appquiz">
              <img src="/arrow.png" alt="" />
            </Link>
            <h1>Create Account</h1>
          </div>

          <h4 className="m-1">
            Join IQ BattleGround and start creating amazing quizzes
          </h4>

          <form onSubmit={handleSubmit}>
            {/* FULL NAME */}
            <div className="flex gap-1 m-4">
              <img style={{ width: "25px" }} src="/person.png" alt="" />
              <label>Full Name</label>
            </div>
            <input
              type="text"
              name="fullname"
              value={state.fullname}
              onChange={handleChange}
              placeholder="Enter your fullname"
              style={{
                padding: "5px",
                width: "90%",
                border: "2px solid #FCE4EC",
                borderRadius: "10px",
                outline: "none",
                marginLeft: "20px",
              }}
            />
            {state.errors.fullname && (
              <small style={{ color: "red" }}>{state.errors.fullname}</small>
            )}

            {/* EMAIL */}
            <div className="flex gap-1 m-4">
              <img src="/email.png" alt="" />
              <label>Email</label>
            </div>
            <input
              type="email"
              name="email"
              value={state.email}
              onChange={handleChange}
              placeholder="Enter your email"
              style={{
                padding: "5px",
                width: "90%",
                border: "2px solid #FCE4EC",
                borderRadius: "10px",
                outline: "none",
                marginLeft: "20px",
              }}
            />
            {state.errors.email && (
              <small style={{ color: "red" }}>{state.errors.email}</small>
            )}

            {/* PASSWORD */}
            <div className="flex gap-1 m-4">
              <img className="w-6" src="/password.png" alt="" />
              <label>Password</label>
            </div>
            <input
              type="password"
              name="password"
              value={state.password}
              onChange={handleChange}
              placeholder="Enter your password"
              style={{
                padding: "5px",
                width: "90%",
                border: "2px solid #FCE4EC",
                borderRadius: "10px",
                outline: "none",
                marginLeft: "20px",
              }}
            />
            {state.errors.password && (
              <small style={{ color: "red" }}>{state.errors.password}</small>
            )}

            {/* CONFIRM PASSWORD */}
            <div className="flex gap-1 m-4">
              <img className="w-6" src="/password.png" alt="" />
              <label>Confirm Password</label>
            </div>
            <input
              type="password"
              name="confirmPassword"
              value={state.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              style={{
                padding: "5px",
                width: "90%",
                border: "2px solid #FCE4EC",
                borderRadius: "10px",
                outline: "none",
                marginLeft: "20px",
              }}
            />
            {state.errors.confirmPassword && (
              <small style={{ color: "red" }}>
                {state.errors.confirmPassword}
              </small>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              style={{
                width: "90%",
                backgroundColor: isFormComplete ? "#FCE4EC" : "#FFF4F7",
                color: "black",
                border: "none",
                borderRadius: "25px",
                padding: "10px",
                marginLeft: "20px",
                marginTop: "20px",
                cursor: isFormComplete ? "pointer" : "not-allowed",
                transition: "0.3s",
              }}
              disabled={!isFormComplete}
            >
              Create Account
            </button>
          </form>

          <p className="text-center m-3">
            By signing up, you agree to our{" "}
            <span className="text-[#FCE4EC] underline cursor-pointer">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-[#FCE4EC] underline cursor-pointer">
              Privacy Policy
            </span>
          </p>

          <div className="flex justify-center items-center gap-2">
            <hr className="w-[100px] border-gray-300" />
            <span className="text-gray-700 text-sm">
              Already have an account?
            </span>
            <hr className="w-[100px] border-gray-300" />
          </div>

          <Link to="/appquiz">
            <button className="w-[90%] border-4 border-[#FCE4EC] rounded-3xl text-[#001F3F] p-2 mt-4 ml-[20px] hover:scale-105 transition">
              Sign in instead
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Createnewaccount;
