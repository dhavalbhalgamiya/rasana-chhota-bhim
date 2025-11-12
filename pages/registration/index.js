/** @format */

import { Layout } from "../../layout";
import {Registration }from "../../templates/Registration";
// import { Header } from "layout/Header";


function RegistrationPage() {
  return <Registration />;
}
export default RegistrationPage;
RegistrationPage.getLayout = function getLayout(page) {
  return (
    <Layout >
      {page}
    </Layout>
  );
};
