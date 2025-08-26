import React from 'react'
import Link from 'next/link'
const page = () => {
  return (
    
    <div>
      
        {/* Header / Navbar */}
      <nav className="bg-black text-white px-10 py-4 flex gap-10 justify-center text-lg font-semibold">
      <Link href="/">Home</Link>
      <Link href="/">About</Link>
      <Link href="/">Contact</Link>
    
    </nav>
    <div>
      <figure className="md:flex bg-fuchsia-100 rounded-x p-8 md:p-5 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-100 md:h-100 md:rounded-full rounded-full mx-auto" src="/w.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium text-black pt-15">
        “Agentic AI represents the next generation of artificial intelligence,
         designed to act with autonomy, adaptability, and intelligence. It enables systems to make decisions, 
         learn from environments, and execute tasks without constant human input.
          This technology is shaping the future of industries by combining automation with true problem-solving abilities..”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-black dark:text-sky-400 text-center">
        Abdul Basit
      </div>
      <div className="text-black dark:text-slate-500 text-center pt-2">
        Staff Engineer, Shahbaz
      </div>
    </figcaption>
  </div>
</figure>

<div>
  <figure className="md:flex bg-purple-950 rounded-x p-8 md:p-5 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-100 md:h-100 md:rounded-full rounded-full mx-auto" src="/ww.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium text-white pt-15">
        “We design intelligent AI solutions tailored to your business needs.
         From custom GPT models to agentic AI systems, we empower organizations to automate processes,
         improve efficiency, and deliver smarter customer experiences..”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-white dark:text-sky-400 text-center">
        shahbaz khan
      </div>
      <div className="text-red-100 dark:text-slate-500 text-center pt-2">
        Staff Engineer, umar
      </div>
    </figcaption>
  </div>
</figure>


<div>
  <figure className="md:flex bg-zinc-950 rounded-x p-8 md:p-5 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-100 md:h-100 md:rounded-full rounded-full mx-auto" src="/wwz.jpeg" alt="" width="" height=""/>
  <div className="pt-10 md:p-10 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium text-white pt-15">
        “the future of intelligent automation. We specialize in building AI agents, 
        advanced chatbots, and custom GPT-powered tools that help businesses stay ahead in a
         fast-changing digital world..”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-white dark:text-sky-400 text-center">
        Zain Ashraf
      </div>
      <div className="text-white dark:text-slate-500 text-center pt-2">
        Staff Engineer, Umair Aslam
      </div>
    </figcaption>
  </div>
</figure>

</div>
</div>
</div>
</div>
  )
}

export default page
