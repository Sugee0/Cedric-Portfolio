export default function Arrow({
  direction = "out",
}: {
  direction?: "out" | "up" | "down";
}) {
  return (
    <svg
      className="inline-block align-middle"
      aria-hidden="true"
      width="1em"
      height="1em"
      viewBox="0 0 20 20"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        transform={
          direction === "out"
            ? "rotate(45 10 10)"
            : direction === "down"
              ? "rotate(180 10 10)"
              : undefined
        }
        d="M10 18V2M4 8l6-6 6 6"
      />
    </svg>
  );
}
