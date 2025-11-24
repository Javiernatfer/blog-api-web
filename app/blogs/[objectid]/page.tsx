import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/ui/navbar"
import { Blog } from "@/types/blog"



const BlogDetail = async (props: BlogDetailProps) => {
  const { ObjectId } = await props.params
  const url = "https://infantseed-us.backendless.app/api/data/Blog"
  return (
    <div><Navbar/>
    <div className="container mx-auto"></div>
    <Badge variant="outline" className="green border rounded-2xl">Category</Badge>
    <h1 className="text-4xl font-bold"> Title</h1>
    <p> 11 Dec 2025</p>
    <div className="relative w-full h-[200px]"> </div>
    </div>
  )
}

export default BlogDetail