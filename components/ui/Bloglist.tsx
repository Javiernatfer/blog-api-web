"use client";

import { axiosInstance } from "@/lib/axios";
import { Blog } from "@/types/blog";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

const Bloglist = () => {
  const { data: blogs, isPending } = useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const blogs = await axiosInstance.get<Blog[]>("/api/data/Blogs");
      return blogs.data;
    },
  });

  return (
    <div className="container mx-auto px-4 mt-20">
      <div className="grid grid-cols-3 gap-8">
        {isPending && (
          <div className="col-span-3 text-center h-[200px]">
            <p>Loading...</p>
          </div>
        )}

        {blogs?.map((blog) => {
          return (
            <Link key={blog.objectId} href={`/blogs/${blog.objectId}`}>
            <div
              key={blog.objectId}
              className="border border-black p-8 rounded-lg"
            >
              <div className="relative w-full h-[180px]">
                <Image
                  className="rounded-lg object-cover"
                  src={blog.thumbnail}
                  alt="thumbnail"
                  fill
                />
              </div>
              <p className="text-lg font-bold">{blog.title}</p>
              <p className="line-clamp-4">{blog.description}</p>
            </div>
            <p></p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Bloglist;