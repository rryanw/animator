//# sourceMappingURL=app.mjs.map
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  divideFloat,
  isEqual,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $roads from "./roads.mjs";
import * as $shape from "./shape.mjs";
import { Point } from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(library, source, code_open, error, shape_slider, speed, paused, paths, draw_mode, road_start, road_error) {
    super();
    this.library = library;
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.paused = paused;
    this.paths = paths;
    this.draw_mode = draw_mode;
    this.road_start = road_start;
    this.road_error = road_error;
  }
}
export const Model$Model = (library, source, code_open, error, shape_slider, speed, paused, paths, draw_mode, road_start, road_error) =>
  new Model(library,
  source,
  code_open,
  error,
  shape_slider,
  speed,
  paused,
  paths,
  draw_mode,
  road_start,
  road_error);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$source = (value) => value.source;
export const Model$Model$1 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$2 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$3 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$6 = (value) => value.paused;
export const Model$Model$paths = (value) => value.paths;
export const Model$Model$7 = (value) => value.paths;
export const Model$Model$draw_mode = (value) => value.draw_mode;
export const Model$Model$8 = (value) => value.draw_mode;
export const Model$Model$road_start = (value) => value.road_start;
export const Model$Model$9 = (value) => value.road_start;
export const Model$Model$road_error = (value) => value.road_error;
export const Model$Model$10 = (value) => value.road_error;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewDrawing = ($0) => new NewDrawing($0);
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;
export const Msg$NewDrawing$0 = (value) => value[0];

export class NewBlankMap extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewBlankMap = ($0) => new NewBlankMap($0);
export const Msg$isNewBlankMap = (value) => value instanceof NewBlankMap;
export const Msg$NewBlankMap$0 = (value) => value[0];

export class LibraryLoaded extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$LibraryLoaded = ($0) => new LibraryLoaded($0);
export const Msg$isLibraryLoaded = (value) => value instanceof LibraryLoaded;
export const Msg$LibraryLoaded$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class TogglePause extends $CustomType {}
export const Msg$TogglePause$const = new TogglePause();
export const Msg$TogglePause = () => Msg$TogglePause$const;
export const Msg$isTogglePause = (value) => value instanceof TogglePause;

export class Restart extends $CustomType {}
export const Msg$Restart$const = new Restart();
export const Msg$Restart = () => Msg$Restart$const;
export const Msg$isRestart = (value) => value instanceof Restart;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class ToggleDrawMode extends $CustomType {}
export const Msg$ToggleDrawMode$const = new ToggleDrawMode();
export const Msg$ToggleDrawMode = () => Msg$ToggleDrawMode$const;
export const Msg$isToggleDrawMode = (value) => value instanceof ToggleDrawMode;

export class CanvasClicked extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Msg$CanvasClicked = (x, y) => new CanvasClicked(x, y);
export const Msg$isCanvasClicked = (value) => value instanceof CanvasClicked;
export const Msg$CanvasClicked$x = (value) => value.x;
export const Msg$CanvasClicked$0 = (value) => value.x;
export const Msg$CanvasClicked$y = (value) => value.y;
export const Msg$CanvasClicked$1 = (value) => value.y;

export class UndoRoad extends $CustomType {}
export const Msg$UndoRoad$const = new UndoRoad();
export const Msg$UndoRoad = () => Msg$UndoRoad$const;
export const Msg$isUndoRoad = (value) => value instanceof UndoRoad;

export class ClearRoads extends $CustomType {}
export const Msg$ClearRoads$const = new ClearRoads();
export const Msg$ClearRoads = () => Msg$ClearRoads$const;
export const Msg$isClearRoads = (value) => value instanceof ClearRoads;

const shape_default = 10;

const path_color = "#e8d8b0";

const new_drawing_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const blank_map_value = " blank road map";

const speed_step = 0.1;

const speed_max = 3.0;

const speed_min = -3.0;

const shape_max = 100;

