import { shuffleArray } from "@/lib/shuffleArray"

// Things a visitor might be looking at, besides text.
const OBJECTS =
  "img, svg, video, canvas, iframe, button, input, textarea, select"
// Room to leave around them.
const MARGIN = 5
// Keeps clear of the menu at the top.
const TOP = 120
const STEP = 8

const overlaps = (a, b) =>
  a.left < b.right + MARGIN &&
  a.right > b.left - MARGIN &&
  a.top < b.bottom + MARGIN &&
  a.bottom > b.top - MARGIN

// Where the text and pictures on screen are right now.
function getContentBoxes() {
  const isOnScreen = (box) =>
    box.bottom > 0 && box.top < window.innerHeight && box.width > 0
  const boxes = []
  const range = document.createRange()
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    (node) =>
      node.data.trim() && isOnScreen(node.parentElement.getBoundingClientRect())
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT
  )
  while (walker.nextNode()) {
    range.selectNodeContents(walker.currentNode)
    boxes.push(...range.getClientRects())
  }
  document
    .querySelectorAll(OBJECTS)
    .forEach((element) => boxes.push(element.getBoundingClientRect()))
  // Bullets aren't text, so look for them beside the first line.
  document.querySelectorAll("li").forEach((item) => {
    const { left, top } = item.getBoundingClientRect()
    boxes.push(new DOMRect(left - 24, top, 52, 28))
  })
  return boxes.filter(isOnScreen)
}

// True if there's nothing here but the page itself, so no cards or panels.
function isPlainPage({ left, top, width, height }) {
  const page = document.documentElement.clientWidth
  const points = [0.1, 0.5, 0.9].flatMap((x) =>
    [0.1, 0.5, 0.9].map((y) => [left + width * x, top + height * y])
  )
  return points.every(([x, y]) =>
    document.elementsFromPoint(x, y).every((element) => {
      if (element.getBoundingClientRect().width >= page) return true
      const style = getComputedStyle(element)
      return (
        style.backgroundColor === "rgba(0, 0, 0, 0)" &&
        style.backgroundImage === "none" &&
        style.borderWidth === "0px"
      )
    })
  )
}

// Finds somewhere along the edges of the screen that covers nothing. `sizes`
// lists what would fit, best first, as the width and height needed on each side.
// Returns null if it's all taken.
export function findEmptySpot(sizes) {
  const content = getContentBoxes()
  for (const size of sizes) {
    const spot = findSpotFor(size, content)
    if (spot) return spot
  }
  // On a phone, cards can fill the whole width. Their blank parts will do.
  return findSpotFor(sizes[sizes.length - 1], content, () => true)
}

function findSpotFor(sizes, content, isAllowed = isPlainPage) {
  const width = document.documentElement.clientWidth
  const height = window.innerHeight
  const spots = []
  const add = (side, left, top) => {
    const size = sizes[side]
    const box = {
      left,
      top,
      right: left + size.width,
      bottom: top + size.height,
    }
    if (!content.some((other) => overlaps(box, other))) {
      spots.push({ side, left, top, ...size })
    }
  }

  for (const side of ["left", "right"]) {
    const left = side === "left" ? 0 : width - sizes[side].width
    const last = height - sizes[side].height - STEP
    for (let top = TOP; top <= last; top += STEP) add(side, left, top)
  }
  const { bottom } = sizes
  const last = width - bottom.width - STEP
  for (let left = STEP; left <= last; left += STEP) {
    add("bottom", left, height - bottom.height)
  }

  // Pick the side first, so that a side with more room doesn't always win.
  const order = {
    left: Math.random(),
    right: Math.random(),
    bottom: Math.random(),
  }
  return (
    shuffleArray(spots)
      .sort((a, b) => order[a.side] - order[b.side])
      .find(isAllowed) || null
  )
}
