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

// Black and white for now. Change this to give him a skin tone.
const SKIN = "white"
const FRAMES = "black"
const LENSES =
  "M190 204C212 196 250 195 274 200C282 203 283 212 281 224C278 238 272 250 262 259C252 267 222 267 211 260C198 250 189 234 186 216C185 209 186 206 190 204ZM396 204C374 196 334 195 310 200C302 203 301 212 303 224C306 238 312 250 322 259C332 267 362 267 373 260C386 250 395 234 398 216C399 209 398 206 396 204Z"

// Neck, front arm with hand, and the arm he leans on. The edges sit under the
// black lines of the drawing.
const SKIN_AREAS =
  "M474 396L440 432L388 476L425 550L537 580L622 555L634 470V432L600 400Z" +
  "M75 695L160 690L262 750L230 795L480 985L555 1050L602 1130V1325L570 1345L556 1335L540 1356L520 1322L497 1343L474 1322L452 1343L436 1340L432 1300L436 1060L410 1050L100 965L40 930L18 880L30 830Z" +
  "M739 745L780 700L850 680L880 870L895 1050L910 1293L808 1305L800 1200L738 800Z"

const Shirt = () => (
  <>
    {/* Torso */}
    <g clipPath="url(#avatar-torso)">
      <path d="M200 420H860V1360H200Z" fill="white" />
      <path
        d="M330 440C318 600 312 760 312 1000M392 440C384 640 380 840 380 1100M452 440C448 700 444 900 444 1100M632 440C640 760 640 1060 632 1360M690 440C694 700 690 1060 680 1360M786 440C776 560 772 660 768 760"
        stroke="black"
        strokeWidth="15"
      />
      <path
        d="M354 440C342 600 336 760 336 1000M416 440C408 640 404 840 404 1100M476 440C472 700 468 900 468 1100M656 440C664 760 664 1060 656 1360M810 440C804 560 802 660 800 760"
        stroke="black"
        strokeWidth="6"
      />
      <path
        d="M508 560L500 1360M580 560V1360M742 440C726 560 726 660 727 760"
        stroke="black"
        strokeWidth="9"
      />
    </g>
    {/* Sleeve */}
    <g clipPath="url(#avatar-sleeve)">
      <path d="M60 440H320V780H60Z" fill="white" />
      <path
        d="M262 440C200 520 150 610 118 720M300 480C250 560 214 650 196 770"
        stroke="black"
        strokeWidth="15"
      />
      <path
        d="M286 440C226 520 174 610 142 730M310 540C270 610 240 680 222 770"
        stroke="black"
        strokeWidth="6"
      />
    </g>
    {/* The bit of shirt behind his elbow */}
    <path
      d="M102 993L168 1009L118 1100L74 1200L42 1300L52 1200L70 1100Z"
      fill="white"
    />
    <path d="M132 1000C102 1080 78 1150 60 1225" {...line} strokeWidth="9" />
    {/* Open band collar */}
    <path
      d="M500 560L542 668L590 560Z"
      {...line}
      fill={SKIN}
      strokeWidth="12"
    />
    <path
      d="M396 470C412 520 440 556 498 572L540 664M632 462C636 520 622 556 592 572L544 664"
      {...line}
      strokeWidth="40"
    />
    <path
      d="M396 470C412 520 440 556 498 572L540 664M632 462C636 520 622 556 592 572L544 664"
      {...line}
      stroke="white"
      strokeWidth="22"
    />
    <path d="M542 740V741M542 850V851M542 960V961" {...line} strokeWidth="18" />
  </>
)

