import { Link } from "react-router";

interface AuthInfoProps {
  text: string;
  link: string;
  label: string;
}

const AuthInfo = ({ text, link, label }: AuthInfoProps) => {
  return (
    <p className="text-grey-light text-center">
      {text}{" "}
      <Link
        to={link}
        className="underline hover:text-blue-hover text-blue transition-all duration-300"
      >
        {label}
      </Link>
    </p>
  );
};
export default AuthInfo;
