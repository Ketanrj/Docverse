import { createBrowserRouter, RouterProvider } from "react-router";
import Loginpage from "./pages/Loginpage.tsx";
import Signuppage from "./pages/Signuppage.tsx";
import Layout from "./components/Layout.tsx";
import PersistLogin from "./components/PersistLogin.tsx";
import Authprovider from "./context/Authprovider.tsx";
import RequireAuth from "./components/RequireAuth.tsx";
import Profile from "./components/Profile.tsx";
import Homepage from "./pages/Homepage.tsx";
import GettingStarted from "./components/GettingStarted.tsx";
import Editor from "./components/Editor/Editor.tsx";
import WorkSpace from "./pages/WorkSpace.tsx";

// define routes here itself
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        // element: <PersistLogin/>,
        children: [
          {        
            // element: <RequireAuth />,
            children: [
              {element: <Homepage />, 
                children: [
                  {path: '', index: true, element: <GettingStarted/>},
                  {path: 'profile', element: <Profile/>},
                  {path: 'workspace', element: <WorkSpace/>},
                  {path: 'editor', element: <Editor/>},
                ]
              }
            ]
          }
        ]
      },
      { path: "login", element: <Loginpage /> },
      { path: "register", element: <Signuppage /> },
    ],
  },
]);

function App() {
  return (
    <Authprovider>
      <RouterProvider router={router} />
    </Authprovider>
  );
}


export default App;
