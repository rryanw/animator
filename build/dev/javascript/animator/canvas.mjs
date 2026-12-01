// The canvas animation loop. The renderer is kept out of Lustre's virtual DOM:
// Gleam computes the full curve of every path once (whenever the code or
// `shape_slider` changes) and pushes it here via `setDrawing`. A single
// requestAnimationFrame loop owns the clock and, each frame, reveals a growing
// prefix of the precomputed points straight to the 2D context. So per frame
// there is no geometry work and no vdom diffing — just canvas strokes — which
// is what lets many paths animate at high frames per second.
//
// Values cross the Gleam/JS boundary directly — no JSON: a Gleam record arrives
// as an object with named fields, and a Gleam list is iterable.

import { pose_at } from "./car.mjs";

let canvas = null;
let ctx = null;
// { paths: [{ pts: Float64Array [x0,y0,...], thickness, color, start, end }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;
// The roads the car drives: the drawing's Gleam List(Path), kept as is and
// handed back to car.gleam's pose_at each frame. null until one arrives.
let carRoute = null;
// While the user's code has an error, the car stops where it is (carStopped)
// at the last pose it was drawn in (lastPose), until the code runs again.
let carStopped = false;
let lastPose = null;
// Draw road mode's marker: where the next clicked road will start, or null.
let marker = null;

const TENTHS_PER_SECOND = 10;
// How many frames (about 10 seconds' worth) to wait for the canvas to appear
// before reporting that it hasn't.
const MAX_FRAMES_WITHOUT_CANVAS = 600;

// Replace the drawing being animated. `pathList` is the List(RenderPath) built
// by render.gleam; each path's points are packed into a flat Float64Array so
// the per-frame draw loop touches only contiguous numbers.
export function setDrawing(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    for (const q of p.points) flat.push(q.x, q.y);
    paths.push({
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      start: p.start,
      end: p.end,
    });
  }
  // Keep the current clock across drawing swaps: dragging the shape slider on an
  // already-finished drawing shows the new shape complete, rather than restarting.
  // `endClock` is the moment the last path finishes drawing, past which the frame
  // loop holds time still (see frame).
  drawing = { paths, endClock: drawingEndClock(paths) };
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

// The clock at which every path has fully drawn — the largest per-path finish
// time (u = 1). A path finishes at its `end` time, or right at `start` when it
// has no positive duration (end ≤ start, an instant path). An empty drawing
// has nothing to finish, so time runs on unbounded (Infinity).
function drawingEndClock(paths) {
  let end = Infinity;
  for (const p of paths) {
    const finish = Math.max(p.start, p.end);
    end = end === Infinity ? finish : Math.max(end, finish);
  }
  return end;
}

// Replace the roads the car drives (a Gleam List(Path)). Call this alongside
// setDrawing with the same paths, so the car and the lines match.
export function setCarRoute(paths) {
  carRoute = paths;
}

// Stop the car where it is (true), or let it drive again (false).
export function setCarStopped(stopped) {
  carStopped = stopped;
}

// Show Draw road mode's marker at (x, y) in world units, or hide it.
export function setMarker(x, y, visible) {
  marker = visible ? { x, y } : null;
}

// Jump the animation to time `t` (tenths of a second), such as the start of a
// road that was just added, so only that road plays rather than everything.
export function setClock(t) {
  const end = drawing ? drawing.endClock : Infinity;
  clock = clamp(t, 0, end);
}

export function setSpeed(r) {
  rate = r;
}

// Jump the animation back to the start (empty canvas).
export function resetClock() {
  clock = 0;
}

// Jump to where a drawing playing at `rate` begins: the start (empty canvas) when
// playing forward, or the end (complete drawing) when playing backward, so a
// negative speed has something to rewind. An empty drawing has no end, so it
// always starts at 0.
export function restartClock(rate) {
  const end = drawing ? drawing.endClock : Infinity;
  clock = rate < 0 && end !== Infinity ? end : 0;
}

// Whether a drawing playing at `rate` has run out: forward at its end, or
// backward at its start. A zero rate is never finished, since it isn't moving.
export function isFinished(rate) {
  if (!drawing) return false;
  if (rate > 0) return clock >= drawing.endClock;
  if (rate < 0) return clock <= 0;
  return false;
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  // The clock runs forward, each path drawing in over its window and then
  // staying; there is no loop back to an empty canvas. It is bounded at both
  // ends: reverse rewinds only as far as the start (0), and forward stops the
  // instant the last path has fully drawn (endClock), so time never runs on past
  // a finished drawing.
  clock += dt * rate * TENTHS_PER_SECOND;
  clock = clamp(clock, 0, drawing.endClock);
  render();
  requestAnimationFrame(frame);
}

