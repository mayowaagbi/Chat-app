import {useState,useRef} from "react"
export default function ChatBubble({text}){
  return(
<div className="flex  flex-col w-full max-w-[320px] leading-1.5 p-4 m-2 border-gray-200 bg-gray-100 rounded-l-lg dark:bg-gray-700 shadow-xl">
  <div className="flex items-center space-x-2 rtl:space-x-reverse">
    <span className="text-sm font-semibold text-gray-900 dark:text-white">
      users
    </span>
    <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
      {/*date*/}
    </span>
  </div>
  <p className="text-sm font-normal py-2.5 text-left text-gray-900 dark:text-white">
    {text}
  </p>


</div>
)}
