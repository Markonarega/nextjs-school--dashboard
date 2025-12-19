import AttendanceChart from "@/app/components/AttendanceChart";
import CountChart from "@/app/components/CountChart";
import FinanceChart from "@/app/components/FinanceChart";
import UserCard from "@/app/components/UserCard";
import React from "react";
import EventCalander from "@/app/components/EventCalander";
import "react-calendar/dist/Calendar.css";
import Announcement from "@/app/components/Announcement";
const Adminpage = () => {
  return (
    <div className="p-4 flex gap-4 flex-col md:flex-row">
      {/* left */}
      <div className="w-full lg:w-2/3 flex flex-col gap-8">
        <div className="flex gap-4 justify-between flex-wrap">
          <UserCard type="student" />
          <UserCard type="parent" />
          <UserCard type="teacher" />
          <UserCard type="admin" />
        </div>
        {/* Middle Chart */}
        <div className=" flex gap-4 flex-col lg:flex-row">
          {/* Count cHART  */}

          <div className="w-full lg:w-1/3 h-[450px]">
            <CountChart />
          </div>
          {/* Attendance Chart */}

          <div className=" w-full lg:w-2/3 h-[450px]">
            <AttendanceChart />
          </div>
        </div>
        {/* Bottom chart  */}
        <div className="w-full h-[500px]">
          <FinanceChart />
        </div>
      </div>
      {/* Right */}
      <div className="w-full lg:w-1/3 p-4 flex flex-col gap-8 rounded-md">
        <EventCalander />
        <Announcement />
      </div>
    </div>
  );
};

export default Adminpage;
