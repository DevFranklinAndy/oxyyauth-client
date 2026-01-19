import type { ClipboardEvent, ReactNode } from "react";

const Container = ({
  children,
  onPaste,
}: {
  children: ReactNode;
  onPaste?: (e: ClipboardEvent) => void;
}) => {
  return (
    <section
      onPaste={onPaste}
      className="py-30 px-[16.5%] 
        max-custom-tablet-lg:px-16
        max-custom-tablet-sm:px-[16.5%]
        max-custom-mobile:px-8 max-custom-tablet-sm:py-20 text-2xl my-auto"
    >
      {children}
    </section>
  );
};

export default Container;
