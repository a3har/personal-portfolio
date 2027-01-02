import {
  BEARD,
  BODY_FILL,
  BODY_LINES,
  FACE_DETAILS,
  FACE_FILL,
  GLASSES,
  HEAD_LINES,
  LEFT_BROW,
  RIGHT_BROW,
  SMILING_EYES,
} from "@/components/avatar/paths"
import styles from "@/styles/LivingAvatar.module.css"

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

export const Note = ({ className, x, y, double }) => (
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

export const SpotifyIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 168 168" role="presentation">
    <path
      fill="#1ED760"
      d="M83.996.277C37.747.277.253 37.77.253 84.019c0 46.251 37.494 83.741 83.743 83.741 46.254 0 83.744-37.49 83.744-83.741 0-46.246-37.49-83.738-83.745-83.738l.001-.004zm38.404 120.78a5.217 5.217 0 01-7.18 1.73c-19.662-12.01-44.414-14.73-73.564-8.07a5.222 5.222 0 01-6.249-3.93 5.213 5.213 0 013.926-6.25c31.9-7.291 59.263-4.15 81.337 9.34 2.46 1.51 3.24 4.72 1.73 7.18zm10.25-22.805c-1.89 3.075-5.91 4.045-8.98 2.155-22.51-13.839-56.823-17.846-83.448-9.764-3.453 1.043-7.1-.903-8.148-4.35a6.538 6.538 0 014.354-8.143c30.413-9.228 68.222-4.758 94.072 11.127 3.07 1.89 4.04 5.91 2.15 8.976v-.001zm.88-23.744c-26.99-16.031-71.52-17.505-97.289-9.684-4.138 1.255-8.514-1.081-9.768-5.219a7.835 7.835 0 015.221-9.771c29.581-8.98 78.756-7.245 109.83 11.202a7.823 7.823 0 012.74 10.733c-2.2 3.722-7.02 4.949-10.73 2.739z"
    />
  </svg>
)

// A hand closed around something: the guitar neck, or a mug.
const FIST =
  "M905 1020C890 985 896 950 912 938C922 930 934 938 936 950C938 930 960 922 966 942C972 922 992 920 998 938C1010 926 1026 936 1024 956C1022 990 1010 1020 990 1036C965 1052 925 1050 905 1020Z"

// Arms are drawn as one fat black line with a slightly thinner white one on top.
const arm = { ...line, strokeWidth: 122, strokeLinecap: "butt" }
const armFill = { ...arm, stroke: "white", strokeWidth: 90 }

export const Defs = () => (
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
)

export const Body = ({ hideArm }) => (
  <g mask={hideArm ? "url(#avatar-no-arm)" : undefined}>
    <path id="avatar-body-fill" fill="white" fillRule="evenodd" d={BODY_FILL} />
    <path
      id="avatar-body-lines"
      fill="black"
      fillRule="evenodd"
      d={BODY_LINES}
    />
  </g>
)

// Where the arm he leans on used to cross his leg.
const LegLine = () => (
  <path
    d="M718 1309C760 1319 800 1312 850 1301C890 1294 920 1292 950 1289"
    {...line}
    strokeWidth="13"
  />
)

// Sits behind his leg until he picks it up.
export const LeaningGuitar = () => (
  <g transform="translate(1135 1130) rotate(-76) scale(0.8) rotate(22) translate(-440 -1175)">
    <Guitar />
  </g>
)

// Drawn before the body, so his sleeve covers the top of the arm.
export const GuitarArm = () => (
  <g className={styles.guitar}>
    <path d={FRET_ARM} {...arm} />
    <path d={FRET_ARM} {...armFill} />
  </g>
)

