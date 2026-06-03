import { Helmet } from "react-helmet-async";
import react from "react";
import { useLocation } from "react-router-dom";

const titleFormatter = (pathname) => {
  const pathSegment = pathname.split("/").filter(Boolean);
  if (pathSegment.length === 0) return "CSR App - Home";
  const lastSegment = pathSegment[pathSegment.length - 1];
  const formattedSegment = lastSegment
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return formattedSegment;
};

const DynamicTitle = () => {
  const location = useLocation();
  const formatterTitle = titleFormatter(location.pathname);

  return (
    <Helmet>
      <title>{formatterTitle}</title>
    </Helmet>
  );
};

export default DynamicTitle;
