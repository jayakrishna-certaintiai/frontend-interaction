import moment from "moment";

export const updateTimeDifference = (data, fieldName) => {
  const validData = data?.filter((item) => item[fieldName]);
  if (validData?.length > 0) {
    const latestUploadTime = validData?.reduce((latest, current) => {
      return moment(latest[fieldName])?.isBefore(moment(current[fieldName]))
        ? current
        : latest;
    })[fieldName];

    return moment(latestUploadTime)?.isValid()
      ? moment(latestUploadTime)?.fromNow()
      : "Time not available";
  }
  return "Just now";
};

export const getDateWithTime = (date = new Date()) => {
  return moment(date)?.format("DD/MM/YYYY HH:mm:ss");
};
export const getMonthYear = (date = new Date()) => {
  return moment(date)?.format("MM/YY");
};