import { Layout } from "../layout";
import Promotional from "../templates/Promotional/Promotional";

function PromotionalPage() {
  return <Promotional />;
}
export default PromotionalPage;
PromotionalPage.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};
