import { La_Belle_Aurore } from "next/font/google";

const signatureFont = La_Belle_Aurore({
  weight: "400",
  subsets: ["latin"],
});

export default function SignatureLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 175"
      role="img"
      aria-label="linen by mathew"
      className={className}
      fill="none"
    >
      <g transform="rotate(-8 280 90)">
        <text
          x="16"
          y="114"
          textAnchor="start"
          fill="#0a0a0a"
          fontSize="84"
          letterSpacing="1"
          className={signatureFont.className}
        >
          linen by mathew
        </text>
      </g>
    </svg>
  );
}
