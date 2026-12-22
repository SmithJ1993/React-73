import Header from "./componets/Header"
import Footer from "./componets/Footer"
import Planner from "./componets/Planner"



export default function App(){
  const course="FSDI 107"
  return (
    <div>
      <Header/>
      <Planner/>
      <Footer/>
    </div>
  )
}