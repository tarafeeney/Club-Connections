import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { BiCalendar } from "react-icons/bi";

function DatePicker1(props) {
  const [startDate, setStartDate] = useState(new Date());

  return (
    <div>
      <p>Select date and time</p>
      <DatePicker
        selected={startDate}
        onChange={date => setStartDate(date)}
        customInput={<BiCalendarIcon />}
        popperPlacement="auto-start"  // Automatically positions the DatePicker within the viewport
        popperModifiers={[
          {
            name: 'offset',
            options: {
              offset: [0, 8],  // Adjusts the offset of the DatePicker popup relative to the input
            },
          },
          {
            name: 'preventOverflow',
            options: {
              altAxis: true,
              boundary: document.body,
              rootBoundary: 'viewport',  // Ensures the popup stays within the bounds of the viewport
              padding: 4  // Adds padding from the edge of the viewport
            },
          },
          {
            name: 'flip',
            options: {
              fallbackPlacements: ['top', 'bottom', 'right', 'left'] // Allows it to flip to the opposite side if necessary
            }
          }
        ]}
        dateFormat="MMMM d, yyyy h:mm aa"
        showTimeSelect
      />
    </div>
  );
}

const BiCalendarIcon = React.forwardRef(({ value, onClick }, ref) => (
  <button onClick={onClick} ref={ref} className="date-picker-button">
    {value || 'Select date'}
    <BiCalendar />
  </button>
));

export default DatePicker1;
