import { UserRound } from "lucide-react";

const Avatar = ({ color, size = 40 }) => (
  <span
    className="inline-flex items-center justify-center rounded-full text-white"
    style={{ background: color, width: size, height: size }}
  >
    <UserRound size={size * 0.6} />
  </span>
);

export default Avatar;
