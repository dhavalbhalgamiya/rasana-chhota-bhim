import Quiz from "templates/Quiz/Quiz";
import { Layout } from "../../layout";

function QuestionPage() {
  return <Quiz />;
}
export default QuestionPage;
QuestionPage.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};
