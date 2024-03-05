import { Box } from "@mui/material";
import React, { useContext, useState } from "react";
import { FilterListContext } from "../../context/FiltersListContext";
import ActivityTypeSelector from "../FilterComponents/ActivityTypeSelector";
import ContactSelector from "../FilterComponents/ContactSelector";
import DateSelector from "../FilterComponents/DateSelector";
import StatusSelector from "../FilterComponents/StatusSelector";

const statuses = ["Open", "Closed"];
const activities = ["Interaction"];

function ActivityFilter() {
  const { contactList } = useContext(FilterListContext);
  const [activity, setActivity] = useState("");
  const [status, setStatus] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [sentFrom, setSentFrom] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  return (
    <Box>
      <ActivityTypeSelector
        activities={activities}
        activity={activity}
        setActivity={setActivity}
      />
      <DateSelector
        name="activityDate"
        value={selectedDate}
        onChange={handleDateChange}
      />
      <StatusSelector
        statuses={statuses}
        status={status}
        setStatus={setStatus}
      />
      <ContactSelector
        contacts={contactList}
        contact={sentFrom}
        setContact={setSentFrom}
        heading={"Sent From"}
      />
      <ContactSelector
        contacts={contactList}
        contact={sentTo}
        setContact={setSentTo}
        heading={"Sent To"}
      />
    </Box>
  );
}

export default ActivityFilter;
