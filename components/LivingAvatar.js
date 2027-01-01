import { useEffect, useRef, useState } from "react"
import useSWR from "swr"

import fetcher from "@/lib/fetcher"
import {
  BEARD,
  BODY_FILL,
  BODY_LINES,
  FACE_DETAILS,
  FACE_FILL,
  GLASSES,
  HEAD_LINES,
  SMILING_EYES,
} from "@/components/avatarPaths"
import styles from "@/styles/LivingAvatar.module.css"

// How long the eyes stay open after the cursor stops moving.
const LOOK_FOR_MS = 2500
// Where the face sits in the drawing, as a fraction of its width and height.
const FACE = { x: 0.46, y: 0.13 }

// Points the eyes and head at the cursor (or a tap), then lets them rest.
function useLookAtPointer(ref) {
  const [isLooking, setIsLooking] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let timer
    const look = (event) => {
      const svg = ref.current
      if (!svg) return
      const box = svg.getBoundingClientRect()
      const dx = event.clientX - (box.left + box.width * FACE.x)
      const dy = event.clientY - (box.top + box.height * FACE.y)
      // Ease off with distance, so nearby movement still shows.
      const reach = Math.hypot(dx, dy) + 90
      svg.style.setProperty("--look-x", (dx / reach).toFixed(3))
      svg.style.setProperty("--look-y", (dy / reach).toFixed(3))
      setIsLooking(true)
      clearTimeout(timer)
      timer = setTimeout(() => setIsLooking(false), LOOK_FOR_MS)
    }

    window.addEventListener("pointermove", look, { passive: true })
    window.addEventListener("pointerdown", look, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener("pointermove", look)
      window.removeEventListener("pointerdown", look)
    }
  }, [ref])

  return isLooking
}

const line = {
  fill: "none",
  stroke: "black",
  strokeWidth: 16,
  strokeLinecap: "round",
  strokeLinejoin: "round",
}

const FRET_ARM = "M804 690C812 880 826 1010 852 1110C880 1210 934 1190 952 1010"

const Guitar = () => (
  // Drawn flat with the strings along y = 0, then tilted up into his lap.
  <g transform="translate(440 1175) rotate(-22)">
    <path d="M190 -24H640V24H190Z" {...line} fill="#92400E" />
    <path
      d="M632 -24L660 -44L776 -38Q790 0 776 38L660 44L632 24Z"
      {...line}
      fill="#FDE68A"
    />
    {[676, 712, 748].map((x) => (
      <path key={x} d={`M${x} -42V-62M${x} 42V62`} {...line} />
    ))}
    <path
      d="M-100 -178C-20 -178 10 -112 58 -112C100 -112 110 -138 158 -138C226 -138 256 -74 256 0C256 74 226 138 158 138C110 138 100 112 58 112C10 112 -20 178 -100 178C-206 178 -272 96 -272 0C-272 -96 -206 -178 -100 -178Z"
      {...line}
      fill="#FDE68A"
    />
    <circle cx="128" r="50" fill="black" />
    <path d="M-150 -52V52" {...line} strokeWidth="22" />
    {[-12, 0, 12].map((y) => (
      <path key={y} d={`M-150 ${y}H640`} stroke="black" strokeWidth="4" />
    ))}
  </g>
)

const Note = ({ className, x, y, double }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={className} fill="currentColor">
      <ellipse rx="24" ry="18" transform="rotate(-20)" />
      <path d="M12 -4V-100H24V-4Z" />
      {double ? (
        <>
          <ellipse
            cx="84"
            cy="-10"
            rx="24"
            ry="18"
            transform="rotate(-20 84 -10)"
          />
          <path d="M96 -14V-110H108V-14ZM12 -100L108 -116V-90L12 -74Z" />
        </>
      ) : (
        <path d="M12 -100C30 -76 62 -76 52 -36C48 -58 30 -62 12 -66Z" />
      )}
    </g>
  </g>
)

