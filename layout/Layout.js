import Head from "next/head";
import React from "react";

const Layout = ({ children }) => {
  return (
    <div>
      <Head>
        <title>Rasna Gamers</title>
        <meta name="description" content="Rasna Gamers" />
        <meta http-equiv="ScreenOrientation" content="autoRotate:disabled"></meta>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {children}
    </div>
  );
};

export default Layout;
