import './App.css';

function App() {
  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const username = formData.get("username");
  const password = formData.get("password");

  console.log("Username:", username);
  console.log("Password:", password);

  const response = await fetch("http://localhost:3000/login", {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, password })
  });

  const data = await response.json();
  console.log("Backend Response:", data);

  console.log("Form submitted");
};


  return (
    <div className="content">
      <div className="box">
        <form onSubmit={handleSubmit}>
          <h1>Login</h1>

          <label htmlFor="username">Username</label><br /><br />
          <input type="text" id="username" name="username" placeholder="Enter Username" /><br /><br />

          <label htmlFor="password">Password</label><br /><br />
          <input type="password" id="password" name="password" placeholder="Enter Password" /><br /><br />

          <button id="submit" type="submit">Submit</button>
          <p>Don't have an account?</p>
          <a href="#">Sign Up</a>
        </form>
      </div>
    </div>
  );
}

export default App;
