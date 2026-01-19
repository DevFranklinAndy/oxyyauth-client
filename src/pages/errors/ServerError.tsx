import { Bug, Container } from "lucide-react";
import IntroBg from "../../components/IntroBg";

const ServerError = ({ error }: { error: string }) => {
  return (
    <div className="h-screen w-full grid grid-cols-2 max-custom-tablet-sm:grid-cols-1">
      <IntroBg heading="500" description={error} />
      <Container>
        <p className="text-center text-[30rem]">
          <Bug />
        </p>
      </Container>
    </div>
  );
};
export default ServerError;
