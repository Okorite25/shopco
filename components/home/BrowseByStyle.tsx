import React from 'react'

export default function BrowseByStyle() {
  return (
    <div className="bg-gray-100 py-8 mx-[4%] sm:mx-[8%] md:mx-[15%] rounded-[20px]">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
        BROWSE BY DRESS STYLE
      </h2>
      <div className="px-4 sm:px-8">

        {/* Row 1 */}
        <div className="flex flex-col sm:flex-row gap-4 w-full mt-4 sm:mt-8">
          <div className="bg-[url(/images/Casual.png)] bg-cover bg-center h-48 sm:h-40 rounded-[20px] w-full sm:min-w-[28%] sm:w-[28%]">
            <h3 className="text-xl font-semibold text-gray-800 mt-4 text-left ml-4">Casual</h3>
          </div>
          <div className="bg-[url(/images/Formal.png)] bg-cover bg-center h-48 sm:h-40 rounded-[20px] w-full sm:w-[68%]">
            <h3 className="text-xl font-semibold text-gray-800 mt-4 text-left ml-4">Formal</h3>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col sm:flex-row gap-4 w-full pt-4 sm:pt-3">
          <div className="bg-[url(/images/Party.png)] bg-cover bg-center h-48 sm:h-40 rounded-[20px] w-full sm:min-w-[68%] sm:w-[68%]">
            <h3 className="text-xl font-semibold text-gray-800 mt-4 text-left ml-4">Party</h3>
          </div>
          <div className="bg-[url(/images/Gym.png)] bg-cover bg-center h-48 sm:h-40 rounded-[20px] w-full sm:w-[28%]">
            <h3 className="text-xl font-semibold text-gray-800 mt-4 text-left ml-4">Gym</h3>
          </div>
        </div>

      </div>
    </div>
  )
}