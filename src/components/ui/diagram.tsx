import { useId } from "react";

type DiagramKind = "flow" | "knowledge" | "signal" | "infrastructure";

export function Diagram({ kind }: { kind: DiagramKind }) {
  const pattern = useId();
  const glow = useId();

  return (
    <svg viewBox="0 0 520 230" fill="none" aria-hidden="true" className={`diagram diagram--${kind}`}>
      <defs>
        <pattern id={pattern} width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M22 0H0v22" stroke="#2A4773" strokeOpacity=".41" />
        </pattern>
        <radialGradient id={glow}>
          <stop stopColor="#2A6FE0" stopOpacity=".28" />
          <stop offset="1" stopColor="#2A6FE0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 0h520v230H0z" fill={`url(#${pattern})`} />
      <ellipse cx="260" cy="115" rx="233" ry="135" fill={`url(#${glow})`} />
      <path d="M20 35V20h15m450 0h15v15M20 195v15h15m450 0h15v-15" stroke="#4D77B2" strokeOpacity=".72" />
      {kind === "knowledge" && (
        <g>
          <g stroke="#4375B8" strokeDasharray="4 5">
            <path d="M167 67 233 104m112-37-63 37m-116 63 66-34m114 34-64-34M258 46v39m0 64v36" />
          </g>
          <ellipse cx="258" cy="115" rx="120" ry="77" transform="rotate(-12 258 115)" stroke="#43689C" strokeOpacity=".55" />
          <ellipse cx="258" cy="115" rx="141" ry="51" transform="rotate(18 258 115)" stroke="#43689C" strokeOpacity=".55" />
          <path d="m258 79 33 19v38l-33 19-33-19V98Z" fill="#163D80" stroke="#75B7FF" strokeWidth="1.5" />
          <path d="m225 98 33 20 33-20m-33 20v37" stroke="#75B7FF" />
          <g fill="#6EABFF" stroke="#B1D8FF">
            <circle cx="166" cy="67" r="5" /><circle cx="347" cy="67" r="5" />
            <circle cx="166" cy="168" r="5" /><circle cx="347" cy="168" r="5" />
            <circle cx="258" cy="43" r="4" /><circle cx="258" cy="187" r="4" />
          </g>
        </g>
      )}
      {kind === "signal" && (
        <g>
          <path d="M48 166h424M48 117h424M48 67h424" stroke="#3F6195" strokeDasharray="3 6" />
          <path d="M52 154h48l19-28 20 20h32l18-12 19 17 25-53 22 34 23-72 24 87 17-21 29 15h31l17-26 25 36h46v32H52Z" fill="#1452A9" fillOpacity=".22" />
          <path d="M52 154h48l19-28 20 20h32l18-12 19 17 25-53 22 34 23-72 24 87 17-21 29 15h31l17-26 25 36h46" stroke="#65ABFF" strokeWidth="2.2" />
          <path d="M278 38v140" stroke="#6299EA" strokeDasharray="4 5" />
          <circle cx="278" cy="60" r="10" stroke="#6EAFFF" strokeOpacity=".45" />
          <circle cx="278" cy="60" r="4.5" fill="#C4E3FF" />
          <circle cx="396" cy="115" r="3.5" fill="#8FC3FF" />
        </g>
      )}
      {kind === "flow" && (
        <g>
          <path d="M144 115h77m52 0h47c22 0 31-11 31-28V69h31m-109 46h47c22 0 31 11 31 28v18h31" stroke="#619CF1" strokeWidth="1.5" />
          <path d="M110 97h38v37h-38zm112-10h53v57h-53zm161-34h27v31h-27zm0 94h27v31h-27z" fill="#153566" stroke="#6DABFF" />
          <path d="M118 106h22m-22 8h17m-17 8h11m118-20-11 13 11 13m6-26 11 13-11 13m139-60 4 4 6-7m-10 97 4 4 6-7" stroke="#9BCBFF" strokeWidth="1.5" />
          <circle cx="179" cy="115" r="3" fill="#85BBFF" /><circle cx="313" cy="115" r="3" fill="#85BBFF" />
        </g>
      )}
      {kind === "infrastructure" && (
        <g>
          <path d="m260 42 102 46-102 46-102-46Z" fill="#183D7C" stroke="#76B4FF" strokeWidth="1.5" />
          <path d="m158 88 102 46 102-46v20l-102 47-102-47Z" fill="#10284E" stroke="#5E9EF6" />
          <path d="m158 116 102 47 102-47v19l-102 48-102-48Z" fill="#132C58" stroke="#5E9EF6" />
          <path d="m158 145 102 46 102-46v18l-102 48-102-48Z" fill="#102343" stroke="#5E9EF6" />
          <path d="m223 86 37-17 37 17-37 17zm37 49v19m0 10v19m0 9v18M167 103l13 6m-13 22 13 6m-13 22 13 6" stroke="#8DBCFF" />
          <path d="M155 105h-39l-20 20H65m300-11h39l22-20h29" stroke="#578ED3" strokeDasharray="4 4" />
          <circle cx="65" cy="125" r="3" fill="#83B9FF" /><circle cx="455" cy="94" r="3" fill="#83B9FF" />
        </g>
      )}
    </svg>
  );
}
