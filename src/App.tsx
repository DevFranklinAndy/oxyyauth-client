import { Loader, LogOut } from "lucide-react";
import { useLogout, useUser } from "./hooks/useAuthService";

const App = () => {
  const { user } = useUser();
  const { logout, isPending } = useLogout();

  return (
    <div className="bg-[url(../oxyy-bg.png)] bg-cover h-screen text-2xl text-black/80">
      <div className="mx-auto w-[80%] max-custom-tablet-sm:w-full p-10 relative">
        <header className=" flex justify-between items-center">
          <img src="../oxyy-black-logo.png" alt="Oxyy Black Logo" />
          <button
            onClick={() => logout()}
            className="border border-grey hover:border-blue-hover hover:text-blue-hover rounded-full px-10 py-5 max-custom-mobile:p-5 flex items-center gap-5 transition-all duration-300"
          >
            {isPending ? <Loader /> : <LogOut className="rotate-180" />}
            <span className="max-custom-mobile:hidden">
              {isPending ? "Loading..." : "Log Out"}
            </span>
          </button>
        </header>

        <section className="flex flex-col items-center text-center gap-5 max-custom-tablet-sm:gap-2 mt-20 max-custom-mobile:mt-10 w-full">
          <img
            src="../oxyy-robot.png"
            alt="Oxyy Robot"
            className="rounded-full w-60"
          />

          <p className="text-5xl max-custom-tablet-sm:text-4xl max-custom-mobile:text-2xl capitalize font-medium mt-5">
            Hey {user?.user.fullname.split(" ")[1]}! 👋🏻
          </p>
          <h3 className="text-7xl max-custom-tablet-sm:text-6xl max-custom-mobile:text-4xl font-semibold text-black">
            Welcome to our app
          </h3>
          <p className="text-[1.4rem] w-[45%] max-custom-tablet-sm:w-[60%] max-custom-mobile:w-[95%] mb-10">
            Let's start with a quick product tour and we will have you up and
            running in no time!
          </p>
          <button className="inline-flex items-center gap-5 border border-grey text-grey hover:border-blue-hover hover:text-blue-hover rounded-full px-10 py-5  transition-all duration-300">
            <span className="text-2xl">{user?.user.email}</span>
          </button>
        </section>
      </div>
    </div>
  );
};
export default App;