// Match the backing store to the element's CSS size (× device pixel ratio) so
// the drawing stays crisp; only touched when the size actually changes.
function ensureSize() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
}

// Find the page's canvas, which Lustre can add to the page after the first drawing
// arrives. Returns whether it is there.
function findCanvas() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    framesWithoutCanvas += 1;
    if (framesWithoutCanvas === MAX_FRAMES_WITHOUT_CANVAS) {
      console.error('The page has no <canvas id="animation-canvas"> element to draw on.');
    }
    return false;
  }
  if (el !== canvas) {
    canvas = el;
    ctx = canvas.getContext("2d");
  }
  return true;
}

function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  // Draw functions work in a 0..1000 world centred on the origin: scale it to
  // fill the canvas and translate (0, 0) to the middle, so positive coordinates
  // run toward the bottom-right corner.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const p of drawing.paths) {
    // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
    // rate. A path is complete once u reaches 1.
    const u = penU(p);
    // `u` clamps to 0 both before a path starts and at the very instant it
    // does, so it can't tell "not yet" from "just begun". Gate on the start
    // time instead, so a just-begun path is shown at rest at u = 0
    // rather than staying hidden until the clock advances.
    if (clock >= p.start) {
      drawUpToU(p, u);
    }
  }
  if (marker) drawMarker(marker.x, marker.y);
  // The car goes last, so it is drawn on top of the roads. It reads the same
  // clock as the lines, so it is always at the tip of the one being drawn.
  // While the code has an error, it stays stopped at its last pose.
  if (carStopped) {
    if (lastPose) drawCar(lastPose.x, lastPose.y, lastPose.heading);
    return;
  }
  if (carRoute === null) return;
  const pose = pose_at(carRoute, clock);
  lastPose = pose.visible ? pose : null;
  if (pose.visible) drawCar(pose.x, pose.y, pose.heading);
}

// A ring with a dot in it, where the next clicked road will start.
function drawMarker(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, 2 * Math.PI);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#7fd1ff";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 3, 0, 2 * Math.PI);
  ctx.fillStyle = "#7fd1ff";
  ctx.fill();
}

// The car's size, in the same 0..1000 world units as the drawing.
const CAR_LENGTH = 36;
const CAR_WIDTH = 20;
const WHEEL_LENGTH = 9;
const WHEEL_WIDTH = 4;

// Draw a small top-down car centred on (x, y), facing `heading` radians (0 is
// right, +x). Drawn facing right and then rotated, so the front is at +x.
function drawCar(x, y, heading) {
  const L = CAR_LENGTH;
  const W = CAR_WIDTH;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(heading);
  // Four wheels, poking out past the sides of the body.
  ctx.fillStyle = "#222222";
  for (const wx of [-L * 0.3, L * 0.3]) {
    for (const wy of [-W / 2, W / 2]) {
      ctx.fillRect(wx - WHEEL_LENGTH / 2, wy - WHEEL_WIDTH / 2, WHEEL_LENGTH, WHEEL_WIDTH);
    }
  }
  // The body.
  ctx.fillStyle = "#e0533d";
  ctx.strokeStyle = "#7a2418";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(-L / 2, -W / 2, L, W, 5);
  ctx.fill();
  ctx.stroke();
  // A windshield toward the front, so you can tell which way it's going.
  ctx.fillStyle = "#bfe3f2";
  ctx.fillRect(L * 0.08, -W / 2 + 3, L * 0.16, W - 6);
  ctx.restore();
}

// How much of a path is revealed now: its parameter u ∈ [0, 1], advancing
// linearly from its start time to its end time — 0 before it starts, 1 once
// done. A path with no positive duration (end ≤ start) appears complete the
// moment it starts.
function penU(p) {
  const duration = p.end - p.start;
  if (duration <= 0) return clock >= p.start ? 1 : 0;
  const u = (clock - p.start) / duration;
  return u < 0 ? 0 : u > 1 ? 1 : u;
}

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

// Stroke the first `u` fraction of a path's polyline, interpolating the final
// partial segment so the curve reveals smoothly rather than a vertex at a time.
function drawUpToU(p, u) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 1; i <= k; i++) ctx.lineTo(pts[2 * i], pts[2 * i + 1]);
  const frac = f - k;
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    ctx.lineTo(ax + (bx - ax) * frac, ay + (by - ay) * frac);
  }
  ctx.lineWidth = p.thickness;
  ctx.strokeStyle = p.color;
  ctx.stroke();
}

