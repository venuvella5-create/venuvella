import Image from "next/image";

/** Vee's round face, used next to her picks and messages. */
export function VeeAvatar({
  size = 44,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/vee/vee-avatar.webp"
      alt="Vee, Venuvella’s virtual guide"
      width={size}
      height={size}
      className={`shrink-0 rounded-full object-cover ring-2 ring-[var(--amber)] ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
