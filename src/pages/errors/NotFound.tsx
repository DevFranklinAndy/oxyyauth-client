import Container from "../../components/Container";
import IntroBg from "../../components/IntroBg";

const NotFound = () => {
  return (
    <div className="h-full w-full grid grid-cols-2 max-custom-tablet-sm:grid-cols-1">
      <IntroBg
        heading="404"
        description="Oops!!! The Page you have requested for does not exist."
      />
      <Container>
        <p className="text-center text-[30rem]">⛔</p>
      </Container>
    </div>
  );
};

export default NotFound;
