import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-pink-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/alishba.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Small steps lead to big success.Be patient,good things take time.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-yellow-500 dark:text-sky-400">
                       Alishba Fatima
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/alishba5.jpg" alt="" width="384" height="512"/>
                  A Teacher From Bhownwa
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page