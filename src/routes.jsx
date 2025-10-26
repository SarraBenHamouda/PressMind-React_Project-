import { Home, Profile, Features, SignIn, SignUp } from "@/pages";

export const routes = [
  { name: "Home", path: "/home", element: <Home /> },
  { name: "Features", path: "/features", element: <Features /> },
  { name: "Profile", path: "/profile", element: <Profile /> },
  { name: "Sign In", path: "/sign-in", element: <SignIn />, hideFromNav: true },
  { name: "Sign Up", path: "/sign-up", element: <SignUp />, hideFromNav: true },
];

export default routes;