const shape_min = 0;

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://rryanw.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  return [
    new Model(
      $data.examples_library(),
      "",
      true,
      "",
      shape_default,
      1.0,
      false,
      $List$Empty$const,
      false,
      Option$None$const,
      "",
    ),
    $effect.from(
      (dispatch) => { return dispatch(new LibraryLoaded($data.load())); },
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function apply_speed(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = 0.0;
  } else {
    _block = model.speed;
  }
  let rate = _block;
  return $effect.from((_) => { return $render.set_speed(rate); });
}

function parse_number(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(text);
    return $result.map(_pipe, $int.to_float);
  }
}

function next_start(model) {
  let $ = $roads.last_end(model.source);
  if ($ instanceof Some) {
    return $;
  } else {
    return model.road_start;
  }
}

function show_marker(model) {
  let _block;
  let $ = model.draw_mode;
  if ($) {
    _block = next_start(model);
  } else {
    _block = Option$None$const;
  }
  let marker = _block;
  return $effect.from(
    (_) => {
      if (marker instanceof Some) {
        let p = marker[0];
        return $render.set_marker(p.x, p.y, true);
      } else {
        return $render.set_marker(0.0, 0.0, false);
      }
    },
  );
}

function show_drawing(paths, reset, speed) {
  return $effect.from(
    (_) => {
      let _pipe = paths;
      let _pipe$1 = $list.map(
        _pipe,
        (_capture) => { return $render.render_path(_capture, path_color); },
      );
      $render.set_drawing(_pipe$1);
      $render.set_car_route(paths);
      $render.set_car_stopped(false);
      if (reset) {
        return $render.restart_clock(speed);
      } else {
        return undefined;
      }
    },
  );
}

function redraw(model, reset) {
  let $ = run_source(model.shape_slider, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    let model$1 = new Model(
      model.library,
      model.source,
      model.code_open,
      "",
      model.shape_slider,
      model.speed,
      model.paused,
      paths,
      model.draw_mode,
      model.road_start,
      model.road_error,
    );
    return [
      model$1,
      $effect.batch(
        listPrepend(
          show_drawing(paths, reset, model$1.speed),
          listPrepend(show_marker(model$1), $List$Empty$const),
        ),
      ),
    ];
  } else {
    let msg = $[0];
    let model$1 = new Model(
      model.library,
      model.source,
      model.code_open,
      msg,
      model.shape_slider,
      model.speed,
      model.paused,
      model.paths,
      model.draw_mode,
      model.road_start,
      model.road_error,
    );
    return [
      model$1,
      $effect.batch(
        listPrepend(
          $effect.from((_) => { return $render.set_car_stopped(true); }),
          listPrepend(show_marker(model$1), $List$Empty$const),
        ),
      ),
    ];
  }
}

function save(library) {
  return $effect.from((_) => { return $data.save(library); });
}

function switch_drawing(model, library, source) {
  let $ = redraw(
    new Model(
      library,
      source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.paused,
      model.paths,
      model.draw_mode,
      Option$None$const,
      "",
    ),
    true,
  );
  let model$1 = $[0];
  let drawn = $[1];
  let _block;
  let $2 = model$1.error;
  if ($2 === "") {
    _block = [model$1, drawn];
  } else {
    _block = [
      new Model(
        model$1.library,
        model$1.source,
        model$1.code_open,
        model$1.error,
        model$1.shape_slider,
        model$1.speed,
        model$1.paused,
        $List$Empty$const,
        model$1.draw_mode,
        model$1.road_start,
        model$1.road_error,
      ),
      $effect.from(
        (_) => {
          $render.set_drawing($List$Empty$const);
          $render.set_car_route($List$Empty$const);
          return $render.set_car_stopped(false);
        },
      ),
    ];
  }
  let $1 = _block;
  let model$2 = $1[0];
  let drawn$1 = $1[1];
  return [
    model$2,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(drawn$1, listPrepend(save(library), $List$Empty$const)),
      ),
    ),
  ];
}

function show_drawing_named(model, name) {
  let $ = name === model.library.current;
  let $1 = $data.source_of(model.library, name);
  if (!$ && $1 instanceof Ok) {
    let source = $1[0];
    return switch_drawing(
      model,
      (() => {
        let _record = model.library;
        return new $data.Library(_record.drawings, name);
      })(),
      source,
    );
  } else {
    return [model, $effect.none()];
  }
}

