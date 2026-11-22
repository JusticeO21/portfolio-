export const LangGraphIcon = ({
  size = 35,
  color = "#7FC8FF",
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
    fill={color}
  >
    <title>LangGraph</title>
    <path d="M5 19H10A5 5 0 115 14ZM19 14A5 5 0 1114 19H19ZM10 5A5 5 0 105 10V5ZM19 5V10A5 5 0 1014 5Z" />
  </svg>
);
