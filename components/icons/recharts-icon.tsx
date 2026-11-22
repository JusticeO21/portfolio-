export const RechartsIcon = ({
  size = 35,
  color = "#22B5BF",
}: {
  size?: number;
  color?: string;
}) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <title>Recharts</title>
    <path d="M6 6 1.5 12 6 18M18 6l4.5 6-4.5 6M7 15l3.5-4.5 3 2.5L17 8.5" />
  </svg>
);
