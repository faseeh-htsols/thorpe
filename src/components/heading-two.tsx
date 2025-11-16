const HeadingTwo = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h2
      className={`font-primary text-3xl lg:text-5xl ${
        className ? className : ""
      }`}
    >
      {children}
    </h2>
  );
};

export default HeadingTwo;