function new_drawing(model, name, code) {
  let $ = $string.trim(name);
  if ($ === "") {
    return [model, $effect.none()];
  } else {
    let name$1 = $;
    let $1 = $data.source_of(model.library, name$1);
    if ($1 instanceof Ok) {
      return show_drawing_named(model, name$1);
    } else {
      let library = $data.add(model.library, name$1, code);
      return switch_drawing(model, library, code);
    }
  }
}

function change_code(model, source, jump) {
  let library = $data.set_current_source(model.library, source);
  let $ = redraw(
    new Model(
      library,
      source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.paused,
      model.paths,
      model.draw_mode,
      model.road_start,
      model.road_error,
    ),
    false,
  );
  let model$1 = $[0];
  let drawn = $[1];
  let _block;
  if (jump instanceof Some) {
    let t = jump[0];
    _block = $effect.from((_) => { return $render.set_clock(t); });
  } else {
    _block = $effect.none();
  }
  let jumped = _block;
  return [
    model$1,
    $effect.batch(
      listPrepend(
        drawn,
        listPrepend(
          jumped,
          listPrepend(
            $editor.set_text(source),
            listPrepend(save(library), $List$Empty$const),
          ),
        ),
      ),
    ),
  ];
}

function drawing_end(paths) {
  let _pipe = $list.fold(
    paths,
    0.0,
    (end, path) => { return $float.max(end, $float.max(path.start, path.end)); },
  );
  let _pipe$1 = $float.ceiling(_pipe);
  return $float.round(_pipe$1);
}

