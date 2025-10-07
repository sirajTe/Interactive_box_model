interface BoxProps {
  isGreen: boolean;
  onClick: () => void;
  disabled: boolean;
}

export const Box = ({ isGreen, onClick, disabled }: BoxProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-14 h-14 rounded-lg transition-all duration-300 shadow-[var(--shadow-box)] hover:scale-105 active:scale-95 ${
        disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"
      } ${isGreen ? "bg-[hsl(var(--box-green))]" : "bg-[hsl(var(--box-red))]"}`}
      aria-label={`Box ${isGreen ? "green" : "red"}`}
    />
  );
};
