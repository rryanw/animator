//# sourceMappingURL=data.mjs.map
import * as $bit_array from "../gleam_stdlib/gleam/bit_array.mjs";
import * as $bool from "../gleam_stdlib/gleam/bool.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  toBitArray,
  bitArraySlice,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

const format_header = "animator-library 1";

/**
 * The localStorage key the library is saved under.
 * 
 * @ignore
 */
const storage_key = "animator-library";

/**
 * The source of the drawing with this name, if there is one.
 */
export function source_of(library, name) {
  return $list.key_find(library.drawings, name);
}

function fix_current(library) {
  let $ = source_of(library, library.current);
  let $1 = library.drawings;
  if ($ instanceof Ok) {
    return library;
  } else if ($1 instanceof $Empty) {
    return library;
  } else {
    let first = $1.head[0];
    return new Library(library.drawings, first);
  }
}

/**
 * The library a browser with nothing saved starts with: examples.all, showing
 * the first.
 */
export function examples_library() {
  return fix_current(new Library($examples.all, ""));
}

function read_bytes(bytes, size) {
  let total = $bit_array.byte_size(bytes);
  return $result.try$(
    $bit_array.slice(bytes, 0, size),
    (taken) => {
      return $result.try$(
        $bit_array.to_string(taken),
        (text) => {
          return $result.try$(
            $bit_array.slice(bytes, size, total - size),
            (after) => {
              if (
                after.bitSize >= 8 &&
                after.byteAt(0) === 10 &&
                after.bitSize % 8 === 0
              ) {
                let rest = bitArraySlice(after, 8);
                return new Ok([text, rest]);
              } else {
                return new Error(undefined);
              }
            },
          );
        },
      );
    },
  );
}

function read_line(loop$bytes, loop$line) {
  while (true) {
    let bytes = loop$bytes;
    let line = loop$line;
    if (bytes.bitSize >= 8) {
      if (bytes.byteAt(0) === 10) {
        if (bytes.bitSize % 8 === 0) {
          let rest = bitArraySlice(bytes, 8);
          let _pipe = $bit_array.to_string(line);
          return $result.map(_pipe, (text) => { return [text, rest]; });
        } else {
          return new Error(undefined);
        }
      } else if (bytes.bitSize % 8 === 0) {
        let byte = bytes.byteAt(0);
        let rest = bitArraySlice(bytes, 8);
        loop$bytes = rest;
        loop$line = $bit_array.append(line, toBitArray([byte]));
      } else {
        return new Error(undefined);
      }
    } else {
      return new Error(undefined);
    }
  }
}

function read_drawings(bytes, read) {
  if (bytes.bitSize === 0) {
    return new Ok($list.reverse(read));
  } else {
    return $result.try$(
      read_line(bytes, toBitArray([])),
      (_use0) => {
        let line = _use0[0];
        let bytes$1 = _use0[1];
        return $result.try$(
          (() => {
            let $ = $string.split(line, " ");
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
                } else if ($2.tail instanceof $Empty && $.head === "drawing") {
                  let a = $1.head;
                  let b = $2.head;
                  let $3 = $int.parse(a);
                  let $4 = $int.parse(b);
                  if ($3 instanceof Ok && $4 instanceof Ok) {
                    let a$1 = $3[0];
                    let b$1 = $4[0];
                    return new Ok([a$1, b$1]);
                  } else {
                    return new Error(undefined);
                  }
                } else {
                  return new Error(undefined);
                }
              }
            }
          })(),
          (_use0) => {
            let name_size = _use0[0];
            let source_size = _use0[1];
            return $result.try$(
              read_bytes(bytes$1, name_size),
              (_use0) => {
                let name = _use0[0];
                let bytes$2 = _use0[1];
                return $result.try$(
                  read_bytes(bytes$2, source_size),
                  (_use0) => {
                    let source = _use0[0];
                    let bytes$3 = _use0[1];
                    return read_drawings(
                      bytes$3,
                      listPrepend([name, source], read),
                    );
                  },
                );
              },
            );
          },
        );
      },
    );
  }
}

function decode_library(text) {
  let bytes = $bit_array.from_string(text);
  return $result.try$(
    read_line(bytes, toBitArray([])),
    (_use0) => {
      let header = _use0[0];
      let bytes$1 = _use0[1];
      return $bool.guard(
        header !== format_header,
        new Error(undefined),
        () => {
          return $result.try$(
            read_line(bytes$1, toBitArray([])),
            (_use0) => {
              let line = _use0[0];
              let bytes$2 = _use0[1];
              return $result.try$(
                (() => {
                  let $ = $string.split(line, " ");
                  if ($ instanceof $Empty) {
                    return new Error(undefined);
                  } else {
                    let $1 = $.tail;
                    if ($1 instanceof $Empty) {
                      return new Error(undefined);
                    } else if ($1.tail instanceof $Empty && $.head === "current") {
                      let size = $1.head;
                      return $int.parse(size);
                    } else {
                      return new Error(undefined);
                    }
                  }
                })(),
                (current_size) => {
                  return $result.try$(
                    read_bytes(bytes$2, current_size),
                    (_use0) => {
                      let current = _use0[0];
                      let bytes$3 = _use0[1];
                      return $result.try$(
                        read_drawings(bytes$3, $List$Empty$const),
                        (drawings) => {
                          return new Ok(new Library(drawings, current));
                        },
                      );
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
}

/**
 * The saved library, or one made of examples.all (showing the first) when
 * nothing usable is saved.
 */
export function load() {
  let _block;
  let _pipe = storage_get(storage_key);
  _block = $result.try$(_pipe, decode_library);
  let saved = _block;
  if (saved instanceof Ok) {
    if (saved[0].drawings instanceof $Empty) {
      return examples_library();
    } else {
      let library = saved[0];
      return fix_current(library);
    }
  } else {
    return examples_library();
  }
}

function encode_library(library) {
  let drawings = $list.map(
    library.drawings,
    (drawing) => {
      let name = drawing[0];
      let source = drawing[1];
      return ((((((("drawing " + $int.to_string($string.byte_size(name))) + " ") + $int.to_string(
        $string.byte_size(source),
      )) + "\n") + name) + "\n") + source) + "\n";
    },
  );
  return $string.concat(
    listPrepend(
      format_header,
      listPrepend(
        "\n",
        listPrepend(
          "current ",
          listPrepend(
            $int.to_string($string.byte_size(library.current)),
            listPrepend(
              "\n",
              listPrepend(library.current, listPrepend("\n", drawings)),
            ),
          ),
        ),
      ),
    ),
  );
}

/**
 * Save the library to localStorage, so it is there the next time the app opens.
 */
export function save(library) {
  return storage_set(storage_key, encode_library(library));
}

/**
 * Replace the current drawing's source.
 */
export function set_current_source(library, source) {
  return new Library(
    $list.key_set(library.drawings, library.current, source),
    library.current,
  );
}

/**
 * Add a drawing at the end of the menu and make it the current one.
 */
export function add(library, name, source) {
  return new Library(
    $list.append(
      library.drawings,
      listPrepend([name, source], $List$Empty$const),
    ),
    name,
  );
}
