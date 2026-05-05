interface AGILogoProps {
  size?: number;
}

const AGILogo = ({ size = 40 }: AGILogoProps) => {
  const width = Math.round(size * 1.9);

  return (
    <span
      className="inline-flex flex-shrink-0 items-center justify-center overflow-hidden rounded-lg border border-primary/20 bg-foreground/95 p-1"
      style={{ width, height: size }}
    >
      <img
        src="/agi-logo-mark.png"
        alt="AGI Chartered Accountants"
        className="h-full w-full object-contain"
      />
    </span>
  );
};

export default AGILogo;
