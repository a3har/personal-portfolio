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
const STUBBLE = "#4E3325"
const GOLD = "#7A4E08"
const LENSES =
  "M270 368C292 352 322 346 342 350C350 352 350 364 348 376C344 406 330 428 308 430C284 430 268 404 268 382C268 376 268 370 270 368ZM370 344C392 332 424 326 446 330C458 332 458 350 456 366C452 388 436 404 416 405C392 404 374 380 369 358C368 350 367 346 370 344Z"

// Neck, front arm with hand, and the arm he leans on. The edges sit under the
// black lines of the drawing.
const SKIN_AREAS =
  "M474 396L440 432L388 476L425 550L537 580L622 555L634 470V432L600 400Z" +
  "M75 695L160 690L262 750L230 795L480 985L555 1050L602 1130V1325L570 1345L556 1335L540 1356L520 1322L497 1343L474 1322L452 1343L436 1340L432 1300L436 1060L410 1050L100 965L40 930L18 880L30 830Z" +
  "M739 745L780 700L850 680L880 870L895 1050L910 1293L808 1305L800 1200L738 800Z"

const Shirt = () => (
  <>
    <g clipPath="url(#avatar-shirt)">
      <path
        d="M190 440L-10 810M258 440L68 810M322 440L146 810M330 560C326 760 318 900 300 1000M400 480C396 760 392 900 392 1000M470 560C466 800 462 1000 460 1100M612 560C620 800 616 1100 612 1360M690 430C700 700 690 1100 680 1360M765 430C775 600 770 700 752 760M835 470C850 600 850 680 838 760"
        stroke="white"
        strokeWidth="34"
      />
      <path
        d="M224 440L28 810M290 440L107 810M362 440L222 790M364 500C364 700 358 900 346 1000M436 520C432 760 428 900 426 1050M652 500C660 800 654 1100 646 1360M728 430C738 700 728 1100 716 1360M801 440C813 600 810 700 796 760"
        stroke="white"
        strokeWidth="7"
      />
      <path d="M508 560H580V1360H500Z" fill="white" />
      <path d="M508 560L500 1360M580 560V1360" stroke="black" strokeWidth="7" />
    </g>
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
  <g transform="translate(76 -233) scale(1.25)">
    {/* Ears */}
    <path
      d="M262 402C246 390 230 398 231 416C232 442 246 474 276 480ZM468 352C482 336 500 342 500 366C499 394 490 424 472 432Z"
      {...line}
      fill={SKIN}
      strokeWidth="9"
    />
    <path
      d="M242 412C250 414 256 424 257 438M490 358C483 362 480 374 480 386"
      {...line}
      strokeWidth="6"
    />
    {/* Face */}
    <path
      d="M252 290C256 260 300 240 350 240C410 240 462 270 470 330C476 380 476 430 466 474C456 512 430 538 396 547C366 553 332 542 308 518C280 488 264 440 258 400Z"
      fill={SKIN}
    />
    {/* Short beard */}
    <path
      fill={STUBBLE}
      d="M258 396C266 420 276 446 296 458C304 462 310 460 318 452C330 442 348 440 366 444C380 436 404 428 424 430C434 430 440 432 446 428C460 416 468 396 473 368C478 410 474 446 466 474C456 512 430 538 396 547C366 553 332 542 308 518C280 488 264 440 258 396Z"
    />
    {/* Moustache */}
    <path
      fill="#2B1A13"
      d="M312 462C324 444 346 438 366 443C384 433 414 426 438 436C426 444 410 448 394 454C368 462 338 464 312 462Z"
    />
    {/* Closed smile, a little higher on one side */}
    <path
      d="M334 463C356 468 392 464 418 448C412 474 394 484 374 485C354 485 342 476 334 463Z"
      fill="#B8685C"
    />
    <path
      d="M320 456C330 463 342 467 358 467C388 467 414 456 434 438"
      {...line}
      strokeWidth="7"
    />
    {/* Nose */}
    <path
      d="M352 392C346 404 342 416 350 424C356 430 366 428 374 426C380 428 392 424 394 414"
      {...line}
      strokeWidth="7"
    />
    {/* Glasses lenses sit behind the eyes so they stay crisp */}
    <path d={LENSES} fill="white" fillOpacity="0.22" />
    {/* Eyebrows */}
    <path
      d="M276 356C290 342 312 338 336 344M370 332C388 318 414 312 440 320"
      {...line}
      strokeWidth="10"
    />
    {/* Eyes */}
    <path
      className={styles.smilingEyes}
      d="M292 390C300 376 320 374 330 384M396 364C404 350 424 348 434 358"
      {...line}
      strokeWidth="9"
    />
    <g className={styles.openEyes} fill="black">
      <path
        d="M288 380C298 366 322 364 336 376M390 356C402 342 426 340 438 350"
        {...line}
        strokeWidth="7"
      />
      <g className={styles.blink}>
        <ellipse className={styles.eye} cx="312" cy="386" rx="10" ry="11" />
        <ellipse className={styles.eye} cx="413" cy="362" rx="10" ry="11" />
      </g>
    </g>
    {/* Thin gold aviators, with the double bridge */}
    <path d={LENSES} {...line} stroke={GOLD} strokeWidth="6" />
    <path
      d="M340 350L372 341M348 370C352 362 364 359 370 363M268 380L254 388M456 344L470 346"
      {...line}
      stroke={GOLD}
      strokeWidth="6"
    />
    {/* Tall wavy hair, swept over to one side */}
    <path
      fill="black"
      d="M260 402C250 388 244 376 240 362C226 352 216 338 214 322C202 310 196 296 200 282C192 268 196 250 206 242C204 222 216 206 232 202C236 186 254 176 272 178C286 164 312 160 330 168C350 162 372 166 384 176C402 172 424 180 432 194C450 196 464 212 464 230C476 246 476 268 470 282C476 304 474 328 469 350C462 334 458 318 448 306C436 308 424 304 416 298C398 300 380 290 370 274C356 262 338 256 322 260C300 262 284 274 274 290C262 306 258 324 260 344C262 366 264 386 260 402Z"
    />
    <path
      d="M222 262C226 234 250 212 280 212M238 306C236 268 262 236 300 234C336 232 352 250 372 262M312 196C344 188 378 204 394 232C404 250 420 262 440 264M392 196C420 204 442 224 448 246"
      {...line}
      stroke="#6B6560"
      strokeWidth="4"
    />
  </g>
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
          <clipPath id="avatar-shirt">
            <path d="M388 468C330 470 290 482 250 504C190 540 130 612 88 684L240 744L240 790L262 812L480 972L560 1046C590 1100 604 1160 604 1325C650 1326 684 1318 704 1292C714 1270 712 1220 706 1150L710 1020L726 742L838 694C826 620 814 560 800 512C780 466 740 448 650 446L630 560H430Z" />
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
