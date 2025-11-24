import {Button} from "@/components/ui/button"

const Navbar = () => {
  return (
    <div className="border-b-2 border-black">
    <div className="container mx-auto flex justify-between items-center p=4">
        <p>logo</p>
    <Button variant="outline">Button</Button>
    </div>
    </div>
  )
}

export default Navbar