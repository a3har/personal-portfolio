import { useEffect, useRef, useState } from "react"
import useSWR from "swr"

import fetcher from "@/lib/fetcher"
import { BODY_FILL, BODY_LINES } from "@/components/avatarPaths"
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

const SKIN = "#C68E67"

// Neck, front arm with hand, and the arm he leans on. The edges sit under the
// black lines of the drawing.
const SKIN_AREAS =
  "M474 396L440 432L388 476L425 550L537 580L622 555L634 470V432L600 400Z" +
  "M75 695L160 690L262 750L230 795L480 985L555 1050L602 1130V1325L570 1345L556 1335L540 1356L520 1322L497 1343L474 1322L452 1343L436 1340L432 1300L436 1060L410 1050L100 965L40 930L18 880L30 830Z" +
  "M739 745L780 700L850 680L880 870L895 1050L910 1293L808 1305L800 1200L738 800Z"

const Face = () => (
  <>
    {/* Ears */}
    <path
      d="M396 262C378 246 356 258 357 290C358 322 374 350 400 352ZM680 262C700 246 720 258 719 290C718 322 702 350 678 352Z"
      {...line}
      fill={SKIN}
    />
    <path
      d="M374 282C384 284 390 296 390 312M708 284C700 284 696 292 696 302"
      {...line}
      strokeWidth="11"
    />
    {/* Face */}
    <path
      d="M420 50H660C704 120 704 270 680 330C660 400 610 436 547 436C480 436 418 400 402 330C388 270 386 120 420 50Z"
      fill={SKIN}
    />
    {/* Beard, with the moustache joined to it */}
    <path
      fill="black"
      d="M386 244C396 250 400 262 404 284C410 322 428 340 448 334C458 326 462 312 472 302C490 284 520 280 547 290C574 280 604 284 622 302C632 312 636 326 646 334C666 340 682 322 688 284C690 262 694 250 702 244C702 310 696 352 674 390C646 436 600 455 547 455C494 455 446 436 416 390C392 352 386 310 386 244Z"
    />
    {/* Smile */}
    <path
      d="M474 314C504 322 590 322 620 314C614 352 588 372 547 372C506 372 480 352 474 314Z"
      fill="white"
      stroke="black"
      strokeWidth="10"
      strokeLinejoin="round"
    />
    <path
      d="M516 394C534 402 560 402 578 394"
      {...line}
      stroke={SKIN}
      strokeWidth="9"
    />
    <path
      d="M547 320V370M512 320L516 358M582 320L578 358"
      stroke="black"
      strokeWidth="4"
    />
    {/* Nose */}
    <path
      d="M528 236C518 256 522 270 540 269C548 269 556 269 562 266"
      {...line}
      strokeWidth="12"
    />
    {/* Hair, swept to one side */}
    <path
      fill="black"
      d="M388 258C366 222 356 170 364 124C368 88 388 66 414 52C424 30 450 22 470 26C500 2 556 -2 590 14C612 8 640 22 650 38C676 42 690 64 688 82C704 94 708 114 702 130C712 150 710 168 706 180C710 210 706 236 700 258C688 232 688 200 682 172C676 146 666 128 652 112C644 100 632 92 622 88L628 104C606 88 580 84 556 90L560 104C540 96 516 100 500 110C476 124 452 126 436 120C416 134 406 152 402 176C398 204 400 232 388 258Z"
    />
    {/* Eyebrows */}
    <path
      d="M436 166C454 150 482 148 508 156M586 156C610 148 640 148 656 164"
      {...line}
      strokeWidth="15"
    />
    {/* Eyes */}
    <path
      className={styles.smilingEyes}
      d="M454 222C464 202 492 202 502 222M592 222C602 202 630 202 640 222"
      {...line}
      strokeWidth="14"
    />
    <g className={styles.openEyes} fill="black">
      <g className={styles.blink}>
        <ellipse className={styles.eye} cx="478" cy="214" rx="14" ry="18" />
        <ellipse className={styles.eye} cx="616" cy="214" rx="14" ry="18" />
      </g>
    </g>
    {/* Glasses */}
    <path
      d="M436 178H506C520 178 526 186 524 200L518 232C514 250 506 256 490 256H456C438 256 430 248 428 230L424 196C422 184 426 178 436 178ZM588 178H658C668 178 672 184 670 196L666 230C664 248 656 256 638 256H604C588 256 580 250 576 232L570 200C568 186 574 178 588 178ZM524 194C536 186 558 186 570 194M424 190L390 184M670 190L704 184"
      {...line}
      strokeWidth="10"
    />
  </>
)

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

const SpotifyIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 168 168" role="presentation">
    <path
      fill="#1ED760"
      d="M83.996.277C37.747.277.253 37.77.253 84.019c0 46.251 37.494 83.741 83.743 83.741 46.254 0 83.744-37.49 83.744-83.741 0-46.246-37.49-83.738-83.745-83.738l.001-.004zm38.404 120.78a5.217 5.217 0 01-7.18 1.73c-19.662-12.01-44.414-14.73-73.564-8.07a5.222 5.222 0 01-6.249-3.93 5.213 5.213 0 013.926-6.25c31.9-7.291 59.263-4.15 81.337 9.34 2.46 1.51 3.24 4.72 1.73 7.18zm10.25-22.805c-1.89 3.075-5.91 4.045-8.98 2.155-22.51-13.839-56.823-17.846-83.448-9.764-3.453 1.043-7.1-.903-8.148-4.35a6.538 6.538 0 014.354-8.143c30.413-9.228 68.222-4.758 94.072 11.127 3.07 1.89 4.04 5.91 2.15 8.976v-.001zm.88-23.744c-26.99-16.031-71.52-17.505-97.289-9.684-4.138 1.255-8.514-1.081-9.768-5.219a7.835 7.835 0 015.221-9.771c29.581-8.98 78.756-7.245 109.83 11.202a7.823 7.823 0 012.74 10.733c-2.2 3.722-7.02 4.949-10.73 2.739z"
    />
  </svg>
)

export default function LivingAvatar({ className = "" }) {
  const ref = useRef(null)
  const isLooking = useLookAtPointer(ref)
  const { data } = useSWR("/api/now-playing", fetcher, {
    refreshInterval: 60000,
  })
  const isPlaying = Boolean(data?.isPlaying)

  return (
    <div className="flex flex-col items-center w-full">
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
            <path
              d={FRET_ARM}
              {...line}
              strokeWidth="122"
              strokeLinecap="butt"
            />
            <path
              d={FRET_ARM}
              {...line}
              stroke={SKIN}
              strokeWidth="90"
              strokeLinecap="butt"
            />
          </g>
        )}

        <g mask={isPlaying ? "url(#avatar-no-arm)" : undefined}>
          <g id="avatar-body-fill">
            <path fill="white" fillRule="evenodd" d={BODY_FILL} />
            <path fill={SKIN} d={SKIN_AREAS} />
          </g>
          <path
            id="avatar-body-lines"
            fill="black"
            fillRule="evenodd"
            d={BODY_LINES}
          />
          {/* Covers a stray line that the old beard used to hide. */}
          <path fill={SKIN} d="M560 420H631C633 440 632 460 629 482H560Z" />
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
                fill={SKIN}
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
                fill={SKIN}
              />
            </g>
          </g>
        )}

        <g className={styles.nod}>
          <g className={styles.head}>
            <Face />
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

      {/* Always takes up its line, so the page doesn't jump when a song starts. */}
      <p className="flex items-center justify-center w-full h-6 mt-4 text-sm text-gray-500 dark:text-gray-400">
        {isPlaying && (
          <a
            className="flex items-center max-w-full"
            href={data.songUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SpotifyIcon className="flex-shrink-0 w-4 h-4 mr-2" />
            <span className="flex-shrink-0 mr-1">Playing along to</span>
            <span className="font-medium text-gray-800 truncate dark:text-gray-200">
              {data.title}
            </span>
            <span className="hidden ml-1 truncate sm:block">
              by {data.artist}
            </span>
          </a>
        )}
      </p>
    </div>
  )
}
