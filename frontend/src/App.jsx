import {BrowserRouter,Routes,Route} from "react-router-dom"
import {lazy,Suspense} from "react"

import Navbar from "./components/Navbar"

const NotesPage = lazy(()=>import("./features/notes/NotesPage"))
const ArchivePage = lazy(()=>import("./features/archive/ArchivePage"))
const Dashboard = lazy(()=>import("./features/dashboard/Dashboard"))
const HealthPage = lazy(()=>import("./pages/HealthPage"))
const InspirationPage = lazy(() => import("./pages/inspiration"));
function App(){

return(

<BrowserRouter>

<Navbar/>

<Suspense fallback={<p>Loading...</p>}>

<Routes>

<Route path="/" element={<Dashboard/>}/>
<Route path="/notes" element={<NotesPage/>}/>
<Route path="/archive" element={<ArchivePage/>}/>
<Route path="/health" element={<HealthPage/>}/>
<Route path="/inspiration" element={<InspirationPage />} />
</Routes>

</Suspense>

</BrowserRouter>

)

}

export default App