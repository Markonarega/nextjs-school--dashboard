"use client";

import Image from "next/image";

import { useState } from "react";
import Calendar from "react-calendar";

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

function MyApp() {
  const [value, onChange] = useState<Value>(new Date());
  const event = [
    {
      id: 1,
      title: "Lorem ipsum dolor",
      time: "12:00 PM-2:00 PM",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
    },
    {
      id: 2,
      title: "Lorem ipsum dolor",
      time: "4:00 PM-2:00 PM",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
    },
    {
      id: 3,
      title: "Lorem ipsum dolor",
      time: "7:00 PM-2:00 PM",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
    },
  ];
  return (
    <div>
      <Calendar onChange={onChange} value={value} />
      <div className="flex flex-col">
        <div className="flex justify-between items-center">
          <h1 className="text-lg font-semibold my-4">Events</h1>
          <Image src="/moreDark.png" alt="icon" width={20} height={20} />
        </div>
        {event.map((event) => (
          <div
            className="p-5 rounded-md border-gray-100 border-t-4 odd:border-t-lamaSky even:border-t-lamaPurple"
            key={event.id}
          >
            <div className="flex justify-between items-center">
              <h1 className="font-semibold text-gray-600"> {event.title}</h1>
              <span className="text-xs text-gray-300"> {event.time}</span>
            </div>
            <div className="flex justify-between items-center">
              <p className="mt-2 text-gray-400 text-sm ">
                {" "}
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyApp;
