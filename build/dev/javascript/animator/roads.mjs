//# sourceMappingURL=roads.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Point } from "./shape.mjs";

const footer = "  ]\n}";

/**
 * The start of the roads function, up to its list's opening bracket. Click
 * edits look for this exact text, so reformatting it turns them off (and the
 * app says so) rather than editing the wrong place.
 */
export const header = "fn roads() -> List(Path) {\n  [\n";

/**
 * What the user's own draw function is renamed to when roads are added to
 * it, so the new draw can be their drawing plus the roads.
 */
export const base_name = "draw_without_roads";

/**
 * How thick a clicked road is.
 */
export const thickness = 4;

/**
 * How fast clicked roads are drawn, in world units per tenth of a second, so
 * that the car drives every road at the same steady speed: a road's duration
 * is its length over this pace (Δt = L / v).
 */
export const pace = 25.0;

/**
 * How far apart the points a click snaps to are, in world units, so the code
 * has round numbers.
 */
export const grid = 10;

/**
 * Whether the code has a roads function that click edits can find.
 */
export function has_roads(source) {
  return $string.contains(source, header);
}

/**
 * Code with a roads function that its draw includes, ready for click edits.
 * Code that already has one is returned as it is. Otherwise the user's draw
 * is renamed to `base_name`, and a new draw appends the roads to it (or is
 * just the roads, if there was no draw).
 */
export function install(source) {
  let $ = has_roads(source);
  if ($) {
    return source;
  } else {
    let _block;
    let $2 = $string.split_once(source, "fn draw(");
    if ($2 instanceof Ok) {
      let before = $2[0][0];
      let after = $2[0][1];
      _block = [
        (((before + "fn ") + base_name) + "(") + after,
        ("  list.append(" + base_name) + "(shape_slider), roads())\n",
      ];
    } else {
      _block = [source, "  roads()\n"];
    }
    let $1 = _block;
    let code = $1[0];
    let draw_body = $1[1];
    return (((((($string.trim_end(code) + "\n\n// Road Trip: clicking on the canvas in Draw road mode adds roads here.\n") + "fn draw(shape_slider: Int) -> List(Path) {\n") + draw_body) + "}\n\n") + header) + footer) + "\n";
  }
}

/**
 * The code of a blank road map: a draw that is only the clicked roads, with
 * none yet, ready to draw on.
 */
export function blank() {
  return $string.trim_start(install(""));
}

function split(source) {
  let $ = $string.split_once(source, header);
  if ($ instanceof Ok) {
    let before = $[0][0];
    let rest = $[0][1];
    let $1 = $string.split_once(rest, footer);
    if ($1 instanceof Ok) {
      let body = $1[0][0];
      let after = $1[0][1];
      let _block;
      let _pipe = $string.split(body, "\n");
      _block = $list.filter(_pipe, (l) => { return $string.trim(l) !== ""; });
      let body$1 = _block;
      return new Ok([before + header, body$1, footer + after]);
    } else {
      return $1;
    }
  } else {
    return $;
  }
}

/**
 * The roads function's lines, one per road (blank lines are left out), or
 * Error(Nil) when the code has no roads function to find.
 */
export function lines(source) {
  let $ = split(source);
  if ($ instanceof Ok) {
    let body = $[0][1];
    return new Ok(body);
  } else {
    return $;
  }
}

/**
 * How long a road takes to draw, in tenths of a second: its length over
 * `pace`, and at least 1 so that every road is driven rather than appearing.
 */
export function duration(a, b) {
  let dx = b.x - a.x;
  let dy = b.y - a.y;
  let _block;
  let $ = $float.square_root((dx * dx) + (dy * dy));
  if ($ instanceof Ok) {
    let l = $[0];
    _block = l;
  } else {
    _block = 0.0;
  }
  let length = _block;
  return $int.max(1, $float.round(divideFloat(length, pace)));
}

function point_code(p) {
  return ((("Point(" + $int.to_string($float.round(p.x))) + ", ") + $int.to_string(
    $float.round(p.y),
  )) + ")";
}

/**
 * The line of code for a road from `a` to `b` that starts drawing at `start`
 * and takes as long as its length needs at `pace`.
 */