export default function LivingAvatar({ className = "" }) {
  const ref = useRef(null)
  const isLooking = useLookAtPointer(ref)
  const { data } = useSWR("/api/now-playing", fetcher, {
    refreshInterval: 60000,
  })
  const isPlaying = Boolean(data?.isPlaying)

  return (
    <svg
      ref={ref}
      viewBox="0 0 1305 1927"
      fill="none"
      role="img"
      aria-label={
        isPlaying
          ? "Drawing of Azhar playing the guitar"
          : "Drawing of Azhar sitting and smiling"
      }
      className={`${styles.avatar} ${className}`}
      data-looking={isLooking}
      data-playing={isPlaying}
    >
      <defs>
        {/* Everything except the arm he leans on. */}
        <mask
          id="avatar-no-arm"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1305"
          height="1927"
        >
          <path fill="white" d="M0 0H1305V1927H0Z" />
          <path
            fill="black"
            d="M741 749L780 727L846 709H900L940 1284L800 1303L756 1307L713 1302L728 1260V1235L720 1150L722 1090L736 840L739 800Z"
          />
        </mask>
        <clipPath id="avatar-forearm">
          <path d="M240 860L330 890L472 1000L540 1065L566 1110H432L430 1068L410 1061L240 1014Z" />
        </clipPath>
      </defs>

      {isPlaying && (
        <g className={styles.guitar}>
          <path d={FRET_ARM} {...line} strokeWidth="122" strokeLinecap="butt" />
          <path
            d={FRET_ARM}
            {...line}
            stroke="white"
            strokeWidth="90"
            strokeLinecap="butt"
          />
        </g>
      )}

      <g mask={isPlaying ? "url(#avatar-no-arm)" : undefined}>
        <path
          id="avatar-body-fill"
          fill="white"
          fillRule="evenodd"
          d={BODY_FILL}
        />
        <path
          id="avatar-body-lines"
          fill="black"
          fillRule="evenodd"
          d={BODY_LINES}
        />
      </g>

      {isPlaying && (
        <g className={styles.guitar}>
          {/* Tidy up what the moving hand and the missing arm leave behind. */}
          <path
            fill="white"
            d="M150 1225H240V1262H150ZM420 1290H600V1372H420Z"
          />
          <path
            fill="black"
            d="M440 1040L480 1005L604 1100V1341C540 1345 480 1330 440 1300Z"
          />
          <path d="M472 1336L486 1374" {...line} strokeWidth="14" />
          <path
            d="M718 1309C760 1319 800 1312 850 1301C890 1294 920 1292 950 1289"
            {...line}
            strokeWidth="13"
          />
          <Guitar />
          <g className={styles.fretHand}>
            <path
              d="M905 1020C890 985 896 950 912 938C922 930 934 938 936 950C938 930 960 922 966 942C972 922 992 920 998 938C1010 926 1026 936 1024 956C1022 990 1010 1020 990 1036C965 1052 925 1050 905 1020Z"
              {...line}
              fill="white"
            />
            <path
              d="M936 950L944 985M966 942L972 975M998 938L1000 966"
              {...line}
              strokeWidth="12"
            />
          </g>
          <g clipPath="url(#avatar-forearm)">
            <use href="#avatar-body-fill" />
            <use href="#avatar-body-lines" />
          </g>
          <path d="M480 1004C507 1026 532 1050 550 1082" {...line} />
          <g className={styles.strumHand}>
            <path
              d="M442 1050C430 1110 445 1140 439 1190C432 1250 426 1300 437 1338C447 1354 467 1325 474 1290L486 1230L482 1300C480 1350 512 1350 518 1300L530 1242L526 1310C528 1368 555 1365 556 1310L563 1246L565 1315C568 1350 584 1342 586 1310C592 1230 592 1140 545 1074"
              {...line}
              fill="white"
            />
          </g>
        </g>
      )}

      <g className={styles.nod}>
        <g className={styles.head}>
          <path fill="white" fillRule="evenodd" d={FACE_FILL} />
          <path fill="black" fillRule="evenodd" d={HEAD_LINES} />
          <path fill="black" fillRule="evenodd" d={FACE_DETAILS} />
          <path className={styles.smilingEyes} fill="black" d={SMILING_EYES} />
          <g className={styles.openEyes} fill="black">
            <g className={styles.blink}>
              <ellipse
                className={styles.leftEye}
                cx="546"
                cy="262"
                rx="15"
                ry="20"
              />
              <ellipse
                className={styles.rightEye}
                cx="671"
                cy="260"
                rx="12"
                ry="18"
              />
            </g>
          </g>
          <path fill="black" fillRule="evenodd" d={BEARD} />
          <path fill="black" fillRule="evenodd" d={GLASSES} />
        </g>
      </g>

      {isPlaying && (
        <g className="text-black dark:text-white">
          <Note className={styles.note} x={930} y={760} />
          <Note
            className={`${styles.note} ${styles.noteLate}`}
            x={1060}
            y={700}
            double
          />
        </g>
      )}
    </svg>
  )
}
