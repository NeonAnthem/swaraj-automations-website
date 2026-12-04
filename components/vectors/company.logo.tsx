export default function CompanyLogo({
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlSpace="preserve"
      fillRule="evenodd"
      strokeLinejoin="round"
      strokeMiterlimit="2"
      clipRule="evenodd"
      viewBox="0 0 1080 445"
      {...props}
    >
      <ellipse
        cx="6164.042"
        cy="557.915"
        rx="540"
        ry="222.441"
        transform="translate(-5624.042 -335.474)"
      ></ellipse>
      <text
        x="6130.144"
        y="534.167"
        className="fill-white dark:fill-background"
        fontFamily="'PPNeueMontreal-Medium', 'PP Neue Montreal'"
        fontSize="216.104"
        fontWeight="500"
        transform="matrix(1.08 0 0 1.08 -6423.237 -290.505)"
      >
        <tspan letterSpacing="-2.16">S</tspan>
        <tspan letterSpacing="-3.24">w</tspan>a
        <tspan letterSpacing="-3.89">r</tspan>aj
      </text>
    </svg>
  );
}
