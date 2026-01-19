import { ScrollRestoration } from "react-router";
import AnimateOutlet from "./AnimateOutlet";

const RootLayout = () => {
  return (
    <main className="w-full max-w-620 h-screen bg-white mx-auto">
      <ScrollRestoration />
      <AnimateOutlet />
    </main>
  );
};

export default RootLayout;
