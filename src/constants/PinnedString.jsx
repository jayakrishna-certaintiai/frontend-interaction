import { parsePinnedString } from "../utils/helper/ParsePinnedString";

export const pinnedString =
  "CLNT:ALL | CONT:ALL| PORT:RV|PROJ:RV|AI:Starred|TIMESHEEETS:ALL|WB:OPEN";

export const pinnedObject = parsePinnedString(pinnedString);