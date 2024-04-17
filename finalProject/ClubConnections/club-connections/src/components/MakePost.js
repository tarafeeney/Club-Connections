import React, { forwardRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { BiCalendar } from "react-icons/bi";

// Custom input field to be used with the DatePicker
const CustomInputField = forwardRef(
  ({ value, onClick, disabled, label }, ref) => (
    <button className="w-full p-3 border border-gray-300 bg-white rounded-lg text-left" onClick={onClick} ref={ref} disabled={disabled}>
      <div className="flex justify-between items-center">
        <span>{value || label}</span>
        <BiCalendar />
      </div>
    </button>
  )
);

function DatePicker1({ onChange, initialDate }) {
  const [startDate, setStartDate] = useState(initialDate || new Date());

  const handleChange = (date) => {
    setStartDate(date);
    if (onChange) {
      onChange(date);
    }
  };

  return (
    <DatePicker
      selected={startDate}
      onChange={handleChange}
      customInput={<CustomInputField label="Select Date" />}
      showTimeSelect
      dateFormat="MMMM d, yyyy h:mm aa"
    />
  );
}

// Parent component or another component where you want to use DatePicker1
function MakePost() {
  const [currentDate, setCurrentDate] = useState("");

  const handleDateChange = (date) => {
    setCurrentDate(date.toString());
  };

  return (
    <div>
      <h1>Selected Date and Time</h1>
      <p>{currentDate}</p>
      <DatePicker1 onChange={handleDateChange} />
    </div>
  );
}

export default MakePost;