export const HeldGuitar = ({ strumRef }) => (
  <g className={styles.guitar}>
    {/* Tidy up what the moving hand and the missing arm leave behind. */}
    <path fill="white" d="M150 1225H240V1262H150ZM420 1290H600V1372H420Z" />
    <path
      fill="black"
      d="M440 1040L480 1005L604 1100V1341C540 1345 480 1330 440 1300Z"
    />
    <path d="M472 1336L486 1374" {...line} strokeWidth="14" />
    <LegLine />
    <Guitar />
    <g className={styles.fretHand}>
      <path d={FIST} {...line} fill="white" />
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
    <g ref={strumRef} className={styles.strumHand}>
      <path
        d="M442 1050C430 1110 445 1140 439 1190C432 1250 426 1300 437 1338C447 1354 467 1325 474 1290L486 1230L482 1300C480 1350 512 1350 518 1300L530 1242L526 1310C528 1368 555 1365 556 1310L563 1246L565 1315C568 1350 584 1342 586 1310C592 1230 592 1140 545 1074"
        {...line}
        fill="white"
      />
    </g>
  </g>
)

const UPPER_ARM = "M804 690C812 780 838 850 886 880"
const RAISED_FOREARM = "M868 850C930 905 970 830 990 700"

// The same arm bent upwards, for waving and for the coffee.
export const RaisedArm = ({ waving }) => {
  const wave = waving ? styles.waveArm : undefined
  return (
    <>
      <path d={UPPER_ARM} {...arm} strokeLinecap="round" />
      <path
        d={RAISED_FOREARM}
        {...arm}
        strokeLinecap="round"
        className={wave}
      />
      <path d={UPPER_ARM} {...armFill} strokeLinecap="round" />
      <path
        d={RAISED_FOREARM}
        {...armFill}
        strokeLinecap="round"
        className={wave}
      />
    </>
  )
}

export const WavingHand = () => (
  <>
    <LegLine />
    <g className={styles.waveArm}>
      <path
        d="M948 690C936 650 918 628 902 606C890 588 912 572 928 588L956 616L946 520C944 498 972 494 977 516L988 584L992 496C993 474 1020 474 1021 496L1020 586L1038 512C1043 491 1068 497 1065 518L1052 604L1072 556C1081 537 1103 547 1097 566C1086 606 1070 650 1040 700"
        {...line}
        fill="white"
      />
    </g>
  </>
)

export const Coffee = () => (
  <>
    <LegLine />
    <g className={styles.sip}>
      <g className="text-black dark:text-white">
        {[960, 1000, 1040].map((x, i) => (
          <path
            key={x}
            className={styles.steam}
            style={{ animationDelay: `${i * 0.5}s` }}
            d={`M${x} 570C${x - 24} 545 ${x + 24} 520 ${x} 490`}
            {...line}
            stroke="currentColor"
            strokeWidth="11"
          />
        ))}
      </g>
      <path
        d="M1052 628C1106 618 1106 704 1046 700"
        {...line}
        strokeWidth="18"
      />
      <path
        d="M936 598H1060L1050 732Q1048 750 1030 750H966Q948 750 946 732Z"
        {...line}
        fill="white"
      />
      <g transform="translate(18 -272)">
        <path d={FIST} {...line} fill="white" />
        <path
          d="M936 950L944 985M966 942L972 975M998 938L1000 966"
          {...line}
          strokeWidth="12"
        />
      </g>
    </g>
  </>
)

// Seen from behind, so it hides the hand that is typing.
export const Laptop = () => (
  <g className={styles.guitar}>
    <path
      d="M628 1000Q626 980 646 979L990 962Q1010 961 1012 981L1034 1262L652 1290Z"
      {...line}
      fill="white"
    />
    <path
      d="M634 1288L1052 1258Q1062 1282 1040 1286L662 1314Q638 1316 634 1288Z"
      {...line}
      fill="white"
    />
    <path
      d="M796 1094L760 1132L800 1164M874 1088L912 1120L878 1158M850 1078L824 1174"
      {...line}
      strokeWidth="14"
    />
  </g>
)

