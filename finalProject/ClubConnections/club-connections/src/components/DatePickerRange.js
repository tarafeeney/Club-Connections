import React from "react";
import DatePicker from "react-datepicker";
//import "react-datepicker/dist/react-datepicker.css";
import { BiCalendar } from "react-icons/bi";

function DatePickerRange({ startDate, endDate, setStartDate, setEndDate }) {
  const handleChangeStart = (date) => {
    setStartDate(date);
    if (date > endDate) {
      setEndDate(date);
    }
  };

  const handleChangeEnd = (date) => {
    setEndDate(date);
  };

  const CustomInput = React.forwardRef(({ value, onClick }, ref) => (
    <button onClick={onClick} ref={ref} className="date-picker-button">
      {value || 'Select date'}
      <BiCalendar />
    </button>
  ));

  return (
    <div>
      <p>Select start date and time:</p>
      <DatePicker className="bg-red-200"
        selected={startDate}
        onChange={handleChangeStart}
        customInput={<CustomInput />}
        showTimeSelect
        dateFormat="MMMM d, yyyy h:mm aa"
        popperPlacement="auto-start"
        // Add the rest of your popperModifiers here
      />
      <p>Select end date and time:</p>
      <DatePicker className="bg-red-200"
        selected={endDate}
        onChange={handleChangeEnd}
        customInput={<CustomInput />}
        showTimeSelect
        dateFormat="MMMM d, yyyy h:mm aa"
        minDate={startDate} // Prevents selecting an end date before the start date
        popperPlacement="auto-start"
        // Add the rest of your popperModifiers here
      />
    </div>
  );
}

export default DatePickerRange;
