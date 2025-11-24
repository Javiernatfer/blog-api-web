import Navbar from "@/components/ui/navbar"
import z from "zod"
const formSchema = z.object({
    title: z.string().min(5),
    category: z.string().min(3),
    description: z.string().min(3),
    thumbnail: z.instanceof(File),
    content: z.string().min(3),
})
const Write = () => {
    const form = useForm<z.infer<typeof formSchema>>({

        resolver: zodResolvere(formSchema),
    defaultValues: {
 title:"",
 category:"",
 description:"",
 thumbnail:"",
 content:"",}})
  return (
    <div>
        <Navbar/>
        <div className="container mx-auto px-4"></div>
    </div>
  )
}

export default Write