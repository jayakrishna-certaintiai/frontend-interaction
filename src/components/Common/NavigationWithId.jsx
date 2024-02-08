import React from "react";
import { Link } from "react-router-dom";

const NavigationWithId = ({ children, route }) => {
  return <Link to={route}>{children}</Link>;
};

export default NavigationWithId;