function click_road(model, p) {
  let $ = next_start(model);
  if ($ instanceof Some) {
    let a = $[0];
    if (isEqual(a, p)) {
      return [model, $effect.none()];
    } else {
      let a$1 = $[0];
      let start = drawing_end(model.paths);
      let $1 = $roads.add_road($roads.install(model.source), a$1, p, start);
      if ($1 instanceof Ok) {
        let source = $1[0];
        return change_code(
          new Model(
            model.library,
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.paused,
            model.paths,
            model.draw_mode,
            Option$None$const,
            "",
          ),
          source,
          new Some($int.to_float(start)),
        );
      } else {
        return [
          new Model(
            model.library,
            model.source,
            model.code_open,
            model.error,
            model.shape_slider,
            model.speed,
            model.paused,
            model.paths,
            model.draw_mode,
            model.road_start,
            ("Couldn't find where to add the road: clicked roads go in a\n\n" + $roads.header) + "  ]\n}\n\nfunction, written exactly like that.",
          ),
          $effect.none(),
        ];
      }
    }
  } else {
    let model$1 = new Model(
      model.library,
      model.source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.paused,
      model.paths,
      model.draw_mode,
      new Some(p),
      "",
    );
    return [model$1, show_marker(model$1)];
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let code_changed = text !== model.source;
    let library = $data.set_current_source(model.library, text);
    let $ = redraw(
      new Model(
        library,
        text,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        model.paths,
        model.draw_mode,
        model.road_start,
        model.road_error,
      ),
      code_changed,
    );
    let model$1 = $[0];
    let drawn = $[1];
    if (code_changed) {
      return [
        model$1,
        $effect.batch(
          listPrepend(drawn, listPrepend(save(library), $List$Empty$const)),
        ),
      ];
    } else {
      return [model$1, drawn];
    }
  } else if (msg instanceof SelectDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new NewDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      let value = $;
      if (value === " blank road map") {
        return [
          model,
          $effect.from(
            (dispatch) => {
              return dispatch(new NewBlankMap($data.prompt_drawing_name()));
            },
          ),
        ];
      } else {
        let name = $;
        return show_drawing_named(model, name);
      }
    }
  } else if (msg instanceof NewDrawing) {
    let name = msg[0];
    return new_drawing(model, name, new_drawing_code);
  } else if (msg instanceof NewBlankMap) {
    let name = msg[0];
    let $ = new_drawing(model, name, $roads.blank());
    let new_model = $[0];
    let effects = $[1];
    let $1 = new_model.library.current !== model.library.current;
    if ($1) {
      let new_model$1 = new Model(
        new_model.library,
        new_model.source,
        new_model.code_open,
        new_model.error,
        new_model.shape_slider,
        new_model.speed,
        new_model.paused,
        new_model.paths,
        true,
        Option$None$const,
        "",
      );
      return [
        new_model$1,
        $effect.batch(
          listPrepend(
            effects,
            listPrepend(show_marker(new_model$1), $List$Empty$const),
          ),
        ),
      ];
    } else {
      return [new_model, effects];
    }
  } else if (msg instanceof LibraryLoaded) {
    let library = msg[0];
    let $ = $data.source_of(library, library.current);
    if ($ instanceof Ok) {
      let source = $[0];
      return switch_drawing(model, library, source);
    } else {
      let library$1 = $data.add(library, "untitled", new_drawing_code);
      return switch_drawing(model, library$1, new_drawing_code);
    }
  } else if (msg instanceof SetShapeSlider) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let n = $[0];
      return redraw(
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.error,
          n,
          model.speed,
          model.paused,
          model.paths,
          model.draw_mode,
          model.road_start,
          model.road_error,
        ),
        false,
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = parse_number(value);
    if ($ instanceof Ok) {
      let speed = $[0];
      let model$1 = new Model(
        model.library,
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        speed,
        model.paused,
        model.paths,
        model.draw_mode,
        model.road_start,
        model.road_error,
      );
      return [model$1, apply_speed(model$1)];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof TogglePause) {
    let model$1 = new Model(
      model.library,
      model.source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      !model.paused,
      model.paths,
      model.draw_mode,
      model.road_start,
      model.road_error,
    );
    let speed = model$1.speed;
    let _block;
    let $ = model$1.paused;
    if ($) {
      _block = $effect.none();
    } else {
      _block = $effect.from(
        (_) => {
          let $1 = $render.is_finished(speed);
          if ($1) {
            return $render.restart_clock(speed);
          } else {
            return undefined;
          }
        },
      );
    }
    let replay = _block;
    return [
      model$1,
      $effect.batch(
        listPrepend(
          replay,
          listPrepend(apply_speed(model$1), $List$Empty$const),
        ),
      ),
    ];
  } else if (msg instanceof Restart) {
    let model$1 = new Model(
      model.library,
      model.source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      false,
      model.paths,
      model.draw_mode,
      model.road_start,
      model.road_error,
    );
    let speed = model$1.speed;
    return [
      model$1,
      $effect.batch(
        listPrepend(
          $effect.from((_) => { return $render.restart_clock(speed); }),
          listPrepend(apply_speed(model$1), $List$Empty$const),
        ),
      ),
    ];
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.library,
        model.source,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        model.paths,
        model.draw_mode,
        model.road_start,
        model.road_error,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ToggleDrawMode) {
    let model$1 = new Model(
      model.library,
      model.source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.paused,
      model.paths,
      !model.draw_mode,
      Option$None$const,
      "",
    );
    return [model$1, show_marker(model$1)];
  } else if (msg instanceof CanvasClicked) {
    let x = msg.x;
    let y = msg.y;
    let $ = model.draw_mode;
    if ($) {
      return click_road(model, new Point($roads.snap(x), $roads.snap(y)));
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof UndoRoad) {
    let $ = $roads.remove_last(model.source);
    if ($ instanceof Ok) {
      let source = $[0][0];
      let removed = $[0][1];
      let _block;
      let $1 = $roads.lines(source);
      if ($1 instanceof Ok && removed instanceof Some && $1[0] instanceof $Empty) {
        let a = removed[0][0];
        _block = new Some(a);
      } else {
        _block = Option$None$const;
      }
      let road_start = _block;
      return change_code(
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.paused,
          model.paths,
          model.draw_mode,
          road_start,
          "",
        ),
        source,
        Option$None$const,
      );
    } else {
      return [model, $effect.none()];
    }
  } else {
    let $ = $roads.clear(model.source);
    if ($ instanceof Ok) {
      let source = $[0];
      return change_code(
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.paused,
          model.paths,
          model.draw_mode,
          Option$None$const,
          "",
        ),
        source,
        Option$None$const,
      );
    } else {
      return [model, $effect.none()];
    }
  }
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.pre(
      listPrepend($attr.class$("error"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_road_hint(model) {
  let $ = model.draw_mode;
  let $1 = model.road_error;
  if ($) {
    if ($1 === "") {
      let _block;
      let $2 = next_start(model);
      if ($2 instanceof Some) {
        _block = "Click to add a road from the blue marker. ↶ removes the last road.";
      } else {
        _block = "Click on the canvas to set where the road starts.";
      }
      let hint = _block;
      return $html.div(
        listPrepend($attr.class$("road-hint"), $List$Empty$const),
        listPrepend($html.text(hint), $List$Empty$const),
      );
    } else {
      let msg = $1;
      return $html.pre(
        listPrepend($attr.class$("error"), $List$Empty$const),
        listPrepend($html.text(msg), $List$Empty$const),
      );
    }
  } else {
    return $element.none();
  }
}

function format_speed(speed) {
  let tenths = $float.round(speed * 10.0);
  let _block;
  let $ = tenths < 0;
  if ($) {
    _block = "-";
  } else {
    _block = "";
  }
  let sign = _block;
  let tenths$1 = $int.absolute_value(tenths);
  return (((sign + $int.to_string(globalThis.Math.trunc(tenths$1 / 10))) + ".") + $int.to_string(
    tenths$1 % 10,
  )) + "×";
}

function view_slider(label, test_id, min, max, step, value, shown, on_input) {
  return $html.label(
    listPrepend($attr.class$("slider"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("slider-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.min(min),
              listPrepend(
                $attr.max(max),
                listPrepend(
                  $attr.step(step),
                  listPrepend(
                    $attr.value(value),
                    listPrepend(
                      $attr.attribute("data-test-id", test_id),
                      listPrepend($event.on_input(on_input), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("slider-value"), $List$Empty$const),
            listPrepend($html.text(shown), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_road_buttons(model) {
  let _block;
  let $ = $roads.lines(model.source);
  if ($ instanceof Ok) {
    if ($[0] instanceof $Empty) {
      _block = true;
    } else {
      _block = false;
    }
  } else {
    _block = true;
  }
  let no_roads = _block;
  let _block$1;
  let $1 = model.draw_mode;
  if ($1) {
    _block$1 = "icon-btn road-btn active";
  } else {
    _block$1 = "icon-btn road-btn";
  }
  let draw_class = _block$1;
  return $html.div(
    listPrepend($attr.class$("road-buttons"), $List$Empty$const),
    listPrepend(
      $html.button(
        listPrepend(
          $attr.class$(draw_class),
          listPrepend(
            $attr.attribute("title", "Click on the canvas to draw roads"),
            listPrepend(
              $attr.attribute(
                "aria-pressed",
                (() => {
                  let $2 = model.draw_mode;
                  if ($2) {
                    return "true";
                  } else {
                    return "false";
                  }
                })(),
              ),
              listPrepend(
                $event.on_click(Msg$ToggleDrawMode$const),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        listPrepend($html.text("✎ Draw road"), $List$Empty$const),
      ),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("icon-btn"),
            listPrepend(
              $attr.attribute("title", "Undo the last road"),
              listPrepend(
                $attr.disabled(no_roads),
                listPrepend(
                  $event.on_click(Msg$UndoRoad$const),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend($html.text("↶"), $List$Empty$const),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("title", "Clear all roads"),
                listPrepend(
                  $attr.disabled(no_roads),
                  listPrepend(
                    $event.on_click(Msg$ClearRoads$const),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend($html.text("✕"), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_drawing_select(model) {
  let current = model.library.current;
  let drawings = $list.map(
    model.library.drawings,
    (drawing) => {
      let name = drawing[0];
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend($attr.selected(name === current), $List$Empty$const),
        ),
        name,
      );
    },
  );
  return $html.select(
    listPrepend(
      $attr.class$("drawing-select"),
      listPrepend(
        $attr.attribute("title", "Drawing"),
        listPrepend(
          $attr.attribute("data-test-id", "drawing-select"),
          listPrepend(
            $attr.value(current),
            listPrepend(
              $event.on_change((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
    $list.append(
      drawings,
      listPrepend(
        $html.option(
          listPrepend($attr.value(""), $List$Empty$const),
          "+ New drawing…",
        ),
        listPrepend(
          $html.option(
            listPrepend($attr.value(blank_map_value), $List$Empty$const),
            "+ Blank road map…",
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_controls(model) {
  let _block;
  let $1 = model.paused;
  if ($1) {
    _block = ["▶", "Play"];
  } else {
    _block = ["⏸", "Pause"];
  }
  let $ = _block;
  let pause_icon = $[0];
  let pause_title = $[1];
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_drawing_select(model),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("icon-btn"),
            listPrepend(
              $attr.attribute("title", pause_title),
              listPrepend(
                $attr.attribute("data-test-id", "pause-button"),
                listPrepend(
                  $event.on_click(Msg$TogglePause$const),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend($html.text(pause_icon), $List$Empty$const),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("title", "Restart"),
                listPrepend(
                  $attr.attribute("data-test-id", "restart-button"),
                  listPrepend(
                    $event.on_click(Msg$Restart$const),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend($html.text("⟲"), $List$Empty$const),
          ),
          listPrepend(
            view_road_buttons(model),
            listPrepend(
              view_slider(
                "shape_slider",
                "shape-slider",
                $int.to_string(shape_min),
                $int.to_string(shape_max),
                "1",
                $int.to_string(model.shape_slider),
                $int.to_string(model.shape_slider),
                (var0) => { return new SetShapeSlider(var0); },
              ),
              listPrepend(
                view_slider(
                  "speed",
                  "speed-slider",
                  $float.to_string(speed_min),
                  $float.to_string(speed_max),
                  $float.to_string(speed_step),
                  $float.to_string(model.speed),
                  format_speed(model.speed),
                  (var0) => { return new SetSpeed(var0); },
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function on_canvas_click() {
  return $event.on(
    "click",
    $decode.field(
      "offsetX",
      $decode.float,
      (x) => {
        return $decode.field(
          "offsetY",
          $decode.float,
          (y) => {
            return $decode.subfield(
              listPrepend(
                "target",
                listPrepend("clientWidth", $List$Empty$const),
              ),
              $decode.float,
              (w) => {
                return $decode.subfield(
                  listPrepend(
                    "target",
                    listPrepend("clientHeight", $List$Empty$const),
                  ),
                  $decode.float,
                  (h) => {
                    let $ = (w > 0.0) && (h > 0.0);
                    if ($) {
                      return $decode.success(
                        new CanvasClicked(
                          ((divideFloat(x, w)) * 1000.0) - 500.0,
                          ((divideFloat(y, h)) * 1000.0) - 500.0,
                        ),
                      );
                    } else {
                      return $decode.failure(
                        new CanvasClicked(0.0, 0.0),
                        "a canvas with a size",
                      );
                    }
                  },
                );
              },
            );
          },
        );
      },
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("canvas-wrap"), $List$Empty$const),
          listPrepend(
            $html.canvas(
              (() => {
                let $ = model.draw_mode;
                if ($) {
                  return listPrepend(
                    $attr.id("animation-canvas"),
                    listPrepend(
                      $attr.class$("canvas draw-mode"),
                      listPrepend(on_canvas_click(), $List$Empty$const),
                    ),
                  );
                } else {
                  return listPrepend(
                    $attr.id("animation-canvas"),
                    listPrepend($attr.class$("canvas"), $List$Empty$const),
                  );
                }
              })(),
            ),
            $List$Empty$const,
          ),
        ),
        listPrepend(
          view_controls(model),
          listPrepend(
            view_road_hint(model),
            listPrepend(view_error(model), $List$Empty$const),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      830,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 26804,
        end: 26853,
        pattern_start: 26815,
        pattern_end: 26820
      }
    )
  }
  return undefined;
}
