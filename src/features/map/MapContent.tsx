import type { Place } from "@/src/models/types";
import { Platform } from "react-native";

type Props = {
  places: Place[];
};

const MapContent =
  Platform.OS === "web"
    ? require("./MapContent.web").default
    : require("./MapContent.native").default;

export default MapContent as React.ComponentType<Props>;
