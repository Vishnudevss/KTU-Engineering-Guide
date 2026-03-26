import { createBrowserRouter, createRoutesFromElements, RouterProvider,Route } from "react-router-dom"
import Rootlayout from "./layout/Rootlayout"
import Home from "./pages/Home"
import Branches, { loadBranch } from "./pages/Branches"
import Colleges, { collegeLoader } from "./pages/Colleges"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import CollegeLayout from "./layout/CollegeLayout"
import Collegeid, { collegeidLoader } from "./pages/Collegeid"
import Brancheslayout from "./layout/Brancheslayout"
import Branchid, { branchIdLoader } from "./pages/Branchid"
import Developer from "./pages/Developer"

function App() {


  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Rootlayout/>}>
        <Route index element={<Home/>} />
        <Route path="branches" element={<Brancheslayout/>}  >
           <Route index element={<Branches/>} loader={loadBranch}/>
           <Route path=":id" element={<Branchid/>} loader={branchIdLoader}/>
        </Route>

        <Route path="colleges" element={<CollegeLayout/>} >
          <Route index element={<Colleges/>} loader={collegeLoader}/>
          <Route path=":id" element={<Collegeid/>} loader={collegeidLoader}/>
        </Route>

        <Route path="about" element={<About/>} />
        <Route path="contact" element={<Contact/>} />
        <Route path="login" element={<Login/>} />
        <Route path="signup" element={<Signup/>} />
        <Route path="developer" element={<Developer/>} />
      </Route>
    )
  )

  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
