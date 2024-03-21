import { useContext } from "react";
import { FilterListContext } from "../../context/FiltersListContext";
import { parsePinnedString } from "../../utils/helper/ParsePinnedString";


const usePinnedData = () => {
  const { userDetails } = useContext(FilterListContext);
  const pinnedString = userDetails?.[0]?.pin;
  const pinnedObject = parsePinnedString(pinnedString);

  return { pinnedObject };
};

export default usePinnedData;
