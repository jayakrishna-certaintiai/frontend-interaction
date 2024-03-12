import { parsePinnedString } from "../utils/helper/ParsePinnedString";

export const pinnedString =
  "CLNT:ALL | CONT:ALL| PORT:RV|PROJ:RV|AI:Starred|TIMESHEETS:ALL|WB:OPEN";

export const pinnedObject = parsePinnedString(pinnedString);