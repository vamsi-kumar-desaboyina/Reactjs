// import React from 'react'

// const App = () => {
//   return (
//     <>
//     <div>vamsi kumar</div>
//     <div>vamsi kumar</div>
//     </>
    
//   )
// }

// export default App

import React from 'react'


function App(props) {
 // ✔ A function can have multiple return statements
  if (props.isLoggedIn) {
    // ✔ React component is replaced by its returned JSX
    return (
      // ✔ Single root JSX element (div)
      <div>
        <h1>Welcome, Vamsi!</h1>
        <p>You are logged in.</p>
      </div>
    );
  }

  // ✔ Another return statement
  return (
    <>
      <h1>Please Login</h1>
      <p>You are not logged in.</p>
    </>
  );

  // ❌ Unreachable code (never executes)
  // console.log("This will not run");
}

export default App

// ✔ A React component is replaced by its returned JSX
// ✔ React components return JSX, not HTML
// ✔ Code after return is unreachable
// ✔ A component must return a single root JSX element
// ✔ A function can have multiple return statements 