/** @format */

import { Layout } from "../../layout";
import {LanguageSelection} from "../../templates/LanguageSelection";
// import { Header } from "layout/Header";


function LanguagePage() {
  return <LanguageSelection />;
}
export default LanguagePage;
LanguagePage.getLayout = function getLayout(page) {
  return (
    <Layout >
      {page}
    </Layout>
  );
};
