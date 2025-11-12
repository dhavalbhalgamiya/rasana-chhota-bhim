import fetchJson from "lib/fetchJson";
import withSession from "lib/session";

export default withSession(async (req, res) => {
  const payload = await req.body;
  try {
    const auth = await fetchJson("user/add-user", "post", payload, false);
    const user = {
      isLoggedIn: true,
      auth: auth.data[0],
    };
    req.session.user = user;
    await req.session.save();
    res.json(user);
  } catch (error) {
    console.log("internal register error", error);
    const { response: fetchResponse } = error;
    res.status(error?.response?.data?.code || 500).json(error.response.data);
  }
});
