import Navbar from "@/components/ui/navbar"
import Jumbotron from "@/components/ui/Jumbotron"
import Bloglist from "@/components/ui/Bloglist"


const Home = () => {
  return (
    <div>
        <Navbar/>
        <Jumbotron/>
        <Bloglist/>
        <h1>Home</h1>
       
    </div>
  )
}

export default Home