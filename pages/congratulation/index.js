/** @format */

import { Layout } from "../../layout";
import { Congratulation } from "../../templates/Congratulation";
import { SecondRound } from "../../templates/Congratulation/SecondRound";
// import { Header } from "layout/Header";
import { ThirdRound } from "../../templates/Congratulation/ThirdRound";

function CongretulationPage() {
  // return <ThirdRound/>;
  return <SecondRound />;
  //return <Congratulation/>;
}
export default CongretulationPage;
CongretulationPage.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};
