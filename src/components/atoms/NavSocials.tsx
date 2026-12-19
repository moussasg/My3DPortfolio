import { config } from "../../constants/config";
import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from "./BrandIcons";

const LINKS = [
  {
    name: "Facebook",
    href: config.social.facebook,
    Icon: FacebookIcon,
    // Facebook blue when hovered or focused.
    hover: "hover:border-[#1877f2] hover:bg-[#1877f2] focus-visible:bg-[#1877f2] hover:shadow-[0_0_18px_rgba(24,119,242,0.65)]",
    icon: "",
  },
  {
    name: "TikTok",
    href: config.social.tiktok,
    Icon: TikTokIcon,
    // TikTok's cyan and pink "glitch" shadow, black background when hovered or focused.
    hover: "hover:border-[#25f4ee] hover:bg-black focus-visible:bg-black hover:shadow-[-3px_0_14px_rgba(37,244,238,0.55),3px_0_14px_rgba(254,44,85,0.55)]",
    icon: "group-hover:[filter:drop-shadow(-1.5px_-1px_0_#25f4ee)_drop-shadow(1.5px_1px_0_#fe2c55)]",
  },
  {
    name: "Instagram",
    href: config.social.instagram,
    Icon: InstagramIcon,
    // Instagram's yellow → pink → purple gradient when hovered or focused.
    hover: "hover:border-[#d62976] hover:bg-[linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)] focus-visible:bg-[linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)] hover:shadow-[0_0_18px_rgba(214,41,118,0.6)]",
    icon: "",
  },
  {
    name: "YouTube",
    href: config.social.youtube,
    Icon: YouTubeIcon,
    // Keep the icon white by default and turn it YouTube red on hover or focus.
    hover: "hover:border-[#ff0000] hover:text-[#ff0000] focus-visible:border-[#ff0000] focus-visible:text-[#ff0000] hover:shadow-[0_0_18px_rgba(255,0,0,0.45)]",
    icon: "",
  },
];

/** Facebook, TikTok, Instagram and YouTube buttons for the navbar: small round icons that light up in their brand colours. */
const NavSocials = ({ className = "" }: { className?: string }) => (
  <ul className={`flex list-none items-center gap-2 ${className}`}>
    {LINKS.map(({ name, href, Icon, hover, icon }) => (
      <li key={name}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer me"
          aria-label={`${name} page (opens in a new tab)`}
          title={name}
          className={`group flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:h-10 lg:w-10 ${hover}`}
        >
          <Icon className={`h-[18px] w-[18px] transition lg:h-5 lg:w-5 ${icon}`} />
        </a>
      </li>
    ))}
  </ul>
);

export default NavSocials;
