export default function FullPage() {
  return (
    <div className="w-full bg-sky-700 min-h-screen flex flex-row justify-center items-center space-x-4">
      <div className="group flex flex-col items-center relative">
        <div className="p-14 bg-white opacity-50 rounded-full group-hover:mb-4 group-hover:opacity-100 group-hover:bg-sky-300 transition-all duration-750 ease-in-out"></div>

        <p className="absolute top-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-750">
          This is a text
        </p>
      </div>

      {/* container */}
      <div className="group/container flex flex-row items-center">
        {/* item 1*/}
        <div className="group/left w-60 h-4 rounded-full border">
          <div className=" bg-white w-0 h-full rounded-full transition-all duration-300 group-hover:w-full group-hover/left:w-full"></div>
        </div>

        {/* item 2 */}
        <div className="group flex flex-col items-center relative group/progress">
          <div className="p-14 bg-white opacity-50 rounded-full group-hover:mb-4 group-hover/progress:mb-4 hover:opacity-100 hover:bg-sky-300 transition-all duration-750 ease-in-out"></div>
          <p className="absolute top-full text-white opacity-0 group-hover:opacity-100 group-hover/progress:opacity-100 transition-opacity duration-750">
            This is a text #2
          </p>
        </div>

        {/* item 3*/}
        <div className="group/right w-60 h-4 rounded-full border flex flex-row-reverse">
          <div className=" bg-white w-0 h-full rounded-full transition-all rotate-180 group-hover:w-full group-hover/progress:w-full"></div>
        </div>
      </div>

      <div className="group flex flex-col items-center relative">
        <div className="p-14 bg-white opacity-50 rounded-full hover:mb-4 hover:opacity-100 hover:bg-sky-300 transition-all duration-200 ease-in-out"></div>
        <p className="absolute top-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-750">
          This is a text #3
        </p>
      </div>
    </div>
  );
}
