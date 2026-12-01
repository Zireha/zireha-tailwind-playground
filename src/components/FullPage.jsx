export default function FullPage() {
  return (
    <div className="w-full bg-sky-700 min-h-screen flex flex-row justify-center items-center space-x-4">

      <div className="group flex flex-col items-center relative">
        <div className="p-14 bg-white opacity-50 rounded-full group-hover:mb-4 group-hover:opacity-100 group-hover:bg-sky-300 transition-all duration-350 ease-in-out"></div>

        <p className="absolute top-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-350">
          This is a text
        </p>
      </div>

      <div className="group flex flex-col items-center relative">
        <div className="p-14 bg-white opacity-50 rounded-full group-hover:mb-4 hover:opacity-100 hover:bg-sky-300 transition-all duration-350 ease-in-out"></div>
        <p className="absolute top-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-350">This is a text #2</p>
      </div>

      <div className="p-14 bg-white opacity-50 rounded-full hover:mb-4 hover:opacity-100 hover:bg-sky-300 transition-all duration-200 ease-in-out"></div>
    </div>
  );
}
