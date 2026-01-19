import { isRouteErrorResponse, useRouteError } from "react-router";
import ServerError from "./ServerError";

const RootErrorBoundary = () => {
  const error = useRouteError();

  if (isRouteErrorResponse(error))
    return (
      <div>
        <h1>
          {error.status} {error.statusText}
        </h1>{" "}
        <p>{error.data}</p>
      </div>
    );

  if (error instanceof Error) return <ServerError error={error.message} />;
  return <div>RootErrorBoundary</div>;
};
export default RootErrorBoundary;
