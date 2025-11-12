import "styles/globals.css";
import { Provider } from "react-redux";
import store from "store";
import fetcher from "lib/fetchJson";
import useUser from "lib/useUser";
import { useEffect } from "react";

function MyApp({ Component, pageProps }) {
  const getLayout = Component.getLayout || ((page) => page);
  const { mutateUser } = useUser();

  // useEffect(() => {
  //   const handleLogout = () => {
  //     mutateUser(fetcher("/api/logout", "POST", {}))
  //       .then(() => {
  //         console.log("successfully user logged out");
  //       })
  //       .catch((error) => {
  //         console.error("error in internal logout api", error);
  //       });
  //   };
  //   if (window !== undefined) {
  //     window.onunload = window.onbeforeunload = handleLogout;
  //   }
  // }, [mutateUser]);

  return (
    <Provider store={store}>{getLayout(<Component {...pageProps} />)}</Provider>
  );
}

export default MyApp;