export function road_line(a, b, start) {
  return ((((((((("    Path(Line(" + point_code(a)) + ", ") + point_code(b)) + "), ") + $int.to_string(
    start,
  )) + ", ") + $int.to_string(start + duration(a, b))) + ", ") + $int.to_string(
    thickness,
  )) + "),";
}

function join(before, body, after) {
  return (before + $string.concat($list.map(body, (l) => { return l + "\n"; }))) + after;
}

/**
 * Add a road from `a` to `b` to the end of the roads function, starting to
 * draw at `start`. Error(Nil) when there is no roads function.
 */
export function add_road(source, a, b, start) {
  let $ = split(source);
  if ($ instanceof Ok) {
    let before = $[0][0];
    let body = $[0][1];
    let after = $[0][2];
    return new Ok(
      join(
        before,
        $list.append(
          body,
          listPrepend(road_line(a, b, start), $List$Empty$const),
        ),
        after,
      ),
    );
  } else {
    return $;
  }
}

/**
 * The two ends of the road on one line of the roads function, read from its
 * first four numbers: `Path(Line(Point(x1, y1), Point(x2, y2)), ...)`.
 */
export function road_ends(line) {
  let _block;
  let _pipe = line;
  let _pipe$1 = $string.to_graphemes(_pipe);
  let _pipe$2 = $list.map(
    _pipe$1,
    (c) => {
      let $ = $string.contains("-0123456789", c);
      if ($) {
        return c;
      } else {
        return " ";
      }
    },
  );
  let _pipe$3 = $string.concat(_pipe$2);
  let _pipe$4 = $string.split(_pipe$3, " ");
  _block = $list.filter_map(_pipe$4, $int.parse);
  let numbers = _block;
  if (numbers instanceof $Empty) {
    return new Error(undefined);
  } else {
    let $ = numbers.tail;
    if ($ instanceof $Empty) {
      return new Error(undefined);
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return new Error(undefined);
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return new Error(undefined);
        } else {
          let x1 = numbers.head;
          let y1 = $.head;
          let x2 = $1.head;
          let y2 = $2.head;
          return new Ok(
            [
              new Point($int.to_float(x1), $int.to_float(y1)),
              new Point($int.to_float(x2), $int.to_float(y2)),
            ],
          );
        }
      }
    }
  }
}

/**
 * Remove the last road, returning the new code and the removed road's ends
 * (None if they can't be read from its line). Error(Nil) when there is no
 * roads function or no road to remove.
 */
export function remove_last(source) {
  let $ = split(source);
  if ($ instanceof Ok) {
    let before = $[0][0];
    let body = $[0][1];
    let after = $[0][2];
    let $1 = $list.reverse(body);
    if ($1 instanceof $Empty) {
      return new Error(undefined);
    } else {
      let last = $1.head;
      let rest = $1.tail;
      return new Ok(
        [
          join(before, $list.reverse(rest), after),
          $option.from_result(road_ends(last)),
        ],
      );
    }
  } else {
    return $;
  }
}

/**
 * Remove every road, keeping the (now empty) roads function. Error(Nil) when
 * there is no roads function.
 */
export function clear(source) {
  let $ = split(source);
  if ($ instanceof Ok) {
    let before = $[0][0];
    let after = $[0][2];
    return new Ok(join(before, $List$Empty$const, after));
  } else {
    return $;
  }
}

function result_to_list(r) {
  if (r instanceof Ok) {
    let xs = r[0];
    return xs;
  } else {
    return $List$Empty$const;
  }
}

/**
 * Where the last road ends, which is where the next click's road starts.
 * None with no roads, or if the last one can't be read.
 */
export function last_end(source) {
  let $ = (() => {
    let _pipe = lines(source);
    let _pipe$1 = result_to_list(_pipe);
    return $list.last(_pipe$1);
  })();
  if ($ instanceof Ok) {
    let line = $[0];
    let $1 = road_ends(line);
    if ($1 instanceof Ok) {
      let b = $1[0][1];
      return new Some(b);
    } else {
      return Option$None$const;
    }
  } else {
    return Option$None$const;
  }
}

/**
 * A coordinate snapped to the nearest `grid` point, kept on the canvas
 * (-500 to 500).
 */
export function snap(v) {
  let g = $int.to_float(grid);
  return $float.clamp(
    $int.to_float($float.round(divideFloat(v, g))) * g,
    -500.0,
    500.0,
  );
}
