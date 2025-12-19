import React from "react";
import EventCalander from "@/app/components/EventCalander";
import "react-calendar/dist/Calendar.css";
import Announcement from "@/app/components/Announcement";
import BigCalander from "@/app/components/BigCalander";
const StudentPage = () => {
  return (
    <div className="p-4 flex gap-4 flex-col xl:flex-row">
      {/* left */}
      <div className="w-full xl:w-2/3">
        <div className="bg-white h-full p-4 rounded-md">
          <BigCalander />
        </div>
      </div>
      {/* Right */}
      <div className="w-full xl:w-1/3 p-4 flex flex-col gap-8 ">
        <EventCalander />
        <Announcement />
      </div>
    </div>
  );
};

export default StudentPage;
