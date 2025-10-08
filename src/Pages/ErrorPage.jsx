import React from "react";
import { useRouteError } from "react-router";
import Navbar from "../Components/Navbar";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <>
      <Navbar></Navbar>
      <div>{error.message}</div>;
    </>
  );
};

export default ErrorPage;
