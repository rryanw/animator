//# sourceMappingURL=car.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import { atan2 } from "./car_ffi.mjs";
import { Ok, CustomType as $CustomType, divideFloat } from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Line, Point } from "./shape.mjs";

export class Pose extends $CustomType {
  constructor(x, y, heading, visible) {
    super();
    this.x = x;
    this.y = y;
    this.heading = heading;
    this.visible = visible;
  }
}
export const Pose$Pose = (x, y, heading, visible) =>
  new Pose(x, y, heading, visible);
export const Pose$isPose = (value) => value instanceof Pose;
export const Pose$Pose$x = (value) => value.x;
export const Pose$Pose$0 = (value) => value.x;
export const Pose$Pose$y = (value) => value.y;
export const Pose$Pose$1 = (value) => value.y;
export const Pose$Pose$heading = (value) => value.heading;
export const Pose$Pose$2 = (value) => value.heading;
export const Pose$Pose$visible = (value) => value.visible;
export const Pose$Pose$3 = (value) => value.visible;

/**
 * The point a fraction `t` of the way from `a` to `b`: P(t) = A + t (B - A).
 * t = 0 gives `a` and t = 1 gives `b`.
 */
export function point_at(a, b, t) {
  return new Point(a.x + (t * (b.x - a.x)), a.y + (t * (b.y - a.y)));
}

/**
 * The direction of travel from `a` to `b`: atan2(By - Ay, Bx - Ax).
 * A zero-length road has no direction, so it faces right (0.0).
 */
export function heading(a, b) {
  return atan2(b.y - a.y, b.x - a.x);
}

/**
 * The length of the road from `a` to `b`.
 */
export function length(a, b) {
  let dx = b.x - a.x;
  let dy = b.y - a.y;
  let $ = $float.square_root((dx * dx) + (dy * dy));
  if ($ instanceof Ok) {
    let l = $[0];
    return l;
  } else {
    return 0.0;
  }
}

/**
 * How far along its road the car is at `clock`, from 0.0 to 1.0. This matches
 * how canvas.mjs reveals a path, so the car sits exactly on the tip of the
 * line: it runs linearly from the path's start time to its end time, and a
 * path with no positive duration (end <= start) is complete at once.
 */
export function progress(path, clock) {
  let duration = path.end - path.start;
  let $ = duration <= 0.0;
  if ($) {
    let $1 = clock >= path.start;
    if ($1) {
      return 1.0;
    } else {
      return 0.0;
    }
  } else {
    return $float.clamp(divideFloat((clock - path.start), duration), 0.0, 1.0);
  }
}

/**
 * The car crossing the gap from `from` (where its last road ended, at time
 * `leave`) to `to` (where the next road starts, at time `arrive`), moving at
 * a steady pace so that it gets there exactly at `arrive`. It faces the way
 * it is crossing; when the two ends meet there is no direction to face, so it
 * keeps `fallback_heading` (the heading of the road it just finished).
 */
export function cross_gap(from, to, leave, arrive, clock, fallback_heading) {
  let _block;
  let $ = (arrive - leave) <= 0.0;
  if ($) {
    _block = 1.0;
  } else {
    _block = $float.clamp(
      divideFloat((clock - leave), (arrive - leave)),
      0.0,
      1.0,
    );
  }
  let t = _block;
  let p = point_at(from, to, t);
  let _block$1;
  let $1 = length(from, to) === 0.0;
  if ($1) {
    _block$1 = fallback_heading;
  } else {
    _block$1 = heading(from, to);
  }
  let facing = _block$1;
  return new Pose(p.x, p.y, facing, true);
}

function next_road(paths, clock) {
  return $list.fold(
    paths,
    Option$None$const,
    (best, path) => {
      let $ = path.start > clock;
      if ($) {
        if (best instanceof Some) {
          let b = best[0];
          let $1 = path.start < b.start;
          if ($1) {
            return new Some(path);
          } else {
            return best;
          }
        } else {
          return new Some(path);
        }
      } else {
        return best;
      }
    },
  );
}

function current_road(paths, clock) {
  return $list.fold(
    paths,
    Option$None$const,
    (best, path) => {
      let $ = path.start <= clock;
      if ($) {
        if (best instanceof Some) {
          let b = best[0];
          let $1 = path.start >= b.start;
          if ($1) {
            return new Some(path);
          } else {
            return best;
          }
        } else {
          return new Some(path);
        }
      } else {
        return best;
      }
    },
  );
}

/**
 * Where the car is at `clock`, driving the drawing's roads.
 *
 * The car is on the road that started most recently (the latest start time
 * that is not after `clock`; on a tie, the later one in the list), at the tip
 * of that road's line. Before any road starts, or with no roads at all, there
 * is no car.
 *
 * Once its road finishes, the car drives straight across the gap to where the
 * next road begins (the earliest start time still to come; on a tie, the
 * earlier one in the list), timed to arrive just as that road starts. With no
 * road still to come, it parks at the end of its road.
 */
export function pose_at(paths, clock) {
  let $ = current_road(paths, clock);
  if ($ instanceof Some) {
    let path = $[0];
    let $1 = path.shape;
    let a = $1.start;
    let b = $1.end;
    let road_heading = heading(a, b);
    let finish = $float.max(path.start, path.end);
    let $2 = clock >= finish;
    let $3 = next_road(paths, clock);
    if ($2 && $3 instanceof Some) {
      let next = $3[0];
      let $4 = next.shape;
      let c = $4.start;
      return cross_gap(b, c, finish, next.start, clock, road_heading);
    } else {
      let p = point_at(a, b, progress(path, clock));
      return new Pose(p.x, p.y, road_heading, true);
    }
  } else {
    return new Pose(0.0, 0.0, 0.0, false);
  }
}
