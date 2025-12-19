import React from "react";

const Announcement = () => {
  return (
    <div className="bg-white p-4 rounded-md  ">
      <div className="flex justify-between items-center">
        <h1 className="font-semibold text-xl ">Announcement</h1>
        <span className="text-xs text-gray-400">View all</span>
      </div>
      <div className="bg-lamaSkyLight rounded-md mt-1 p-4">
        <div className="flex  justify-between items-center">
          <h2 className="font-medium">Lorem ipsum dolor</h2>
          <span className="text-xs bg-white rounded-md px-1 py-1">
            2025-01-01
          </span>
        </div>
        <p className="text-xs text-gray-600 py-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
      <div className="bg-lamaPurple rounded-md p-4">
        <div className="flex  justify-between items-center">
          <h2 className="font-medium">Lorem ipsum dolor</h2>
          <span className="text-xs bg-white rounded-md px-1 py-1">
            2025-01-01
          </span>
        </div>
        <p className="text-xs text-gray-600 py-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
      <div className="bg-lamaYellowLight rounded-md p-4">
        <div className="flex  justify-between items-center">
          <h2 className="font-medium">Lorem ipsum dolor</h2>
          <span className="text-xs bg-white rounded-md px-1 py-1">
            2025-01-01
          </span>
        </div>
        <p className="text-xs text-gray-600 py-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
    </div>
  );
};

export default Announcement;