// The part of the bed behind him.
export const BedBack = () => (
  <g className={styles.bed}>
    <path
      d="M78 1700V470Q78 392 156 392H1149Q1227 392 1227 470V1700Z"
      {...line}
      fill="white"
    />
    <path
      d="M140 700V500Q140 454 186 454H1119Q1165 454 1165 500V700"
      {...line}
    />
    <path
      d="M236 420C214 372 262 340 330 352C470 334 720 334 850 352C922 340 968 372 944 420C962 500 962 600 944 680C968 730 922 760 850 748H330C262 760 214 730 236 680C218 600 218 500 236 420Z"
      {...line}
      fill="white"
    />
    <path
      d="M262 392L300 432M918 392L880 432M268 540L304 548M912 540L876 548"
      {...line}
      strokeWidth="12"
    />
  </g>
)

export const Fingers = ({ x }) => (
  <path
    transform={`translate(${x} 0)`}
    d="M0 700C-4 660 40 656 42 690C44 652 88 652 88 690C90 654 132 656 130 692C134 664 168 668 166 702V752C164 786 130 784 128 756C124 790 88 790 86 758C82 790 44 790 42 756C36 784 2 782 0 750ZM42 690V756M88 690V758M130 692V756"
    {...line}
    strokeWidth="14"
    fill="white"
  />
)

// The blanket comes up from behind the foot of the bed, which stays in front.
export const BedFront = () => (
  <>
    <clipPath id="avatar-blanket">
      <path d="M-200 0H1505V1640H-200Z" />
    </clipPath>
    <g clipPath="url(#avatar-blanket)">
      <g className={styles.blanket}>
        <path
          d="M52 760C200 716 400 700 590 700C790 700 1080 716 1253 760L1268 1700H37Z"
          {...line}
          fill="white"
        />
        {/* Two wide stripes, bending over him. */}
        <path
          d="M48 1010C300 950 980 950 1257 1010L1259 1100C980 1040 300 1040 46 1100ZM44 1190C300 1130 980 1130 1260 1190L1261 1230C980 1170 300 1170 43 1230Z"
          fill="black"
        />
        {/* His feet. */}
        <path
          d="M400 1660C396 1500 430 1420 500 1420C570 1420 600 1480 610 1560C624 1480 660 1420 730 1420C800 1420 834 1500 830 1660"
          {...line}
        />
        <path
          d="M330 1330C310 1400 306 1480 312 1560M900 1330C922 1400 926 1480 918 1560"
          {...line}
          strokeWidth="12"
        />
        {/* The sheet, folded over the top. */}
        <path
          d="M52 760C200 716 400 690 590 690C790 690 1080 716 1253 760L1257 890C1080 846 790 830 590 830C400 830 200 846 48 890Z"
          {...line}
          fill="white"
        />
        <Fingers x={290} />
        <Fingers x={760} />
      </g>
    </g>
    <g className={styles.bed}>
      <path
        d="M70 1790H150V1890H70ZM1155 1790H1235V1890H1155Z"
        {...line}
        fill="white"
      />
      <path
        d="M36 1640Q36 1590 86 1590H1219Q1269 1590 1269 1640V1810H36Z"
        {...line}
        fill="white"
      />
      <path d="M96 1700H1209" {...line} strokeWidth="12" />
    </g>
  </>
)

export const Zs = () => (
  <g className="text-black dark:text-white">
    {[0, 1, 2].map((i) => (
      <g
        key={i}
        transform={`translate(${820 + i * 70} ${280 - i * 50}) scale(${
          0.9 + i * 0.25
        })`}
      >
        <path
          className={styles.z}
          style={{ animationDelay: `${i * 0.8}s` }}
          d="M0 0H44L0 54H46"
          {...line}
          stroke="currentColor"
          strokeWidth="13"
        />
      </g>
    ))}
  </g>
)

