import { Box } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import ActivityTypeSelector from "../FilterComponents/ActivityTypeSelector";
import ContactSelector from "../FilterComponents/ContactSelector";
import DateSelector from "../FilterComponents/DateSelector";
import StatusSelector from "../FilterComponents/StatusSelector";
import { ActivityContext } from "../../context/ActivityContext";

const statuses = ["Open", "Closed"];
const activities = ["Interactions"];

function ActivityFilter() {
  const {
    activityFilterState,
    setActivityFilterState,
    triggerActivityClearFilters,
  } = useContext(ActivityContext);
  const [activity, setActivity] = useState("");
  const [status, setStatus] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  useEffect(() => {
    setActivityFilterState({
      ...activityFilterState,
      interactionActivityType: [activity],
      activityType: activity,
    });
  }, [activity]);
  useEffect(() => {
    setActivityFilterState({
      ...activityFilterState,
      interactionTo: [sentTo],
      sentTo: sentTo,
    });
  }, [sentTo]);
  useEffect(() => {
    setActivityFilterState({
      ...activityFilterState,
      modifiedTime: [selectedDate],
      date: selectedDate,
    });
  }, [selectedDate]);
  useEffect(() => {
    setActivityFilterState({
      ...activityFilterState,
      activityStatus: [status],
      status: status,
    });
  }, [status]);

  // useEffect(() => {
  //   if (triggerActivityClearFilters) {
  //     setActivity("");
  //     setStatus("");
  //     setSentTo("");
  //     setSelectedDate("");
  //   }
  // }, [triggerActivityClearFilters]);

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
      <ContactSelector contact={sentTo} setContact={setSentTo} />
    </Box>
  );
}

export default ActivityFilter;
