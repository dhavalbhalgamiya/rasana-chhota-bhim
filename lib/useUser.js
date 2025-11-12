import { useEffect } from "react";
import Router from "next/router";
import useSWR from "swr";
import fetcher from "lib/fetchJson";

const defaultData = {
  auth: null,
  isLoggedIn: null,
};

export default function useUser({
  redirectTo = false,
  redirectIfFound = false,
  replace = false,
} = {}) {
  const { data, mutate: mutateUser } = useSWR("/api/user", fetcher);
  const user = data || defaultData;
  // console.log("userUser: user", user);
  useEffect(() => {
    // if no redirect needed, just return (example: already on /dashboard)
    // if user data not yet there (fetch in progress, logged in or not) then don't do anything yet
    if (!redirectTo || !user) return;

    if (
      // If redirectTo is set, redirect if the user was not found.
      (redirectTo && !redirectIfFound && !user?.isLoggedIn) ||
      // If redirectIfFound is also set, redirect if the user was found
      (redirectIfFound && user?.isLoggedIn)
    ) {
      if (user.isLoggedIn !== null) {
        if (replace) {
          Router.replace(redirectTo);
        } else {
          Router.push(redirectTo);
        }
      }
    }
  }, [user, redirectIfFound, redirectTo, replace]);

  return { user, mutateUser };
}
