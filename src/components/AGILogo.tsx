interface AGILogoProps {
  size?: number;
}

const AGILogo = ({ size = 40 }: AGILogoProps) => {
  const width = Math.round(size * 1.72);

  return (
    <span
      aria-label="AGI Chartered Accountants"
      role="img"
      className="inline-flex flex-shrink-0 items-center justify-center overflow-visible"
      style={{ width, height: size }}
    >
      <img
        src="/agi-logo-light.svg"
        alt=""
        className="h-full w-full object-contain dark:hidden"
      />
      <img
        src="/agi-logo-dark.svg"
        alt=""
        className="hidden h-full w-full object-contain dark:block"
      />
    </span>
  );
};

export default AGILogo;
