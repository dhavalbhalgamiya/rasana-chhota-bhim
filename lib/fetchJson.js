import axios from "axios";

export default async function fetcher(
  request,
  method = "get",
  data,
  isToken,
  headerOptions
) {
  const authorization = isToken ? { Authorization: `Bearer ${isToken}` } : {};
  const options = {
    ...(request.charAt(0) === "/" && { url: request }),
    ...(request.charAt(0) !== "/" && {
      url: `${process.env.NEXT_PUBLIC_API_URL}/${request}`,
    }),
    // url,
    method,
    data,
    headers: {
      ...authorization,
      ...headerOptions,
    },
  };

  return new Promise((resolve, reject) => {
    axios(options)
      .then((res) => {
        resolve(res.data);
      })
      .catch((error) => {
        console.log("error in fetch", error);
        if (!error.data) {
          error.data = { message: error.message };
        }
        reject(error);
      });
  });
}