// Traced from a photo, so these shapes are in the photo's own coordinates.
const Face = () => (
  <g transform="translate(184 -59) scale(1.25) rotate(-4 291 409)">
    {/* Ears */}
    <path
      d="M180 232C162 220 146 230 149 254C152 282 164 308 186 312ZM400 224C416 212 434 220 432 244C430 272 418 300 396 304Z"
      {...line}
      fill={SKIN}
      strokeWidth="9"
    />
    <path
      d="M163 246C171 250 174 260 174 274M419 238C411 242 408 252 408 266"
      {...line}
      strokeWidth="6"
    />
    {/* Face */}
    <path
      d="M176 150C190 100 240 84 290 84C345 84 392 104 402 150C406 200 402 260 394 306C386 346 366 376 342 394C312 412 268 412 240 396C212 376 194 346 187 306C178 260 174 200 176 150Z"
      fill={SKIN}
    />
    {/* Short trimmed beard along the jaw, and a slim moustache joined to it */}
    <path
      fill="black"
      d="M178 232C182 262 190 290 202 314C214 340 232 360 254 370C266 375 276 373 291 373C306 373 316 375 328 370C350 360 368 340 380 314C392 290 398 260 402 230C404 262 400 290 394 314C386 350 366 380 342 396C312 412 268 412 240 396C212 380 194 350 187 314C180 290 176 262 178 232Z"
    />
    <path
      fill="black"
      d="M232 366C231 346 230 330 235 318C242 307 264 301 291 303C318 301 340 307 347 318C352 330 351 346 350 366L341 372C344 352 344 336 340 322C326 327 308 328 292 328C276 328 258 327 244 322C240 336 240 352 242 372Z"
    />
    {/* Big smile */}
    <path
      d="M244 316C260 323 274 325 292 325C310 325 324 323 340 316C336 340 316 354 292 354C268 354 248 340 244 316Z"
      fill="white"
      stroke="black"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <path
      d="M292 326V351M269 325L272 349M315 325L312 349"
      stroke="black"
      strokeWidth="2"
    />
    <path d="M280 362C287 364 295 364 302 362" {...line} strokeWidth="5" />
    {/* Nose */}
    <path
      d="M268 262C260 268 260 280 270 282C276 282 280 286 291 287C302 286 306 282 312 282C322 280 322 268 314 262"
      {...line}
      strokeWidth="6"
    />
    {/* Thick, straight eyebrows */}
    <path
      fill="black"
      d="M192 190C204 174 224 168 244 173C258 174 268 176 274 180L271 190C254 187 238 186 224 185C212 185 202 188 192 190ZM390 188C378 171 358 166 338 171C324 172 314 175 308 179L311 189C328 185 344 184 358 183C370 183 380 185 390 188Z"
    />
    {/* Eyes */}
    <path
      className={styles.smilingEyes}
      d="M218 230C224 216 248 216 254 230M330 230C336 216 360 216 366 230"
      {...line}
      strokeWidth="9"
    />
    <g className={styles.openEyes} fill="black">
      <path
        d="M213 222C222 208 248 207 259 221M325 221C336 207 362 208 371 222"
        {...line}
        strokeWidth="7"
      />
      <g className={styles.blink}>
        <ellipse className={styles.eye} cx="236" cy="226" rx="10" ry="11" />
        <ellipse className={styles.eye} cx="348" cy="226" rx="10" ry="11" />
      </g>
    </g>
    {/* Thin aviators, with the double bridge */}
    <path d={LENSES} {...line} stroke={FRAMES} strokeWidth="5" />
    <path
      d="M268 199H316M282 224C286 215 298 215 302 224M187 212L181 210M396 212L400 210"
      {...line}
      stroke={FRAMES}
      strokeWidth="5"
    />
    {/* Sides, fading from black down to skin above the ears */}
    <linearGradient
      id="avatar-fade"
      gradientUnits="userSpaceOnUse"
      x1="0"
      y1="112"
      x2="0"
      y2="222"
    >
      <stop offset="0" />
      <stop offset="0.28" stopOpacity="1" />
      <stop offset="1" stopOpacity="0.12" />
    </linearGradient>
    {[SKIN, "url(#avatar-fade)"].map((fill) => (
      <path
        key={fill}
        fill={fill}
        d="M168 104C166 140 169 190 178 238C181 222 184 206 185 190C187 164 190 146 195 128L185 112ZM407 104C411 140 410 190 401 236C398 218 396 202 394 186C391 162 386 140 374 116Z"
      />
    ))}
    <path
      d="M168 120C167 160 171 200 180 246M407 120C410 160 408 200 400 244"
      {...line}
      strokeWidth="7"
    />
    {/* Short on top, parted and combed over to one side */}
    <path
      fill="black"
      d="M167 132C163 108 168 84 184 70C196 50 220 37 244 36C280 23 330 25 358 40C386 52 404 76 408 98C411 110 410 122 407 132C400 124 392 118 382 118C366 120 344 112 322 110C290 108 250 114 218 98C207 106 200 118 194 134C186 128 176 126 167 132Z"
    />
    <path
      d="M218 98C218 82 224 66 236 54"
      {...line}
      stroke={SKIN}
      strokeWidth="5"
    />
    <path
      d="M238 88C262 64 306 54 344 64M254 98C286 78 334 74 372 90M262 62C286 50 314 46 338 50"
      {...line}
      stroke="white"
      strokeWidth="4"
    />
  </g>
)

