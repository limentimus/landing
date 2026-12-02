import { Box } from "@chakra-ui/react";
import { useEffect, useRef } from "react";

const PENDING = "#8fa3ff";
const ALLOWED = "#4ade80";
const DENIED = "#f87171";
const DUR = "6s";

// Each request: travel path, when (0-1 of the trip) the verdict comes back, and its outcome.
const REQUESTS = [
  {
    begin: "0s",
    verdictAt: 0.54,
    allowed: true,
    path: "M110 90 C170 90 180 200 230 200 L288 200 L288 320 L312 320 L312 200 L370 200 C420 200 420 90 470 90",
  },
  {
    begin: "2s",
    verdictAt: 0.54,
    allowed: true,
    path: "M110 210 L288 210 L288 320 L312 320 L312 210 L470 210",
  },
  {
    begin: "4s",
    verdictAt: 0.5,
    allowed: false,
    path: "M110 330 C170 330 180 220 230 220 L288 220 L288 320 L312 320 L312 220 L230 220 C180 220 170 330 110 330",
  },
];

const EDGES = [
  "M110 90 C170 90 180 200 230 200",
  "M110 210 L230 210",
  "M110 330 C170 330 180 220 230 220",
  "M288 240 L288 320",
  "M312 240 L312 320",
  "M370 200 C420 200 420 90 470 90",
  "M370 210 L470 210",
];

function Node(props: { x: number; y: number; w: number; title: string; sub: string; accent?: boolean }) {
  return (
    <g>
      <rect
        x={props.x}
        y={props.y}
        width={props.w}
        height={60}
        rx={10}
        fill={props.accent ? "#16224f" : "#1f2228"}
        stroke={props.accent ? "#6680ff" : "#3a3f4a"}
      />
      <text x={props.x + props.w / 2} y={props.y + 26} textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="600">
        {props.title}
      </text>
      <text x={props.x + props.w / 2} y={props.y + 45} textAnchor="middle" fill="#a1a5ae" fontSize="11">
        {props.sub}
      </text>
    </g>
  );
}

function Client(props: { y: number; name: string; note: string }) {
  return (
    <g>
      <circle cx={92} cy={props.y} r={18} fill="#1f2228" stroke="#3a3f4a" />
      <text x={92} y={props.y + 4} textAnchor="middle" fill="#d0d0d5" fontSize="12" fontWeight="600">
        {props.name[0].toUpperCase()}
      </text>
      <text x={92} y={props.y + 36} textAnchor="middle" fill="#d0d0d5" fontSize="12">
        {props.name}
      </text>
      <text x={92} y={props.y + 51} textAnchor="middle" fill="#737884" fontSize="11">
        {props.note}
      </text>
    </g>
  );
}

/** Requests flowing through a reverse proxy, checked by Limentinus, then passed on or refused. */
export function GatewayFlow() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // SMIL ignores the CSS media query, so freeze on a frame that still tells the story.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svg.current?.setCurrentTime(3.5);
      svg.current?.pauseAnimations();
    }
  }, []);

  return (
    <Box
      borderWidth="1px"
      borderColor="border"
      rounded="2xl"
      bg="bg.sunken"
      p={{ base: 3, md: 5 }}
      fontFamily="body"
    >
      <svg
        ref={svg}
        viewBox="0 0 640 420"
        width="100%"
        role="img"
        aria-label="Three requests reach your reverse proxy. The proxy asks Limentinus about each API key. Two valid keys are passed on to git.example.com and ollama.example.com. A request without a valid key is refused with 401 and never reaches a service."
        style={{ display: "block" }}
      >
        {EDGES.map((d) => (
          <path key={d} d={d} fill="none" stroke="#3a3f4a" strokeWidth={1.5} />
        ))}

        <Client y={90} name="alex" note="key for git" />
        <Client y={210} name="sam" note="key for ollama" />
        <Client y={330} name="unknown" note="no valid key" />

        <Node x={230} y={180} w={140} title="Reverse proxy" sub="" />
        <Node x={230} y={320} w={140} title="Limentinus" sub="" accent />
        <Node x={470} y={60} w={150} title="git.foo.com" sub="Forgejo" />
        <Node x={470} y={180} w={150} title="ollama.foo.com" sub="Ollama API" />

        <text x={276} y={285} textAnchor="end" fill="#737884" fontSize="11">
          ask
        </text>

        {REQUESTS.map((r) => (
          <g key={r.begin}>
            <text
              x={324}
              y={285}
              fill={r.allowed ? ALLOWED : DENIED}
              fontSize="12"
              fontWeight="600"
              fontFamily="'JetBrains Mono', monospace"
              opacity={0}
            >
              {r.allowed ? "200 ok" : "401 refused"}
              <animate
                attributeName="opacity"
                values="0;0;1;1;0;0"
                keyTimes={`0;${r.verdictAt - 0.04};${r.verdictAt};${r.verdictAt + 0.12};${r.verdictAt + 0.16};1`}
                dur={DUR}
                begin={r.begin}
                repeatCount="indefinite"
              />
            </text>
            <g opacity={0}>
              <circle r={10} fillOpacity={0.2} />
              <circle r={5} />
              <animateMotion path={r.path} dur={DUR} begin={r.begin} repeatCount="indefinite" />
              <animate
                attributeName="fill"
                calcMode="discrete"
                values={`${PENDING};${r.allowed ? ALLOWED : DENIED}`}
                keyTimes={`0;${r.verdictAt}`}
                dur={DUR}
                begin={r.begin}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0;0"
                keyTimes="0;0.03;0.9;0.96;1"
                dur={DUR}
                begin={r.begin}
                repeatCount="indefinite"
              />
            </g>
          </g>
        ))}
      </svg>
    </Box>
  );
}
