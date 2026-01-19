interface IntroBgProps {
  heading: string;
  description: string;
}

const IntroBg = ({ heading, description }: IntroBgProps) => {
  return (
    <section className="bg-[url(/oxyy-background-image.jpg)] bg-cover bg-center relative px-32 py-20 max-custom-tablet-lg:px-16 max-custom-mobile:px-8 max-custom-tablet-sm:h-screen text-white">
      <div className="absolute inset-0 bg-blue opacity-80"></div>
      <div className="relative z-10 h-full grid">
        <img src="/oxyy-logo.png" alt="Logo" />
        <div>
          <h1 className="font-medium text-[4.3rem] max-custom-tablet-md:text-[3.5rem] max-custom-mobile:text-[3rem] mb-8 leading-[1.3]">
            {heading}
          </h1>
          <p className="text-[1.8rem] max-custom-tablet-md:text-[1.6rem]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
export default IntroBg;
