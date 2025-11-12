import React from "react";
import Image from "next/image";
import LoaderIcon from "../../public/loader-img.png";

const Loader = ({ loading, message }) => {
  if (!loading) {
    return null;
  }
  return (
    <div className="loader-wrapper">
      <div className="container">
        <div className="loader-inner-wrapper">
          <Image src={LoaderIcon} alt="loading" />
          <h3 className="c-tx-white">{message ? message : "Please wait..."}</h3>
        </div>
      </div>
    </div>
  );
};

export default Loader;
