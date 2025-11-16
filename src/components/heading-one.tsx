const HeadingOne = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h1
      className={`font-primary text-4xl lg:text-[68px] ${
        className ? className : ""
      }`}
    >
      {children}
    </h1>
  );
};

export default HeadingOne;
