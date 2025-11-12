/** @format */

import { Layout } from "../../layout";
import Promotional from "../../templates/Promotional/Promotional";
// import { Header } from "layout/Header";

function PromotionalPage() {
  return <Promotional />;
}
export default PromotionalPage;
PromotionalPage.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};