const Watch = () => (
  <>
    <path
      d="M384 929L348 1034"
      {...line}
      strokeWidth="50"
      strokeLinecap="butt"
    />
    <path
      d="M384 929L348 1034"
      {...line}
      stroke="black"
      strokeWidth="32"
      strokeLinecap="butt"
    />
    <circle
      cx="367"
      cy="980"
      r="29"
      fill="white"
      stroke="black"
      strokeWidth="11"
    />
    <path d="M367 964V981L378 987" {...line} strokeWidth="6" />
  </>
)

const Guitar = () => (
  // Drawn flat with the strings along y = 0, then tilted up into his lap.
  <g transform="translate(440 1175) rotate(-22)">
    <path d="M190 -24H640V24H190Z" {...line} fill="white" />
    <path
      d="M632 -24L660 -44L776 -38Q790 0 776 38L660 44L632 24Z"
      {...line}
      fill="white"
    />
    {[676, 712, 748].map((x) => (
      <path key={x} d={`M${x} -42V-62M${x} 42V62`} {...line} />
    ))}
    <path
      d="M-100 -178C-20 -178 10 -112 58 -112C100 -112 110 -138 158 -138C226 -138 256 -74 256 0C256 74 226 138 158 138C110 138 100 112 58 112C10 112 -20 178 -100 178C-206 178 -272 96 -272 0C-272 -96 -206 -178 -100 -178Z"
      {...line}
      fill="white"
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
          <clipPath id="avatar-torso">
            <path d="M306 470L388 468L430 560H630L650 446C740 448 780 466 800 512C814 560 826 620 838 694L726 742L710 1020L706 1150C712 1220 714 1270 704 1292C684 1318 650 1326 604 1325C604 1160 590 1100 560 1046L480 972L250 806C240 790 264 772 264 752C264 650 276 560 306 470Z" />
          </clipPath>
          <clipPath id="avatar-sleeve">
            <path d="M292 476C200 500 132 600 86 684C140 698 196 720 246 750C250 650 264 560 292 476Z" />
          </clipPath>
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
          <path fill={SKIN} d="M560 410H622C628 436 630 460 629 482H560Z" />
          <path
            d="M618 396C626 420 632 440 634 466"
            {...line}
            strokeWidth="12"
          />
          <Shirt />
        </g>

        {isPlaying && (
          <g className={styles.guitar}>
            {/* Tidy up what the moving hand and the missing arm leave behind. */}
            <path
              fill="white"
              d="M150 1225H240V1262H150ZM420 1290H600V1372H420Z"
            />
            <path fill="white" d="M440 1040L480 1005L612 1100V1330H440Z" />
            <path d="M440 1333H618" {...line} strokeWidth="14" />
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

        <Watch />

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
