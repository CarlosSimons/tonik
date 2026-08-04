import type { MaestroAvatarProps } from "./MaestroAvatar.types";
import { avatarSizes } from "./MaestroAvatar.styles";

export function MaestroAvatar({
  size = "md",
}: MaestroAvatarProps) {
  return (
    <div
      className={`
        ${avatarSizes[size]}
        rounded-full
        bg-violet-100
        flex
        items-center
        justify-center
        shadow-lg
      `}
    >
      🎼
    </div>
  );
}