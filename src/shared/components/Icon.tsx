type IconProps = {
  name: string;
  className?: string;
  "aria-hidden"?: boolean;
};

export function Icon({ name, className, "aria-hidden": ariaHidden = true }: IconProps) {
  return (
    <span aria-hidden={ariaHidden} className={className ? `material-symbols-outlined ${className}` : "material-symbols-outlined"}>
      {name}
    </span>
  );
}
