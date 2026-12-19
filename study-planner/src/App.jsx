import Header from "./componets/Header"
import Footer from "./componets/Footer"
import StudyCard from "./componets/StudyCard"


export default function App(){
  const course="FSDI 107"
  return (
    <div>
      <Header/>
      <StudyCard/>
      <StudyCard/>
      <StudyCard/>
      <Footer/>
    </div>
  )
}