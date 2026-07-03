import { Route, Routes } from "react-router"
import Home from "./page/home"
import NoteDetail from "./page/detail"
import CreateNote from "./page/create"

const App = () => {
  return (
   <div  >
   <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/create-note" element={<CreateNote/>}/>
    <Route path="/note/:id" element={<NoteDetail/>}/>

   </Routes>
   </div>
  )
}

export default App