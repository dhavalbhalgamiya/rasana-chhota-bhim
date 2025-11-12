/** @format */

import { Layout } from "../../layout";
import {Lose} from '../../templates/Lose'
function LosePage() {
  return <Lose/>;
}
export default LosePage;
LosePage.getLayout = function getLayout(page) {
  return (
    <Layout >
      {page}
    </Layout>
  );
};