const LEFT_LENS =
  "M484 226C490 206 540 202 580 210C604 216 608 236 600 262C590 296 570 316 540 316C506 314 486 296 480 262C478 246 480 236 484 226Z"
const RIGHT_LENS =
  "M646 218C660 204 700 198 724 204C742 212 742 240 736 264C726 296 708 308 684 306C660 302 646 284 642 256C640 238 640 226 646 218Z"

export const Head = ({ blinkRef, leftBrowRef, rightBrowRef }) => (
  <g className={styles.head}>
    <g className={styles.temper}>
      <path fill="white" fillRule="evenodd" d={FACE_FILL} />
      <path fill="black" fillRule="evenodd" d={HEAD_LINES} />
      <path fill="black" fillRule="evenodd" d={FACE_DETAILS} />
      <path className={styles.smilingEyes} fill="black" d={SMILING_EYES} />
      <path
        className={styles.sleepingEyes}
        d="M520 256Q546 284 572 256M650 256Q668 280 686 256"
        {...line}
        strokeWidth="13"
      />
      <g className={styles.openEyes} fill="black">
        <g ref={blinkRef}>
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
      </g>
      {/* Heavy eyelids, for when he has had enough. */}
      <g className={styles.eyelids}>
        <path d="M508 226H588V254H508ZM640 226H696V254H640Z" fill="white" />
        <path
          d="M516 250Q546 244 578 254M648 254Q668 246 690 250"
          {...line}
          strokeWidth="12"
        />
      </g>
      {/* Fed up: brows pulled down hard over the eyes. */}
      <g className={styles.glare}>
        <path d="M506 222H586V264L506 234ZM640 264V222H698V236Z" fill="white" />
        <path d="M512 216L584 246M646 246L698 218" {...line} strokeWidth="20" />
      </g>
      <g className={styles.leftBrow}>
        <path ref={leftBrowRef} fill="black" d={LEFT_BROW} />
      </g>
      <g className={styles.rightBrow}>
        <path ref={rightBrowRef} fill="black" d={RIGHT_BROW} />
      </g>
      <path fill="black" fillRule="evenodd" d={BEARD} />
      {/* The grin closes when he's asleep or annoyed. */}
      <path
        className={styles.closedMouth}
        d="M512 362C514 322 560 314 604 316C650 314 696 330 696 366C694 398 652 410 604 408C556 406 512 398 512 362Z"
        fill="black"
      />
      <g {...line} stroke="white" strokeWidth="11">
        <path className={styles.sleepingMouth} d="M566 358Q606 384 646 352" />
        <path className={styles.flatMouth} d="M568 364Q606 362 646 352" />
        <path className={styles.frown} d="M566 376Q602 342 646 366" />
      </g>
      {/* Scared: eyes like saucers and a mouth to match. */}
      <g className={styles.scaredFace}>
        <path d="M500 218H596V306H500ZM638 218H700V304H638Z" fill="white" />
        <g {...line} strokeWidth="11" fill="white">
          <ellipse cx="546" cy="262" rx="36" ry="38" />
          <ellipse cx="669" cy="260" rx="24" ry="36" />
        </g>
        <circle cx="550" cy="264" r="9" fill="black" />
        <circle cx="672" cy="262" r="8" fill="black" />
        <ellipse
          cx="606"
          cy="362"
          rx="30"
          ry="27"
          stroke="white"
          strokeWidth="11"
          fill="black"
        />
      </g>
      <g className={styles.glasses}>
        <g className={styles.shades}>
          <path d={LEFT_LENS} fill="black" stroke="white" strokeWidth="14" />
          <path d={RIGHT_LENS} fill="black" stroke="white" strokeWidth="14" />
          <path
            className={styles.glint}
            d="M506 262L540 226M530 270L562 236M662 250L684 224"
            {...line}
            stroke="white"
            strokeWidth="8"
          />
        </g>
        <path fill="black" fillRule="evenodd" d={GLASSES} />
      </g>
    </g>
  </g>
)
