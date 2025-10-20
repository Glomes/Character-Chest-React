import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/homePage"
import SheetPage from "./pages/SheetsPage"
function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage/>}/>

    <Route path="/list" element={<SheetPage/>}/>
    </Routes>
   
  )
}

export default App
