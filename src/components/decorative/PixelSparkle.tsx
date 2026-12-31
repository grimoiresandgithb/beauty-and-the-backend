/* ===============================
   Decorative Pixel Sparkle
================================ */

type PixelSparkleProps = {
  className?: string;
};

export default function PixelSparkle({
  className = "",
}: PixelSparkleProps) {
  return (
    <svg
      viewBox="0 0 17 25"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="
          M8 0
          H9 V5
          H10 V8
          H11 V10
          H13 V11
          H15 V12
          H17 V13
          H15 V14
          H13 V15
          H11 V17
          H10 V20
          H9 V25
          H8 V20
          H7 V17
          H6 V15
          H4 V14
          H2 V13
          H0 V12
          H2 V11
          H4 V10
          H6 V8
          H7 V5
          H8 Z
        "
      />
    </svg>
  );
}