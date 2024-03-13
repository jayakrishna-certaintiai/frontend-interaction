import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";

export const postRecentlyViewed = async (viewedId, viewedEntity) => {
  const data = JSON.stringify({
    viewedId,
    viewedEntity,
    viewedUITime: new Date().toISOString(),
  });

  const config = {
    method: "post",
    url: `${BaseURL}/api/v1/recently-viewed/${localStorage.getItem(
      "userid"
    )}/create-recently-viewed`,
    headers: {
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    const response = await axios.request(config);
    console.log("Recently viewed posted successfully:", response.data);
  } catch (error) {
    console.error("Error posting recently viewed:", error);
  }
};
