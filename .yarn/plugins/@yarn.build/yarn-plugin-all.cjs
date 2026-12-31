/* eslint-disable */
//prettier-ignore
module.exports = {
name: "@yarn.build/plugin-all",
factory: function (require) {
"use strict";
var plugin = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x2) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x2, {
    get: (a2, b) => (typeof require !== "undefined" ? require : a2)[b]
  }) : x2)(function(x2) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x2 + '" is not supported');
  });
  var __esm = (fn2, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require2() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/utils.js
  var require_utils = __commonJS({
    "../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/utils.js"(exports) {
      "use strict";
      exports.isInteger = (num) => {
        if (typeof num === "number") {
          return Number.isInteger(num);
        }
        if (typeof num === "string" && num.trim() !== "") {
          return Number.isInteger(Number(num));
        }
        return false;
      };
      exports.find = (node, type) => node.nodes.find((node2) => node2.type === type);
      exports.exceedsLimit = (min, max, step = 1, limit) => {
        if (limit === false) return false;
        if (!exports.isInteger(min) || !exports.isInteger(max)) return false;
        return (Number(max) - Number(min)) / Number(step) >= limit;
      };
      exports.escapeNode = (block, n = 0, type) => {
        const node = block.nodes[n];
        if (!node) return;
        if (type && node.type === type || node.type === "open" || node.type === "close") {
          if (node.escaped !== true) {
            node.value = "\\" + node.value;
            node.escaped = true;
          }
        }
      };
      exports.encloseBrace = (node) => {
        if (node.type !== "brace") return false;
        if (node.commas >> 0 + node.ranges >> 0 === 0) {
          node.invalid = true;
          return true;
        }
        return false;
      };
      exports.isInvalidBrace = (block) => {
        if (block.type !== "brace") return false;
        if (block.invalid === true || block.dollar) return true;
        if (block.commas >> 0 + block.ranges >> 0 === 0) {
          block.invalid = true;
          return true;
        }
        if (block.open !== true || block.close !== true) {
          block.invalid = true;
          return true;
        }
        return false;
      };
      exports.isOpenOrClose = (node) => {
        if (node.type === "open" || node.type === "close") {
          return true;
        }
        return node.open === true || node.close === true;
      };
      exports.reduce = (nodes) => nodes.reduce((acc, node) => {
        if (node.type === "text") acc.push(node.value);
        if (node.type === "range") node.type = "text";
        return acc;
      }, []);
      exports.flatten = (...args) => {
        const result = [];
        const flat = (arr) => {
          for (let i = 0; i < arr.length; i++) {
            const ele = arr[i];
            if (Array.isArray(ele)) {
              flat(ele);
              continue;
            }
            if (ele !== void 0) {
              result.push(ele);
            }
          }
          return result;
        };
        flat(args);
        return result;
      };
    }
  });

  // ../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/stringify.js
  var require_stringify = __commonJS({
    "../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/stringify.js"(exports, module) {
      "use strict";
      var utils = require_utils();
      module.exports = (ast, options = {}) => {
        const stringify = (node, parent = {}) => {
          const invalidBlock = options.escapeInvalid && utils.isInvalidBrace(parent);
          const invalidNode = node.invalid === true && options.escapeInvalid === true;
          let output = "";
          if (node.value) {
            if ((invalidBlock || invalidNode) && utils.isOpenOrClose(node)) {
              return "\\" + node.value;
            }
            return node.value;
          }
          if (node.value) {
            return node.value;
          }
          if (node.nodes) {
            for (const child of node.nodes) {
              output += stringify(child);
            }
          }
          return output;
        };
        return stringify(ast);
      };
    }
  });

  // ../../../.yarn/cache/is-number-npm-7.0.0-060086935c-b4686d0d30.zip/node_modules/is-number/index.js
  var require_is_number = __commonJS({
    "../../../.yarn/cache/is-number-npm-7.0.0-060086935c-b4686d0d30.zip/node_modules/is-number/index.js"(exports, module) {
      "use strict";
      module.exports = function(num) {
        if (typeof num === "number") {
          return num - num === 0;
        }
        if (typeof num === "string" && num.trim() !== "") {
          return Number.isFinite ? Number.isFinite(+num) : isFinite(+num);
        }
        return false;
      };
    }
  });

  // ../../../.yarn/cache/to-regex-range-npm-5.0.1-f1e8263b00-487988b0a1.zip/node_modules/to-regex-range/index.js
  var require_to_regex_range = __commonJS({
    "../../../.yarn/cache/to-regex-range-npm-5.0.1-f1e8263b00-487988b0a1.zip/node_modules/to-regex-range/index.js"(exports, module) {
      "use strict";
      var isNumber = require_is_number();
      var toRegexRange = (min, max, options) => {
        if (isNumber(min) === false) {
          throw new TypeError("toRegexRange: expected the first argument to be a number");
        }
        if (max === void 0 || min === max) {
          return String(min);
        }
        if (isNumber(max) === false) {
          throw new TypeError("toRegexRange: expected the second argument to be a number.");
        }
        let opts = { relaxZeros: true, ...options };
        if (typeof opts.strictZeros === "boolean") {
          opts.relaxZeros = opts.strictZeros === false;
        }
        let relax = String(opts.relaxZeros);
        let shorthand = String(opts.shorthand);
        let capture = String(opts.capture);
        let wrap = String(opts.wrap);
        let cacheKey = min + ":" + max + "=" + relax + shorthand + capture + wrap;
        if (toRegexRange.cache.hasOwnProperty(cacheKey)) {
          return toRegexRange.cache[cacheKey].result;
        }
        let a2 = Math.min(min, max);
        let b = Math.max(min, max);
        if (Math.abs(a2 - b) === 1) {
          let result = min + "|" + max;
          if (opts.capture) {
            return `(${result})`;
          }
          if (opts.wrap === false) {
            return result;
          }
          return `(?:${result})`;
        }
        let isPadded = hasPadding(min) || hasPadding(max);
        let state = { min, max, a: a2, b };
        let positives = [];
        let negatives = [];
        if (isPadded) {
          state.isPadded = isPadded;
          state.maxLen = String(state.max).length;
        }
        if (a2 < 0) {
          let newMin = b < 0 ? Math.abs(b) : 1;
          negatives = splitToPatterns(newMin, Math.abs(a2), state, opts);
          a2 = state.a = 0;
        }
        if (b >= 0) {
          positives = splitToPatterns(a2, b, state, opts);
        }
        state.negatives = negatives;
        state.positives = positives;
        state.result = collatePatterns(negatives, positives, opts);
        if (opts.capture === true) {
          state.result = `(${state.result})`;
        } else if (opts.wrap !== false && positives.length + negatives.length > 1) {
          state.result = `(?:${state.result})`;
        }
        toRegexRange.cache[cacheKey] = state;
        return state.result;
      };
      function collatePatterns(neg, pos, options) {
        let onlyNegative = filterPatterns(neg, pos, "-", false, options) || [];
        let onlyPositive = filterPatterns(pos, neg, "", false, options) || [];
        let intersected = filterPatterns(neg, pos, "-?", true, options) || [];
        let subpatterns = onlyNegative.concat(intersected).concat(onlyPositive);
        return subpatterns.join("|");
      }
      function splitToRanges(min, max) {
        let nines = 1;
        let zeros = 1;
        let stop = countNines(min, nines);
        let stops = /* @__PURE__ */ new Set([max]);
        while (min <= stop && stop <= max) {
          stops.add(stop);
          nines += 1;
          stop = countNines(min, nines);
        }
        stop = countZeros(max + 1, zeros) - 1;
        while (min < stop && stop <= max) {
          stops.add(stop);
          zeros += 1;
          stop = countZeros(max + 1, zeros) - 1;
        }
        stops = [...stops];
        stops.sort(compare);
        return stops;
      }
      function rangeToPattern(start, stop, options) {
        if (start === stop) {
          return { pattern: start, count: [], digits: 0 };
        }
        let zipped = zip(start, stop);
        let digits = zipped.length;
        let pattern = "";
        let count = 0;
        for (let i = 0; i < digits; i++) {
          let [startDigit, stopDigit] = zipped[i];
          if (startDigit === stopDigit) {
            pattern += startDigit;
          } else if (startDigit !== "0" || stopDigit !== "9") {
            pattern += toCharacterClass(startDigit, stopDigit, options);
          } else {
            count++;
          }
        }
        if (count) {
          pattern += options.shorthand === true ? "\\d" : "[0-9]";
        }
        return { pattern, count: [count], digits };
      }
      function splitToPatterns(min, max, tok, options) {
        let ranges = splitToRanges(min, max);
        let tokens = [];
        let start = min;
        let prev;
        for (let i = 0; i < ranges.length; i++) {
          let max2 = ranges[i];
          let obj = rangeToPattern(String(start), String(max2), options);
          let zeros = "";
          if (!tok.isPadded && prev && prev.pattern === obj.pattern) {
            if (prev.count.length > 1) {
              prev.count.pop();
            }
            prev.count.push(obj.count[0]);
            prev.string = prev.pattern + toQuantifier(prev.count);
            start = max2 + 1;
            continue;
          }
          if (tok.isPadded) {
            zeros = padZeros(max2, tok, options);
          }
          obj.string = zeros + obj.pattern + toQuantifier(obj.count);
          tokens.push(obj);
          start = max2 + 1;
          prev = obj;
        }
        return tokens;
      }
      function filterPatterns(arr, comparison, prefix, intersection, options) {
        let result = [];
        for (let ele of arr) {
          let { string } = ele;
          if (!intersection && !contains(comparison, "string", string)) {
            result.push(prefix + string);
          }
          if (intersection && contains(comparison, "string", string)) {
            result.push(prefix + string);
          }
        }
        return result;
      }
      function zip(a2, b) {
        let arr = [];
        for (let i = 0; i < a2.length; i++) arr.push([a2[i], b[i]]);
        return arr;
      }
      function compare(a2, b) {
        return a2 > b ? 1 : b > a2 ? -1 : 0;
      }
      function contains(arr, key, val) {
        return arr.some((ele) => ele[key] === val);
      }
      function countNines(min, len) {
        return Number(String(min).slice(0, -len) + "9".repeat(len));
      }
      function countZeros(integer, zeros) {
        return integer - integer % Math.pow(10, zeros);
      }
      function toQuantifier(digits) {
        let [start = 0, stop = ""] = digits;
        if (stop || start > 1) {
          return `{${start + (stop ? "," + stop : "")}}`;
        }
        return "";
      }
      function toCharacterClass(a2, b, options) {
        return `[${a2}${b - a2 === 1 ? "" : "-"}${b}]`;
      }
      function hasPadding(str) {
        return /^-?(0+)\d/.test(str);
      }
      function padZeros(value, tok, options) {
        if (!tok.isPadded) {
          return value;
        }
        let diff = Math.abs(tok.maxLen - String(value).length);
        let relax = options.relaxZeros !== false;
        switch (diff) {
          case 0:
            return "";
          case 1:
            return relax ? "0?" : "0";
          case 2:
            return relax ? "0{0,2}" : "00";
          default: {
            return relax ? `0{0,${diff}}` : `0{${diff}}`;
          }
        }
      }
      toRegexRange.cache = {};
      toRegexRange.clearCache = () => toRegexRange.cache = {};
      module.exports = toRegexRange;
    }
  });

  // ../../../.yarn/cache/fill-range-npm-7.1.1-bf491486db-b75b691bbe.zip/node_modules/fill-range/index.js
  var require_fill_range = __commonJS({
    "../../../.yarn/cache/fill-range-npm-7.1.1-bf491486db-b75b691bbe.zip/node_modules/fill-range/index.js"(exports, module) {
      "use strict";
      var util = __require("util");
      var toRegexRange = require_to_regex_range();
      var isObject2 = (val) => val !== null && typeof val === "object" && !Array.isArray(val);
      var transform = (toNumber) => {
        return (value) => toNumber === true ? Number(value) : String(value);
      };
      var isValidValue = (value) => {
        return typeof value === "number" || typeof value === "string" && value !== "";
      };
      var isNumber = (num) => Number.isInteger(+num);
      var zeros = (input) => {
        let value = `${input}`;
        let index = -1;
        if (value[0] === "-") value = value.slice(1);
        if (value === "0") return false;
        while (value[++index] === "0") ;
        return index > 0;
      };
      var stringify = (start, end, options) => {
        if (typeof start === "string" || typeof end === "string") {
          return true;
        }
        return options.stringify === true;
      };
      var pad = (input, maxLength, toNumber) => {
        if (maxLength > 0) {
          let dash = input[0] === "-" ? "-" : "";
          if (dash) input = input.slice(1);
          input = dash + input.padStart(dash ? maxLength - 1 : maxLength, "0");
        }
        if (toNumber === false) {
          return String(input);
        }
        return input;
      };
      var toMaxLen = (input, maxLength) => {
        let negative = input[0] === "-" ? "-" : "";
        if (negative) {
          input = input.slice(1);
          maxLength--;
        }
        while (input.length < maxLength) input = "0" + input;
        return negative ? "-" + input : input;
      };
      var toSequence = (parts, options, maxLen) => {
        parts.negatives.sort((a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0);
        parts.positives.sort((a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0);
        let prefix = options.capture ? "" : "?:";
        let positives = "";
        let negatives = "";
        let result;
        if (parts.positives.length) {
          positives = parts.positives.map((v3) => toMaxLen(String(v3), maxLen)).join("|");
        }
        if (parts.negatives.length) {
          negatives = `-(${prefix}${parts.negatives.map((v3) => toMaxLen(String(v3), maxLen)).join("|")})`;
        }
        if (positives && negatives) {
          result = `${positives}|${negatives}`;
        } else {
          result = positives || negatives;
        }
        if (options.wrap) {
          return `(${prefix}${result})`;
        }
        return result;
      };
      var toRange = (a2, b, isNumbers, options) => {
        if (isNumbers) {
          return toRegexRange(a2, b, { wrap: false, ...options });
        }
        let start = String.fromCharCode(a2);
        if (a2 === b) return start;
        let stop = String.fromCharCode(b);
        return `[${start}-${stop}]`;
      };
      var toRegex = (start, end, options) => {
        if (Array.isArray(start)) {
          let wrap = options.wrap === true;
          let prefix = options.capture ? "" : "?:";
          return wrap ? `(${prefix}${start.join("|")})` : start.join("|");
        }
        return toRegexRange(start, end, options);
      };
      var rangeError = (...args) => {
        return new RangeError("Invalid range arguments: " + util.inspect(...args));
      };
      var invalidRange = (start, end, options) => {
        if (options.strictRanges === true) throw rangeError([start, end]);
        return [];
      };
      var invalidStep = (step, options) => {
        if (options.strictRanges === true) {
          throw new TypeError(`Expected step "${step}" to be a number`);
        }
        return [];
      };
      var fillNumbers = (start, end, step = 1, options = {}) => {
        let a2 = Number(start);
        let b = Number(end);
        if (!Number.isInteger(a2) || !Number.isInteger(b)) {
          if (options.strictRanges === true) throw rangeError([start, end]);
          return [];
        }
        if (a2 === 0) a2 = 0;
        if (b === 0) b = 0;
        let descending = a2 > b;
        let startString = String(start);
        let endString = String(end);
        let stepString = String(step);
        step = Math.max(Math.abs(step), 1);
        let padded = zeros(startString) || zeros(endString) || zeros(stepString);
        let maxLen = padded ? Math.max(startString.length, endString.length, stepString.length) : 0;
        let toNumber = padded === false && stringify(start, end, options) === false;
        let format = options.transform || transform(toNumber);
        if (options.toRegex && step === 1) {
          return toRange(toMaxLen(start, maxLen), toMaxLen(end, maxLen), true, options);
        }
        let parts = { negatives: [], positives: [] };
        let push = (num) => parts[num < 0 ? "negatives" : "positives"].push(Math.abs(num));
        let range = [];
        let index = 0;
        while (descending ? a2 >= b : a2 <= b) {
          if (options.toRegex === true && step > 1) {
            push(a2);
          } else {
            range.push(pad(format(a2, index), maxLen, toNumber));
          }
          a2 = descending ? a2 - step : a2 + step;
          index++;
        }
        if (options.toRegex === true) {
          return step > 1 ? toSequence(parts, options, maxLen) : toRegex(range, null, { wrap: false, ...options });
        }
        return range;
      };
      var fillLetters = (start, end, step = 1, options = {}) => {
        if (!isNumber(start) && start.length > 1 || !isNumber(end) && end.length > 1) {
          return invalidRange(start, end, options);
        }
        let format = options.transform || ((val) => String.fromCharCode(val));
        let a2 = `${start}`.charCodeAt(0);
        let b = `${end}`.charCodeAt(0);
        let descending = a2 > b;
        let min = Math.min(a2, b);
        let max = Math.max(a2, b);
        if (options.toRegex && step === 1) {
          return toRange(min, max, false, options);
        }
        let range = [];
        let index = 0;
        while (descending ? a2 >= b : a2 <= b) {
          range.push(format(a2, index));
          a2 = descending ? a2 - step : a2 + step;
          index++;
        }
        if (options.toRegex === true) {
          return toRegex(range, null, { wrap: false, options });
        }
        return range;
      };
      var fill = (start, end, step, options = {}) => {
        if (end == null && isValidValue(start)) {
          return [start];
        }
        if (!isValidValue(start) || !isValidValue(end)) {
          return invalidRange(start, end, options);
        }
        if (typeof step === "function") {
          return fill(start, end, 1, { transform: step });
        }
        if (isObject2(step)) {
          return fill(start, end, 0, step);
        }
        let opts = { ...options };
        if (opts.capture === true) opts.wrap = true;
        step = step || opts.step || 1;
        if (!isNumber(step)) {
          if (step != null && !isObject2(step)) return invalidStep(step, opts);
          return fill(start, end, 1, step);
        }
        if (isNumber(start) && isNumber(end)) {
          return fillNumbers(start, end, step, opts);
        }
        return fillLetters(start, end, Math.max(Math.abs(step), 1), opts);
      };
      module.exports = fill;
    }
  });

  // ../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/compile.js
  var require_compile = __commonJS({
    "../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/compile.js"(exports, module) {
      "use strict";
      var fill = require_fill_range();
      var utils = require_utils();
      var compile = (ast, options = {}) => {
        const walk = (node, parent = {}) => {
          const invalidBlock = utils.isInvalidBrace(parent);
          const invalidNode = node.invalid === true && options.escapeInvalid === true;
          const invalid = invalidBlock === true || invalidNode === true;
          const prefix = options.escapeInvalid === true ? "\\" : "";
          let output = "";
          if (node.isOpen === true) {
            return prefix + node.value;
          }
          if (node.isClose === true) {
            console.log("node.isClose", prefix, node.value);
            return prefix + node.value;
          }
          if (node.type === "open") {
            return invalid ? prefix + node.value : "(";
          }
          if (node.type === "close") {
            return invalid ? prefix + node.value : ")";
          }
          if (node.type === "comma") {
            return node.prev.type === "comma" ? "" : invalid ? node.value : "|";
          }
          if (node.value) {
            return node.value;
          }
          if (node.nodes && node.ranges > 0) {
            const args = utils.reduce(node.nodes);
            const range = fill(...args, { ...options, wrap: false, toRegex: true, strictZeros: true });
            if (range.length !== 0) {
              return args.length > 1 && range.length > 1 ? `(${range})` : range;
            }
          }
          if (node.nodes) {
            for (const child of node.nodes) {
              output += walk(child, node);
            }
          }
          return output;
        };
        return walk(ast);
      };
      module.exports = compile;
    }
  });

  // ../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/expand.js
  var require_expand = __commonJS({
    "../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/expand.js"(exports, module) {
      "use strict";
      var fill = require_fill_range();
      var stringify = require_stringify();
      var utils = require_utils();
      var append = (queue = "", stash = "", enclose = false) => {
        const result = [];
        queue = [].concat(queue);
        stash = [].concat(stash);
        if (!stash.length) return queue;
        if (!queue.length) {
          return enclose ? utils.flatten(stash).map((ele) => `{${ele}}`) : stash;
        }
        for (const item of queue) {
          if (Array.isArray(item)) {
            for (const value of item) {
              result.push(append(value, stash, enclose));
            }
          } else {
            for (let ele of stash) {
              if (enclose === true && typeof ele === "string") ele = `{${ele}}`;
              result.push(Array.isArray(ele) ? append(item, ele, enclose) : item + ele);
            }
          }
        }
        return utils.flatten(result);
      };
      var expand = (ast, options = {}) => {
        const rangeLimit = options.rangeLimit === void 0 ? 1e3 : options.rangeLimit;
        const walk = (node, parent = {}) => {
          node.queue = [];
          let p2 = parent;
          let q2 = parent.queue;
          while (p2.type !== "brace" && p2.type !== "root" && p2.parent) {
            p2 = p2.parent;
            q2 = p2.queue;
          }
          if (node.invalid || node.dollar) {
            q2.push(append(q2.pop(), stringify(node, options)));
            return;
          }
          if (node.type === "brace" && node.invalid !== true && node.nodes.length === 2) {
            q2.push(append(q2.pop(), ["{}"]));
            return;
          }
          if (node.nodes && node.ranges > 0) {
            const args = utils.reduce(node.nodes);
            if (utils.exceedsLimit(...args, options.step, rangeLimit)) {
              throw new RangeError("expanded array length exceeds range limit. Use options.rangeLimit to increase or disable the limit.");
            }
            let range = fill(...args, options);
            if (range.length === 0) {
              range = stringify(node, options);
            }
            q2.push(append(q2.pop(), range));
            node.nodes = [];
            return;
          }
          const enclose = utils.encloseBrace(node);
          let queue = node.queue;
          let block = node;
          while (block.type !== "brace" && block.type !== "root" && block.parent) {
            block = block.parent;
            queue = block.queue;
          }
          for (let i = 0; i < node.nodes.length; i++) {
            const child = node.nodes[i];
            if (child.type === "comma" && node.type === "brace") {
              if (i === 1) queue.push("");
              queue.push("");
              continue;
            }
            if (child.type === "close") {
              q2.push(append(q2.pop(), queue, enclose));
              continue;
            }
            if (child.value && child.type !== "open") {
              queue.push(append(queue.pop(), child.value));
              continue;
            }
            if (child.nodes) {
              walk(child, node);
            }
          }
          return queue;
        };
        return utils.flatten(walk(ast));
      };
      module.exports = expand;
    }
  });

  // ../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/constants.js
  var require_constants = __commonJS({
    "../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/constants.js"(exports, module) {
      "use strict";
      module.exports = {
        MAX_LENGTH: 1e4,
        // Digits
        CHAR_0: "0",
        /* 0 */
        CHAR_9: "9",
        /* 9 */
        // Alphabet chars.
        CHAR_UPPERCASE_A: "A",
        /* A */
        CHAR_LOWERCASE_A: "a",
        /* a */
        CHAR_UPPERCASE_Z: "Z",
        /* Z */
        CHAR_LOWERCASE_Z: "z",
        /* z */
        CHAR_LEFT_PARENTHESES: "(",
        /* ( */
        CHAR_RIGHT_PARENTHESES: ")",
        /* ) */
        CHAR_ASTERISK: "*",
        /* * */
        // Non-alphabetic chars.
        CHAR_AMPERSAND: "&",
        /* & */
        CHAR_AT: "@",
        /* @ */
        CHAR_BACKSLASH: "\\",
        /* \ */
        CHAR_BACKTICK: "`",
        /* ` */
        CHAR_CARRIAGE_RETURN: "\r",
        /* \r */
        CHAR_CIRCUMFLEX_ACCENT: "^",
        /* ^ */
        CHAR_COLON: ":",
        /* : */
        CHAR_COMMA: ",",
        /* , */
        CHAR_DOLLAR: "$",
        /* . */
        CHAR_DOT: ".",
        /* . */
        CHAR_DOUBLE_QUOTE: '"',
        /* " */
        CHAR_EQUAL: "=",
        /* = */
        CHAR_EXCLAMATION_MARK: "!",
        /* ! */
        CHAR_FORM_FEED: "\f",
        /* \f */
        CHAR_FORWARD_SLASH: "/",
        /* / */
        CHAR_HASH: "#",
        /* # */
        CHAR_HYPHEN_MINUS: "-",
        /* - */
        CHAR_LEFT_ANGLE_BRACKET: "<",
        /* < */
        CHAR_LEFT_CURLY_BRACE: "{",
        /* { */
        CHAR_LEFT_SQUARE_BRACKET: "[",
        /* [ */
        CHAR_LINE_FEED: "\n",
        /* \n */
        CHAR_NO_BREAK_SPACE: "\xA0",
        /* \u00A0 */
        CHAR_PERCENT: "%",
        /* % */
        CHAR_PLUS: "+",
        /* + */
        CHAR_QUESTION_MARK: "?",
        /* ? */
        CHAR_RIGHT_ANGLE_BRACKET: ">",
        /* > */
        CHAR_RIGHT_CURLY_BRACE: "}",
        /* } */
        CHAR_RIGHT_SQUARE_BRACKET: "]",
        /* ] */
        CHAR_SEMICOLON: ";",
        /* ; */
        CHAR_SINGLE_QUOTE: "'",
        /* ' */
        CHAR_SPACE: " ",
        /*   */
        CHAR_TAB: "	",
        /* \t */
        CHAR_UNDERSCORE: "_",
        /* _ */
        CHAR_VERTICAL_LINE: "|",
        /* | */
        CHAR_ZERO_WIDTH_NOBREAK_SPACE: "\uFEFF"
        /* \uFEFF */
      };
    }
  });

  // ../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/parse.js
  var require_parse = __commonJS({
    "../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/lib/parse.js"(exports, module) {
      "use strict";
      var stringify = require_stringify();
      var {
        MAX_LENGTH,
        CHAR_BACKSLASH,
        /* \ */
        CHAR_BACKTICK,
        /* ` */
        CHAR_COMMA,
        /* , */
        CHAR_DOT,
        /* . */
        CHAR_LEFT_PARENTHESES,
        /* ( */
        CHAR_RIGHT_PARENTHESES,
        /* ) */
        CHAR_LEFT_CURLY_BRACE,
        /* { */
        CHAR_RIGHT_CURLY_BRACE,
        /* } */
        CHAR_LEFT_SQUARE_BRACKET,
        /* [ */
        CHAR_RIGHT_SQUARE_BRACKET,
        /* ] */
        CHAR_DOUBLE_QUOTE,
        /* " */
        CHAR_SINGLE_QUOTE,
        /* ' */
        CHAR_NO_BREAK_SPACE,
        CHAR_ZERO_WIDTH_NOBREAK_SPACE
      } = require_constants();
      var parse = (input, options = {}) => {
        if (typeof input !== "string") {
          throw new TypeError("Expected a string");
        }
        const opts = options || {};
        const max = typeof opts.maxLength === "number" ? Math.min(MAX_LENGTH, opts.maxLength) : MAX_LENGTH;
        if (input.length > max) {
          throw new SyntaxError(`Input length (${input.length}), exceeds max characters (${max})`);
        }
        const ast = { type: "root", input, nodes: [] };
        const stack = [ast];
        let block = ast;
        let prev = ast;
        let brackets = 0;
        const length = input.length;
        let index = 0;
        let depth = 0;
        let value;
        const advance = () => input[index++];
        const push = (node) => {
          if (node.type === "text" && prev.type === "dot") {
            prev.type = "text";
          }
          if (prev && prev.type === "text" && node.type === "text") {
            prev.value += node.value;
            return;
          }
          block.nodes.push(node);
          node.parent = block;
          node.prev = prev;
          prev = node;
          return node;
        };
        push({ type: "bos" });
        while (index < length) {
          block = stack[stack.length - 1];
          value = advance();
          if (value === CHAR_ZERO_WIDTH_NOBREAK_SPACE || value === CHAR_NO_BREAK_SPACE) {
            continue;
          }
          if (value === CHAR_BACKSLASH) {
            push({ type: "text", value: (options.keepEscaping ? value : "") + advance() });
            continue;
          }
          if (value === CHAR_RIGHT_SQUARE_BRACKET) {
            push({ type: "text", value: "\\" + value });
            continue;
          }
          if (value === CHAR_LEFT_SQUARE_BRACKET) {
            brackets++;
            let next;
            while (index < length && (next = advance())) {
              value += next;
              if (next === CHAR_LEFT_SQUARE_BRACKET) {
                brackets++;
                continue;
              }
              if (next === CHAR_BACKSLASH) {
                value += advance();
                continue;
              }
              if (next === CHAR_RIGHT_SQUARE_BRACKET) {
                brackets--;
                if (brackets === 0) {
                  break;
                }
              }
            }
            push({ type: "text", value });
            continue;
          }
          if (value === CHAR_LEFT_PARENTHESES) {
            block = push({ type: "paren", nodes: [] });
            stack.push(block);
            push({ type: "text", value });
            continue;
          }
          if (value === CHAR_RIGHT_PARENTHESES) {
            if (block.type !== "paren") {
              push({ type: "text", value });
              continue;
            }
            block = stack.pop();
            push({ type: "text", value });
            block = stack[stack.length - 1];
            continue;
          }
          if (value === CHAR_DOUBLE_QUOTE || value === CHAR_SINGLE_QUOTE || value === CHAR_BACKTICK) {
            const open = value;
            let next;
            if (options.keepQuotes !== true) {
              value = "";
            }
            while (index < length && (next = advance())) {
              if (next === CHAR_BACKSLASH) {
                value += next + advance();
                continue;
              }
              if (next === open) {
                if (options.keepQuotes === true) value += next;
                break;
              }
              value += next;
            }
            push({ type: "text", value });
            continue;
          }
          if (value === CHAR_LEFT_CURLY_BRACE) {
            depth++;
            const dollar = prev.value && prev.value.slice(-1) === "$" || block.dollar === true;
            const brace = {
              type: "brace",
              open: true,
              close: false,
              dollar,
              depth,
              commas: 0,
              ranges: 0,
              nodes: []
            };
            block = push(brace);
            stack.push(block);
            push({ type: "open", value });
            continue;
          }
          if (value === CHAR_RIGHT_CURLY_BRACE) {
            if (block.type !== "brace") {
              push({ type: "text", value });
              continue;
            }
            const type = "close";
            block = stack.pop();
            block.close = true;
            push({ type, value });
            depth--;
            block = stack[stack.length - 1];
            continue;
          }
          if (value === CHAR_COMMA && depth > 0) {
            if (block.ranges > 0) {
              block.ranges = 0;
              const open = block.nodes.shift();
              block.nodes = [open, { type: "text", value: stringify(block) }];
            }
            push({ type: "comma", value });
            block.commas++;
            continue;
          }
          if (value === CHAR_DOT && depth > 0 && block.commas === 0) {
            const siblings = block.nodes;
            if (depth === 0 || siblings.length === 0) {
              push({ type: "text", value });
              continue;
            }
            if (prev.type === "dot") {
              block.range = [];
              prev.value += value;
              prev.type = "range";
              if (block.nodes.length !== 3 && block.nodes.length !== 5) {
                block.invalid = true;
                block.ranges = 0;
                prev.type = "text";
                continue;
              }
              block.ranges++;
              block.args = [];
              continue;
            }
            if (prev.type === "range") {
              siblings.pop();
              const before = siblings[siblings.length - 1];
              before.value += prev.value + value;
              prev = before;
              block.ranges--;
              continue;
            }
            push({ type: "dot", value });
            continue;
          }
          push({ type: "text", value });
        }
        do {
          block = stack.pop();
          if (block.type !== "root") {
            block.nodes.forEach((node) => {
              if (!node.nodes) {
                if (node.type === "open") node.isOpen = true;
                if (node.type === "close") node.isClose = true;
                if (!node.nodes) node.type = "text";
                node.invalid = true;
              }
            });
            const parent = stack[stack.length - 1];
            const index2 = parent.nodes.indexOf(block);
            parent.nodes.splice(index2, 1, ...block.nodes);
          }
        } while (stack.length > 0);
        push({ type: "eos" });
        return ast;
      };
      module.exports = parse;
    }
  });

  // ../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/index.js
  var require_braces = __commonJS({
    "../../../.yarn/cache/braces-npm-3.0.3-582c14023c-7c6dfd30c3.zip/node_modules/braces/index.js"(exports, module) {
      "use strict";
      var stringify = require_stringify();
      var compile = require_compile();
      var expand = require_expand();
      var parse = require_parse();
      var braces = (input, options = {}) => {
        let output = [];
        if (Array.isArray(input)) {
          for (const pattern of input) {
            const result = braces.create(pattern, options);
            if (Array.isArray(result)) {
              output.push(...result);
            } else {
              output.push(result);
            }
          }
        } else {
          output = [].concat(braces.create(input, options));
        }
        if (options && options.expand === true && options.nodupes === true) {
          output = [...new Set(output)];
        }
        return output;
      };
      braces.parse = (input, options = {}) => parse(input, options);
      braces.stringify = (input, options = {}) => {
        if (typeof input === "string") {
          return stringify(braces.parse(input, options), options);
        }
        return stringify(input, options);
      };
      braces.compile = (input, options = {}) => {
        if (typeof input === "string") {
          input = braces.parse(input, options);
        }
        return compile(input, options);
      };
      braces.expand = (input, options = {}) => {
        if (typeof input === "string") {
          input = braces.parse(input, options);
        }
        let result = expand(input, options);
        if (options.noempty === true) {
          result = result.filter(Boolean);
        }
        if (options.nodupes === true) {
          result = [...new Set(result)];
        }
        return result;
      };
      braces.create = (input, options = {}) => {
        if (input === "" || input.length < 3) {
          return [input];
        }
        return options.expand !== true ? braces.compile(input, options) : braces.expand(input, options);
      };
      module.exports = braces;
    }
  });

  // ../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/constants.js
  var require_constants2 = __commonJS({
    "../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/constants.js"(exports, module) {
      "use strict";
      var path7 = __require("path");
      var WIN_SLASH = "\\\\/";
      var WIN_NO_SLASH = `[^${WIN_SLASH}]`;
      var DEFAULT_MAX_EXTGLOB_RECURSION = 0;
      var DOT_LITERAL = "\\.";
      var PLUS_LITERAL = "\\+";
      var QMARK_LITERAL = "\\?";
      var SLASH_LITERAL = "\\/";
      var ONE_CHAR = "(?=.)";
      var QMARK = "[^/]";
      var END_ANCHOR = `(?:${SLASH_LITERAL}|$)`;
      var START_ANCHOR = `(?:^|${SLASH_LITERAL})`;
      var DOTS_SLASH = `${DOT_LITERAL}{1,2}${END_ANCHOR}`;
      var NO_DOT = `(?!${DOT_LITERAL})`;
      var NO_DOTS = `(?!${START_ANCHOR}${DOTS_SLASH})`;
      var NO_DOT_SLASH = `(?!${DOT_LITERAL}{0,1}${END_ANCHOR})`;
      var NO_DOTS_SLASH = `(?!${DOTS_SLASH})`;
      var QMARK_NO_DOT = `[^.${SLASH_LITERAL}]`;
      var STAR = `${QMARK}*?`;
      var POSIX_CHARS = {
        DOT_LITERAL,
        PLUS_LITERAL,
        QMARK_LITERAL,
        SLASH_LITERAL,
        ONE_CHAR,
        QMARK,
        END_ANCHOR,
        DOTS_SLASH,
        NO_DOT,
        NO_DOTS,
        NO_DOT_SLASH,
        NO_DOTS_SLASH,
        QMARK_NO_DOT,
        STAR,
        START_ANCHOR
      };
      var WINDOWS_CHARS = {
        ...POSIX_CHARS,
        SLASH_LITERAL: `[${WIN_SLASH}]`,
        QMARK: WIN_NO_SLASH,
        STAR: `${WIN_NO_SLASH}*?`,
        DOTS_SLASH: `${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$)`,
        NO_DOT: `(?!${DOT_LITERAL})`,
        NO_DOTS: `(?!(?:^|[${WIN_SLASH}])${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$))`,
        NO_DOT_SLASH: `(?!${DOT_LITERAL}{0,1}(?:[${WIN_SLASH}]|$))`,
        NO_DOTS_SLASH: `(?!${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$))`,
        QMARK_NO_DOT: `[^.${WIN_SLASH}]`,
        START_ANCHOR: `(?:^|[${WIN_SLASH}])`,
        END_ANCHOR: `(?:[${WIN_SLASH}]|$)`
      };
      var POSIX_REGEX_SOURCE = {
        __proto__: null,
        alnum: "a-zA-Z0-9",
        alpha: "a-zA-Z",
        ascii: "\\x00-\\x7F",
        blank: " \\t",
        cntrl: "\\x00-\\x1F\\x7F",
        digit: "0-9",
        graph: "\\x21-\\x7E",
        lower: "a-z",
        print: "\\x20-\\x7E ",
        punct: "\\-!\"#$%&'()\\*+,./:;<=>?@[\\]^_`{|}~",
        space: " \\t\\r\\n\\v\\f",
        upper: "A-Z",
        word: "A-Za-z0-9_",
        xdigit: "A-Fa-f0-9"
      };
      module.exports = {
        DEFAULT_MAX_EXTGLOB_RECURSION,
        MAX_LENGTH: 1024 * 64,
        POSIX_REGEX_SOURCE,
        // regular expressions
        REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
        REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
        REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
        REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
        REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
        REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
        // Replace globs with equivalent patterns to reduce parsing time.
        REPLACEMENTS: {
          __proto__: null,
          "***": "*",
          "**/**": "**",
          "**/**/**": "**"
        },
        // Digits
        CHAR_0: 48,
        /* 0 */
        CHAR_9: 57,
        /* 9 */
        // Alphabet chars.
        CHAR_UPPERCASE_A: 65,
        /* A */
        CHAR_LOWERCASE_A: 97,
        /* a */
        CHAR_UPPERCASE_Z: 90,
        /* Z */
        CHAR_LOWERCASE_Z: 122,
        /* z */
        CHAR_LEFT_PARENTHESES: 40,
        /* ( */
        CHAR_RIGHT_PARENTHESES: 41,
        /* ) */
        CHAR_ASTERISK: 42,
        /* * */
        // Non-alphabetic chars.
        CHAR_AMPERSAND: 38,
        /* & */
        CHAR_AT: 64,
        /* @ */
        CHAR_BACKWARD_SLASH: 92,
        /* \ */
        CHAR_CARRIAGE_RETURN: 13,
        /* \r */
        CHAR_CIRCUMFLEX_ACCENT: 94,
        /* ^ */
        CHAR_COLON: 58,
        /* : */
        CHAR_COMMA: 44,
        /* , */
        CHAR_DOT: 46,
        /* . */
        CHAR_DOUBLE_QUOTE: 34,
        /* " */
        CHAR_EQUAL: 61,
        /* = */
        CHAR_EXCLAMATION_MARK: 33,
        /* ! */
        CHAR_FORM_FEED: 12,
        /* \f */
        CHAR_FORWARD_SLASH: 47,
        /* / */
        CHAR_GRAVE_ACCENT: 96,
        /* ` */
        CHAR_HASH: 35,
        /* # */
        CHAR_HYPHEN_MINUS: 45,
        /* - */
        CHAR_LEFT_ANGLE_BRACKET: 60,
        /* < */
        CHAR_LEFT_CURLY_BRACE: 123,
        /* { */
        CHAR_LEFT_SQUARE_BRACKET: 91,
        /* [ */
        CHAR_LINE_FEED: 10,
        /* \n */
        CHAR_NO_BREAK_SPACE: 160,
        /* \u00A0 */
        CHAR_PERCENT: 37,
        /* % */
        CHAR_PLUS: 43,
        /* + */
        CHAR_QUESTION_MARK: 63,
        /* ? */
        CHAR_RIGHT_ANGLE_BRACKET: 62,
        /* > */
        CHAR_RIGHT_CURLY_BRACE: 125,
        /* } */
        CHAR_RIGHT_SQUARE_BRACKET: 93,
        /* ] */
        CHAR_SEMICOLON: 59,
        /* ; */
        CHAR_SINGLE_QUOTE: 39,
        /* ' */
        CHAR_SPACE: 32,
        /*   */
        CHAR_TAB: 9,
        /* \t */
        CHAR_UNDERSCORE: 95,
        /* _ */
        CHAR_VERTICAL_LINE: 124,
        /* | */
        CHAR_ZERO_WIDTH_NOBREAK_SPACE: 65279,
        /* \uFEFF */
        SEP: path7.sep,
        /**
         * Create EXTGLOB_CHARS
         */
        extglobChars(chars) {
          return {
            "!": { type: "negate", open: "(?:(?!(?:", close: `))${chars.STAR})` },
            "?": { type: "qmark", open: "(?:", close: ")?" },
            "+": { type: "plus", open: "(?:", close: ")+" },
            "*": { type: "star", open: "(?:", close: ")*" },
            "@": { type: "at", open: "(?:", close: ")" }
          };
        },
        /**
         * Create GLOB_CHARS
         */
        globChars(win32) {
          return win32 === true ? WINDOWS_CHARS : POSIX_CHARS;
        }
      };
    }
  });

  // ../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/utils.js
  var require_utils2 = __commonJS({
    "../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/utils.js"(exports) {
      "use strict";
      var path7 = __require("path");
      var win32 = process.platform === "win32";
      var {
        REGEX_BACKSLASH,
        REGEX_REMOVE_BACKSLASH,
        REGEX_SPECIAL_CHARS,
        REGEX_SPECIAL_CHARS_GLOBAL
      } = require_constants2();
      exports.isObject = (val) => val !== null && typeof val === "object" && !Array.isArray(val);
      exports.hasRegexChars = (str) => REGEX_SPECIAL_CHARS.test(str);
      exports.isRegexChar = (str) => str.length === 1 && exports.hasRegexChars(str);
      exports.escapeRegex = (str) => str.replace(REGEX_SPECIAL_CHARS_GLOBAL, "\\$1");
      exports.toPosixSlashes = (str) => str.replace(REGEX_BACKSLASH, "/");
      exports.removeBackslashes = (str) => {
        return str.replace(REGEX_REMOVE_BACKSLASH, (match) => {
          return match === "\\" ? "" : match;
        });
      };
      exports.supportsLookbehinds = () => {
        const segs = process.version.slice(1).split(".").map(Number);
        if (segs.length === 3 && segs[0] >= 9 || segs[0] === 8 && segs[1] >= 10) {
          return true;
        }
        return false;
      };
      exports.isWindows = (options) => {
        if (options && typeof options.windows === "boolean") {
          return options.windows;
        }
        return win32 === true || path7.sep === "\\";
      };
      exports.escapeLast = (input, char, lastIdx) => {
        const idx = input.lastIndexOf(char, lastIdx);
        if (idx === -1) return input;
        if (input[idx - 1] === "\\") return exports.escapeLast(input, char, idx - 1);
        return `${input.slice(0, idx)}\\${input.slice(idx)}`;
      };
      exports.removePrefix = (input, state = {}) => {
        let output = input;
        if (output.startsWith("./")) {
          output = output.slice(2);
          state.prefix = "./";
        }
        return output;
      };
      exports.wrapOutput = (input, state = {}, options = {}) => {
        const prepend = options.contains ? "" : "^";
        const append = options.contains ? "" : "$";
        let output = `${prepend}(?:${input})${append}`;
        if (state.negated === true) {
          output = `(?:^(?!${output}).*$)`;
        }
        return output;
      };
    }
  });

  // ../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/scan.js
  var require_scan = __commonJS({
    "../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/scan.js"(exports, module) {
      "use strict";
      var utils = require_utils2();
      var {
        CHAR_ASTERISK,
        /* * */
        CHAR_AT,
        /* @ */
        CHAR_BACKWARD_SLASH,
        /* \ */
        CHAR_COMMA,
        /* , */
        CHAR_DOT,
        /* . */
        CHAR_EXCLAMATION_MARK,
        /* ! */
        CHAR_FORWARD_SLASH,
        /* / */
        CHAR_LEFT_CURLY_BRACE,
        /* { */
        CHAR_LEFT_PARENTHESES,
        /* ( */
        CHAR_LEFT_SQUARE_BRACKET,
        /* [ */
        CHAR_PLUS,
        /* + */
        CHAR_QUESTION_MARK,
        /* ? */
        CHAR_RIGHT_CURLY_BRACE,
        /* } */
        CHAR_RIGHT_PARENTHESES,
        /* ) */
        CHAR_RIGHT_SQUARE_BRACKET
        /* ] */
      } = require_constants2();
      var isPathSeparator = (code) => {
        return code === CHAR_FORWARD_SLASH || code === CHAR_BACKWARD_SLASH;
      };
      var depth = (token) => {
        if (token.isPrefix !== true) {
          token.depth = token.isGlobstar ? Infinity : 1;
        }
      };
      var scan = (input, options) => {
        const opts = options || {};
        const length = input.length - 1;
        const scanToEnd = opts.parts === true || opts.scanToEnd === true;
        const slashes = [];
        const tokens = [];
        const parts = [];
        let str = input;
        let index = -1;
        let start = 0;
        let lastIndex = 0;
        let isBrace = false;
        let isBracket = false;
        let isGlob = false;
        let isExtglob = false;
        let isGlobstar = false;
        let braceEscaped = false;
        let backslashes = false;
        let negated = false;
        let negatedExtglob = false;
        let finished = false;
        let braces = 0;
        let prev;
        let code;
        let token = { value: "", depth: 0, isGlob: false };
        const eos = () => index >= length;
        const peek = () => str.charCodeAt(index + 1);
        const advance = () => {
          prev = code;
          return str.charCodeAt(++index);
        };
        while (index < length) {
          code = advance();
          let next;
          if (code === CHAR_BACKWARD_SLASH) {
            backslashes = token.backslashes = true;
            code = advance();
            if (code === CHAR_LEFT_CURLY_BRACE) {
              braceEscaped = true;
            }
            continue;
          }
          if (braceEscaped === true || code === CHAR_LEFT_CURLY_BRACE) {
            braces++;
            while (eos() !== true && (code = advance())) {
              if (code === CHAR_BACKWARD_SLASH) {
                backslashes = token.backslashes = true;
                advance();
                continue;
              }
              if (code === CHAR_LEFT_CURLY_BRACE) {
                braces++;
                continue;
              }
              if (braceEscaped !== true && code === CHAR_DOT && (code = advance()) === CHAR_DOT) {
                isBrace = token.isBrace = true;
                isGlob = token.isGlob = true;
                finished = true;
                if (scanToEnd === true) {
                  continue;
                }
                break;
              }
              if (braceEscaped !== true && code === CHAR_COMMA) {
                isBrace = token.isBrace = true;
                isGlob = token.isGlob = true;
                finished = true;
                if (scanToEnd === true) {
                  continue;
                }
                break;
              }
              if (code === CHAR_RIGHT_CURLY_BRACE) {
                braces--;
                if (braces === 0) {
                  braceEscaped = false;
                  isBrace = token.isBrace = true;
                  finished = true;
                  break;
                }
              }
            }
            if (scanToEnd === true) {
              continue;
            }
            break;
          }
          if (code === CHAR_FORWARD_SLASH) {
            slashes.push(index);
            tokens.push(token);
            token = { value: "", depth: 0, isGlob: false };
            if (finished === true) continue;
            if (prev === CHAR_DOT && index === start + 1) {
              start += 2;
              continue;
            }
            lastIndex = index + 1;
            continue;
          }
          if (opts.noext !== true) {
            const isExtglobChar = code === CHAR_PLUS || code === CHAR_AT || code === CHAR_ASTERISK || code === CHAR_QUESTION_MARK || code === CHAR_EXCLAMATION_MARK;
            if (isExtglobChar === true && peek() === CHAR_LEFT_PARENTHESES) {
              isGlob = token.isGlob = true;
              isExtglob = token.isExtglob = true;
              finished = true;
              if (code === CHAR_EXCLAMATION_MARK && index === start) {
                negatedExtglob = true;
              }
              if (scanToEnd === true) {
                while (eos() !== true && (code = advance())) {
                  if (code === CHAR_BACKWARD_SLASH) {
                    backslashes = token.backslashes = true;
                    code = advance();
                    continue;
                  }
                  if (code === CHAR_RIGHT_PARENTHESES) {
                    isGlob = token.isGlob = true;
                    finished = true;
                    break;
                  }
                }
                continue;
              }
              break;
            }
          }
          if (code === CHAR_ASTERISK) {
            if (prev === CHAR_ASTERISK) isGlobstar = token.isGlobstar = true;
            isGlob = token.isGlob = true;
            finished = true;
            if (scanToEnd === true) {
              continue;
            }
            break;
          }
          if (code === CHAR_QUESTION_MARK) {
            isGlob = token.isGlob = true;
            finished = true;
            if (scanToEnd === true) {
              continue;
            }
            break;
          }
          if (code === CHAR_LEFT_SQUARE_BRACKET) {
            while (eos() !== true && (next = advance())) {
              if (next === CHAR_BACKWARD_SLASH) {
                backslashes = token.backslashes = true;
                advance();
                continue;
              }
              if (next === CHAR_RIGHT_SQUARE_BRACKET) {
                isBracket = token.isBracket = true;
                isGlob = token.isGlob = true;
                finished = true;
                break;
              }
            }
            if (scanToEnd === true) {
              continue;
            }
            break;
          }
          if (opts.nonegate !== true && code === CHAR_EXCLAMATION_MARK && index === start) {
            negated = token.negated = true;
            start++;
            continue;
          }
          if (opts.noparen !== true && code === CHAR_LEFT_PARENTHESES) {
            isGlob = token.isGlob = true;
            if (scanToEnd === true) {
              while (eos() !== true && (code = advance())) {
                if (code === CHAR_LEFT_PARENTHESES) {
                  backslashes = token.backslashes = true;
                  code = advance();
                  continue;
                }
                if (code === CHAR_RIGHT_PARENTHESES) {
                  finished = true;
                  break;
                }
              }
              continue;
            }
            break;
          }
          if (isGlob === true) {
            finished = true;
            if (scanToEnd === true) {
              continue;
            }
            break;
          }
        }
        if (opts.noext === true) {
          isExtglob = false;
          isGlob = false;
        }
        let base = str;
        let prefix = "";
        let glob = "";
        if (start > 0) {
          prefix = str.slice(0, start);
          str = str.slice(start);
          lastIndex -= start;
        }
        if (base && isGlob === true && lastIndex > 0) {
          base = str.slice(0, lastIndex);
          glob = str.slice(lastIndex);
        } else if (isGlob === true) {
          base = "";
          glob = str;
        } else {
          base = str;
        }
        if (base && base !== "" && base !== "/" && base !== str) {
          if (isPathSeparator(base.charCodeAt(base.length - 1))) {
            base = base.slice(0, -1);
          }
        }
        if (opts.unescape === true) {
          if (glob) glob = utils.removeBackslashes(glob);
          if (base && backslashes === true) {
            base = utils.removeBackslashes(base);
          }
        }
        const state = {
          prefix,
          input,
          start,
          base,
          glob,
          isBrace,
          isBracket,
          isGlob,
          isExtglob,
          isGlobstar,
          negated,
          negatedExtglob
        };
        if (opts.tokens === true) {
          state.maxDepth = 0;
          if (!isPathSeparator(code)) {
            tokens.push(token);
          }
          state.tokens = tokens;
        }
        if (opts.parts === true || opts.tokens === true) {
          let prevIndex;
          for (let idx = 0; idx < slashes.length; idx++) {
            const n = prevIndex ? prevIndex + 1 : start;
            const i = slashes[idx];
            const value = input.slice(n, i);
            if (opts.tokens) {
              if (idx === 0 && start !== 0) {
                tokens[idx].isPrefix = true;
                tokens[idx].value = prefix;
              } else {
                tokens[idx].value = value;
              }
              depth(tokens[idx]);
              state.maxDepth += tokens[idx].depth;
            }
            if (idx !== 0 || value !== "") {
              parts.push(value);
            }
            prevIndex = i;
          }
          if (prevIndex && prevIndex + 1 < input.length) {
            const value = input.slice(prevIndex + 1);
            parts.push(value);
            if (opts.tokens) {
              tokens[tokens.length - 1].value = value;
              depth(tokens[tokens.length - 1]);
              state.maxDepth += tokens[tokens.length - 1].depth;
            }
          }
          state.slashes = slashes;
          state.parts = parts;
        }
        return state;
      };
      module.exports = scan;
    }
  });

  // ../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/parse.js
  var require_parse2 = __commonJS({
    "../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/parse.js"(exports, module) {
      "use strict";
      var constants = require_constants2();
      var utils = require_utils2();
      var {
        MAX_LENGTH,
        POSIX_REGEX_SOURCE,
        REGEX_NON_SPECIAL_CHARS,
        REGEX_SPECIAL_CHARS_BACKREF,
        REPLACEMENTS
      } = constants;
      var expandRange = (args, options) => {
        if (typeof options.expandRange === "function") {
          return options.expandRange(...args, options);
        }
        args.sort();
        const value = `[${args.join("-")}]`;
        try {
          new RegExp(value);
        } catch (ex) {
          return args.map((v3) => utils.escapeRegex(v3)).join("..");
        }
        return value;
      };
      var syntaxError = (type, char) => {
        return `Missing ${type}: "${char}" - use "\\\\${char}" to match literal characters`;
      };
      var splitTopLevel = (input) => {
        const parts = [];
        let bracket = 0;
        let paren = 0;
        let quote = 0;
        let value = "";
        let escaped = false;
        for (const ch of input) {
          if (escaped === true) {
            value += ch;
            escaped = false;
            continue;
          }
          if (ch === "\\") {
            value += ch;
            escaped = true;
            continue;
          }
          if (ch === '"') {
            quote = quote === 1 ? 0 : 1;
            value += ch;
            continue;
          }
          if (quote === 0) {
            if (ch === "[") {
              bracket++;
            } else if (ch === "]" && bracket > 0) {
              bracket--;
            } else if (bracket === 0) {
              if (ch === "(") {
                paren++;
              } else if (ch === ")" && paren > 0) {
                paren--;
              } else if (ch === "|" && paren === 0) {
                parts.push(value);
                value = "";
                continue;
              }
            }
          }
          value += ch;
        }
        parts.push(value);
        return parts;
      };
      var isPlainBranch = (branch) => {
        let escaped = false;
        for (const ch of branch) {
          if (escaped === true) {
            escaped = false;
            continue;
          }
          if (ch === "\\") {
            escaped = true;
            continue;
          }
          if (/[?*+@!()[\]{}]/.test(ch)) {
            return false;
          }
        }
        return true;
      };
      var normalizeSimpleBranch = (branch) => {
        let value = branch.trim();
        let changed = true;
        while (changed === true) {
          changed = false;
          if (/^@\([^\\()[\]{}|]+\)$/.test(value)) {
            value = value.slice(2, -1);
            changed = true;
          }
        }
        if (!isPlainBranch(value)) {
          return;
        }
        return value.replace(/\\(.)/g, "$1");
      };
      var hasRepeatedCharPrefixOverlap = (branches) => {
        const values = branches.map(normalizeSimpleBranch).filter(Boolean);
        for (let i = 0; i < values.length; i++) {
          for (let j = i + 1; j < values.length; j++) {
            const a2 = values[i];
            const b = values[j];
            const char = a2[0];
            if (!char || a2 !== char.repeat(a2.length) || b !== char.repeat(b.length)) {
              continue;
            }
            if (a2 === b || a2.startsWith(b) || b.startsWith(a2)) {
              return true;
            }
          }
        }
        return false;
      };
      var parseRepeatedExtglob = (pattern, requireEnd = true) => {
        if (pattern[0] !== "+" && pattern[0] !== "*" || pattern[1] !== "(") {
          return;
        }
        let bracket = 0;
        let paren = 0;
        let quote = 0;
        let escaped = false;
        for (let i = 1; i < pattern.length; i++) {
          const ch = pattern[i];
          if (escaped === true) {
            escaped = false;
            continue;
          }
          if (ch === "\\") {
            escaped = true;
            continue;
          }
          if (ch === '"') {
            quote = quote === 1 ? 0 : 1;
            continue;
          }
          if (quote === 1) {
            continue;
          }
          if (ch === "[") {
            bracket++;
            continue;
          }
          if (ch === "]" && bracket > 0) {
            bracket--;
            continue;
          }
          if (bracket > 0) {
            continue;
          }
          if (ch === "(") {
            paren++;
            continue;
          }
          if (ch === ")") {
            paren--;
            if (paren === 0) {
              if (requireEnd === true && i !== pattern.length - 1) {
                return;
              }
              return {
                type: pattern[0],
                body: pattern.slice(2, i),
                end: i
              };
            }
          }
        }
      };
      var getStarExtglobSequenceOutput = (pattern) => {
        let index = 0;
        const chars = [];
        while (index < pattern.length) {
          const match = parseRepeatedExtglob(pattern.slice(index), false);
          if (!match || match.type !== "*") {
            return;
          }
          const branches = splitTopLevel(match.body).map((branch2) => branch2.trim());
          if (branches.length !== 1) {
            return;
          }
          const branch = normalizeSimpleBranch(branches[0]);
          if (!branch || branch.length !== 1) {
            return;
          }
          chars.push(branch);
          index += match.end + 1;
        }
        if (chars.length < 1) {
          return;
        }
        const source = chars.length === 1 ? utils.escapeRegex(chars[0]) : `[${chars.map((ch) => utils.escapeRegex(ch)).join("")}]`;
        return `${source}*`;
      };
      var repeatedExtglobRecursion = (pattern) => {
        let depth = 0;
        let value = pattern.trim();
        let match = parseRepeatedExtglob(value);
        while (match) {
          depth++;
          value = match.body.trim();
          match = parseRepeatedExtglob(value);
        }
        return depth;
      };
      var analyzeRepeatedExtglob = (body, options) => {
        if (options.maxExtglobRecursion === false) {
          return { risky: false };
        }
        const max = typeof options.maxExtglobRecursion === "number" ? options.maxExtglobRecursion : constants.DEFAULT_MAX_EXTGLOB_RECURSION;
        const branches = splitTopLevel(body).map((branch) => branch.trim());
        if (branches.length > 1) {
          if (branches.some((branch) => branch === "") || branches.some((branch) => /^[*?]+$/.test(branch)) || hasRepeatedCharPrefixOverlap(branches)) {
            return { risky: true };
          }
        }
        for (const branch of branches) {
          const safeOutput = getStarExtglobSequenceOutput(branch);
          if (safeOutput) {
            return { risky: true, safeOutput };
          }
          if (repeatedExtglobRecursion(branch) > max) {
            return { risky: true };
          }
        }
        return { risky: false };
      };
      var parse = (input, options) => {
        if (typeof input !== "string") {
          throw new TypeError("Expected a string");
        }
        input = REPLACEMENTS[input] || input;
        const opts = { ...options };
        const max = typeof opts.maxLength === "number" ? Math.min(MAX_LENGTH, opts.maxLength) : MAX_LENGTH;
        let len = input.length;
        if (len > max) {
          throw new SyntaxError(`Input length: ${len}, exceeds maximum allowed length: ${max}`);
        }
        const bos = { type: "bos", value: "", output: opts.prepend || "" };
        const tokens = [bos];
        const capture = opts.capture ? "" : "?:";
        const win32 = utils.isWindows(options);
        const PLATFORM_CHARS = constants.globChars(win32);
        const EXTGLOB_CHARS = constants.extglobChars(PLATFORM_CHARS);
        const {
          DOT_LITERAL,
          PLUS_LITERAL,
          SLASH_LITERAL,
          ONE_CHAR,
          DOTS_SLASH,
          NO_DOT,
          NO_DOT_SLASH,
          NO_DOTS_SLASH,
          QMARK,
          QMARK_NO_DOT,
          STAR,
          START_ANCHOR
        } = PLATFORM_CHARS;
        const globstar = (opts2) => {
          return `(${capture}(?:(?!${START_ANCHOR}${opts2.dot ? DOTS_SLASH : DOT_LITERAL}).)*?)`;
        };
        const nodot = opts.dot ? "" : NO_DOT;
        const qmarkNoDot = opts.dot ? QMARK : QMARK_NO_DOT;
        let star = opts.bash === true ? globstar(opts) : STAR;
        if (opts.capture) {
          star = `(${star})`;
        }
        if (typeof opts.noext === "boolean") {
          opts.noextglob = opts.noext;
        }
        const state = {
          input,
          index: -1,
          start: 0,
          dot: opts.dot === true,
          consumed: "",
          output: "",
          prefix: "",
          backtrack: false,
          negated: false,
          brackets: 0,
          braces: 0,
          parens: 0,
          quotes: 0,
          globstar: false,
          tokens
        };
        input = utils.removePrefix(input, state);
        len = input.length;
        const extglobs = [];
        const braces = [];
        const stack = [];
        let prev = bos;
        let value;
        const eos = () => state.index === len - 1;
        const peek = state.peek = (n = 1) => input[state.index + n];
        const advance = state.advance = () => input[++state.index] || "";
        const remaining = () => input.slice(state.index + 1);
        const consume = (value2 = "", num = 0) => {
          state.consumed += value2;
          state.index += num;
        };
        const append = (token) => {
          state.output += token.output != null ? token.output : token.value;
          consume(token.value);
        };
        const negate = () => {
          let count = 1;
          while (peek() === "!" && (peek(2) !== "(" || peek(3) === "?")) {
            advance();
            state.start++;
            count++;
          }
          if (count % 2 === 0) {
            return false;
          }
          state.negated = true;
          state.start++;
          return true;
        };
        const increment = (type) => {
          state[type]++;
          stack.push(type);
        };
        const decrement = (type) => {
          state[type]--;
          stack.pop();
        };
        const push = (tok) => {
          if (prev.type === "globstar") {
            const isBrace = state.braces > 0 && (tok.type === "comma" || tok.type === "brace");
            const isExtglob = tok.extglob === true || extglobs.length && (tok.type === "pipe" || tok.type === "paren");
            if (tok.type !== "slash" && tok.type !== "paren" && !isBrace && !isExtglob) {
              state.output = state.output.slice(0, -prev.output.length);
              prev.type = "star";
              prev.value = "*";
              prev.output = star;
              state.output += prev.output;
            }
          }
          if (extglobs.length && tok.type !== "paren") {
            extglobs[extglobs.length - 1].inner += tok.value;
          }
          if (tok.value || tok.output) append(tok);
          if (prev && prev.type === "text" && tok.type === "text") {
            prev.value += tok.value;
            prev.output = (prev.output || "") + tok.value;
            return;
          }
          tok.prev = prev;
          tokens.push(tok);
          prev = tok;
        };
        const extglobOpen = (type, value2) => {
          const token = { ...EXTGLOB_CHARS[value2], conditions: 1, inner: "" };
          token.prev = prev;
          token.parens = state.parens;
          token.output = state.output;
          token.startIndex = state.index;
          token.tokensIndex = tokens.length;
          const output = (opts.capture ? "(" : "") + token.open;
          increment("parens");
          push({ type, value: value2, output: state.output ? "" : ONE_CHAR });
          push({ type: "paren", extglob: true, value: advance(), output });
          extglobs.push(token);
        };
        const extglobClose = (token) => {
          const literal = input.slice(token.startIndex, state.index + 1);
          const body = input.slice(token.startIndex + 2, state.index);
          const analysis = analyzeRepeatedExtglob(body, opts);
          if ((token.type === "plus" || token.type === "star") && analysis.risky) {
            const safeOutput = analysis.safeOutput ? (token.output ? "" : ONE_CHAR) + (opts.capture ? `(${analysis.safeOutput})` : analysis.safeOutput) : void 0;
            const open = tokens[token.tokensIndex];
            open.type = "text";
            open.value = literal;
            open.output = safeOutput || utils.escapeRegex(literal);
            for (let i = token.tokensIndex + 1; i < tokens.length; i++) {
              tokens[i].value = "";
              tokens[i].output = "";
              delete tokens[i].suffix;
            }
            state.output = token.output + open.output;
            state.backtrack = true;
            push({ type: "paren", extglob: true, value, output: "" });
            decrement("parens");
            return;
          }
          let output = token.close + (opts.capture ? ")" : "");
          let rest;
          if (token.type === "negate") {
            let extglobStar = star;
            if (token.inner && token.inner.length > 1 && token.inner.includes("/")) {
              extglobStar = globstar(opts);
            }
            if (extglobStar !== star || eos() || /^\)+$/.test(remaining())) {
              output = token.close = `)$))${extglobStar}`;
            }
            if (token.inner.includes("*") && (rest = remaining()) && /^\.[^\\/.]+$/.test(rest)) {
              const expression = parse(rest, { ...options, fastpaths: false }).output;
              output = token.close = `)${expression})${extglobStar})`;
            }
            if (token.prev.type === "bos") {
              state.negatedExtglob = true;
            }
          }
          push({ type: "paren", extglob: true, value, output });
          decrement("parens");
        };
        if (opts.fastpaths !== false && !/(^[*!]|[/()[\]{}"])/.test(input)) {
          let backslashes = false;
          let output = input.replace(REGEX_SPECIAL_CHARS_BACKREF, (m2, esc, chars, first, rest, index) => {
            if (first === "\\") {
              backslashes = true;
              return m2;
            }
            if (first === "?") {
              if (esc) {
                return esc + first + (rest ? QMARK.repeat(rest.length) : "");
              }
              if (index === 0) {
                return qmarkNoDot + (rest ? QMARK.repeat(rest.length) : "");
              }
              return QMARK.repeat(chars.length);
            }
            if (first === ".") {
              return DOT_LITERAL.repeat(chars.length);
            }
            if (first === "*") {
              if (esc) {
                return esc + first + (rest ? star : "");
              }
              return star;
            }
            return esc ? m2 : `\\${m2}`;
          });
          if (backslashes === true) {
            if (opts.unescape === true) {
              output = output.replace(/\\/g, "");
            } else {
              output = output.replace(/\\+/g, (m2) => {
                return m2.length % 2 === 0 ? "\\\\" : m2 ? "\\" : "";
              });
            }
          }
          if (output === input && opts.contains === true) {
            state.output = input;
            return state;
          }
          state.output = utils.wrapOutput(output, state, options);
          return state;
        }
        while (!eos()) {
          value = advance();
          if (value === "\0") {
            continue;
          }
          if (value === "\\") {
            const next = peek();
            if (next === "/" && opts.bash !== true) {
              continue;
            }
            if (next === "." || next === ";") {
              continue;
            }
            if (!next) {
              value += "\\";
              push({ type: "text", value });
              continue;
            }
            const match = /^\\+/.exec(remaining());
            let slashes = 0;
            if (match && match[0].length > 2) {
              slashes = match[0].length;
              state.index += slashes;
              if (slashes % 2 !== 0) {
                value += "\\";
              }
            }
            if (opts.unescape === true) {
              value = advance();
            } else {
              value += advance();
            }
            if (state.brackets === 0) {
              push({ type: "text", value });
              continue;
            }
          }
          if (state.brackets > 0 && (value !== "]" || prev.value === "[" || prev.value === "[^")) {
            if (opts.posix !== false && value === ":") {
              const inner = prev.value.slice(1);
              if (inner.includes("[")) {
                prev.posix = true;
                if (inner.includes(":")) {
                  const idx = prev.value.lastIndexOf("[");
                  const pre = prev.value.slice(0, idx);
                  const rest2 = prev.value.slice(idx + 2);
                  const posix = POSIX_REGEX_SOURCE[rest2];
                  if (posix) {
                    prev.value = pre + posix;
                    state.backtrack = true;
                    advance();
                    if (!bos.output && tokens.indexOf(prev) === 1) {
                      bos.output = ONE_CHAR;
                    }
                    continue;
                  }
                }
              }
            }
            if (value === "[" && peek() !== ":" || value === "-" && peek() === "]") {
              value = `\\${value}`;
            }
            if (value === "]" && (prev.value === "[" || prev.value === "[^")) {
              value = `\\${value}`;
            }
            if (opts.posix === true && value === "!" && prev.value === "[") {
              value = "^";
            }
            prev.value += value;
            append({ value });
            continue;
          }
          if (state.quotes === 1 && value !== '"') {
            value = utils.escapeRegex(value);
            prev.value += value;
            append({ value });
            continue;
          }
          if (value === '"') {
            state.quotes = state.quotes === 1 ? 0 : 1;
            if (opts.keepQuotes === true) {
              push({ type: "text", value });
            }
            continue;
          }
          if (value === "(") {
            increment("parens");
            push({ type: "paren", value });
            continue;
          }
          if (value === ")") {
            if (state.parens === 0 && opts.strictBrackets === true) {
              throw new SyntaxError(syntaxError("opening", "("));
            }
            const extglob = extglobs[extglobs.length - 1];
            if (extglob && state.parens === extglob.parens + 1) {
              extglobClose(extglobs.pop());
              continue;
            }
            push({ type: "paren", value, output: state.parens ? ")" : "\\)" });
            decrement("parens");
            continue;
          }
          if (value === "[") {
            if (opts.nobracket === true || !remaining().includes("]")) {
              if (opts.nobracket !== true && opts.strictBrackets === true) {
                throw new SyntaxError(syntaxError("closing", "]"));
              }
              value = `\\${value}`;
            } else {
              increment("brackets");
            }
            push({ type: "bracket", value });
            continue;
          }
          if (value === "]") {
            if (opts.nobracket === true || prev && prev.type === "bracket" && prev.value.length === 1) {
              push({ type: "text", value, output: `\\${value}` });
              continue;
            }
            if (state.brackets === 0) {
              if (opts.strictBrackets === true) {
                throw new SyntaxError(syntaxError("opening", "["));
              }
              push({ type: "text", value, output: `\\${value}` });
              continue;
            }
            decrement("brackets");
            const prevValue = prev.value.slice(1);
            if (prev.posix !== true && prevValue[0] === "^" && !prevValue.includes("/")) {
              value = `/${value}`;
            }
            prev.value += value;
            append({ value });
            if (opts.literalBrackets === false || utils.hasRegexChars(prevValue)) {
              continue;
            }
            const escaped = utils.escapeRegex(prev.value);
            state.output = state.output.slice(0, -prev.value.length);
            if (opts.literalBrackets === true) {
              state.output += escaped;
              prev.value = escaped;
              continue;
            }
            prev.value = `(${capture}${escaped}|${prev.value})`;
            state.output += prev.value;
            continue;
          }
          if (value === "{" && opts.nobrace !== true) {
            increment("braces");
            const open = {
              type: "brace",
              value,
              output: "(",
              outputIndex: state.output.length,
              tokensIndex: state.tokens.length
            };
            braces.push(open);
            push(open);
            continue;
          }
          if (value === "}") {
            const brace = braces[braces.length - 1];
            if (opts.nobrace === true || !brace) {
              push({ type: "text", value, output: value });
              continue;
            }
            let output = ")";
            if (brace.dots === true) {
              const arr = tokens.slice();
              const range = [];
              for (let i = arr.length - 1; i >= 0; i--) {
                tokens.pop();
                if (arr[i].type === "brace") {
                  break;
                }
                if (arr[i].type !== "dots") {
                  range.unshift(arr[i].value);
                }
              }
              output = expandRange(range, opts);
              state.backtrack = true;
            }
            if (brace.comma !== true && brace.dots !== true) {
              const out = state.output.slice(0, brace.outputIndex);
              const toks = state.tokens.slice(brace.tokensIndex);
              brace.value = brace.output = "\\{";
              value = output = "\\}";
              state.output = out;
              for (const t2 of toks) {
                state.output += t2.output || t2.value;
              }
            }
            push({ type: "brace", value, output });
            decrement("braces");
            braces.pop();
            continue;
          }
          if (value === "|") {
            if (extglobs.length > 0) {
              extglobs[extglobs.length - 1].conditions++;
            }
            push({ type: "text", value });
            continue;
          }
          if (value === ",") {
            let output = value;
            const brace = braces[braces.length - 1];
            if (brace && stack[stack.length - 1] === "braces") {
              brace.comma = true;
              output = "|";
            }
            push({ type: "comma", value, output });
            continue;
          }
          if (value === "/") {
            if (prev.type === "dot" && state.index === state.start + 1) {
              state.start = state.index + 1;
              state.consumed = "";
              state.output = "";
              tokens.pop();
              prev = bos;
              continue;
            }
            push({ type: "slash", value, output: SLASH_LITERAL });
            continue;
          }
          if (value === ".") {
            if (state.braces > 0 && prev.type === "dot") {
              if (prev.value === ".") prev.output = DOT_LITERAL;
              const brace = braces[braces.length - 1];
              prev.type = "dots";
              prev.output += value;
              prev.value += value;
              brace.dots = true;
              continue;
            }
            if (state.braces + state.parens === 0 && prev.type !== "bos" && prev.type !== "slash") {
              push({ type: "text", value, output: DOT_LITERAL });
              continue;
            }
            push({ type: "dot", value, output: DOT_LITERAL });
            continue;
          }
          if (value === "?") {
            const isGroup = prev && prev.value === "(";
            if (!isGroup && opts.noextglob !== true && peek() === "(" && peek(2) !== "?") {
              extglobOpen("qmark", value);
              continue;
            }
            if (prev && prev.type === "paren") {
              const next = peek();
              let output = value;
              if (next === "<" && !utils.supportsLookbehinds()) {
                throw new Error("Node.js v10 or higher is required for regex lookbehinds");
              }
              if (prev.value === "(" && !/[!=<:]/.test(next) || next === "<" && !/<([!=]|\w+>)/.test(remaining())) {
                output = `\\${value}`;
              }
              push({ type: "text", value, output });
              continue;
            }
            if (opts.dot !== true && (prev.type === "slash" || prev.type === "bos")) {
              push({ type: "qmark", value, output: QMARK_NO_DOT });
              continue;
            }
            push({ type: "qmark", value, output: QMARK });
            continue;
          }
          if (value === "!") {
            if (opts.noextglob !== true && peek() === "(") {
              if (peek(2) !== "?" || !/[!=<:]/.test(peek(3))) {
                extglobOpen("negate", value);
                continue;
              }
            }
            if (opts.nonegate !== true && state.index === 0) {
              negate();
              continue;
            }
          }
          if (value === "+") {
            if (opts.noextglob !== true && peek() === "(" && peek(2) !== "?") {
              extglobOpen("plus", value);
              continue;
            }
            if (prev && prev.value === "(" || opts.regex === false) {
              push({ type: "plus", value, output: PLUS_LITERAL });
              continue;
            }
            if (prev && (prev.type === "bracket" || prev.type === "paren" || prev.type === "brace") || state.parens > 0) {
              push({ type: "plus", value });
              continue;
            }
            push({ type: "plus", value: PLUS_LITERAL });
            continue;
          }
          if (value === "@") {
            if (opts.noextglob !== true && peek() === "(" && peek(2) !== "?") {
              push({ type: "at", extglob: true, value, output: "" });
              continue;
            }
            push({ type: "text", value });
            continue;
          }
          if (value !== "*") {
            if (value === "$" || value === "^") {
              value = `\\${value}`;
            }
            const match = REGEX_NON_SPECIAL_CHARS.exec(remaining());
            if (match) {
              value += match[0];
              state.index += match[0].length;
            }
            push({ type: "text", value });
            continue;
          }
          if (prev && (prev.type === "globstar" || prev.star === true)) {
            prev.type = "star";
            prev.star = true;
            prev.value += value;
            prev.output = star;
            state.backtrack = true;
            state.globstar = true;
            consume(value);
            continue;
          }
          let rest = remaining();
          if (opts.noextglob !== true && /^\([^?]/.test(rest)) {
            extglobOpen("star", value);
            continue;
          }
          if (prev.type === "star") {
            if (opts.noglobstar === true) {
              consume(value);
              continue;
            }
            const prior = prev.prev;
            const before = prior.prev;
            const isStart = prior.type === "slash" || prior.type === "bos";
            const afterStar = before && (before.type === "star" || before.type === "globstar");
            if (opts.bash === true && (!isStart || rest[0] && rest[0] !== "/")) {
              push({ type: "star", value, output: "" });
              continue;
            }
            const isBrace = state.braces > 0 && (prior.type === "comma" || prior.type === "brace");
            const isExtglob = extglobs.length && (prior.type === "pipe" || prior.type === "paren");
            if (!isStart && prior.type !== "paren" && !isBrace && !isExtglob) {
              push({ type: "star", value, output: "" });
              continue;
            }
            while (rest.slice(0, 3) === "/**") {
              const after = input[state.index + 4];
              if (after && after !== "/") {
                break;
              }
              rest = rest.slice(3);
              consume("/**", 3);
            }
            if (prior.type === "bos" && eos()) {
              prev.type = "globstar";
              prev.value += value;
              prev.output = globstar(opts);
              state.output = prev.output;
              state.globstar = true;
              consume(value);
              continue;
            }
            if (prior.type === "slash" && prior.prev.type !== "bos" && !afterStar && eos()) {
              state.output = state.output.slice(0, -(prior.output + prev.output).length);
              prior.output = `(?:${prior.output}`;
              prev.type = "globstar";
              prev.output = globstar(opts) + (opts.strictSlashes ? ")" : "|$)");
              prev.value += value;
              state.globstar = true;
              state.output += prior.output + prev.output;
              consume(value);
              continue;
            }
            if (prior.type === "slash" && prior.prev.type !== "bos" && rest[0] === "/") {
              const end = rest[1] !== void 0 ? "|$" : "";
              state.output = state.output.slice(0, -(prior.output + prev.output).length);
              prior.output = `(?:${prior.output}`;
              prev.type = "globstar";
              prev.output = `${globstar(opts)}${SLASH_LITERAL}|${SLASH_LITERAL}${end})`;
              prev.value += value;
              state.output += prior.output + prev.output;
              state.globstar = true;
              consume(value + advance());
              push({ type: "slash", value: "/", output: "" });
              continue;
            }
            if (prior.type === "bos" && rest[0] === "/") {
              prev.type = "globstar";
              prev.value += value;
              prev.output = `(?:^|${SLASH_LITERAL}|${globstar(opts)}${SLASH_LITERAL})`;
              state.output = prev.output;
              state.globstar = true;
              consume(value + advance());
              push({ type: "slash", value: "/", output: "" });
              continue;
            }
            state.output = state.output.slice(0, -prev.output.length);
            prev.type = "globstar";
            prev.output = globstar(opts);
            prev.value += value;
            state.output += prev.output;
            state.globstar = true;
            consume(value);
            continue;
          }
          const token = { type: "star", value, output: star };
          if (opts.bash === true) {
            token.output = ".*?";
            if (prev.type === "bos" || prev.type === "slash") {
              token.output = nodot + token.output;
            }
            push(token);
            continue;
          }
          if (prev && (prev.type === "bracket" || prev.type === "paren") && opts.regex === true) {
            token.output = value;
            push(token);
            continue;
          }
          if (state.index === state.start || prev.type === "slash" || prev.type === "dot") {
            if (prev.type === "dot") {
              state.output += NO_DOT_SLASH;
              prev.output += NO_DOT_SLASH;
            } else if (opts.dot === true) {
              state.output += NO_DOTS_SLASH;
              prev.output += NO_DOTS_SLASH;
            } else {
              state.output += nodot;
              prev.output += nodot;
            }
            if (peek() !== "*") {
              state.output += ONE_CHAR;
              prev.output += ONE_CHAR;
            }
          }
          push(token);
        }
        while (state.brackets > 0) {
          if (opts.strictBrackets === true) throw new SyntaxError(syntaxError("closing", "]"));
          state.output = utils.escapeLast(state.output, "[");
          decrement("brackets");
        }
        while (state.parens > 0) {
          if (opts.strictBrackets === true) throw new SyntaxError(syntaxError("closing", ")"));
          state.output = utils.escapeLast(state.output, "(");
          decrement("parens");
        }
        while (state.braces > 0) {
          if (opts.strictBrackets === true) throw new SyntaxError(syntaxError("closing", "}"));
          state.output = utils.escapeLast(state.output, "{");
          decrement("braces");
        }
        if (opts.strictSlashes !== true && (prev.type === "star" || prev.type === "bracket")) {
          push({ type: "maybe_slash", value: "", output: `${SLASH_LITERAL}?` });
        }
        if (state.backtrack === true) {
          state.output = "";
          for (const token of state.tokens) {
            state.output += token.output != null ? token.output : token.value;
            if (token.suffix) {
              state.output += token.suffix;
            }
          }
        }
        return state;
      };
      parse.fastpaths = (input, options) => {
        const opts = { ...options };
        const max = typeof opts.maxLength === "number" ? Math.min(MAX_LENGTH, opts.maxLength) : MAX_LENGTH;
        const len = input.length;
        if (len > max) {
          throw new SyntaxError(`Input length: ${len}, exceeds maximum allowed length: ${max}`);
        }
        input = REPLACEMENTS[input] || input;
        const win32 = utils.isWindows(options);
        const {
          DOT_LITERAL,
          SLASH_LITERAL,
          ONE_CHAR,
          DOTS_SLASH,
          NO_DOT,
          NO_DOTS,
          NO_DOTS_SLASH,
          STAR,
          START_ANCHOR
        } = constants.globChars(win32);
        const nodot = opts.dot ? NO_DOTS : NO_DOT;
        const slashDot = opts.dot ? NO_DOTS_SLASH : NO_DOT;
        const capture = opts.capture ? "" : "?:";
        const state = { negated: false, prefix: "" };
        let star = opts.bash === true ? ".*?" : STAR;
        if (opts.capture) {
          star = `(${star})`;
        }
        const globstar = (opts2) => {
          if (opts2.noglobstar === true) return star;
          return `(${capture}(?:(?!${START_ANCHOR}${opts2.dot ? DOTS_SLASH : DOT_LITERAL}).)*?)`;
        };
        const create = (str) => {
          switch (str) {
            case "*":
              return `${nodot}${ONE_CHAR}${star}`;
            case ".*":
              return `${DOT_LITERAL}${ONE_CHAR}${star}`;
            case "*.*":
              return `${nodot}${star}${DOT_LITERAL}${ONE_CHAR}${star}`;
            case "*/*":
              return `${nodot}${star}${SLASH_LITERAL}${ONE_CHAR}${slashDot}${star}`;
            case "**":
              return nodot + globstar(opts);
            case "**/*":
              return `(?:${nodot}${globstar(opts)}${SLASH_LITERAL})?${slashDot}${ONE_CHAR}${star}`;
            case "**/*.*":
              return `(?:${nodot}${globstar(opts)}${SLASH_LITERAL})?${slashDot}${star}${DOT_LITERAL}${ONE_CHAR}${star}`;
            case "**/.*":
              return `(?:${nodot}${globstar(opts)}${SLASH_LITERAL})?${DOT_LITERAL}${ONE_CHAR}${star}`;
            default: {
              const match = /^(.*?)\.(\w+)$/.exec(str);
              if (!match) return;
              const source2 = create(match[1]);
              if (!source2) return;
              return source2 + DOT_LITERAL + match[2];
            }
          }
        };
        const output = utils.removePrefix(input, state);
        let source = create(output);
        if (source && opts.strictSlashes !== true) {
          source += `${SLASH_LITERAL}?`;
        }
        return source;
      };
      module.exports = parse;
    }
  });

  // ../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/picomatch.js
  var require_picomatch = __commonJS({
    "../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/lib/picomatch.js"(exports, module) {
      "use strict";
      var path7 = __require("path");
      var scan = require_scan();
      var parse = require_parse2();
      var utils = require_utils2();
      var constants = require_constants2();
      var isObject2 = (val) => val && typeof val === "object" && !Array.isArray(val);
      var picomatch = (glob, options, returnState = false) => {
        if (Array.isArray(glob)) {
          const fns = glob.map((input) => picomatch(input, options, returnState));
          const arrayMatcher = (str) => {
            for (const isMatch of fns) {
              const state2 = isMatch(str);
              if (state2) return state2;
            }
            return false;
          };
          return arrayMatcher;
        }
        const isState = isObject2(glob) && glob.tokens && glob.input;
        if (glob === "" || typeof glob !== "string" && !isState) {
          throw new TypeError("Expected pattern to be a non-empty string");
        }
        const opts = options || {};
        const posix = utils.isWindows(options);
        const regex2 = isState ? picomatch.compileRe(glob, options) : picomatch.makeRe(glob, options, false, true);
        const state = regex2.state;
        delete regex2.state;
        let isIgnored = () => false;
        if (opts.ignore) {
          const ignoreOpts = { ...options, ignore: null, onMatch: null, onResult: null };
          isIgnored = picomatch(opts.ignore, ignoreOpts, returnState);
        }
        const matcher = (input, returnObject = false) => {
          const { isMatch, match, output } = picomatch.test(input, regex2, options, { glob, posix });
          const result = { glob, state, regex: regex2, posix, input, output, match, isMatch };
          if (typeof opts.onResult === "function") {
            opts.onResult(result);
          }
          if (isMatch === false) {
            result.isMatch = false;
            return returnObject ? result : false;
          }
          if (isIgnored(input)) {
            if (typeof opts.onIgnore === "function") {
              opts.onIgnore(result);
            }
            result.isMatch = false;
            return returnObject ? result : false;
          }
          if (typeof opts.onMatch === "function") {
            opts.onMatch(result);
          }
          return returnObject ? result : true;
        };
        if (returnState) {
          matcher.state = state;
        }
        return matcher;
      };
      picomatch.test = (input, regex2, options, { glob, posix } = {}) => {
        if (typeof input !== "string") {
          throw new TypeError("Expected input to be a string");
        }
        if (input === "") {
          return { isMatch: false, output: "" };
        }
        const opts = options || {};
        const format = opts.format || (posix ? utils.toPosixSlashes : null);
        let match = input === glob;
        let output = match && format ? format(input) : input;
        if (match === false) {
          output = format ? format(input) : input;
          match = output === glob;
        }
        if (match === false || opts.capture === true) {
          if (opts.matchBase === true || opts.basename === true) {
            match = picomatch.matchBase(input, regex2, options, posix);
          } else {
            match = regex2.exec(output);
          }
        }
        return { isMatch: Boolean(match), match, output };
      };
      picomatch.matchBase = (input, glob, options, posix = utils.isWindows(options)) => {
        const regex2 = glob instanceof RegExp ? glob : picomatch.makeRe(glob, options);
        return regex2.test(path7.basename(input));
      };
      picomatch.isMatch = (str, patterns, options) => picomatch(patterns, options)(str);
      picomatch.parse = (pattern, options) => {
        if (Array.isArray(pattern)) return pattern.map((p2) => picomatch.parse(p2, options));
        return parse(pattern, { ...options, fastpaths: false });
      };
      picomatch.scan = (input, options) => scan(input, options);
      picomatch.compileRe = (state, options, returnOutput = false, returnState = false) => {
        if (returnOutput === true) {
          return state.output;
        }
        const opts = options || {};
        const prepend = opts.contains ? "" : "^";
        const append = opts.contains ? "" : "$";
        let source = `${prepend}(?:${state.output})${append}`;
        if (state && state.negated === true) {
          source = `^(?!${source}).*$`;
        }
        const regex2 = picomatch.toRegex(source, options);
        if (returnState === true) {
          regex2.state = state;
        }
        return regex2;
      };
      picomatch.makeRe = (input, options = {}, returnOutput = false, returnState = false) => {
        if (!input || typeof input !== "string") {
          throw new TypeError("Expected a non-empty string");
        }
        let parsed = { negated: false, fastpaths: true };
        if (options.fastpaths !== false && (input[0] === "." || input[0] === "*")) {
          parsed.output = parse.fastpaths(input, options);
        }
        if (!parsed.output) {
          parsed = parse(input, options);
        }
        return picomatch.compileRe(parsed, options, returnOutput, returnState);
      };
      picomatch.toRegex = (source, options) => {
        try {
          const opts = options || {};
          return new RegExp(source, opts.flags || (opts.nocase ? "i" : ""));
        } catch (err) {
          if (options && options.debug === true) throw err;
          return /$^/;
        }
      };
      picomatch.constants = constants;
      module.exports = picomatch;
    }
  });

  // ../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/index.js
  var require_picomatch2 = __commonJS({
    "../../../.yarn/cache/picomatch-npm-2.3.2-4d85543a37-a554d1709e.zip/node_modules/picomatch/index.js"(exports, module) {
      "use strict";
      module.exports = require_picomatch();
    }
  });

  // ../../../.yarn/cache/micromatch-npm-4.0.8-c9570e4aca-166fa6eb92.zip/node_modules/micromatch/index.js
  var require_micromatch = __commonJS({
    "../../../.yarn/cache/micromatch-npm-4.0.8-c9570e4aca-166fa6eb92.zip/node_modules/micromatch/index.js"(exports, module) {
      "use strict";
      var util = __require("util");
      var braces = require_braces();
      var picomatch = require_picomatch2();
      var utils = require_utils2();
      var isEmptyString = (v3) => v3 === "" || v3 === "./";
      var hasBraces = (v3) => {
        const index = v3.indexOf("{");
        return index > -1 && v3.indexOf("}", index) > -1;
      };
      var micromatch4 = (list, patterns, options) => {
        patterns = [].concat(patterns);
        list = [].concat(list);
        let omit = /* @__PURE__ */ new Set();
        let keep = /* @__PURE__ */ new Set();
        let items = /* @__PURE__ */ new Set();
        let negatives = 0;
        let onResult = (state) => {
          items.add(state.output);
          if (options && options.onResult) {
            options.onResult(state);
          }
        };
        for (let i = 0; i < patterns.length; i++) {
          let isMatch = picomatch(String(patterns[i]), { ...options, onResult }, true);
          let negated = isMatch.state.negated || isMatch.state.negatedExtglob;
          if (negated) negatives++;
          for (let item of list) {
            let matched = isMatch(item, true);
            let match = negated ? !matched.isMatch : matched.isMatch;
            if (!match) continue;
            if (negated) {
              omit.add(matched.output);
            } else {
              omit.delete(matched.output);
              keep.add(matched.output);
            }
          }
        }
        let result = negatives === patterns.length ? [...items] : [...keep];
        let matches = result.filter((item) => !omit.has(item));
        if (options && matches.length === 0) {
          if (options.failglob === true) {
            throw new Error(`No matches found for "${patterns.join(", ")}"`);
          }
          if (options.nonull === true || options.nullglob === true) {
            return options.unescape ? patterns.map((p2) => p2.replace(/\\/g, "")) : patterns;
          }
        }
        return matches;
      };
      micromatch4.match = micromatch4;
      micromatch4.matcher = (pattern, options) => picomatch(pattern, options);
      micromatch4.isMatch = (str, patterns, options) => picomatch(patterns, options)(str);
      micromatch4.any = micromatch4.isMatch;
      micromatch4.not = (list, patterns, options = {}) => {
        patterns = [].concat(patterns).map(String);
        let result = /* @__PURE__ */ new Set();
        let items = [];
        let onResult = (state) => {
          if (options.onResult) options.onResult(state);
          items.push(state.output);
        };
        let matches = new Set(micromatch4(list, patterns, { ...options, onResult }));
        for (let item of items) {
          if (!matches.has(item)) {
            result.add(item);
          }
        }
        return [...result];
      };
      micromatch4.contains = (str, pattern, options) => {
        if (typeof str !== "string") {
          throw new TypeError(`Expected a string: "${util.inspect(str)}"`);
        }
        if (Array.isArray(pattern)) {
          return pattern.some((p2) => micromatch4.contains(str, p2, options));
        }
        if (typeof pattern === "string") {
          if (isEmptyString(str) || isEmptyString(pattern)) {
            return false;
          }
          if (str.includes(pattern) || str.startsWith("./") && str.slice(2).includes(pattern)) {
            return true;
          }
        }
        return micromatch4.isMatch(str, pattern, { ...options, contains: true });
      };
      micromatch4.matchKeys = (obj, patterns, options) => {
        if (!utils.isObject(obj)) {
          throw new TypeError("Expected the first argument to be an object");
        }
        let keys = micromatch4(Object.keys(obj), patterns, options);
        let res = {};
        for (let key of keys) res[key] = obj[key];
        return res;
      };
      micromatch4.some = (list, patterns, options) => {
        let items = [].concat(list);
        for (let pattern of [].concat(patterns)) {
          let isMatch = picomatch(String(pattern), options);
          if (items.some((item) => isMatch(item))) {
            return true;
          }
        }
        return false;
      };
      micromatch4.every = (list, patterns, options) => {
        let items = [].concat(list);
        for (let pattern of [].concat(patterns)) {
          let isMatch = picomatch(String(pattern), options);
          if (!items.every((item) => isMatch(item))) {
            return false;
          }
        }
        return true;
      };
      micromatch4.all = (str, patterns, options) => {
        if (typeof str !== "string") {
          throw new TypeError(`Expected a string: "${util.inspect(str)}"`);
        }
        return [].concat(patterns).every((p2) => picomatch(p2, options)(str));
      };
      micromatch4.capture = (glob, input, options) => {
        let posix = utils.isWindows(options);
        let regex2 = picomatch.makeRe(String(glob), { ...options, capture: true });
        let match = regex2.exec(posix ? utils.toPosixSlashes(input) : input);
        if (match) {
          return match.slice(1).map((v3) => v3 === void 0 ? "" : v3);
        }
      };
      micromatch4.makeRe = (...args) => picomatch.makeRe(...args);
      micromatch4.scan = (...args) => picomatch.scan(...args);
      micromatch4.parse = (patterns, options) => {
        let res = [];
        for (let pattern of [].concat(patterns || [])) {
          for (let str of braces(String(pattern), options)) {
            res.push(picomatch.parse(str, options));
          }
        }
        return res;
      };
      micromatch4.braces = (pattern, options) => {
        if (typeof pattern !== "string") throw new TypeError("Expected a string");
        if (options && options.nobrace === true || !hasBraces(pattern)) {
          return [pattern];
        }
        return braces(pattern, options);
      };
      micromatch4.braceExpand = (pattern, options) => {
        if (typeof pattern !== "string") throw new TypeError("Expected a string");
        return micromatch4.braces(pattern, { ...options, expand: true });
      };
      micromatch4.hasBraces = hasBraces;
      module.exports = micromatch4;
    }
  });

  // ../../../.yarn/cache/ci-info-npm-4.4.0-5bfb2ce295-4415620154.zip/node_modules/ci-info/vendors.json
  var require_vendors = __commonJS({
    "../../../.yarn/cache/ci-info-npm-4.4.0-5bfb2ce295-4415620154.zip/node_modules/ci-info/vendors.json"(exports, module) {
      module.exports = [
        {
          name: "Agola CI",
          constant: "AGOLA",
          env: "AGOLA_GIT_REF",
          pr: "AGOLA_PULL_REQUEST_ID"
        },
        {
          name: "Alpic",
          constant: "ALPIC",
          env: "ALPIC_HOST"
        },
        {
          name: "Appcircle",
          constant: "APPCIRCLE",
          env: "AC_APPCIRCLE",
          pr: {
            env: "AC_GIT_PR",
            ne: "false"
          }
        },
        {
          name: "AppVeyor",
          constant: "APPVEYOR",
          env: "APPVEYOR",
          pr: "APPVEYOR_PULL_REQUEST_NUMBER"
        },
        {
          name: "AWS CodeBuild",
          constant: "CODEBUILD",
          env: "CODEBUILD_BUILD_ARN",
          pr: {
            env: "CODEBUILD_WEBHOOK_EVENT",
            any: [
              "PULL_REQUEST_CREATED",
              "PULL_REQUEST_UPDATED",
              "PULL_REQUEST_REOPENED"
            ]
          }
        },
        {
          name: "Azure Pipelines",
          constant: "AZURE_PIPELINES",
          env: "TF_BUILD",
          pr: {
            BUILD_REASON: "PullRequest"
          }
        },
        {
          name: "Bamboo",
          constant: "BAMBOO",
          env: "bamboo_planKey"
        },
        {
          name: "Bitbucket Pipelines",
          constant: "BITBUCKET",
          env: "BITBUCKET_COMMIT",
          pr: "BITBUCKET_PR_ID"
        },
        {
          name: "Bitrise",
          constant: "BITRISE",
          env: "BITRISE_IO",
          pr: "BITRISE_PULL_REQUEST"
        },
        {
          name: "Buddy",
          constant: "BUDDY",
          env: "BUDDY_WORKSPACE_ID",
          pr: "BUDDY_EXECUTION_PULL_REQUEST_ID"
        },
        {
          name: "Buildkite",
          constant: "BUILDKITE",
          env: "BUILDKITE",
          pr: {
            env: "BUILDKITE_PULL_REQUEST",
            ne: "false"
          }
        },
        {
          name: "CircleCI",
          constant: "CIRCLE",
          env: "CIRCLECI",
          pr: "CIRCLE_PULL_REQUEST"
        },
        {
          name: "Cirrus CI",
          constant: "CIRRUS",
          env: "CIRRUS_CI",
          pr: "CIRRUS_PR"
        },
        {
          name: "Cloudflare Pages",
          constant: "CLOUDFLARE_PAGES",
          env: "CF_PAGES"
        },
        {
          name: "Cloudflare Workers",
          constant: "CLOUDFLARE_WORKERS",
          env: "WORKERS_CI"
        },
        {
          name: "Codefresh",
          constant: "CODEFRESH",
          env: "CF_BUILD_ID",
          pr: {
            any: [
              "CF_PULL_REQUEST_NUMBER",
              "CF_PULL_REQUEST_ID"
            ]
          }
        },
        {
          name: "Codemagic",
          constant: "CODEMAGIC",
          env: "CM_BUILD_ID",
          pr: "CM_PULL_REQUEST"
        },
        {
          name: "Codeship",
          constant: "CODESHIP",
          env: {
            CI_NAME: "codeship"
          }
        },
        {
          name: "Drone",
          constant: "DRONE",
          env: "DRONE",
          pr: {
            DRONE_BUILD_EVENT: "pull_request"
          }
        },
        {
          name: "dsari",
          constant: "DSARI",
          env: "DSARI"
        },
        {
          name: "Earthly",
          constant: "EARTHLY",
          env: "EARTHLY_CI"
        },
        {
          name: "Expo Application Services",
          constant: "EAS",
          env: "EAS_BUILD"
        },
        {
          name: "Gerrit",
          constant: "GERRIT",
          env: "GERRIT_PROJECT"
        },
        {
          name: "Gitea Actions",
          constant: "GITEA_ACTIONS",
          env: "GITEA_ACTIONS"
        },
        {
          name: "GitHub Actions",
          constant: "GITHUB_ACTIONS",
          env: "GITHUB_ACTIONS",
          pr: {
            GITHUB_EVENT_NAME: "pull_request"
          }
        },
        {
          name: "GitLab CI",
          constant: "GITLAB",
          env: "GITLAB_CI",
          pr: "CI_MERGE_REQUEST_ID"
        },
        {
          name: "GoCD",
          constant: "GOCD",
          env: "GO_PIPELINE_LABEL"
        },
        {
          name: "Google Cloud Build",
          constant: "GOOGLE_CLOUD_BUILD",
          env: "BUILDER_OUTPUT"
        },
        {
          name: "Harness CI",
          constant: "HARNESS",
          env: "HARNESS_BUILD_ID"
        },
        {
          name: "Heroku",
          constant: "HEROKU",
          env: {
            env: "NODE",
            includes: "/app/.heroku/node/bin/node"
          }
        },
        {
          name: "Hudson",
          constant: "HUDSON",
          env: "HUDSON_URL"
        },
        {
          name: "Jenkins",
          constant: "JENKINS",
          env: [
            "JENKINS_URL",
            "BUILD_ID"
          ],
          pr: {
            any: [
              "ghprbPullId",
              "CHANGE_ID"
            ]
          }
        },
        {
          name: "LayerCI",
          constant: "LAYERCI",
          env: "LAYERCI",
          pr: "LAYERCI_PULL_REQUEST"
        },
        {
          name: "Magnum CI",
          constant: "MAGNUM",
          env: "MAGNUM"
        },
        {
          name: "Netlify CI",
          constant: "NETLIFY",
          env: "NETLIFY",
          pr: {
            env: "PULL_REQUEST",
            ne: "false"
          }
        },
        {
          name: "Nevercode",
          constant: "NEVERCODE",
          env: "NEVERCODE",
          pr: {
            env: "NEVERCODE_PULL_REQUEST",
            ne: "false"
          }
        },
        {
          name: "Prow",
          constant: "PROW",
          env: "PROW_JOB_ID"
        },
        {
          name: "ReleaseHub",
          constant: "RELEASEHUB",
          env: "RELEASE_BUILD_ID"
        },
        {
          name: "Render",
          constant: "RENDER",
          env: "RENDER",
          pr: {
            IS_PULL_REQUEST: "true"
          }
        },
        {
          name: "Sail CI",
          constant: "SAIL",
          env: "SAILCI",
          pr: "SAIL_PULL_REQUEST_NUMBER"
        },
        {
          name: "Screwdriver",
          constant: "SCREWDRIVER",
          env: "SCREWDRIVER",
          pr: {
            env: "SD_PULL_REQUEST",
            ne: "false"
          }
        },
        {
          name: "Semaphore",
          constant: "SEMAPHORE",
          env: "SEMAPHORE",
          pr: "PULL_REQUEST_NUMBER"
        },
        {
          name: "Sourcehut",
          constant: "SOURCEHUT",
          env: {
            CI_NAME: "sourcehut"
          }
        },
        {
          name: "Strider CD",
          constant: "STRIDER",
          env: "STRIDER"
        },
        {
          name: "TaskCluster",
          constant: "TASKCLUSTER",
          env: [
            "TASK_ID",
            "RUN_ID"
          ]
        },
        {
          name: "TeamCity",
          constant: "TEAMCITY",
          env: "TEAMCITY_VERSION"
        },
        {
          name: "Travis CI",
          constant: "TRAVIS",
          env: "TRAVIS",
          pr: {
            env: "TRAVIS_PULL_REQUEST",
            ne: "false"
          }
        },
        {
          name: "Vela",
          constant: "VELA",
          env: "VELA",
          pr: {
            VELA_PULL_REQUEST: "1"
          }
        },
        {
          name: "Vercel",
          constant: "VERCEL",
          env: {
            any: [
              "NOW_BUILDER",
              "VERCEL"
            ]
          },
          pr: "VERCEL_GIT_PULL_REQUEST_ID"
        },
        {
          name: "Visual Studio App Center",
          constant: "APPCENTER",
          env: "APPCENTER_BUILD_ID"
        },
        {
          name: "Woodpecker",
          constant: "WOODPECKER",
          env: {
            CI: "woodpecker"
          },
          pr: {
            CI_BUILD_EVENT: "pull_request"
          }
        },
        {
          name: "Xcode Cloud",
          constant: "XCODE_CLOUD",
          env: "CI_XCODE_PROJECT",
          pr: "CI_PULL_REQUEST_NUMBER"
        },
        {
          name: "Xcode Server",
          constant: "XCODE_SERVER",
          env: "XCS"
        }
      ];
    }
  });

  // ../../../.yarn/cache/ci-info-npm-4.4.0-5bfb2ce295-4415620154.zip/node_modules/ci-info/index.js
  var require_ci_info = __commonJS({
    "../../../.yarn/cache/ci-info-npm-4.4.0-5bfb2ce295-4415620154.zip/node_modules/ci-info/index.js"(exports) {
      "use strict";
      var vendors = require_vendors();
      var env = process.env;
      Object.defineProperty(exports, "_vendors", {
        value: vendors.map(function(v3) {
          return v3.constant;
        })
      });
      exports.name = null;
      exports.isPR = null;
      exports.id = null;
      if (env.CI !== "false") {
        vendors.forEach(function(vendor) {
          const envs = Array.isArray(vendor.env) ? vendor.env : [vendor.env];
          const isCI2 = envs.every(function(obj) {
            return checkEnv(obj);
          });
          exports[vendor.constant] = isCI2;
          if (!isCI2) {
            return;
          }
          exports.name = vendor.name;
          exports.isPR = checkPR(vendor);
          exports.id = vendor.constant;
        });
      }
      exports.isCI = !!(env.CI !== "false" && // Bypass all checks if CI env is explicitly set to 'false'
      (env.BUILD_ID || // Jenkins, Cloudbees
      env.BUILD_NUMBER || // Jenkins, TeamCity
      env.CI || // Travis CI, CircleCI, Cirrus CI, Gitlab CI, Appveyor, CodeShip, dsari, Cloudflare Pages/Workers
      env.CI_APP_ID || // Appflow
      env.CI_BUILD_ID || // Appflow
      env.CI_BUILD_NUMBER || // Appflow
      env.CI_NAME || // Codeship and others
      env.CONTINUOUS_INTEGRATION || // Travis CI, Cirrus CI
      env.RUN_ID || // TaskCluster, dsari
      exports.name || false));
      function checkEnv(obj) {
        if (typeof obj === "string") return !!env[obj];
        if ("env" in obj) {
          return env[obj.env] && env[obj.env].includes(obj.includes);
        }
        if ("any" in obj) {
          return obj.any.some(function(k) {
            return !!env[k];
          });
        }
        return Object.keys(obj).every(function(k) {
          return env[k] === obj[k];
        });
      }
      function checkPR(vendor) {
        switch (typeof vendor.pr) {
          case "string":
            return !!env[vendor.pr];
          case "object":
            if ("env" in vendor.pr) {
              if ("any" in vendor.pr) {
                return vendor.pr.any.some(function(key) {
                  return env[vendor.pr.env] === key;
                });
              } else {
                return vendor.pr.env in env && env[vendor.pr.env] !== vendor.pr.ne;
              }
            } else if ("any" in vendor.pr) {
              return vendor.pr.any.some(function(key) {
                return !!env[key];
              });
            } else {
              return checkEnv(vendor.pr);
            }
          default:
            return null;
        }
      }
    }
  });

  // ../../../.yarn/cache/is-ci-npm-4.1.0-47903ddc33-c58e733d21.zip/node_modules/is-ci/index.js
  var require_is_ci = __commonJS({
    "../../../.yarn/cache/is-ci-npm-4.1.0-47903ddc33-c58e733d21.zip/node_modules/is-ci/index.js"(exports, module) {
      "use strict";
      module.exports = require_ci_info().isCI;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/array.js
  var require_array = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/array.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.splitWhen = exports.flatten = void 0;
      function flatten(items) {
        return items.reduce((collection, item) => [].concat(collection, item), []);
      }
      exports.flatten = flatten;
      function splitWhen(items, predicate) {
        const result = [[]];
        let groupIndex = 0;
        for (const item of items) {
          if (predicate(item)) {
            groupIndex++;
            result[groupIndex] = [];
          } else {
            result[groupIndex].push(item);
          }
        }
        return result;
      }
      exports.splitWhen = splitWhen;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/errno.js
  var require_errno = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/errno.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.isEnoentCodeError = void 0;
      function isEnoentCodeError(error) {
        return error.code === "ENOENT";
      }
      exports.isEnoentCodeError = isEnoentCodeError;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/fs.js
  var require_fs = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/fs.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createDirentFromStats = void 0;
      var DirentFromStats = class {
        constructor(name, stats) {
          this.name = name;
          this.isBlockDevice = stats.isBlockDevice.bind(stats);
          this.isCharacterDevice = stats.isCharacterDevice.bind(stats);
          this.isDirectory = stats.isDirectory.bind(stats);
          this.isFIFO = stats.isFIFO.bind(stats);
          this.isFile = stats.isFile.bind(stats);
          this.isSocket = stats.isSocket.bind(stats);
          this.isSymbolicLink = stats.isSymbolicLink.bind(stats);
        }
      };
      function createDirentFromStats(name, stats) {
        return new DirentFromStats(name, stats);
      }
      exports.createDirentFromStats = createDirentFromStats;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/path.js
  var require_path = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/path.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.convertPosixPathToPattern = exports.convertWindowsPathToPattern = exports.convertPathToPattern = exports.escapePosixPath = exports.escapeWindowsPath = exports.escape = exports.removeLeadingDotSegment = exports.makeAbsolute = exports.unixify = void 0;
      var os2 = __require("os");
      var path7 = __require("path");
      var IS_WINDOWS_PLATFORM = os2.platform() === "win32";
      var LEADING_DOT_SEGMENT_CHARACTERS_COUNT = 2;
      var POSIX_UNESCAPED_GLOB_SYMBOLS_RE = /(\\?)([()*?[\]{|}]|^!|[!+@](?=\()|\\(?![!()*+?@[\]{|}]))/g;
      var WINDOWS_UNESCAPED_GLOB_SYMBOLS_RE = /(\\?)([()[\]{}]|^!|[!+@](?=\())/g;
      var DOS_DEVICE_PATH_RE = /^\\\\([.?])/;
      var WINDOWS_BACKSLASHES_RE = /\\(?![!()+@[\]{}])/g;
      function unixify(filepath) {
        return filepath.replace(/\\/g, "/");
      }
      exports.unixify = unixify;
      function makeAbsolute(cwd, filepath) {
        return path7.resolve(cwd, filepath);
      }
      exports.makeAbsolute = makeAbsolute;
      function removeLeadingDotSegment(entry) {
        if (entry.charAt(0) === ".") {
          const secondCharactery = entry.charAt(1);
          if (secondCharactery === "/" || secondCharactery === "\\") {
            return entry.slice(LEADING_DOT_SEGMENT_CHARACTERS_COUNT);
          }
        }
        return entry;
      }
      exports.removeLeadingDotSegment = removeLeadingDotSegment;
      exports.escape = IS_WINDOWS_PLATFORM ? escapeWindowsPath : escapePosixPath;
      function escapeWindowsPath(pattern) {
        return pattern.replace(WINDOWS_UNESCAPED_GLOB_SYMBOLS_RE, "\\$2");
      }
      exports.escapeWindowsPath = escapeWindowsPath;
      function escapePosixPath(pattern) {
        return pattern.replace(POSIX_UNESCAPED_GLOB_SYMBOLS_RE, "\\$2");
      }
      exports.escapePosixPath = escapePosixPath;
      exports.convertPathToPattern = IS_WINDOWS_PLATFORM ? convertWindowsPathToPattern : convertPosixPathToPattern;
      function convertWindowsPathToPattern(filepath) {
        return escapeWindowsPath(filepath).replace(DOS_DEVICE_PATH_RE, "//$1").replace(WINDOWS_BACKSLASHES_RE, "/");
      }
      exports.convertWindowsPathToPattern = convertWindowsPathToPattern;
      function convertPosixPathToPattern(filepath) {
        return escapePosixPath(filepath);
      }
      exports.convertPosixPathToPattern = convertPosixPathToPattern;
    }
  });

  // ../../../.yarn/cache/is-extglob-npm-2.1.1-0870ea68b5-5487da3569.zip/node_modules/is-extglob/index.js
  var require_is_extglob = __commonJS({
    "../../../.yarn/cache/is-extglob-npm-2.1.1-0870ea68b5-5487da3569.zip/node_modules/is-extglob/index.js"(exports, module) {
      module.exports = function isExtglob(str) {
        if (typeof str !== "string" || str === "") {
          return false;
        }
        var match;
        while (match = /(\\).|([@?!+*]\(.*\))/g.exec(str)) {
          if (match[2]) return true;
          str = str.slice(match.index + match[0].length);
        }
        return false;
      };
    }
  });

  // ../../../.yarn/cache/is-glob-npm-4.0.3-cb87bf1bdb-17fb4014e2.zip/node_modules/is-glob/index.js
  var require_is_glob = __commonJS({
    "../../../.yarn/cache/is-glob-npm-4.0.3-cb87bf1bdb-17fb4014e2.zip/node_modules/is-glob/index.js"(exports, module) {
      var isExtglob = require_is_extglob();
      var chars = { "{": "}", "(": ")", "[": "]" };
      var strictCheck = function(str) {
        if (str[0] === "!") {
          return true;
        }
        var index = 0;
        var pipeIndex = -2;
        var closeSquareIndex = -2;
        var closeCurlyIndex = -2;
        var closeParenIndex = -2;
        var backSlashIndex = -2;
        while (index < str.length) {
          if (str[index] === "*") {
            return true;
          }
          if (str[index + 1] === "?" && /[\].+)]/.test(str[index])) {
            return true;
          }
          if (closeSquareIndex !== -1 && str[index] === "[" && str[index + 1] !== "]") {
            if (closeSquareIndex < index) {
              closeSquareIndex = str.indexOf("]", index);
            }
            if (closeSquareIndex > index) {
              if (backSlashIndex === -1 || backSlashIndex > closeSquareIndex) {
                return true;
              }
              backSlashIndex = str.indexOf("\\", index);
              if (backSlashIndex === -1 || backSlashIndex > closeSquareIndex) {
                return true;
              }
            }
          }
          if (closeCurlyIndex !== -1 && str[index] === "{" && str[index + 1] !== "}") {
            closeCurlyIndex = str.indexOf("}", index);
            if (closeCurlyIndex > index) {
              backSlashIndex = str.indexOf("\\", index);
              if (backSlashIndex === -1 || backSlashIndex > closeCurlyIndex) {
                return true;
              }
            }
          }
          if (closeParenIndex !== -1 && str[index] === "(" && str[index + 1] === "?" && /[:!=]/.test(str[index + 2]) && str[index + 3] !== ")") {
            closeParenIndex = str.indexOf(")", index);
            if (closeParenIndex > index) {
              backSlashIndex = str.indexOf("\\", index);
              if (backSlashIndex === -1 || backSlashIndex > closeParenIndex) {
                return true;
              }
            }
          }
          if (pipeIndex !== -1 && str[index] === "(" && str[index + 1] !== "|") {
            if (pipeIndex < index) {
              pipeIndex = str.indexOf("|", index);
            }
            if (pipeIndex !== -1 && str[pipeIndex + 1] !== ")") {
              closeParenIndex = str.indexOf(")", pipeIndex);
              if (closeParenIndex > pipeIndex) {
                backSlashIndex = str.indexOf("\\", pipeIndex);
                if (backSlashIndex === -1 || backSlashIndex > closeParenIndex) {
                  return true;
                }
              }
            }
          }
          if (str[index] === "\\") {
            var open = str[index + 1];
            index += 2;
            var close = chars[open];
            if (close) {
              var n = str.indexOf(close, index);
              if (n !== -1) {
                index = n + 1;
              }
            }
            if (str[index] === "!") {
              return true;
            }
          } else {
            index++;
          }
        }
        return false;
      };
      var relaxedCheck = function(str) {
        if (str[0] === "!") {
          return true;
        }
        var index = 0;
        while (index < str.length) {
          if (/[*?{}()[\]]/.test(str[index])) {
            return true;
          }
          if (str[index] === "\\") {
            var open = str[index + 1];
            index += 2;
            var close = chars[open];
            if (close) {
              var n = str.indexOf(close, index);
              if (n !== -1) {
                index = n + 1;
              }
            }
            if (str[index] === "!") {
              return true;
            }
          } else {
            index++;
          }
        }
        return false;
      };
      module.exports = function isGlob(str, options) {
        if (typeof str !== "string" || str === "") {
          return false;
        }
        if (isExtglob(str)) {
          return true;
        }
        var check = strictCheck;
        if (options && options.strict === false) {
          check = relaxedCheck;
        }
        return check(str);
      };
    }
  });

  // ../../../.yarn/cache/glob-parent-npm-5.1.2-021ab32634-cab87638e2.zip/node_modules/glob-parent/index.js
  var require_glob_parent = __commonJS({
    "../../../.yarn/cache/glob-parent-npm-5.1.2-021ab32634-cab87638e2.zip/node_modules/glob-parent/index.js"(exports, module) {
      "use strict";
      var isGlob = require_is_glob();
      var pathPosixDirname = __require("path").posix.dirname;
      var isWin32 = __require("os").platform() === "win32";
      var slash = "/";
      var backslash = /\\/g;
      var enclosure = /[\{\[].*[\}\]]$/;
      var globby2 = /(^|[^\\])([\{\[]|\([^\)]+$)/;
      var escaped = /\\([\!\*\?\|\[\]\(\)\{\}])/g;
      module.exports = function globParent(str, opts) {
        var options = Object.assign({ flipBackslashes: true }, opts);
        if (options.flipBackslashes && isWin32 && str.indexOf(slash) < 0) {
          str = str.replace(backslash, slash);
        }
        if (enclosure.test(str)) {
          str += slash;
        }
        str += "a";
        do {
          str = pathPosixDirname(str);
        } while (isGlob(str) || globby2.test(str));
        return str.replace(escaped, "$1");
      };
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/pattern.js
  var require_pattern = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/pattern.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.isAbsolute = exports.partitionAbsoluteAndRelative = exports.removeDuplicateSlashes = exports.matchAny = exports.convertPatternsToRe = exports.makeRe = exports.getPatternParts = exports.expandBraceExpansion = exports.expandPatternsWithBraceExpansion = exports.isAffectDepthOfReadingPattern = exports.endsWithSlashGlobStar = exports.hasGlobStar = exports.getBaseDirectory = exports.isPatternRelatedToParentDirectory = exports.getPatternsOutsideCurrentDirectory = exports.getPatternsInsideCurrentDirectory = exports.getPositivePatterns = exports.getNegativePatterns = exports.isPositivePattern = exports.isNegativePattern = exports.convertToNegativePattern = exports.convertToPositivePattern = exports.isDynamicPattern = exports.isStaticPattern = void 0;
      var path7 = __require("path");
      var globParent = require_glob_parent();
      var micromatch4 = require_micromatch();
      var GLOBSTAR = "**";
      var ESCAPE_SYMBOL = "\\";
      var COMMON_GLOB_SYMBOLS_RE = /[*?]|^!/;
      var REGEX_CHARACTER_CLASS_SYMBOLS_RE = /\[[^[]*]/;
      var REGEX_GROUP_SYMBOLS_RE = /(?:^|[^!*+?@])\([^(]*\|[^|]*\)/;
      var GLOB_EXTENSION_SYMBOLS_RE = /[!*+?@]\([^(]*\)/;
      var BRACE_EXPANSION_SEPARATORS_RE = /,|\.\./;
      var DOUBLE_SLASH_RE = /(?!^)\/{2,}/g;
      function isStaticPattern(pattern, options = {}) {
        return !isDynamicPattern2(pattern, options);
      }
      exports.isStaticPattern = isStaticPattern;
      function isDynamicPattern2(pattern, options = {}) {
        if (pattern === "") {
          return false;
        }
        if (options.caseSensitiveMatch === false || pattern.includes(ESCAPE_SYMBOL)) {
          return true;
        }
        if (COMMON_GLOB_SYMBOLS_RE.test(pattern) || REGEX_CHARACTER_CLASS_SYMBOLS_RE.test(pattern) || REGEX_GROUP_SYMBOLS_RE.test(pattern)) {
          return true;
        }
        if (options.extglob !== false && GLOB_EXTENSION_SYMBOLS_RE.test(pattern)) {
          return true;
        }
        if (options.braceExpansion !== false && hasBraceExpansion(pattern)) {
          return true;
        }
        return false;
      }
      exports.isDynamicPattern = isDynamicPattern2;
      function hasBraceExpansion(pattern) {
        const openingBraceIndex = pattern.indexOf("{");
        if (openingBraceIndex === -1) {
          return false;
        }
        const closingBraceIndex = pattern.indexOf("}", openingBraceIndex + 1);
        if (closingBraceIndex === -1) {
          return false;
        }
        const braceContent = pattern.slice(openingBraceIndex, closingBraceIndex);
        return BRACE_EXPANSION_SEPARATORS_RE.test(braceContent);
      }
      function convertToPositivePattern(pattern) {
        return isNegativePattern2(pattern) ? pattern.slice(1) : pattern;
      }
      exports.convertToPositivePattern = convertToPositivePattern;
      function convertToNegativePattern(pattern) {
        return "!" + pattern;
      }
      exports.convertToNegativePattern = convertToNegativePattern;
      function isNegativePattern2(pattern) {
        return pattern.startsWith("!") && pattern[1] !== "(";
      }
      exports.isNegativePattern = isNegativePattern2;
      function isPositivePattern(pattern) {
        return !isNegativePattern2(pattern);
      }
      exports.isPositivePattern = isPositivePattern;
      function getNegativePatterns(patterns) {
        return patterns.filter(isNegativePattern2);
      }
      exports.getNegativePatterns = getNegativePatterns;
      function getPositivePatterns(patterns) {
        return patterns.filter(isPositivePattern);
      }
      exports.getPositivePatterns = getPositivePatterns;
      function getPatternsInsideCurrentDirectory(patterns) {
        return patterns.filter((pattern) => !isPatternRelatedToParentDirectory(pattern));
      }
      exports.getPatternsInsideCurrentDirectory = getPatternsInsideCurrentDirectory;
      function getPatternsOutsideCurrentDirectory(patterns) {
        return patterns.filter(isPatternRelatedToParentDirectory);
      }
      exports.getPatternsOutsideCurrentDirectory = getPatternsOutsideCurrentDirectory;
      function isPatternRelatedToParentDirectory(pattern) {
        return pattern.startsWith("..") || pattern.startsWith("./..");
      }
      exports.isPatternRelatedToParentDirectory = isPatternRelatedToParentDirectory;
      function getBaseDirectory2(pattern) {
        return globParent(pattern, { flipBackslashes: false });
      }
      exports.getBaseDirectory = getBaseDirectory2;
      function hasGlobStar(pattern) {
        return pattern.includes(GLOBSTAR);
      }
      exports.hasGlobStar = hasGlobStar;
      function endsWithSlashGlobStar(pattern) {
        return pattern.endsWith("/" + GLOBSTAR);
      }
      exports.endsWithSlashGlobStar = endsWithSlashGlobStar;
      function isAffectDepthOfReadingPattern(pattern) {
        const basename = path7.basename(pattern);
        return endsWithSlashGlobStar(pattern) || isStaticPattern(basename);
      }
      exports.isAffectDepthOfReadingPattern = isAffectDepthOfReadingPattern;
      function expandPatternsWithBraceExpansion(patterns) {
        return patterns.reduce((collection, pattern) => {
          return collection.concat(expandBraceExpansion(pattern));
        }, []);
      }
      exports.expandPatternsWithBraceExpansion = expandPatternsWithBraceExpansion;
      function expandBraceExpansion(pattern) {
        const patterns = micromatch4.braces(pattern, { expand: true, nodupes: true, keepEscaping: true });
        patterns.sort((a2, b) => a2.length - b.length);
        return patterns.filter((pattern2) => pattern2 !== "");
      }
      exports.expandBraceExpansion = expandBraceExpansion;
      function getPatternParts(pattern, options) {
        let { parts } = micromatch4.scan(pattern, Object.assign(Object.assign({}, options), { parts: true }));
        if (parts.length === 0) {
          parts = [pattern];
        }
        if (parts[0].startsWith("/")) {
          parts[0] = parts[0].slice(1);
          parts.unshift("");
        }
        return parts;
      }
      exports.getPatternParts = getPatternParts;
      function makeRe(pattern, options) {
        return micromatch4.makeRe(pattern, options);
      }
      exports.makeRe = makeRe;
      function convertPatternsToRe(patterns, options) {
        return patterns.map((pattern) => makeRe(pattern, options));
      }
      exports.convertPatternsToRe = convertPatternsToRe;
      function matchAny(entry, patternsRe) {
        return patternsRe.some((patternRe) => patternRe.test(entry));
      }
      exports.matchAny = matchAny;
      function removeDuplicateSlashes(pattern) {
        return pattern.replace(DOUBLE_SLASH_RE, "/");
      }
      exports.removeDuplicateSlashes = removeDuplicateSlashes;
      function partitionAbsoluteAndRelative(patterns) {
        const absolute = [];
        const relative = [];
        for (const pattern of patterns) {
          if (isAbsolute(pattern)) {
            absolute.push(pattern);
          } else {
            relative.push(pattern);
          }
        }
        return [absolute, relative];
      }
      exports.partitionAbsoluteAndRelative = partitionAbsoluteAndRelative;
      function isAbsolute(pattern) {
        return path7.isAbsolute(pattern);
      }
      exports.isAbsolute = isAbsolute;
    }
  });

  // ../../../.yarn/cache/merge2-npm-1.4.1-a2507bd06c-254a8a4605.zip/node_modules/merge2/index.js
  var require_merge2 = __commonJS({
    "../../../.yarn/cache/merge2-npm-1.4.1-a2507bd06c-254a8a4605.zip/node_modules/merge2/index.js"(exports, module) {
      "use strict";
      var Stream = __require("stream");
      var PassThrough = Stream.PassThrough;
      var slice = Array.prototype.slice;
      module.exports = merge2;
      function merge2() {
        const streamsQueue = [];
        const args = slice.call(arguments);
        let merging = false;
        let options = args[args.length - 1];
        if (options && !Array.isArray(options) && options.pipe == null) {
          args.pop();
        } else {
          options = {};
        }
        const doEnd = options.end !== false;
        const doPipeError = options.pipeError === true;
        if (options.objectMode == null) {
          options.objectMode = true;
        }
        if (options.highWaterMark == null) {
          options.highWaterMark = 64 * 1024;
        }
        const mergedStream = PassThrough(options);
        function addStream() {
          for (let i = 0, len = arguments.length; i < len; i++) {
            streamsQueue.push(pauseStreams(arguments[i], options));
          }
          mergeStream();
          return this;
        }
        function mergeStream() {
          if (merging) {
            return;
          }
          merging = true;
          let streams = streamsQueue.shift();
          if (!streams) {
            process.nextTick(endStream);
            return;
          }
          if (!Array.isArray(streams)) {
            streams = [streams];
          }
          let pipesCount = streams.length + 1;
          function next() {
            if (--pipesCount > 0) {
              return;
            }
            merging = false;
            mergeStream();
          }
          function pipe(stream) {
            function onend() {
              stream.removeListener("merge2UnpipeEnd", onend);
              stream.removeListener("end", onend);
              if (doPipeError) {
                stream.removeListener("error", onerror);
              }
              next();
            }
            function onerror(err) {
              mergedStream.emit("error", err);
            }
            if (stream._readableState.endEmitted) {
              return next();
            }
            stream.on("merge2UnpipeEnd", onend);
            stream.on("end", onend);
            if (doPipeError) {
              stream.on("error", onerror);
            }
            stream.pipe(mergedStream, { end: false });
            stream.resume();
          }
          for (let i = 0; i < streams.length; i++) {
            pipe(streams[i]);
          }
          next();
        }
        function endStream() {
          merging = false;
          mergedStream.emit("queueDrain");
          if (doEnd) {
            mergedStream.end();
          }
        }
        mergedStream.setMaxListeners(0);
        mergedStream.add = addStream;
        mergedStream.on("unpipe", function(stream) {
          stream.emit("merge2UnpipeEnd");
        });
        if (args.length) {
          addStream.apply(null, args);
        }
        return mergedStream;
      }
      function pauseStreams(streams, options) {
        if (!Array.isArray(streams)) {
          if (!streams._readableState && streams.pipe) {
            streams = streams.pipe(PassThrough(options));
          }
          if (!streams._readableState || !streams.pause || !streams.pipe) {
            throw new Error("Only readable stream can be merged.");
          }
          streams.pause();
        } else {
          for (let i = 0, len = streams.length; i < len; i++) {
            streams[i] = pauseStreams(streams[i], options);
          }
        }
        return streams;
      }
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/stream.js
  var require_stream = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/stream.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.merge = void 0;
      var merge2 = require_merge2();
      function merge(streams) {
        const mergedStream = merge2(streams);
        streams.forEach((stream) => {
          stream.once("error", (error) => mergedStream.emit("error", error));
        });
        mergedStream.once("close", () => propagateCloseEventToSources(streams));
        mergedStream.once("end", () => propagateCloseEventToSources(streams));
        return mergedStream;
      }
      exports.merge = merge;
      function propagateCloseEventToSources(streams) {
        streams.forEach((stream) => stream.emit("close"));
      }
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/string.js
  var require_string = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/string.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.isEmpty = exports.isString = void 0;
      function isString2(input) {
        return typeof input === "string";
      }
      exports.isString = isString2;
      function isEmpty(input) {
        return input === "";
      }
      exports.isEmpty = isEmpty;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/index.js
  var require_utils3 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/utils/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.string = exports.stream = exports.pattern = exports.path = exports.fs = exports.errno = exports.array = void 0;
      var array = require_array();
      exports.array = array;
      var errno = require_errno();
      exports.errno = errno;
      var fs7 = require_fs();
      exports.fs = fs7;
      var path7 = require_path();
      exports.path = path7;
      var pattern = require_pattern();
      exports.pattern = pattern;
      var stream = require_stream();
      exports.stream = stream;
      var string = require_string();
      exports.string = string;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/managers/tasks.js
  var require_tasks = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/managers/tasks.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.convertPatternGroupToTask = exports.convertPatternGroupsToTasks = exports.groupPatternsByBaseDirectory = exports.getNegativePatternsAsPositive = exports.getPositivePatterns = exports.convertPatternsToTasks = exports.generate = void 0;
      var utils = require_utils3();
      function generate(input, settings) {
        const patterns = processPatterns(input, settings);
        const ignore = processPatterns(settings.ignore, settings);
        const positivePatterns = getPositivePatterns(patterns);
        const negativePatterns = getNegativePatternsAsPositive(patterns, ignore);
        const staticPatterns = positivePatterns.filter((pattern) => utils.pattern.isStaticPattern(pattern, settings));
        const dynamicPatterns = positivePatterns.filter((pattern) => utils.pattern.isDynamicPattern(pattern, settings));
        const staticTasks = convertPatternsToTasks(
          staticPatterns,
          negativePatterns,
          /* dynamic */
          false
        );
        const dynamicTasks = convertPatternsToTasks(
          dynamicPatterns,
          negativePatterns,
          /* dynamic */
          true
        );
        return staticTasks.concat(dynamicTasks);
      }
      exports.generate = generate;
      function processPatterns(input, settings) {
        let patterns = input;
        if (settings.braceExpansion) {
          patterns = utils.pattern.expandPatternsWithBraceExpansion(patterns);
        }
        if (settings.baseNameMatch) {
          patterns = patterns.map((pattern) => pattern.includes("/") ? pattern : `**/${pattern}`);
        }
        return patterns.map((pattern) => utils.pattern.removeDuplicateSlashes(pattern));
      }
      function convertPatternsToTasks(positive, negative, dynamic) {
        const tasks = [];
        const patternsOutsideCurrentDirectory = utils.pattern.getPatternsOutsideCurrentDirectory(positive);
        const patternsInsideCurrentDirectory = utils.pattern.getPatternsInsideCurrentDirectory(positive);
        const outsideCurrentDirectoryGroup = groupPatternsByBaseDirectory(patternsOutsideCurrentDirectory);
        const insideCurrentDirectoryGroup = groupPatternsByBaseDirectory(patternsInsideCurrentDirectory);
        tasks.push(...convertPatternGroupsToTasks(outsideCurrentDirectoryGroup, negative, dynamic));
        if ("." in insideCurrentDirectoryGroup) {
          tasks.push(convertPatternGroupToTask(".", patternsInsideCurrentDirectory, negative, dynamic));
        } else {
          tasks.push(...convertPatternGroupsToTasks(insideCurrentDirectoryGroup, negative, dynamic));
        }
        return tasks;
      }
      exports.convertPatternsToTasks = convertPatternsToTasks;
      function getPositivePatterns(patterns) {
        return utils.pattern.getPositivePatterns(patterns);
      }
      exports.getPositivePatterns = getPositivePatterns;
      function getNegativePatternsAsPositive(patterns, ignore) {
        const negative = utils.pattern.getNegativePatterns(patterns).concat(ignore);
        const positive = negative.map(utils.pattern.convertToPositivePattern);
        return positive;
      }
      exports.getNegativePatternsAsPositive = getNegativePatternsAsPositive;
      function groupPatternsByBaseDirectory(patterns) {
        const group = {};
        return patterns.reduce((collection, pattern) => {
          const base = utils.pattern.getBaseDirectory(pattern);
          if (base in collection) {
            collection[base].push(pattern);
          } else {
            collection[base] = [pattern];
          }
          return collection;
        }, group);
      }
      exports.groupPatternsByBaseDirectory = groupPatternsByBaseDirectory;
      function convertPatternGroupsToTasks(positive, negative, dynamic) {
        return Object.keys(positive).map((base) => {
          return convertPatternGroupToTask(base, positive[base], negative, dynamic);
        });
      }
      exports.convertPatternGroupsToTasks = convertPatternGroupsToTasks;
      function convertPatternGroupToTask(base, positive, negative, dynamic) {
        return {
          dynamic,
          positive,
          negative,
          base,
          patterns: [].concat(positive, negative.map(utils.pattern.convertToNegativePattern))
        };
      }
      exports.convertPatternGroupToTask = convertPatternGroupToTask;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/providers/async.js
  var require_async = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/providers/async.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.read = void 0;
      function read(path7, settings, callback) {
        settings.fs.lstat(path7, (lstatError, lstat) => {
          if (lstatError !== null) {
            callFailureCallback(callback, lstatError);
            return;
          }
          if (!lstat.isSymbolicLink() || !settings.followSymbolicLink) {
            callSuccessCallback(callback, lstat);
            return;
          }
          settings.fs.stat(path7, (statError, stat) => {
            if (statError !== null) {
              if (settings.throwErrorOnBrokenSymbolicLink) {
                callFailureCallback(callback, statError);
                return;
              }
              callSuccessCallback(callback, lstat);
              return;
            }
            if (settings.markSymbolicLink) {
              stat.isSymbolicLink = () => true;
            }
            callSuccessCallback(callback, stat);
          });
        });
      }
      exports.read = read;
      function callFailureCallback(callback, error) {
        callback(error);
      }
      function callSuccessCallback(callback, result) {
        callback(null, result);
      }
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/providers/sync.js
  var require_sync = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/providers/sync.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.read = void 0;
      function read(path7, settings) {
        const lstat = settings.fs.lstatSync(path7);
        if (!lstat.isSymbolicLink() || !settings.followSymbolicLink) {
          return lstat;
        }
        try {
          const stat = settings.fs.statSync(path7);
          if (settings.markSymbolicLink) {
            stat.isSymbolicLink = () => true;
          }
          return stat;
        } catch (error) {
          if (!settings.throwErrorOnBrokenSymbolicLink) {
            return lstat;
          }
          throw error;
        }
      }
      exports.read = read;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/adapters/fs.js
  var require_fs2 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/adapters/fs.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createFileSystemAdapter = exports.FILE_SYSTEM_ADAPTER = void 0;
      var fs7 = __require("fs");
      exports.FILE_SYSTEM_ADAPTER = {
        lstat: fs7.lstat,
        stat: fs7.stat,
        lstatSync: fs7.lstatSync,
        statSync: fs7.statSync
      };
      function createFileSystemAdapter(fsMethods) {
        if (fsMethods === void 0) {
          return exports.FILE_SYSTEM_ADAPTER;
        }
        return Object.assign(Object.assign({}, exports.FILE_SYSTEM_ADAPTER), fsMethods);
      }
      exports.createFileSystemAdapter = createFileSystemAdapter;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/settings.js
  var require_settings = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/settings.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var fs7 = require_fs2();
      var Settings = class {
        constructor(_options = {}) {
          this._options = _options;
          this.followSymbolicLink = this._getValue(this._options.followSymbolicLink, true);
          this.fs = fs7.createFileSystemAdapter(this._options.fs);
          this.markSymbolicLink = this._getValue(this._options.markSymbolicLink, false);
          this.throwErrorOnBrokenSymbolicLink = this._getValue(this._options.throwErrorOnBrokenSymbolicLink, true);
        }
        _getValue(option, value) {
          return option !== null && option !== void 0 ? option : value;
        }
      };
      exports.default = Settings;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/index.js
  var require_out = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.stat-npm-2.0.5-01f4dd3030-88dafe5e3e.zip/node_modules/@nodelib/fs.stat/out/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.statSync = exports.stat = exports.Settings = void 0;
      var async = require_async();
      var sync = require_sync();
      var settings_1 = require_settings();
      exports.Settings = settings_1.default;
      function stat(path7, optionsOrSettingsOrCallback, callback) {
        if (typeof optionsOrSettingsOrCallback === "function") {
          async.read(path7, getSettings(), optionsOrSettingsOrCallback);
          return;
        }
        async.read(path7, getSettings(optionsOrSettingsOrCallback), callback);
      }
      exports.stat = stat;
      function statSync(path7, optionsOrSettings) {
        const settings = getSettings(optionsOrSettings);
        return sync.read(path7, settings);
      }
      exports.statSync = statSync;
      function getSettings(settingsOrOptions = {}) {
        if (settingsOrOptions instanceof settings_1.default) {
          return settingsOrOptions;
        }
        return new settings_1.default(settingsOrOptions);
      }
    }
  });

  // ../../../.yarn/cache/queue-microtask-npm-1.2.3-fcc98e4e2d-900a93d3cd.zip/node_modules/queue-microtask/index.js
  var require_queue_microtask = __commonJS({
    "../../../.yarn/cache/queue-microtask-npm-1.2.3-fcc98e4e2d-900a93d3cd.zip/node_modules/queue-microtask/index.js"(exports, module) {
      var promise;
      module.exports = typeof queueMicrotask === "function" ? queueMicrotask.bind(typeof window !== "undefined" ? window : global) : (cb) => (promise || (promise = Promise.resolve())).then(cb).catch((err) => setTimeout(() => {
        throw err;
      }, 0));
    }
  });

  // ../../../.yarn/cache/run-parallel-npm-1.2.0-3f47ff2034-200b5ab25b.zip/node_modules/run-parallel/index.js
  var require_run_parallel = __commonJS({
    "../../../.yarn/cache/run-parallel-npm-1.2.0-3f47ff2034-200b5ab25b.zip/node_modules/run-parallel/index.js"(exports, module) {
      module.exports = runParallel;
      var queueMicrotask2 = require_queue_microtask();
      function runParallel(tasks, cb) {
        let results, pending, keys;
        let isSync = true;
        if (Array.isArray(tasks)) {
          results = [];
          pending = tasks.length;
        } else {
          keys = Object.keys(tasks);
          results = {};
          pending = keys.length;
        }
        function done(err) {
          function end() {
            if (cb) cb(err, results);
            cb = null;
          }
          if (isSync) queueMicrotask2(end);
          else end();
        }
        function each(i, err, result) {
          results[i] = result;
          if (--pending === 0 || err) {
            done(err);
          }
        }
        if (!pending) {
          done(null);
        } else if (keys) {
          keys.forEach(function(key) {
            tasks[key](function(err, result) {
              each(key, err, result);
            });
          });
        } else {
          tasks.forEach(function(task, i) {
            task(function(err, result) {
              each(i, err, result);
            });
          });
        }
        isSync = false;
      }
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/constants.js
  var require_constants3 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.IS_SUPPORT_READDIR_WITH_FILE_TYPES = void 0;
      var NODE_PROCESS_VERSION_PARTS = process.versions.node.split(".");
      if (NODE_PROCESS_VERSION_PARTS[0] === void 0 || NODE_PROCESS_VERSION_PARTS[1] === void 0) {
        throw new Error(`Unexpected behavior. The 'process.versions.node' variable has invalid value: ${process.versions.node}`);
      }
      var MAJOR_VERSION = Number.parseInt(NODE_PROCESS_VERSION_PARTS[0], 10);
      var MINOR_VERSION = Number.parseInt(NODE_PROCESS_VERSION_PARTS[1], 10);
      var SUPPORTED_MAJOR_VERSION = 10;
      var SUPPORTED_MINOR_VERSION = 10;
      var IS_MATCHED_BY_MAJOR = MAJOR_VERSION > SUPPORTED_MAJOR_VERSION;
      var IS_MATCHED_BY_MAJOR_AND_MINOR = MAJOR_VERSION === SUPPORTED_MAJOR_VERSION && MINOR_VERSION >= SUPPORTED_MINOR_VERSION;
      exports.IS_SUPPORT_READDIR_WITH_FILE_TYPES = IS_MATCHED_BY_MAJOR || IS_MATCHED_BY_MAJOR_AND_MINOR;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/utils/fs.js
  var require_fs3 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/utils/fs.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createDirentFromStats = void 0;
      var DirentFromStats = class {
        constructor(name, stats) {
          this.name = name;
          this.isBlockDevice = stats.isBlockDevice.bind(stats);
          this.isCharacterDevice = stats.isCharacterDevice.bind(stats);
          this.isDirectory = stats.isDirectory.bind(stats);
          this.isFIFO = stats.isFIFO.bind(stats);
          this.isFile = stats.isFile.bind(stats);
          this.isSocket = stats.isSocket.bind(stats);
          this.isSymbolicLink = stats.isSymbolicLink.bind(stats);
        }
      };
      function createDirentFromStats(name, stats) {
        return new DirentFromStats(name, stats);
      }
      exports.createDirentFromStats = createDirentFromStats;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/utils/index.js
  var require_utils4 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/utils/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.fs = void 0;
      var fs7 = require_fs3();
      exports.fs = fs7;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/providers/common.js
  var require_common = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/providers/common.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.joinPathSegments = void 0;
      function joinPathSegments(a2, b, separator) {
        if (a2.endsWith(separator)) {
          return a2 + b;
        }
        return a2 + separator + b;
      }
      exports.joinPathSegments = joinPathSegments;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/providers/async.js
  var require_async2 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/providers/async.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.readdir = exports.readdirWithFileTypes = exports.read = void 0;
      var fsStat = require_out();
      var rpl = require_run_parallel();
      var constants_1 = require_constants3();
      var utils = require_utils4();
      var common = require_common();
      function read(directory, settings, callback) {
        if (!settings.stats && constants_1.IS_SUPPORT_READDIR_WITH_FILE_TYPES) {
          readdirWithFileTypes(directory, settings, callback);
          return;
        }
        readdir(directory, settings, callback);
      }
      exports.read = read;
      function readdirWithFileTypes(directory, settings, callback) {
        settings.fs.readdir(directory, { withFileTypes: true }, (readdirError, dirents) => {
          if (readdirError !== null) {
            callFailureCallback(callback, readdirError);
            return;
          }
          const entries = dirents.map((dirent) => ({
            dirent,
            name: dirent.name,
            path: common.joinPathSegments(directory, dirent.name, settings.pathSegmentSeparator)
          }));
          if (!settings.followSymbolicLinks) {
            callSuccessCallback(callback, entries);
            return;
          }
          const tasks = entries.map((entry) => makeRplTaskEntry(entry, settings));
          rpl(tasks, (rplError, rplEntries) => {
            if (rplError !== null) {
              callFailureCallback(callback, rplError);
              return;
            }
            callSuccessCallback(callback, rplEntries);
          });
        });
      }
      exports.readdirWithFileTypes = readdirWithFileTypes;
      function makeRplTaskEntry(entry, settings) {
        return (done) => {
          if (!entry.dirent.isSymbolicLink()) {
            done(null, entry);
            return;
          }
          settings.fs.stat(entry.path, (statError, stats) => {
            if (statError !== null) {
              if (settings.throwErrorOnBrokenSymbolicLink) {
                done(statError);
                return;
              }
              done(null, entry);
              return;
            }
            entry.dirent = utils.fs.createDirentFromStats(entry.name, stats);
            done(null, entry);
          });
        };
      }
      function readdir(directory, settings, callback) {
        settings.fs.readdir(directory, (readdirError, names) => {
          if (readdirError !== null) {
            callFailureCallback(callback, readdirError);
            return;
          }
          const tasks = names.map((name) => {
            const path7 = common.joinPathSegments(directory, name, settings.pathSegmentSeparator);
            return (done) => {
              fsStat.stat(path7, settings.fsStatSettings, (error, stats) => {
                if (error !== null) {
                  done(error);
                  return;
                }
                const entry = {
                  name,
                  path: path7,
                  dirent: utils.fs.createDirentFromStats(name, stats)
                };
                if (settings.stats) {
                  entry.stats = stats;
                }
                done(null, entry);
              });
            };
          });
          rpl(tasks, (rplError, entries) => {
            if (rplError !== null) {
              callFailureCallback(callback, rplError);
              return;
            }
            callSuccessCallback(callback, entries);
          });
        });
      }
      exports.readdir = readdir;
      function callFailureCallback(callback, error) {
        callback(error);
      }
      function callSuccessCallback(callback, result) {
        callback(null, result);
      }
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/providers/sync.js
  var require_sync2 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/providers/sync.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.readdir = exports.readdirWithFileTypes = exports.read = void 0;
      var fsStat = require_out();
      var constants_1 = require_constants3();
      var utils = require_utils4();
      var common = require_common();
      function read(directory, settings) {
        if (!settings.stats && constants_1.IS_SUPPORT_READDIR_WITH_FILE_TYPES) {
          return readdirWithFileTypes(directory, settings);
        }
        return readdir(directory, settings);
      }
      exports.read = read;
      function readdirWithFileTypes(directory, settings) {
        const dirents = settings.fs.readdirSync(directory, { withFileTypes: true });
        return dirents.map((dirent) => {
          const entry = {
            dirent,
            name: dirent.name,
            path: common.joinPathSegments(directory, dirent.name, settings.pathSegmentSeparator)
          };
          if (entry.dirent.isSymbolicLink() && settings.followSymbolicLinks) {
            try {
              const stats = settings.fs.statSync(entry.path);
              entry.dirent = utils.fs.createDirentFromStats(entry.name, stats);
            } catch (error) {
              if (settings.throwErrorOnBrokenSymbolicLink) {
                throw error;
              }
            }
          }
          return entry;
        });
      }
      exports.readdirWithFileTypes = readdirWithFileTypes;
      function readdir(directory, settings) {
        const names = settings.fs.readdirSync(directory);
        return names.map((name) => {
          const entryPath = common.joinPathSegments(directory, name, settings.pathSegmentSeparator);
          const stats = fsStat.statSync(entryPath, settings.fsStatSettings);
          const entry = {
            name,
            path: entryPath,
            dirent: utils.fs.createDirentFromStats(name, stats)
          };
          if (settings.stats) {
            entry.stats = stats;
          }
          return entry;
        });
      }
      exports.readdir = readdir;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/adapters/fs.js
  var require_fs4 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/adapters/fs.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createFileSystemAdapter = exports.FILE_SYSTEM_ADAPTER = void 0;
      var fs7 = __require("fs");
      exports.FILE_SYSTEM_ADAPTER = {
        lstat: fs7.lstat,
        stat: fs7.stat,
        lstatSync: fs7.lstatSync,
        statSync: fs7.statSync,
        readdir: fs7.readdir,
        readdirSync: fs7.readdirSync
      };
      function createFileSystemAdapter(fsMethods) {
        if (fsMethods === void 0) {
          return exports.FILE_SYSTEM_ADAPTER;
        }
        return Object.assign(Object.assign({}, exports.FILE_SYSTEM_ADAPTER), fsMethods);
      }
      exports.createFileSystemAdapter = createFileSystemAdapter;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/settings.js
  var require_settings2 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/settings.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var path7 = __require("path");
      var fsStat = require_out();
      var fs7 = require_fs4();
      var Settings = class {
        constructor(_options = {}) {
          this._options = _options;
          this.followSymbolicLinks = this._getValue(this._options.followSymbolicLinks, false);
          this.fs = fs7.createFileSystemAdapter(this._options.fs);
          this.pathSegmentSeparator = this._getValue(this._options.pathSegmentSeparator, path7.sep);
          this.stats = this._getValue(this._options.stats, false);
          this.throwErrorOnBrokenSymbolicLink = this._getValue(this._options.throwErrorOnBrokenSymbolicLink, true);
          this.fsStatSettings = new fsStat.Settings({
            followSymbolicLink: this.followSymbolicLinks,
            fs: this.fs,
            throwErrorOnBrokenSymbolicLink: this.throwErrorOnBrokenSymbolicLink
          });
        }
        _getValue(option, value) {
          return option !== null && option !== void 0 ? option : value;
        }
      };
      exports.default = Settings;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/index.js
  var require_out2 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.scandir-npm-2.1.5-89c67370dd-732c3b6d1b.zip/node_modules/@nodelib/fs.scandir/out/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.Settings = exports.scandirSync = exports.scandir = void 0;
      var async = require_async2();
      var sync = require_sync2();
      var settings_1 = require_settings2();
      exports.Settings = settings_1.default;
      function scandir(path7, optionsOrSettingsOrCallback, callback) {
        if (typeof optionsOrSettingsOrCallback === "function") {
          async.read(path7, getSettings(), optionsOrSettingsOrCallback);
          return;
        }
        async.read(path7, getSettings(optionsOrSettingsOrCallback), callback);
      }
      exports.scandir = scandir;
      function scandirSync(path7, optionsOrSettings) {
        const settings = getSettings(optionsOrSettings);
        return sync.read(path7, settings);
      }
      exports.scandirSync = scandirSync;
      function getSettings(settingsOrOptions = {}) {
        if (settingsOrOptions instanceof settings_1.default) {
          return settingsOrOptions;
        }
        return new settings_1.default(settingsOrOptions);
      }
    }
  });

  // ../../../.yarn/cache/reusify-npm-1.0.4-95ac4aec11-c19ef26e4e.zip/node_modules/reusify/reusify.js
  var require_reusify = __commonJS({
    "../../../.yarn/cache/reusify-npm-1.0.4-95ac4aec11-c19ef26e4e.zip/node_modules/reusify/reusify.js"(exports, module) {
      "use strict";
      function reusify(Constructor) {
        var head = new Constructor();
        var tail = head;
        function get() {
          var current = head;
          if (current.next) {
            head = current.next;
          } else {
            head = new Constructor();
            tail = head;
          }
          current.next = null;
          return current;
        }
        function release(obj) {
          tail.next = obj;
          tail = obj;
        }
        return {
          get,
          release
        };
      }
      module.exports = reusify;
    }
  });

  // ../../../.yarn/cache/fastq-npm-1.17.1-56d4554993-1095f16cea.zip/node_modules/fastq/queue.js
  var require_queue = __commonJS({
    "../../../.yarn/cache/fastq-npm-1.17.1-56d4554993-1095f16cea.zip/node_modules/fastq/queue.js"(exports, module) {
      "use strict";
      var reusify = require_reusify();
      function fastqueue(context2, worker, _concurrency) {
        if (typeof context2 === "function") {
          _concurrency = worker;
          worker = context2;
          context2 = null;
        }
        if (!(_concurrency >= 1)) {
          throw new Error("fastqueue concurrency must be equal to or greater than 1");
        }
        var cache = reusify(Task);
        var queueHead = null;
        var queueTail = null;
        var _running = 0;
        var errorHandler = null;
        var self2 = {
          push,
          drain: noop,
          saturated: noop,
          pause,
          paused: false,
          get concurrency() {
            return _concurrency;
          },
          set concurrency(value) {
            if (!(value >= 1)) {
              throw new Error("fastqueue concurrency must be equal to or greater than 1");
            }
            _concurrency = value;
            if (self2.paused) return;
            for (; queueHead && _running < _concurrency; ) {
              _running++;
              release();
            }
          },
          running,
          resume,
          idle,
          length,
          getQueue,
          unshift,
          empty: noop,
          kill,
          killAndDrain,
          error
        };
        return self2;
        function running() {
          return _running;
        }
        function pause() {
          self2.paused = true;
        }
        function length() {
          var current = queueHead;
          var counter = 0;
          while (current) {
            current = current.next;
            counter++;
          }
          return counter;
        }
        function getQueue() {
          var current = queueHead;
          var tasks = [];
          while (current) {
            tasks.push(current.value);
            current = current.next;
          }
          return tasks;
        }
        function resume() {
          if (!self2.paused) return;
          self2.paused = false;
          if (queueHead === null) {
            _running++;
            release();
            return;
          }
          for (; queueHead && _running < _concurrency; ) {
            _running++;
            release();
          }
        }
        function idle() {
          return _running === 0 && self2.length() === 0;
        }
        function push(value, done) {
          var current = cache.get();
          current.context = context2;
          current.release = release;
          current.value = value;
          current.callback = done || noop;
          current.errorHandler = errorHandler;
          if (_running >= _concurrency || self2.paused) {
            if (queueTail) {
              queueTail.next = current;
              queueTail = current;
            } else {
              queueHead = current;
              queueTail = current;
              self2.saturated();
            }
          } else {
            _running++;
            worker.call(context2, current.value, current.worked);
          }
        }
        function unshift(value, done) {
          var current = cache.get();
          current.context = context2;
          current.release = release;
          current.value = value;
          current.callback = done || noop;
          current.errorHandler = errorHandler;
          if (_running >= _concurrency || self2.paused) {
            if (queueHead) {
              current.next = queueHead;
              queueHead = current;
            } else {
              queueHead = current;
              queueTail = current;
              self2.saturated();
            }
          } else {
            _running++;
            worker.call(context2, current.value, current.worked);
          }
        }
        function release(holder) {
          if (holder) {
            cache.release(holder);
          }
          var next = queueHead;
          if (next && _running <= _concurrency) {
            if (!self2.paused) {
              if (queueTail === queueHead) {
                queueTail = null;
              }
              queueHead = next.next;
              next.next = null;
              worker.call(context2, next.value, next.worked);
              if (queueTail === null) {
                self2.empty();
              }
            } else {
              _running--;
            }
          } else if (--_running === 0) {
            self2.drain();
          }
        }
        function kill() {
          queueHead = null;
          queueTail = null;
          self2.drain = noop;
        }
        function killAndDrain() {
          queueHead = null;
          queueTail = null;
          self2.drain();
          self2.drain = noop;
        }
        function error(handler) {
          errorHandler = handler;
        }
      }
      function noop() {
      }
      function Task() {
        this.value = null;
        this.callback = noop;
        this.next = null;
        this.release = noop;
        this.context = null;
        this.errorHandler = null;
        var self2 = this;
        this.worked = function worked(err, result) {
          var callback = self2.callback;
          var errorHandler = self2.errorHandler;
          var val = self2.value;
          self2.value = null;
          self2.callback = noop;
          if (self2.errorHandler) {
            errorHandler(err, val);
          }
          callback.call(self2.context, err, result);
          self2.release(self2);
        };
      }
      function queueAsPromised(context2, worker, _concurrency) {
        if (typeof context2 === "function") {
          _concurrency = worker;
          worker = context2;
          context2 = null;
        }
        function asyncWrapper(arg, cb) {
          worker.call(this, arg).then(function(res) {
            cb(null, res);
          }, cb);
        }
        var queue = fastqueue(context2, asyncWrapper, _concurrency);
        var pushCb = queue.push;
        var unshiftCb = queue.unshift;
        queue.push = push;
        queue.unshift = unshift;
        queue.drained = drained;
        return queue;
        function push(value) {
          var p2 = new Promise(function(resolve2, reject) {
            pushCb(value, function(err, result) {
              if (err) {
                reject(err);
                return;
              }
              resolve2(result);
            });
          });
          p2.catch(noop);
          return p2;
        }
        function unshift(value) {
          var p2 = new Promise(function(resolve2, reject) {
            unshiftCb(value, function(err, result) {
              if (err) {
                reject(err);
                return;
              }
              resolve2(result);
            });
          });
          p2.catch(noop);
          return p2;
        }
        function drained() {
          if (queue.idle()) {
            return new Promise(function(resolve2) {
              resolve2();
            });
          }
          var previousDrain = queue.drain;
          var p2 = new Promise(function(resolve2) {
            queue.drain = function() {
              previousDrain();
              resolve2();
            };
          });
          return p2;
        }
      }
      module.exports = fastqueue;
      module.exports.promise = queueAsPromised;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/readers/common.js
  var require_common2 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/readers/common.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.joinPathSegments = exports.replacePathSegmentSeparator = exports.isAppliedFilter = exports.isFatalError = void 0;
      function isFatalError(settings, error) {
        if (settings.errorFilter === null) {
          return true;
        }
        return !settings.errorFilter(error);
      }
      exports.isFatalError = isFatalError;
      function isAppliedFilter(filter, value) {
        return filter === null || filter(value);
      }
      exports.isAppliedFilter = isAppliedFilter;
      function replacePathSegmentSeparator(filepath, separator) {
        return filepath.split(/[/\\]/).join(separator);
      }
      exports.replacePathSegmentSeparator = replacePathSegmentSeparator;
      function joinPathSegments(a2, b, separator) {
        if (a2 === "") {
          return b;
        }
        if (a2.endsWith(separator)) {
          return a2 + b;
        }
        return a2 + separator + b;
      }
      exports.joinPathSegments = joinPathSegments;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/readers/reader.js
  var require_reader = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/readers/reader.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var common = require_common2();
      var Reader = class {
        constructor(_root, _settings) {
          this._root = _root;
          this._settings = _settings;
          this._root = common.replacePathSegmentSeparator(_root, _settings.pathSegmentSeparator);
        }
      };
      exports.default = Reader;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/readers/async.js
  var require_async3 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/readers/async.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var events_1 = __require("events");
      var fsScandir = require_out2();
      var fastq = require_queue();
      var common = require_common2();
      var reader_1 = require_reader();
      var AsyncReader = class extends reader_1.default {
        constructor(_root, _settings) {
          super(_root, _settings);
          this._settings = _settings;
          this._scandir = fsScandir.scandir;
          this._emitter = new events_1.EventEmitter();
          this._queue = fastq(this._worker.bind(this), this._settings.concurrency);
          this._isFatalError = false;
          this._isDestroyed = false;
          this._queue.drain = () => {
            if (!this._isFatalError) {
              this._emitter.emit("end");
            }
          };
        }
        read() {
          this._isFatalError = false;
          this._isDestroyed = false;
          setImmediate(() => {
            this._pushToQueue(this._root, this._settings.basePath);
          });
          return this._emitter;
        }
        get isDestroyed() {
          return this._isDestroyed;
        }
        destroy() {
          if (this._isDestroyed) {
            throw new Error("The reader is already destroyed");
          }
          this._isDestroyed = true;
          this._queue.killAndDrain();
        }
        onEntry(callback) {
          this._emitter.on("entry", callback);
        }
        onError(callback) {
          this._emitter.once("error", callback);
        }
        onEnd(callback) {
          this._emitter.once("end", callback);
        }
        _pushToQueue(directory, base) {
          const queueItem = { directory, base };
          this._queue.push(queueItem, (error) => {
            if (error !== null) {
              this._handleError(error);
            }
          });
        }
        _worker(item, done) {
          this._scandir(item.directory, this._settings.fsScandirSettings, (error, entries) => {
            if (error !== null) {
              done(error, void 0);
              return;
            }
            for (const entry of entries) {
              this._handleEntry(entry, item.base);
            }
            done(null, void 0);
          });
        }
        _handleError(error) {
          if (this._isDestroyed || !common.isFatalError(this._settings, error)) {
            return;
          }
          this._isFatalError = true;
          this._isDestroyed = true;
          this._emitter.emit("error", error);
        }
        _handleEntry(entry, base) {
          if (this._isDestroyed || this._isFatalError) {
            return;
          }
          const fullpath = entry.path;
          if (base !== void 0) {
            entry.path = common.joinPathSegments(base, entry.name, this._settings.pathSegmentSeparator);
          }
          if (common.isAppliedFilter(this._settings.entryFilter, entry)) {
            this._emitEntry(entry);
          }
          if (entry.dirent.isDirectory() && common.isAppliedFilter(this._settings.deepFilter, entry)) {
            this._pushToQueue(fullpath, base === void 0 ? void 0 : entry.path);
          }
        }
        _emitEntry(entry) {
          this._emitter.emit("entry", entry);
        }
      };
      exports.default = AsyncReader;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/providers/async.js
  var require_async4 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/providers/async.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var async_1 = require_async3();
      var AsyncProvider = class {
        constructor(_root, _settings) {
          this._root = _root;
          this._settings = _settings;
          this._reader = new async_1.default(this._root, this._settings);
          this._storage = [];
        }
        read(callback) {
          this._reader.onError((error) => {
            callFailureCallback(callback, error);
          });
          this._reader.onEntry((entry) => {
            this._storage.push(entry);
          });
          this._reader.onEnd(() => {
            callSuccessCallback(callback, this._storage);
          });
          this._reader.read();
        }
      };
      exports.default = AsyncProvider;
      function callFailureCallback(callback, error) {
        callback(error);
      }
      function callSuccessCallback(callback, entries) {
        callback(null, entries);
      }
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/providers/stream.js
  var require_stream2 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/providers/stream.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var stream_1 = __require("stream");
      var async_1 = require_async3();
      var StreamProvider = class {
        constructor(_root, _settings) {
          this._root = _root;
          this._settings = _settings;
          this._reader = new async_1.default(this._root, this._settings);
          this._stream = new stream_1.Readable({
            objectMode: true,
            read: () => {
            },
            destroy: () => {
              if (!this._reader.isDestroyed) {
                this._reader.destroy();
              }
            }
          });
        }
        read() {
          this._reader.onError((error) => {
            this._stream.emit("error", error);
          });
          this._reader.onEntry((entry) => {
            this._stream.push(entry);
          });
          this._reader.onEnd(() => {
            this._stream.push(null);
          });
          this._reader.read();
          return this._stream;
        }
      };
      exports.default = StreamProvider;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/readers/sync.js
  var require_sync3 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/readers/sync.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var fsScandir = require_out2();
      var common = require_common2();
      var reader_1 = require_reader();
      var SyncReader = class extends reader_1.default {
        constructor() {
          super(...arguments);
          this._scandir = fsScandir.scandirSync;
          this._storage = [];
          this._queue = /* @__PURE__ */ new Set();
        }
        read() {
          this._pushToQueue(this._root, this._settings.basePath);
          this._handleQueue();
          return this._storage;
        }
        _pushToQueue(directory, base) {
          this._queue.add({ directory, base });
        }
        _handleQueue() {
          for (const item of this._queue.values()) {
            this._handleDirectory(item.directory, item.base);
          }
        }
        _handleDirectory(directory, base) {
          try {
            const entries = this._scandir(directory, this._settings.fsScandirSettings);
            for (const entry of entries) {
              this._handleEntry(entry, base);
            }
          } catch (error) {
            this._handleError(error);
          }
        }
        _handleError(error) {
          if (!common.isFatalError(this._settings, error)) {
            return;
          }
          throw error;
        }
        _handleEntry(entry, base) {
          const fullpath = entry.path;
          if (base !== void 0) {
            entry.path = common.joinPathSegments(base, entry.name, this._settings.pathSegmentSeparator);
          }
          if (common.isAppliedFilter(this._settings.entryFilter, entry)) {
            this._pushToStorage(entry);
          }
          if (entry.dirent.isDirectory() && common.isAppliedFilter(this._settings.deepFilter, entry)) {
            this._pushToQueue(fullpath, base === void 0 ? void 0 : entry.path);
          }
        }
        _pushToStorage(entry) {
          this._storage.push(entry);
        }
      };
      exports.default = SyncReader;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/providers/sync.js
  var require_sync4 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/providers/sync.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var sync_1 = require_sync3();
      var SyncProvider = class {
        constructor(_root, _settings) {
          this._root = _root;
          this._settings = _settings;
          this._reader = new sync_1.default(this._root, this._settings);
        }
        read() {
          return this._reader.read();
        }
      };
      exports.default = SyncProvider;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/settings.js
  var require_settings3 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/settings.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var path7 = __require("path");
      var fsScandir = require_out2();
      var Settings = class {
        constructor(_options = {}) {
          this._options = _options;
          this.basePath = this._getValue(this._options.basePath, void 0);
          this.concurrency = this._getValue(this._options.concurrency, Number.POSITIVE_INFINITY);
          this.deepFilter = this._getValue(this._options.deepFilter, null);
          this.entryFilter = this._getValue(this._options.entryFilter, null);
          this.errorFilter = this._getValue(this._options.errorFilter, null);
          this.pathSegmentSeparator = this._getValue(this._options.pathSegmentSeparator, path7.sep);
          this.fsScandirSettings = new fsScandir.Settings({
            followSymbolicLinks: this._options.followSymbolicLinks,
            fs: this._options.fs,
            pathSegmentSeparator: this._options.pathSegmentSeparator,
            stats: this._options.stats,
            throwErrorOnBrokenSymbolicLink: this._options.throwErrorOnBrokenSymbolicLink
          });
        }
        _getValue(option, value) {
          return option !== null && option !== void 0 ? option : value;
        }
      };
      exports.default = Settings;
    }
  });

  // ../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/index.js
  var require_out3 = __commonJS({
    "../../../.yarn/cache/@nodelib-fs.walk-npm-1.2.8-b4a89da548-db9de047c3.zip/node_modules/@nodelib/fs.walk/out/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.Settings = exports.walkStream = exports.walkSync = exports.walk = void 0;
      var async_1 = require_async4();
      var stream_1 = require_stream2();
      var sync_1 = require_sync4();
      var settings_1 = require_settings3();
      exports.Settings = settings_1.default;
      function walk(directory, optionsOrSettingsOrCallback, callback) {
        if (typeof optionsOrSettingsOrCallback === "function") {
          new async_1.default(directory, getSettings()).read(optionsOrSettingsOrCallback);
          return;
        }
        new async_1.default(directory, getSettings(optionsOrSettingsOrCallback)).read(callback);
      }
      exports.walk = walk;
      function walkSync(directory, optionsOrSettings) {
        const settings = getSettings(optionsOrSettings);
        const provider = new sync_1.default(directory, settings);
        return provider.read();
      }
      exports.walkSync = walkSync;
      function walkStream(directory, optionsOrSettings) {
        const settings = getSettings(optionsOrSettings);
        const provider = new stream_1.default(directory, settings);
        return provider.read();
      }
      exports.walkStream = walkStream;
      function getSettings(settingsOrOptions = {}) {
        if (settingsOrOptions instanceof settings_1.default) {
          return settingsOrOptions;
        }
        return new settings_1.default(settingsOrOptions);
      }
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/readers/reader.js
  var require_reader2 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/readers/reader.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var path7 = __require("path");
      var fsStat = require_out();
      var utils = require_utils3();
      var Reader = class {
        constructor(_settings) {
          this._settings = _settings;
          this._fsStatSettings = new fsStat.Settings({
            followSymbolicLink: this._settings.followSymbolicLinks,
            fs: this._settings.fs,
            throwErrorOnBrokenSymbolicLink: this._settings.followSymbolicLinks
          });
        }
        _getFullEntryPath(filepath) {
          return path7.resolve(this._settings.cwd, filepath);
        }
        _makeEntry(stats, pattern) {
          const entry = {
            name: pattern,
            path: pattern,
            dirent: utils.fs.createDirentFromStats(pattern, stats)
          };
          if (this._settings.stats) {
            entry.stats = stats;
          }
          return entry;
        }
        _isFatalError(error) {
          return !utils.errno.isEnoentCodeError(error) && !this._settings.suppressErrors;
        }
      };
      exports.default = Reader;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/readers/stream.js
  var require_stream3 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/readers/stream.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var stream_1 = __require("stream");
      var fsStat = require_out();
      var fsWalk = require_out3();
      var reader_1 = require_reader2();
      var ReaderStream = class extends reader_1.default {
        constructor() {
          super(...arguments);
          this._walkStream = fsWalk.walkStream;
          this._stat = fsStat.stat;
        }
        dynamic(root, options) {
          return this._walkStream(root, options);
        }
        static(patterns, options) {
          const filepaths = patterns.map(this._getFullEntryPath, this);
          const stream = new stream_1.PassThrough({ objectMode: true });
          stream._write = (index, _enc, done) => {
            return this._getEntry(filepaths[index], patterns[index], options).then((entry) => {
              if (entry !== null && options.entryFilter(entry)) {
                stream.push(entry);
              }
              if (index === filepaths.length - 1) {
                stream.end();
              }
              done();
            }).catch(done);
          };
          for (let i = 0; i < filepaths.length; i++) {
            stream.write(i);
          }
          return stream;
        }
        _getEntry(filepath, pattern, options) {
          return this._getStat(filepath).then((stats) => this._makeEntry(stats, pattern)).catch((error) => {
            if (options.errorFilter(error)) {
              return null;
            }
            throw error;
          });
        }
        _getStat(filepath) {
          return new Promise((resolve2, reject) => {
            this._stat(filepath, this._fsStatSettings, (error, stats) => {
              return error === null ? resolve2(stats) : reject(error);
            });
          });
        }
      };
      exports.default = ReaderStream;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/readers/async.js
  var require_async5 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/readers/async.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var fsWalk = require_out3();
      var reader_1 = require_reader2();
      var stream_1 = require_stream3();
      var ReaderAsync = class extends reader_1.default {
        constructor() {
          super(...arguments);
          this._walkAsync = fsWalk.walk;
          this._readerStream = new stream_1.default(this._settings);
        }
        dynamic(root, options) {
          return new Promise((resolve2, reject) => {
            this._walkAsync(root, options, (error, entries) => {
              if (error === null) {
                resolve2(entries);
              } else {
                reject(error);
              }
            });
          });
        }
        async static(patterns, options) {
          const entries = [];
          const stream = this._readerStream.static(patterns, options);
          return new Promise((resolve2, reject) => {
            stream.once("error", reject);
            stream.on("data", (entry) => entries.push(entry));
            stream.once("end", () => resolve2(entries));
          });
        }
      };
      exports.default = ReaderAsync;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/matchers/matcher.js
  var require_matcher = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/matchers/matcher.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var utils = require_utils3();
      var Matcher = class {
        constructor(_patterns, _settings, _micromatchOptions) {
          this._patterns = _patterns;
          this._settings = _settings;
          this._micromatchOptions = _micromatchOptions;
          this._storage = [];
          this._fillStorage();
        }
        _fillStorage() {
          for (const pattern of this._patterns) {
            const segments = this._getPatternSegments(pattern);
            const sections = this._splitSegmentsIntoSections(segments);
            this._storage.push({
              complete: sections.length <= 1,
              pattern,
              segments,
              sections
            });
          }
        }
        _getPatternSegments(pattern) {
          const parts = utils.pattern.getPatternParts(pattern, this._micromatchOptions);
          return parts.map((part) => {
            const dynamic = utils.pattern.isDynamicPattern(part, this._settings);
            if (!dynamic) {
              return {
                dynamic: false,
                pattern: part
              };
            }
            return {
              dynamic: true,
              pattern: part,
              patternRe: utils.pattern.makeRe(part, this._micromatchOptions)
            };
          });
        }
        _splitSegmentsIntoSections(segments) {
          return utils.array.splitWhen(segments, (segment) => segment.dynamic && utils.pattern.hasGlobStar(segment.pattern));
        }
      };
      exports.default = Matcher;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/matchers/partial.js
  var require_partial = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/matchers/partial.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var matcher_1 = require_matcher();
      var PartialMatcher = class extends matcher_1.default {
        match(filepath) {
          const parts = filepath.split("/");
          const levels = parts.length;
          const patterns = this._storage.filter((info) => !info.complete || info.segments.length > levels);
          for (const pattern of patterns) {
            const section = pattern.sections[0];
            if (!pattern.complete && levels > section.length) {
              return true;
            }
            const match = parts.every((part, index) => {
              const segment = pattern.segments[index];
              if (segment.dynamic && segment.patternRe.test(part)) {
                return true;
              }
              if (!segment.dynamic && segment.pattern === part) {
                return true;
              }
              return false;
            });
            if (match) {
              return true;
            }
          }
          return false;
        }
      };
      exports.default = PartialMatcher;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/filters/deep.js
  var require_deep = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/filters/deep.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var utils = require_utils3();
      var partial_1 = require_partial();
      var DeepFilter = class {
        constructor(_settings, _micromatchOptions) {
          this._settings = _settings;
          this._micromatchOptions = _micromatchOptions;
        }
        getFilter(basePath, positive, negative) {
          const matcher = this._getMatcher(positive);
          const negativeRe = this._getNegativePatternsRe(negative);
          return (entry) => this._filter(basePath, entry, matcher, negativeRe);
        }
        _getMatcher(patterns) {
          return new partial_1.default(patterns, this._settings, this._micromatchOptions);
        }
        _getNegativePatternsRe(patterns) {
          const affectDepthOfReadingPatterns = patterns.filter(utils.pattern.isAffectDepthOfReadingPattern);
          return utils.pattern.convertPatternsToRe(affectDepthOfReadingPatterns, this._micromatchOptions);
        }
        _filter(basePath, entry, matcher, negativeRe) {
          if (this._isSkippedByDeep(basePath, entry.path)) {
            return false;
          }
          if (this._isSkippedSymbolicLink(entry)) {
            return false;
          }
          const filepath = utils.path.removeLeadingDotSegment(entry.path);
          if (this._isSkippedByPositivePatterns(filepath, matcher)) {
            return false;
          }
          return this._isSkippedByNegativePatterns(filepath, negativeRe);
        }
        _isSkippedByDeep(basePath, entryPath) {
          if (this._settings.deep === Infinity) {
            return false;
          }
          return this._getEntryLevel(basePath, entryPath) >= this._settings.deep;
        }
        _getEntryLevel(basePath, entryPath) {
          const entryPathDepth = entryPath.split("/").length;
          if (basePath === "") {
            return entryPathDepth;
          }
          const basePathDepth = basePath.split("/").length;
          return entryPathDepth - basePathDepth;
        }
        _isSkippedSymbolicLink(entry) {
          return !this._settings.followSymbolicLinks && entry.dirent.isSymbolicLink();
        }
        _isSkippedByPositivePatterns(entryPath, matcher) {
          return !this._settings.baseNameMatch && !matcher.match(entryPath);
        }
        _isSkippedByNegativePatterns(entryPath, patternsRe) {
          return !utils.pattern.matchAny(entryPath, patternsRe);
        }
      };
      exports.default = DeepFilter;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/filters/entry.js
  var require_entry = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/filters/entry.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var utils = require_utils3();
      var EntryFilter = class {
        constructor(_settings, _micromatchOptions) {
          this._settings = _settings;
          this._micromatchOptions = _micromatchOptions;
          this.index = /* @__PURE__ */ new Map();
        }
        getFilter(positive, negative) {
          const [absoluteNegative, relativeNegative] = utils.pattern.partitionAbsoluteAndRelative(negative);
          const patterns = {
            positive: {
              all: utils.pattern.convertPatternsToRe(positive, this._micromatchOptions)
            },
            negative: {
              absolute: utils.pattern.convertPatternsToRe(absoluteNegative, Object.assign(Object.assign({}, this._micromatchOptions), { dot: true })),
              relative: utils.pattern.convertPatternsToRe(relativeNegative, Object.assign(Object.assign({}, this._micromatchOptions), { dot: true }))
            }
          };
          return (entry) => this._filter(entry, patterns);
        }
        _filter(entry, patterns) {
          const filepath = utils.path.removeLeadingDotSegment(entry.path);
          if (this._settings.unique && this._isDuplicateEntry(filepath)) {
            return false;
          }
          if (this._onlyFileFilter(entry) || this._onlyDirectoryFilter(entry)) {
            return false;
          }
          const isMatched = this._isMatchToPatternsSet(filepath, patterns, entry.dirent.isDirectory());
          if (this._settings.unique && isMatched) {
            this._createIndexRecord(filepath);
          }
          return isMatched;
        }
        _isDuplicateEntry(filepath) {
          return this.index.has(filepath);
        }
        _createIndexRecord(filepath) {
          this.index.set(filepath, void 0);
        }
        _onlyFileFilter(entry) {
          return this._settings.onlyFiles && !entry.dirent.isFile();
        }
        _onlyDirectoryFilter(entry) {
          return this._settings.onlyDirectories && !entry.dirent.isDirectory();
        }
        _isMatchToPatternsSet(filepath, patterns, isDirectory2) {
          const isMatched = this._isMatchToPatterns(filepath, patterns.positive.all, isDirectory2);
          if (!isMatched) {
            return false;
          }
          const isMatchedByRelativeNegative = this._isMatchToPatterns(filepath, patterns.negative.relative, isDirectory2);
          if (isMatchedByRelativeNegative) {
            return false;
          }
          const isMatchedByAbsoluteNegative = this._isMatchToAbsoluteNegative(filepath, patterns.negative.absolute, isDirectory2);
          if (isMatchedByAbsoluteNegative) {
            return false;
          }
          return true;
        }
        _isMatchToAbsoluteNegative(filepath, patternsRe, isDirectory2) {
          if (patternsRe.length === 0) {
            return false;
          }
          const fullpath = utils.path.makeAbsolute(this._settings.cwd, filepath);
          return this._isMatchToPatterns(fullpath, patternsRe, isDirectory2);
        }
        _isMatchToPatterns(filepath, patternsRe, isDirectory2) {
          if (patternsRe.length === 0) {
            return false;
          }
          const isMatched = utils.pattern.matchAny(filepath, patternsRe);
          if (!isMatched && isDirectory2) {
            return utils.pattern.matchAny(filepath + "/", patternsRe);
          }
          return isMatched;
        }
      };
      exports.default = EntryFilter;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/filters/error.js
  var require_error = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/filters/error.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var utils = require_utils3();
      var ErrorFilter = class {
        constructor(_settings) {
          this._settings = _settings;
        }
        getFilter() {
          return (error) => this._isNonFatalError(error);
        }
        _isNonFatalError(error) {
          return utils.errno.isEnoentCodeError(error) || this._settings.suppressErrors;
        }
      };
      exports.default = ErrorFilter;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/transformers/entry.js
  var require_entry2 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/transformers/entry.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var utils = require_utils3();
      var EntryTransformer = class {
        constructor(_settings) {
          this._settings = _settings;
        }
        getTransformer() {
          return (entry) => this._transform(entry);
        }
        _transform(entry) {
          let filepath = entry.path;
          if (this._settings.absolute) {
            filepath = utils.path.makeAbsolute(this._settings.cwd, filepath);
            filepath = utils.path.unixify(filepath);
          }
          if (this._settings.markDirectories && entry.dirent.isDirectory()) {
            filepath += "/";
          }
          if (!this._settings.objectMode) {
            return filepath;
          }
          return Object.assign(Object.assign({}, entry), { path: filepath });
        }
      };
      exports.default = EntryTransformer;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/provider.js
  var require_provider = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/provider.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var path7 = __require("path");
      var deep_1 = require_deep();
      var entry_1 = require_entry();
      var error_1 = require_error();
      var entry_2 = require_entry2();
      var Provider = class {
        constructor(_settings) {
          this._settings = _settings;
          this.errorFilter = new error_1.default(this._settings);
          this.entryFilter = new entry_1.default(this._settings, this._getMicromatchOptions());
          this.deepFilter = new deep_1.default(this._settings, this._getMicromatchOptions());
          this.entryTransformer = new entry_2.default(this._settings);
        }
        _getRootDirectory(task) {
          return path7.resolve(this._settings.cwd, task.base);
        }
        _getReaderOptions(task) {
          const basePath = task.base === "." ? "" : task.base;
          return {
            basePath,
            pathSegmentSeparator: "/",
            concurrency: this._settings.concurrency,
            deepFilter: this.deepFilter.getFilter(basePath, task.positive, task.negative),
            entryFilter: this.entryFilter.getFilter(task.positive, task.negative),
            errorFilter: this.errorFilter.getFilter(),
            followSymbolicLinks: this._settings.followSymbolicLinks,
            fs: this._settings.fs,
            stats: this._settings.stats,
            throwErrorOnBrokenSymbolicLink: this._settings.throwErrorOnBrokenSymbolicLink,
            transform: this.entryTransformer.getTransformer()
          };
        }
        _getMicromatchOptions() {
          return {
            dot: this._settings.dot,
            matchBase: this._settings.baseNameMatch,
            nobrace: !this._settings.braceExpansion,
            nocase: !this._settings.caseSensitiveMatch,
            noext: !this._settings.extglob,
            noglobstar: !this._settings.globstar,
            posix: true,
            strictSlashes: false
          };
        }
      };
      exports.default = Provider;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/async.js
  var require_async6 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/async.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var async_1 = require_async5();
      var provider_1 = require_provider();
      var ProviderAsync = class extends provider_1.default {
        constructor() {
          super(...arguments);
          this._reader = new async_1.default(this._settings);
        }
        async read(task) {
          const root = this._getRootDirectory(task);
          const options = this._getReaderOptions(task);
          const entries = await this.api(root, task, options);
          return entries.map((entry) => options.transform(entry));
        }
        api(root, task, options) {
          if (task.dynamic) {
            return this._reader.dynamic(root, options);
          }
          return this._reader.static(task.patterns, options);
        }
      };
      exports.default = ProviderAsync;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/stream.js
  var require_stream4 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/stream.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var stream_1 = __require("stream");
      var stream_2 = require_stream3();
      var provider_1 = require_provider();
      var ProviderStream = class extends provider_1.default {
        constructor() {
          super(...arguments);
          this._reader = new stream_2.default(this._settings);
        }
        read(task) {
          const root = this._getRootDirectory(task);
          const options = this._getReaderOptions(task);
          const source = this.api(root, task, options);
          const destination = new stream_1.Readable({ objectMode: true, read: () => {
          } });
          source.once("error", (error) => destination.emit("error", error)).on("data", (entry) => destination.emit("data", options.transform(entry))).once("end", () => destination.emit("end"));
          destination.once("close", () => source.destroy());
          return destination;
        }
        api(root, task, options) {
          if (task.dynamic) {
            return this._reader.dynamic(root, options);
          }
          return this._reader.static(task.patterns, options);
        }
      };
      exports.default = ProviderStream;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/readers/sync.js
  var require_sync5 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/readers/sync.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var fsStat = require_out();
      var fsWalk = require_out3();
      var reader_1 = require_reader2();
      var ReaderSync = class extends reader_1.default {
        constructor() {
          super(...arguments);
          this._walkSync = fsWalk.walkSync;
          this._statSync = fsStat.statSync;
        }
        dynamic(root, options) {
          return this._walkSync(root, options);
        }
        static(patterns, options) {
          const entries = [];
          for (const pattern of patterns) {
            const filepath = this._getFullEntryPath(pattern);
            const entry = this._getEntry(filepath, pattern, options);
            if (entry === null || !options.entryFilter(entry)) {
              continue;
            }
            entries.push(entry);
          }
          return entries;
        }
        _getEntry(filepath, pattern, options) {
          try {
            const stats = this._getStat(filepath);
            return this._makeEntry(stats, pattern);
          } catch (error) {
            if (options.errorFilter(error)) {
              return null;
            }
            throw error;
          }
        }
        _getStat(filepath) {
          return this._statSync(filepath, this._fsStatSettings);
        }
      };
      exports.default = ReaderSync;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/sync.js
  var require_sync6 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/providers/sync.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var sync_1 = require_sync5();
      var provider_1 = require_provider();
      var ProviderSync = class extends provider_1.default {
        constructor() {
          super(...arguments);
          this._reader = new sync_1.default(this._settings);
        }
        read(task) {
          const root = this._getRootDirectory(task);
          const options = this._getReaderOptions(task);
          const entries = this.api(root, task, options);
          return entries.map(options.transform);
        }
        api(root, task, options) {
          if (task.dynamic) {
            return this._reader.dynamic(root, options);
          }
          return this._reader.static(task.patterns, options);
        }
      };
      exports.default = ProviderSync;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/settings.js
  var require_settings4 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/settings.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.DEFAULT_FILE_SYSTEM_ADAPTER = void 0;
      var fs7 = __require("fs");
      var os2 = __require("os");
      var CPU_COUNT = Math.max(os2.cpus().length, 1);
      exports.DEFAULT_FILE_SYSTEM_ADAPTER = {
        lstat: fs7.lstat,
        lstatSync: fs7.lstatSync,
        stat: fs7.stat,
        statSync: fs7.statSync,
        readdir: fs7.readdir,
        readdirSync: fs7.readdirSync
      };
      var Settings = class {
        constructor(_options = {}) {
          this._options = _options;
          this.absolute = this._getValue(this._options.absolute, false);
          this.baseNameMatch = this._getValue(this._options.baseNameMatch, false);
          this.braceExpansion = this._getValue(this._options.braceExpansion, true);
          this.caseSensitiveMatch = this._getValue(this._options.caseSensitiveMatch, true);
          this.concurrency = this._getValue(this._options.concurrency, CPU_COUNT);
          this.cwd = this._getValue(this._options.cwd, process.cwd());
          this.deep = this._getValue(this._options.deep, Infinity);
          this.dot = this._getValue(this._options.dot, false);
          this.extglob = this._getValue(this._options.extglob, true);
          this.followSymbolicLinks = this._getValue(this._options.followSymbolicLinks, true);
          this.fs = this._getFileSystemMethods(this._options.fs);
          this.globstar = this._getValue(this._options.globstar, true);
          this.ignore = this._getValue(this._options.ignore, []);
          this.markDirectories = this._getValue(this._options.markDirectories, false);
          this.objectMode = this._getValue(this._options.objectMode, false);
          this.onlyDirectories = this._getValue(this._options.onlyDirectories, false);
          this.onlyFiles = this._getValue(this._options.onlyFiles, true);
          this.stats = this._getValue(this._options.stats, false);
          this.suppressErrors = this._getValue(this._options.suppressErrors, false);
          this.throwErrorOnBrokenSymbolicLink = this._getValue(this._options.throwErrorOnBrokenSymbolicLink, false);
          this.unique = this._getValue(this._options.unique, true);
          if (this.onlyDirectories) {
            this.onlyFiles = false;
          }
          if (this.stats) {
            this.objectMode = true;
          }
          this.ignore = [].concat(this.ignore);
        }
        _getValue(option, value) {
          return option === void 0 ? value : option;
        }
        _getFileSystemMethods(methods = {}) {
          return Object.assign(Object.assign({}, exports.DEFAULT_FILE_SYSTEM_ADAPTER), methods);
        }
      };
      exports.default = Settings;
    }
  });

  // ../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/index.js
  var require_out4 = __commonJS({
    "../../../.yarn/cache/fast-glob-npm-3.3.3-2a653be532-f6aaa141d0.zip/node_modules/fast-glob/out/index.js"(exports, module) {
      "use strict";
      var taskManager = require_tasks();
      var async_1 = require_async6();
      var stream_1 = require_stream4();
      var sync_1 = require_sync6();
      var settings_1 = require_settings4();
      var utils = require_utils3();
      async function FastGlob(source, options) {
        assertPatternsInput(source);
        const works = getWorks(source, async_1.default, options);
        const result = await Promise.all(works);
        return utils.array.flatten(result);
      }
      (function(FastGlob2) {
        FastGlob2.glob = FastGlob2;
        FastGlob2.globSync = sync;
        FastGlob2.globStream = stream;
        FastGlob2.async = FastGlob2;
        function sync(source, options) {
          assertPatternsInput(source);
          const works = getWorks(source, sync_1.default, options);
          return utils.array.flatten(works);
        }
        FastGlob2.sync = sync;
        function stream(source, options) {
          assertPatternsInput(source);
          const works = getWorks(source, stream_1.default, options);
          return utils.stream.merge(works);
        }
        FastGlob2.stream = stream;
        function generateTasks2(source, options) {
          assertPatternsInput(source);
          const patterns = [].concat(source);
          const settings = new settings_1.default(options);
          return taskManager.generate(patterns, settings);
        }
        FastGlob2.generateTasks = generateTasks2;
        function isDynamicPattern2(source, options) {
          assertPatternsInput(source);
          const settings = new settings_1.default(options);
          return utils.pattern.isDynamicPattern(source, settings);
        }
        FastGlob2.isDynamicPattern = isDynamicPattern2;
        function escapePath(source) {
          assertPatternsInput(source);
          return utils.path.escape(source);
        }
        FastGlob2.escapePath = escapePath;
        function convertPathToPattern2(source) {
          assertPatternsInput(source);
          return utils.path.convertPathToPattern(source);
        }
        FastGlob2.convertPathToPattern = convertPathToPattern2;
        let posix;
        (function(posix2) {
          function escapePath2(source) {
            assertPatternsInput(source);
            return utils.path.escapePosixPath(source);
          }
          posix2.escapePath = escapePath2;
          function convertPathToPattern3(source) {
            assertPatternsInput(source);
            return utils.path.convertPosixPathToPattern(source);
          }
          posix2.convertPathToPattern = convertPathToPattern3;
        })(posix = FastGlob2.posix || (FastGlob2.posix = {}));
        let win32;
        (function(win322) {
          function escapePath2(source) {
            assertPatternsInput(source);
            return utils.path.escapeWindowsPath(source);
          }
          win322.escapePath = escapePath2;
          function convertPathToPattern3(source) {
            assertPatternsInput(source);
            return utils.path.convertWindowsPathToPattern(source);
          }
          win322.convertPathToPattern = convertPathToPattern3;
        })(win32 = FastGlob2.win32 || (FastGlob2.win32 = {}));
      })(FastGlob || (FastGlob = {}));
      function getWorks(source, _Provider, options) {
        const patterns = [].concat(source);
        const settings = new settings_1.default(options);
        const tasks = taskManager.generate(patterns, settings);
        const provider = new _Provider(settings);
        return tasks.map(provider.read, provider);
      }
      function assertPatternsInput(input) {
        const source = [].concat(input);
        const isValidSource = source.every((item) => utils.string.isString(item) && !utils.string.isEmpty(item));
        if (!isValidSource) {
          throw new TypeError("Patterns must be a string (non empty) or an array of strings");
        }
      }
      module.exports = FastGlob;
    }
  });

  // ../../../.yarn/cache/ignore-npm-7.0.17-2d3cd4d6a8-f2388933da.zip/node_modules/ignore/index.js
  var require_ignore = __commonJS({
    "../../../.yarn/cache/ignore-npm-7.0.17-2d3cd4d6a8-f2388933da.zip/node_modules/ignore/index.js"(exports, module) {
      function makeArray(subject) {
        return Array.isArray(subject) ? subject : [subject];
      }
      var UNDEFINED = void 0;
      var EMPTY = "";
      var SPACE = " ";
      var ESCAPE2 = "\\";
      var REGEX_LITERAL_SPECIAL = /[.*+?()[\]{}^$|\\/]/;
      var BOM = "\uFEFF";
      var REGEX_ANCHORED_GLOBSTAR = /^\/\*{2,}$/;
      var REGEX_REPLACE_LEADING_EXCAPED_EXCLAMATION = /^\\!/;
      var REGEX_REPLACE_LEADING_EXCAPED_HASH = /^\\#/;
      var REGEX_SPLITALL_CRLF = /\r?\n/g;
      var DOUBLE_SLASH = "//";
      var SLASH_CODE = 47;
      var DOT_CODE = 46;
      var SLASH = "/";
      var TMP_KEY_IGNORE = "node-ignore";
      if (typeof Symbol !== "undefined") {
        TMP_KEY_IGNORE = /* @__PURE__ */ Symbol.for("node-ignore");
      }
      var KEY_IGNORE = TMP_KEY_IGNORE;
      var define = (object, key, value) => {
        Object.defineProperty(object, key, { value });
        return value;
      };
      var RETURN_FALSE = () => false;
      var POSIX_CLASSES = {
        alnum: "0-9A-Za-z",
        alpha: "A-Za-z",
        blank: " \\t",
        cntrl: "\\x00-\\x1f\\x7f",
        digit: "0-9",
        graph: "!-.0-~",
        lower: "a-z",
        print: " -.0-~",
        punct: "!-.:-@\\[-`{-~",
        // git's `sane-ctype.h` classifies \v and \f as control, not space,
        //   unlike C's `isspace`
        space: " \\t\\n\\r",
        upper: "A-Z",
        xdigit: "0-9A-Fa-f"
      };
      var CLASS_MEMBERS_TO_ESCAPE = "\\]^-[";
      var escapeMember = (char) => CLASS_MEMBERS_TO_ESCAPE.indexOf(char) < 0 ? char : ESCAPE2 + char;
      var NON_SLASH = "(?!\\/)";
      var classSource = (negated, body) => {
        if (negated) {
          return `[^\\/${body}]`;
        }
        const source = `[${body}]`;
        return new RegExp(source).test("/") ? NON_SLASH + source : source;
      };
      var scanBracket = (pattern, start) => {
        const { length } = pattern;
        let index = start + 1;
        let negated = EMPTY;
        const lead = pattern[index];
        if (lead === "!" || lead === "^") {
          negated = "^";
          index++;
        }
        let body = EMPTY;
        let prev = EMPTY;
        for (; ; ) {
          const char = pattern[index];
          if (char === UNDEFINED) {
            return null;
          }
          if (char === ESCAPE2) {
            const escaped = pattern[++index];
            body += escapeMember(escaped);
            prev = escaped;
          } else if (char === "-" && prev && index + 1 < length && pattern[index + 1] !== "]") {
            index++;
            let to = pattern[index];
            if (to === ESCAPE2) {
              to = pattern[index += 1];
            }
            if (prev <= to) {
              body += `-${escapeMember(to)}`;
            }
            prev = EMPTY;
          } else if (char === "[" && pattern[index + 1] === ":") {
            const nameStart = index + 2;
            let end = nameStart;
            while (end < length && pattern[end] !== "]") {
              end++;
            }
            if (end === length) {
              return null;
            }
            if (end > nameStart && pattern[end - 1] === ":") {
              const name = pattern.slice(nameStart, end - 1);
              if (!Object.prototype.hasOwnProperty.call(POSIX_CLASSES, name)) {
                return null;
              }
              body += POSIX_CLASSES[name];
              prev = EMPTY;
              index = end;
            } else {
              body += escapeMember("[");
              prev = "[";
              index = nameStart - 2;
            }
          } else {
            body += escapeMember(char);
            prev = char;
          }
          index++;
          if (pattern[index] === "]") {
            return {
              end: index,
              source: classSource(negated, body)
            };
          }
        }
      };
      var NEVER_MATCH = "[]";
      var PLACEHOLDER = "\0";
      var REGEX_RESTORE_PLACEHOLDER = new RegExp(
        `${PLACEHOLDER}(\\d+)${PLACEHOLDER}`,
        "g"
      );
      var TRAILING_WILDCARD = "\uE000";
      var TRAILING_DOUBLESTAR = "\uE001";
      var isReserved = (char) => char === PLACEHOLDER || char === TRAILING_WILDCARD || char === TRAILING_DOUBLESTAR;
      var extractBrackets = (pattern) => {
        const sources = [];
        const hold = (source) => `${PLACEHOLDER}${sources.push(source) - 1}${PLACEHOLDER}`;
        const { length } = pattern;
        let out = EMPTY;
        let index = 0;
        while (index < length) {
          const char = pattern[index];
          if (char === ESCAPE2) {
            const escaped = pattern[index + 1];
            if (escaped === SLASH && index + 2 === length) {
              out += hold(NEVER_MATCH);
            } else if (escaped === "*" || escaped === "[" || escaped === SPACE) {
              out += pattern.slice(index, index + 2);
            } else {
              out += hold(
                REGEX_LITERAL_SPECIAL.test(escaped) ? ESCAPE2 + escaped : isReserved(escaped) ? `[${escaped}]` : escaped
              );
            }
            index += 2;
          } else if (isReserved(char)) {
            out += hold(`[${char}]`);
            index++;
          } else if (char === "[") {
            const scanned = scanBracket(pattern, index);
            if (scanned === null) {
              out += hold(NEVER_MATCH);
              index = length;
            } else {
              out += hold(scanned.source);
              index = scanned.end + 1;
            }
          } else {
            out += char;
            index++;
          }
        }
        return {
          source: out,
          sources
        };
      };
      var DIRECT = null;
      var REGEX_INNER_SLASH = /\/(?!$)/;
      var WILDCARD = "[^\\/]*";
      var REPLACERS = [
        // Replace (\ ) with ' '
        // Only a space: an escaped tab or other whitespace is already a literal by
        //   the time it reaches here, and a bare tab must be left as one, not turned
        //   into a space.
        // (\ ) -> ' '
        // (\\ ) -> '\\ '
        // (\\\ ) -> '\\ '
        [
          // A run of backslashes is taken whole, from its first one, so no match
          //   ever starts again inside it -- `(\\+?) ` did, which made a long run
          //   quadratic.
          /(\\+)( ?)/g,
          (_2, run, space) => space ? run.slice(0, run.length - run.length % 2) + SPACE : run,
          ESCAPE2 + SPACE
        ],
        // git's wildmatch() reads a run of two or more asterisks as one globstar
        //   whenever the run fills a path segment: it starts the pattern or follows
        //   a `/`, and it ends the pattern or comes before a `/`. A run of two is
        //   already `**`; a longer one is folded into `**` here, so the steps
        //   below only ever have to know `**`.
        // `***/foo` -> `**/foo`, `a/***/b` -> `a/**/b`, `a/***` -> `a/**`
        // git also takes a run beside a literal prefix (`a***/b`) or beside an
        //   escaped slash (`***\/b`) as a globstar, and this does not; the README
        //   lists both, under "A run of asterisks".
        [
          /(^|\/)\*{3,}(?=\/|$)/g,
          (_2, start) => `${start}**`,
          "*"
        ],
        // Escape metacharacters
        // which is written down by users but means special for regular expressions.
        // > There are 12 characters with special meanings:
        // > - the backslash \,
        // > - the caret ^,
        // > - the dollar sign $,
        // > - the period or dot .,
        // > - the vertical bar or pipe symbol |,
        // > - the question mark ?,
        // > - the asterisk or star *,
        // > - the plus sign +,
        // > - the opening parenthesis (,
        // > - the closing parenthesis ),
        // > - and the opening square bracket [,
        // > - the opening curly brace {,
        // > These special characters are often called "metacharacters".
        [
          /[\\$.|*+(){^]/g,
          (match) => `\\${match}`
        ],
        [
          // > a question mark (?) matches a single character
          /(?!\\)\?/g,
          () => "[^/]",
          "?"
        ],
        // leading slash
        [
          // > A leading slash matches the beginning of the pathname.
          // > For example, "/*.c" matches "cat-file.c" but not "mozilla-sha1/sha1.c".
          // A leading slash matches the beginning of the pathname
          /^\//,
          () => "^",
          SLASH
        ],
        // replace special metacharacter slash after the leading slash
        [
          /\//g,
          () => "\\/",
          SLASH
        ],
        [
          // > A leading "**" followed by a slash means match in all directories.
          // > For example, "**/foo" matches file or directory "foo" anywhere,
          // > the same as pattern "foo".
          // > "**/foo/bar" matches file or directory "bar" anywhere that is directly
          // >   under directory "foo".
          // Notice that the '*'s have been replaced as '\\*'
          /^\^*(?:\\\*\\\*\\\/)+/,
          // '**/foo' <-> 'foo'
          () => "(?:^|\\/)",
          "*"
        ],
        // starting
        [
          // there will be no leading '/'
          //   (which has been replaced by section "leading slash")
          // If starts with '**', adding a '^' to the regular expression also works
          DIRECT,
          (source, pattern) => {
            if (!source || source[0] === "^" || source[0] === "(") {
              return source;
            }
            const anchor = !REGEX_INNER_SLASH.test(pattern) ? "(?:^|\\/)" : "^";
            return anchor + source;
          }
        ],
        // two globstars
        [
          // Use lookahead assertions so that we could match more than one `'/**'`
          /\\\/\\\*\\\*(?=\\\/|$)/g,
          // Zero, one or several directories
          // should not use '*', or it will be replaced by the next replacer
          // Check if it is not the last `'/**'`
          (_2, index, str) => index + 6 < str.length ? str.slice(index + 6) === "\\/" ? "(?:\\/[^\\/]+)+" : "(?:\\/[^\\/]+)*" : `\\/${TRAILING_DOUBLESTAR}`,
          "*"
        ],
        // normal intermediate wildcards
        [
          // Never replace escaped '*'
          // ignore rule '\*' will match the path '*'
          // 'abc.*/' -> go
          // 'abc.*'  -> skip this rule,
          //    coz trailing single wildcard will be handed by [trailing wildcard]
          /(^|[^\\])(?:\\\*)+(?!$)/g,
          // '*.js' matches '.js'
          // '*.js' doesn't match 'abc'
          // 1. An asterisk "*" matches anything except a slash.
          // 2. Other consecutive asterisks are considered regular asterisks
          //    and collapse into one non-slash wildcard run.
          (_2, p1) => p1 + WILDCARD,
          "*"
        ],
        // trailing wildcard, held apart from a literal star
        [
          // The step above leaves a trailing `*` alone, so a single `\*` is all that
          //   can be left at the end here, and what stands in front of it says which
          //   kind it is. A wildcard arrives as the escaper wrote it, `\*` with
          //   nothing before it; a literal arrives as the user's own escape, which
          //   the escaper doubled, and then the star's own -- `\\` and then `\*`.
          //   There is no third case: every backslash still reaching the chain is
          //   one `\*`, `\[` or `\ ` carries itself, and each is followed by its
          //   own character, so a longer run can never form. This runs while the
          //   two are still distinct, before the unescape steps below collapse the
          //   literal onto the very `\*` a wildcard leaves behind.
          /(^|[^\\])((?:\\\\)*)\\\*$/,
          (match, p1, p2) => p2 === EMPTY ? p1 + TRAILING_WILDCARD : match,
          "*"
        ],
        [
          // unescape, revert step 3 except for back slash
          // For example, if a user escape a '\\*',
          // after step 3, the result will be '\\\\\\*'
          /\\\\\\(?=[$.|*+(){^])/g,
          () => ESCAPE2,
          ESCAPE2 + ESCAPE2
        ],
        [
          // '\\\\' -> '\\'
          /\\\\/g,
          () => ESCAPE2,
          ESCAPE2 + ESCAPE2
        ],
        [
          // Every real bracket expression -- POSIX classes included -- has already
          //   been held aside by `extractBrackets`, so the only `[` left in the
          //   pattern is an escaped, literal one.
          // A backslash could only stand at the end of the range if it quoted the
          //   `]`, and `\]` is held aside long before this.
          /\\\[([^\]/]*?)($|\])/g,
          // '\\[bar]' -> '\\\\[bar]'
          (match, range, close) => `\\[${range}${close}`,
          "["
        ],
        // ending
        [
          // 'js' will not match 'js.'
          // 'ab' will not match 'abc'
          DIRECT,
          // WTF!
          // https://git-scm.com/docs/gitignore
          // changes in [2.22.1](https://git-scm.com/docs/gitignore/2.22.1)
          // which re-fixes #24, #38
          // > If there is a separator at the end of the pattern then the pattern
          // > will only match directories, otherwise the pattern can match both
          // > files and directories.
          // 'js*' will not match 'a.js'
          // 'js/' will not match 'a.js'
          // 'js' will match 'a.js' and 'a.js/'
          (source) => {
            const last = source[source.length - 1];
            if (!last || last === TRAILING_WILDCARD || last === TRAILING_DOUBLESTAR) {
              return source;
            }
            return last === SLASH ? `${source}$` : `${source}(?=$|\\/$)`;
          }
        ]
      ];
      var REGEX_REPLACE_TRAILING_WILDCARD = /(^|\\\/)?\uE000$/;
      var MODE_IGNORE = "regex";
      var MODE_CHECK_IGNORE = "checkRegex";
      var UNDERSCORE = "_";
      var replaceTrailingWildcard = (_2, p1) => {
        const prefix = p1 ? `${p1}[^/]+` : "[^/]*";
        return `${prefix}(?=$|\\/$)`;
      };
      var REGEX_REPLACE_TRAILING_DOUBLESTAR = /\uE001$/;
      var replaceTrailingDoublestar = () => "[\\s\\S]";
      var separatorAfter = (run, at) => {
        let separator = EMPTY;
        for (let index = at + 1; index < run.length && !run[index].wildcard; index++) {
          separator += run[index].single;
        }
        return separator;
      };
      var pinWildcards = (source) => {
        if (source.indexOf(WILDCARD) < 0) {
          return source;
        }
        const tokens = [];
        const { length } = source;
        let index = 0;
        while (index < length) {
          const char = source[index];
          if (source.startsWith(WILDCARD, index)) {
            tokens.push({ wildcard: true });
            index += WILDCARD.length;
          } else if (char === "[") {
            let end = index + 1;
            if (source[end] === "^") {
              end++;
            }
            if (source[end] === "]") {
              end++;
            }
            while (end < length && source[end] !== "]") {
              end += source[end] === ESCAPE2 ? 2 : 1;
            }
            end++;
            tokens.push({ single: source.slice(index, end) });
            index = end;
          } else if (char === ESCAPE2) {
            tokens.push({ single: source.slice(index, index + 2) });
            index += 2;
          } else if (char === "(") {
            let depth = 0;
            let end = index;
            do {
              if (source[end] === ESCAPE2) {
                end++;
              } else if (source[end] === "(") {
                depth++;
              } else if (source[end] === ")") {
                depth--;
              }
              end++;
            } while (end < length && depth > 0);
            if ("*+?".indexOf(source[end]) >= 0) {
              end++;
            }
            tokens.push({ boundary: source.slice(index, end) });
            index = end;
          } else if (char === "^" || char === "$") {
            tokens.push({ boundary: char });
            index++;
          } else {
            tokens.push({ single: char });
            index++;
          }
        }
        let out = EMPTY;
        let run = [];
        const flush = () => {
          let lastWildcard;
          run.forEach((token, at) => {
            if (token.wildcard) {
              lastWildcard = at;
            }
          });
          run.forEach((token, at) => {
            if (!token.wildcard) {
              out += token.single;
              return;
            }
            out += at === lastWildcard ? WILDCARD : `(?:(?!${separatorAfter(run, at)})[^\\/])*`;
          });
          run = [];
        };
        tokens.forEach((token) => {
          if (token.boundary === void 0) {
            run.push(token);
            return;
          }
          flush();
          out += token.boundary;
        });
        flush();
        return out;
      };
      var makeRegexPrefix = (pattern) => {
        if (REGEX_ANCHORED_GLOBSTAR.test(pattern)) {
          pattern = "**";
        }
        const { source, sources } = extractBrackets(pattern);
        const replaced = REPLACERS.reduce(
          // A pass whose matcher finds nothing hands back the very string it was
          //   given, so asking first costs a search and saves a rewrite. Ten of the
          //   fifteen passes never fire for a typical .gitignore line, and between
          //   them they were 45% of this chain.
          (prev, [matcher, replacer, required]) => {
            if (matcher === DIRECT) {
              return replacer(prev, pattern);
            }
            if (required !== UNDEFINED && prev.indexOf(required) < 0) {
              return prev;
            }
            return matcher.test(prev) ? prev.replace(matcher, replacer.bind(pattern)) : prev;
          },
          source
        );
        return sources.length ? replaced.replace(
          REGEX_RESTORE_PLACEHOLDER,
          (match, index) => sources[index]
        ) : replaced;
      };
      var checkSourceOf = (body, prefix) => {
        if (body[body.length - 1] === SLASH) {
          prefix = makeRegexPrefix(body.slice(0, -1));
        }
        const head = prefix.slice(0, -1);
        const last = prefix[prefix.length - 1];
        return last === TRAILING_WILDCARD ? `${head}$` : last === TRAILING_DOUBLESTAR ? head : NEVER_MATCH;
      };
      var matchesBasename = (body) => {
        const index = body.indexOf(SLASH);
        return index < 0 || index === body.length - 1;
      };
      var basenameOf = (path7) => {
        const end = path7.length - 1;
        const index = path7.lastIndexOf(
          SLASH,
          path7[end] === SLASH ? end - 1 : end
        );
        return index < 0 ? path7 : path7.slice(index + 1);
      };
      var parentOf = (path7) => {
        if (path7.charCodeAt(0) === SLASH_CODE || path7.indexOf(DOUBLE_SLASH) >= 0) {
          const slices = path7.split(SLASH).filter(Boolean);
          slices.pop();
          return slices.length ? slices.join(SLASH) + SLASH : EMPTY;
        }
        const end = path7.length - 1;
        const cut = path7.lastIndexOf(
          SLASH,
          path7.charCodeAt(end) === SLASH_CODE ? end - 1 : end
        );
        return cut < 0 ? EMPTY : path7.slice(0, cut + 1);
      };
      var isString2 = (subject) => typeof subject === "string";
      var checkPattern = (pattern) => pattern && isString2(pattern);
      var splitPattern = (pattern) => (pattern[pattern.length - 1] === "\r" ? pattern.slice(0, -1) : pattern).split(REGEX_SPLITALL_CRLF).filter(Boolean);
      var IgnoreRule = class {
        constructor(pattern, mark, body, ignoreCase, negative, prefix) {
          this.pattern = pattern;
          this.mark = mark;
          this.negative = negative;
          define(this, "body", body);
          define(this, "ignoreCase", ignoreCase);
          define(this, "regexPrefix", prefix);
        }
        // Worked out on first use and kept behind an own property, the way `regex`
        //   caches itself in `_regex`. Deciding it in the constructor instead would
        //   add a fourth `defineProperty` to every rule ever built, which cost 4% of
        //   every compile -- including the compiles of rules that are never matched
        //   against anything.
        get _basenameOnly() {
          return define(this, "_basenameOnly", matchesBasename(this.body));
        }
        get regex() {
          const key = UNDERSCORE + MODE_IGNORE;
          if (this[key]) {
            return this[key];
          }
          return this._make(MODE_IGNORE, key);
        }
        get checkRegex() {
          const key = UNDERSCORE + MODE_CHECK_IGNORE;
          if (this[key]) {
            return this[key];
          }
          return this._make(MODE_CHECK_IGNORE, key);
        }
        _make(mode, key) {
          const str = pinWildcards(
            mode === MODE_IGNORE ? this.regexPrefix.replace(REGEX_REPLACE_TRAILING_WILDCARD, replaceTrailingWildcard).replace(REGEX_REPLACE_TRAILING_DOUBLESTAR, replaceTrailingDoublestar) : checkSourceOf(this.body, this.regexPrefix)
          );
          const regex2 = this.ignoreCase ? new RegExp(str, "i") : new RegExp(str);
          return define(this, key, regex2);
        }
      };
      var hasTrailingBackslash = (str) => {
        let count = 0;
        while (str[str.length - count - 1] === ESCAPE2) {
          count++;
        }
        return count % 2 === 1;
      };
      var trimEnd = (body, stripLineEnd) => {
        let lineEnd = body.length;
        let end;
        for (; ; ) {
          if (stripLineEnd && body[lineEnd - 1] === "\r") {
            lineEnd--;
          }
          end = lineEnd;
          while (body[end - 1] === SPACE) {
            end--;
          }
          if (!stripLineEnd || body[end - 1] !== "\n") {
            break;
          }
          lineEnd = end - 1;
        }
        if (end === lineEnd) {
          return body.slice(0, lineEnd);
        }
        let backslashes = 0;
        while (body[end - backslashes - 1] === ESCAPE2) {
          backslashes++;
        }
        return backslashes % 2 ? body.slice(0, end - 1) + SPACE : body.slice(0, end);
      };
      var createRule = (pattern, mark, ignoreCase, stripLineEnd, stripBOM) => {
        let body = stripBOM && pattern[0] === BOM ? pattern.slice(1) : pattern;
        if (body[0] === "#") {
          return;
        }
        let negative = false;
        if (body[0] === "!") {
          negative = true;
          body = body.slice(1);
        }
        const last = body[body.length - 1];
        if (last === SPACE || stripLineEnd && (last === "\r" || last === "\n")) {
          body = trimEnd(body, stripLineEnd);
        }
        if (!body || hasTrailingBackslash(body)) {
          return;
        }
        body = body.replace(REGEX_REPLACE_LEADING_EXCAPED_EXCLAMATION, "!").replace(REGEX_REPLACE_LEADING_EXCAPED_HASH, "#");
        const regexPrefix = makeRegexPrefix(body);
        return new IgnoreRule(
          pattern,
          mark,
          body,
          ignoreCase,
          negative,
          regexPrefix
        );
      };
      var RuleManager = class {
        constructor(ignoreCase) {
          this._ignoreCase = ignoreCase;
          this._rules = [];
          this._basenameCount = 0;
        }
        _add(pattern, index) {
          if (pattern && pattern[KEY_IGNORE]) {
            this._rules = this._rules.concat(pattern._rules._rules);
            this._basenameCount += pattern._rules._basenameCount;
            this._added = true;
            return;
          }
          const isStr = isString2(pattern);
          const raw = isStr ? pattern : pattern.pattern;
          const rule = checkPattern(raw) && createRule(
            raw,
            isStr ? UNDEFINED : pattern.mark,
            this._ignoreCase,
            !this._split,
            this._stripBOM && !index
          );
          if (rule) {
            this._added = true;
            this._rules.push(rule);
            if (matchesBasename(rule.body)) {
              this._basenameCount++;
            }
          }
        }
        // @param {Array<string> | string | Ignore} pattern
        add(pattern) {
          this._added = false;
          this._split = isString2(pattern);
          this._stripBOM = !this._split || pattern[0] === BOM;
          makeArray(
            this._split ? splitPattern(pattern) : pattern
          ).forEach(this._add, this);
          if (this._added) {
            this._literalRules = UNDEFINED;
          }
          return this._added;
        }
        // Match the literal 'abc/' for `checkIgnore`, last rule wins. Only a rule
        //   ending in a wildcard can match it (see `checkSourceOf`), so the rest
        //   are left out once, rather than tested or compiled for every path.
        testLiteral(path7) {
          const rules = this._literalRules || (this._literalRules = this._rules.filter(
            ({ body }) => body[body.length - (body[body.length - 1] === SLASH ? 2 : 1)] === "*"
          ));
          let ignored = false;
          let unignored = false;
          let matchedRule;
          for (let index = rules.length - 1; index >= 0; index--) {
            const rule = rules[index];
            if (rule.checkRegex.test(path7)) {
              ignored = !rule.negative;
              unignored = rule.negative;
              matchedRule = rule.negative ? UNDEFINED : rule;
              break;
            }
          }
          const ret = {
            ignored,
            unignored
          };
          if (matchedRule) {
            ret.rule = matchedRule;
          }
          return ret;
        }
        // Test one single path without recursively checking parent directories
        //
        // - mode `string` either `MODE_IGNORE` or `MODE_CHECK_IGNORE`
        // @returns {TestResult}
        test(path7, mode) {
          const rules = this._rules;
          const { length } = rules;
          const shortcut = this._basenameCount * 2 >= length;
          const basename = shortcut ? basenameOf(path7) : path7;
          for (let index = length - 1; index >= 0; index--) {
            const rule = rules[index];
            if (rule[mode].test(
              shortcut && rule._basenameOnly ? basename : path7
            )) {
              const { negative } = rule;
              const ret = {
                ignored: !negative,
                unignored: negative
              };
              if (!negative) {
                ret.rule = rule;
              }
              return ret;
            }
          }
          return {
            ignored: false,
            unignored: false
          };
        }
      };
      var throwError2 = (message, Ctor) => {
        throw new Ctor(message);
      };
      var checkPath = (path7, originalPath, doThrow) => {
        if (!isString2(path7)) {
          return doThrow(
            `path must be a string, but got \`${originalPath}\``,
            TypeError
          );
        }
        if (!path7) {
          return doThrow(`path must not be empty`, TypeError);
        }
        if (checkPath.isNotRelative(path7)) {
          const r2 = "`path.relative()`d";
          return doThrow(
            `path should be a ${r2} string, but got "${originalPath}"`,
            RangeError
          );
        }
        return true;
      };
      var isNotRelative = (path7) => {
        const first = path7.charCodeAt(0);
        if (first === SLASH_CODE) {
          return true;
        }
        if (first !== DOT_CODE) {
          return false;
        }
        if (path7.length === 1) {
          return true;
        }
        const second = path7.charCodeAt(1);
        if (second === SLASH_CODE) {
          return true;
        }
        if (second !== DOT_CODE) {
          return false;
        }
        return path7.length === 2 || path7.charCodeAt(2) === SLASH_CODE;
      };
      checkPath.isNotRelative = isNotRelative;
      checkPath.convert = (p2) => p2;
      var convertPath = (target) => isString2(target) && checkPath.convert(target);
      var Ignore = class {
        constructor({
          ignorecase = true,
          ignoreCase = ignorecase,
          allowRelativePaths = false
        } = {}) {
          define(this, KEY_IGNORE, true);
          this._rules = new RuleManager(ignoreCase);
          this._strictPathCheck = !allowRelativePaths;
          this._initCache();
        }
        _initCache() {
          this._ignoreCache = /* @__PURE__ */ Object.create(null);
          this._testCache = /* @__PURE__ */ Object.create(null);
        }
        add(pattern) {
          if (this._rules.add(pattern)) {
            this._initCache();
          }
          return this;
        }
        // legacy
        addPattern(pattern) {
          return this.add(pattern);
        }
        // @returns {TestResult}
        _test(originalPath, cache, path7) {
          checkPath(
            path7,
            originalPath,
            this._strictPathCheck ? throwError2 : RETURN_FALSE
          );
          return path7 ? this._t(path7, cache) : {
            ignored: false,
            unignored: false
          };
        }
        checkIgnore(target) {
          const path7 = convertPath(target);
          if (!path7 || path7.charCodeAt(path7.length - 1) !== SLASH_CODE) {
            return this._test(target, this._testCache, path7);
          }
          const dir = this._t(path7, this._testCache);
          if (dir.ignored) {
            return dir;
          }
          const literal = this._rules.testLiteral(path7);
          return literal.ignored || literal.unignored ? literal : dir;
        }
        _t(path7, cache) {
          const cached = cache[path7];
          if (cached) {
            return cached;
          }
          const parentPath = parentOf(path7);
          const parent = parentPath ? this._t(parentPath, cache) : UNDEFINED;
          return cache[path7] = parent && parent.ignored ? parent : this._rules.test(path7, MODE_IGNORE);
        }
        ignores(path7) {
          return this._test(path7, this._ignoreCache, convertPath(path7)).ignored;
        }
        createFilter() {
          return (path7) => !this.ignores(path7);
        }
        filter(paths) {
          return makeArray(paths).filter(this.createFilter());
        }
        // @returns {TestResult}
        test(path7) {
          return this._test(path7, this._testCache, convertPath(path7));
        }
      };
      var factory = (options) => new Ignore(options);
      var isPathValid2 = (path7) => checkPath(convertPath(path7), path7, RETURN_FALSE);
      var setupWindows = () => {
        const makePosix = (str) => /^\\\\\?\\/.test(str) || /["<>|\u0000-\u001F]+/u.test(str) ? str : str.replace(/\\/g, "/");
        checkPath.convert = makePosix;
        const REGEX_TEST_WINDOWS_PATH_ABSOLUTE = /^[a-z]:\//i;
        checkPath.isNotRelative = (path7) => REGEX_TEST_WINDOWS_PATH_ABSOLUTE.test(path7) || isNotRelative(path7);
      };
      if (
        // Detect `process` so that it can run in browsers.
        typeof process !== "undefined" && process.platform === "win32"
      ) {
        setupWindows();
      }
      module.exports = factory;
      factory.default = factory;
      module.exports.isPathValid = isPathValid2;
      define(module.exports, /* @__PURE__ */ Symbol.for("setupWindows"), setupWindows);
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/version.mjs
  var VERSION;
  var init_version = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/version.mjs"() {
      VERSION = "1.10.0";
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/internal/semver.mjs
  function _makeCompatibilityCheck(ownVersion) {
    const acceptedVersions = /* @__PURE__ */ new Set([ownVersion]);
    const rejectedVersions = /* @__PURE__ */ new Set();
    const myVersionMatch = ownVersion.match(re);
    if (!myVersionMatch) return () => false;
    const ownVersionParsed = {
      major: +myVersionMatch[1],
      minor: +myVersionMatch[2],
      patch: +myVersionMatch[3],
      prerelease: myVersionMatch[4]
    };
    if (ownVersionParsed.prerelease != null) return function isExactmatch(globalVersion) {
      return globalVersion === ownVersion;
    };
    function _reject(v3) {
      rejectedVersions.add(v3);
      return false;
    }
    function _accept(v3) {
      acceptedVersions.add(v3);
      return true;
    }
    return function isCompatible2(globalVersion) {
      if (acceptedVersions.has(globalVersion)) return true;
      if (rejectedVersions.has(globalVersion)) return false;
      const globalVersionMatch = globalVersion.match(re);
      if (!globalVersionMatch) return _reject(globalVersion);
      const globalVersionParsed = {
        major: +globalVersionMatch[1],
        minor: +globalVersionMatch[2],
        patch: +globalVersionMatch[3],
        prerelease: globalVersionMatch[4]
      };
      if (globalVersionParsed.prerelease != null) return _reject(globalVersion);
      if (ownVersionParsed.major !== globalVersionParsed.major) return _reject(globalVersion);
      if (ownVersionParsed.major === 0) {
        if (ownVersionParsed.minor === globalVersionParsed.minor && ownVersionParsed.patch <= globalVersionParsed.patch) return _accept(globalVersion);
        return _reject(globalVersion);
      }
      if (ownVersionParsed.minor <= globalVersionParsed.minor) return _accept(globalVersion);
      return _reject(globalVersion);
    };
  }
  var re, isCompatible;
  var init_semver = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/internal/semver.mjs"() {
      init_version();
      re = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
      isCompatible = _makeCompatibilityCheck(VERSION);
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/internal/global-utils.mjs
  function _makeGlobalApi() {
    return Object.defineProperty({}, "version", {
      value: VERSION,
      enumerable: true,
      writable: false,
      configurable: false
    });
  }
  function registerGlobal(type, instance, diag3, allowOverride = false) {
    var _global$GLOBAL_OPENTE;
    const api = _global[GLOBAL_OPENTELEMETRY_API_KEY] = (_global$GLOBAL_OPENTE = _global[GLOBAL_OPENTELEMETRY_API_KEY]) !== null && _global$GLOBAL_OPENTE !== void 0 ? _global$GLOBAL_OPENTE : _makeGlobalApi();
    if (!allowOverride && api[type]) {
      const err = /* @__PURE__ */ new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${type}`);
      diag3.error(err.stack || err.message);
      return false;
    }
    if (api.version !== "1.10.0") {
      const err = /* @__PURE__ */ new Error(`@opentelemetry/api: Registration of version v${api.version} for ${type} does not match previously registered API v${VERSION}`);
      diag3.error(err.stack || err.message);
      return false;
    }
    api[type] = instance;
    diag3.debug(`@opentelemetry/api: Registered a global for ${type} v${VERSION}.`);
    return true;
  }
  function getGlobal(type) {
    const api = _global[GLOBAL_OPENTELEMETRY_API_KEY];
    if (api == null) return;
    if (api !== _compatibleGlobalApi) {
      if (!api.version || !isCompatible(api.version)) return;
      _compatibleGlobalApi = api;
    }
    return api[type];
  }
  function unregisterGlobal(type, diag3) {
    diag3.debug(`@opentelemetry/api: Unregistering a global for ${type} v${VERSION}.`);
    const api = _global[GLOBAL_OPENTELEMETRY_API_KEY];
    if (api) delete api[type];
  }
  var major, GLOBAL_OPENTELEMETRY_API_KEY, _global, _compatibleGlobalApi;
  var init_global_utils = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/internal/global-utils.mjs"() {
      init_version();
      init_semver();
      major = VERSION.split(".")[0];
      GLOBAL_OPENTELEMETRY_API_KEY = /* @__PURE__ */ Symbol.for(`opentelemetry.js.api.${major}`);
      _global = typeof globalThis === "object" ? globalThis : typeof self === "object" ? self : typeof window === "object" ? window : typeof global === "object" ? global : {};
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/diag/ComponentLogger.mjs
  function logProxy(funcName, namespace, args) {
    const logger = getGlobal("diag");
    if (!logger) return;
    return logger[funcName](namespace, ...args);
  }
  var DiagComponentLogger;
  var init_ComponentLogger = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/diag/ComponentLogger.mjs"() {
      init_global_utils();
      DiagComponentLogger = class {
        constructor(props) {
          this._namespace = props.namespace || "DiagComponentLogger";
        }
        debug(...args) {
          return logProxy("debug", this._namespace, args);
        }
        error(...args) {
          return logProxy("error", this._namespace, args);
        }
        info(...args) {
          return logProxy("info", this._namespace, args);
        }
        warn(...args) {
          return logProxy("warn", this._namespace, args);
        }
        verbose(...args) {
          return logProxy("verbose", this._namespace, args);
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/diag/internal/logLevelLogger.mjs
  function createLogLevelDiagLogger(maxLevel, logger) {
    if (maxLevel < 0) maxLevel = 0;
    else if (maxLevel > 9999) maxLevel = 9999;
    logger = logger || {};
    function _filterFunc(funcName, theLevel) {
      const theFunc = logger[funcName];
      if (typeof theFunc === "function" && maxLevel >= theLevel) return theFunc.bind(logger);
      return function() {
      };
    }
    return {
      error: _filterFunc("error", 30),
      warn: _filterFunc("warn", 50),
      info: _filterFunc("info", 60),
      debug: _filterFunc("debug", 70),
      verbose: _filterFunc("verbose", 80)
    };
  }
  var init_logLevelLogger = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/diag/internal/logLevelLogger.mjs"() {
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/api/diag.mjs
  var API_NAME, DiagAPI;
  var init_diag = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/api/diag.mjs"() {
      init_global_utils();
      init_ComponentLogger();
      init_logLevelLogger();
      API_NAME = "diag";
      DiagAPI = class DiagAPI2 {
        /** Get the singleton instance of the DiagAPI API */
        static instance() {
          if (!this._instance) this._instance = new DiagAPI2();
          return this._instance;
        }
        /**
        * Private internal constructor
        * @private
        */
        constructor() {
          function _logProxy(funcName) {
            return function(...args) {
              const logger = getGlobal("diag");
              if (!logger) return;
              return logger[funcName](...args);
            };
          }
          const self2 = this;
          const setLogger = (logger, optionsOrLogLevel = { logLevel: 60 }) => {
            var _optionsOrLogLevel$lo;
            if (logger === self2) {
              var _err$stack;
              const err = /* @__PURE__ */ new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
              self2.error((_err$stack = err.stack) !== null && _err$stack !== void 0 ? _err$stack : err.message);
              return false;
            }
            if (typeof optionsOrLogLevel === "number") optionsOrLogLevel = { logLevel: optionsOrLogLevel };
            const oldLogger = getGlobal("diag");
            const newLogger = createLogLevelDiagLogger((_optionsOrLogLevel$lo = optionsOrLogLevel.logLevel) !== null && _optionsOrLogLevel$lo !== void 0 ? _optionsOrLogLevel$lo : 60, logger);
            if (oldLogger && !optionsOrLogLevel.suppressOverrideMessage) {
              var _Error$stack;
              const stack = (_Error$stack = (/* @__PURE__ */ new Error()).stack) !== null && _Error$stack !== void 0 ? _Error$stack : "<failed to generate stacktrace>";
              oldLogger.warn(`Current logger will be overwritten from ${stack}`);
              newLogger.warn(`Current logger will overwrite one already registered from ${stack}`);
            }
            return registerGlobal("diag", newLogger, self2, true);
          };
          self2.setLogger = setLogger;
          self2.disable = () => {
            unregisterGlobal(API_NAME, self2);
          };
          self2.createComponentLogger = (options) => {
            return new DiagComponentLogger(options);
          };
          self2.verbose = _logProxy("verbose");
          self2.debug = _logProxy("debug");
          self2.info = _logProxy("info");
          self2.warn = _logProxy("warn");
          self2.error = _logProxy("error");
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/baggage/internal/symbol.mjs
  var baggageEntryMetadataSymbol;
  var init_symbol = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/baggage/internal/symbol.mjs"() {
      baggageEntryMetadataSymbol = /* @__PURE__ */ Symbol("BaggageEntryMetadata");
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/baggage/utils.mjs
  function baggageEntryMetadataFromString(str) {
    if (typeof str !== "string") {
      diag.error(`Cannot create baggage metadata from unknown type: ${typeof str}`);
      str = "";
    }
    return {
      __TYPE__: baggageEntryMetadataSymbol,
      toString() {
        return str;
      }
    };
  }
  var diag;
  var init_utils = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/baggage/utils.mjs"() {
      init_diag();
      init_symbol();
      diag = DiagAPI.instance();
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/context/context.mjs
  function createContextKey(description) {
    return Symbol.for(description);
  }
  var ROOT_CONTEXT;
  var init_context = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/context/context.mjs"() {
      ROOT_CONTEXT = new class BaseContext {
        /**
        * Construct a new context which inherits values from an optional parent context.
        *
        * @param parentContext a context from which to inherit values
        */
        constructor(parentContext) {
          const self2 = this;
          self2._currentContext = parentContext ? new Map(parentContext) : /* @__PURE__ */ new Map();
          self2.getValue = (key) => self2._currentContext.get(key);
          self2.setValue = (key, value) => {
            const context2 = new BaseContext(self2._currentContext);
            context2._currentContext.set(key, value);
            return context2;
          };
          self2.deleteValue = (key) => {
            const context2 = new BaseContext(self2._currentContext);
            context2._currentContext.delete(key);
            return context2;
          };
        }
      }();
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/metrics/NoopMeter.mjs
  function createNoopMeter() {
    return NOOP_METER;
  }
  var NoopMeter, NoopMetric, NoopCounterMetric, NoopUpDownCounterMetric, NoopGaugeMetric, NoopHistogramMetric, NoopObservableMetric, NoopObservableCounterMetric, NoopObservableGaugeMetric, NoopObservableUpDownCounterMetric, NOOP_METER, NOOP_COUNTER_METRIC, NOOP_GAUGE_METRIC, NOOP_HISTOGRAM_METRIC, NOOP_UP_DOWN_COUNTER_METRIC, NOOP_OBSERVABLE_COUNTER_METRIC, NOOP_OBSERVABLE_GAUGE_METRIC, NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC;
  var init_NoopMeter = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/metrics/NoopMeter.mjs"() {
      NoopMeter = class {
        constructor() {
        }
        /**
        * @see {@link Meter.createGauge}
        */
        createGauge(_name, _options) {
          return NOOP_GAUGE_METRIC;
        }
        /**
        * @see {@link Meter.createHistogram}
        */
        createHistogram(_name, _options) {
          return NOOP_HISTOGRAM_METRIC;
        }
        /**
        * @see {@link Meter.createCounter}
        */
        createCounter(_name, _options) {
          return NOOP_COUNTER_METRIC;
        }
        /**
        * @see {@link Meter.createUpDownCounter}
        */
        createUpDownCounter(_name, _options) {
          return NOOP_UP_DOWN_COUNTER_METRIC;
        }
        /**
        * @see {@link Meter.createObservableGauge}
        */
        createObservableGauge(_name, _options) {
          return NOOP_OBSERVABLE_GAUGE_METRIC;
        }
        /**
        * @see {@link Meter.createObservableCounter}
        */
        createObservableCounter(_name, _options) {
          return NOOP_OBSERVABLE_COUNTER_METRIC;
        }
        /**
        * @see {@link Meter.createObservableUpDownCounter}
        */
        createObservableUpDownCounter(_name, _options) {
          return NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC;
        }
        /**
        * @see {@link Meter.addBatchObservableCallback}
        */
        addBatchObservableCallback(_callback, _observables) {
        }
        /**
        * @see {@link Meter.removeBatchObservableCallback}
        */
        removeBatchObservableCallback(_callback) {
        }
      };
      NoopMetric = class {
      };
      NoopCounterMetric = class extends NoopMetric {
        add(_value, _attributes) {
        }
      };
      NoopUpDownCounterMetric = class extends NoopMetric {
        add(_value, _attributes) {
        }
      };
      NoopGaugeMetric = class extends NoopMetric {
        record(_value, _attributes) {
        }
      };
      NoopHistogramMetric = class extends NoopMetric {
        record(_value, _attributes) {
        }
      };
      NoopObservableMetric = class {
        addCallback(_callback) {
        }
        removeCallback(_callback) {
        }
      };
      NoopObservableCounterMetric = class extends NoopObservableMetric {
      };
      NoopObservableGaugeMetric = class extends NoopObservableMetric {
      };
      NoopObservableUpDownCounterMetric = class extends NoopObservableMetric {
      };
      NOOP_METER = new NoopMeter();
      NOOP_COUNTER_METRIC = new NoopCounterMetric();
      NOOP_GAUGE_METRIC = new NoopGaugeMetric();
      NOOP_HISTOGRAM_METRIC = new NoopHistogramMetric();
      NOOP_UP_DOWN_COUNTER_METRIC = new NoopUpDownCounterMetric();
      NOOP_OBSERVABLE_COUNTER_METRIC = new NoopObservableCounterMetric();
      NOOP_OBSERVABLE_GAUGE_METRIC = new NoopObservableGaugeMetric();
      NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new NoopObservableUpDownCounterMetric();
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/trace_flags.mjs
  var TraceFlags;
  var init_trace_flags = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/trace_flags.mjs"() {
      TraceFlags = /* @__PURE__ */ (function(TraceFlags2) {
        TraceFlags2[TraceFlags2["NONE"] = 0] = "NONE";
        TraceFlags2[TraceFlags2["SAMPLED"] = 1] = "SAMPLED";
        return TraceFlags2;
      })({});
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/invalid-span-constants.mjs
  var INVALID_SPANID, INVALID_TRACEID, INVALID_SPAN_CONTEXT;
  var init_invalid_span_constants = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/invalid-span-constants.mjs"() {
      INVALID_SPANID = "0000000000000000";
      INVALID_TRACEID = "00000000000000000000000000000000";
      INVALID_SPAN_CONTEXT = {
        traceId: INVALID_TRACEID,
        spanId: INVALID_SPANID,
        traceFlags: 0
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/NonRecordingSpan.mjs
  var NonRecordingSpan;
  var init_NonRecordingSpan = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/NonRecordingSpan.mjs"() {
      init_invalid_span_constants();
      NonRecordingSpan = class {
        constructor(spanContext = INVALID_SPAN_CONTEXT) {
          this._spanContext = spanContext;
        }
        spanContext() {
          return this._spanContext;
        }
        setAttribute(_key, _value) {
          return this;
        }
        setAttributes(_attributes) {
          return this;
        }
        addEvent(_name, _attributes) {
          return this;
        }
        addLink(_link) {
          return this;
        }
        addLinks(_links) {
          return this;
        }
        setStatus(_status) {
          return this;
        }
        updateName(_name) {
          return this;
        }
        end(_endTime) {
        }
        isRecording() {
          return false;
        }
        recordException(_exception, _time) {
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/spancontext-utils.mjs
  function isValidHex(id, length) {
    if (typeof id !== "string" || id.length !== length) return false;
    let r2 = 0;
    for (let i = 0; i < id.length; i += 4) r2 += (isHex[id.charCodeAt(i)] | 0) + (isHex[id.charCodeAt(i + 1)] | 0) + (isHex[id.charCodeAt(i + 2)] | 0) + (isHex[id.charCodeAt(i + 3)] | 0);
    return r2 === length;
  }
  function isValidTraceId(traceId) {
    return isValidHex(traceId, 32) && traceId !== "00000000000000000000000000000000";
  }
  function isValidSpanId(spanId) {
    return isValidHex(spanId, 16) && spanId !== "0000000000000000";
  }
  function isSpanContextValid(spanContext) {
    return isValidTraceId(spanContext.traceId) && isValidSpanId(spanContext.spanId);
  }
  function wrapSpanContext(spanContext) {
    return new NonRecordingSpan(spanContext);
  }
  var isHex;
  var init_spancontext_utils = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/spancontext-utils.mjs"() {
      init_NonRecordingSpan();
      isHex = new Uint8Array([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        1,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        1,
        1
      ]);
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/context/NoopContextManager.mjs
  var NoopContextManager;
  var init_NoopContextManager = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/context/NoopContextManager.mjs"() {
      init_context();
      NoopContextManager = class {
        active() {
          return ROOT_CONTEXT;
        }
        with(_context, fn2, thisArg, ...args) {
          return fn2.call(thisArg, ...args);
        }
        bind(_context, target) {
          return target;
        }
        enable() {
          return this;
        }
        disable() {
          return this;
        }
        /** @experimental This API is experimental and may change in minor releases without prior notice. */
        attach(_context) {
          return { dispose() {
          } };
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/api/context.mjs
  var API_NAME2, NOOP_CONTEXT_MANAGER, NOOP_TOKEN, ContextAPI;
  var init_context2 = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/api/context.mjs"() {
      init_global_utils();
      init_diag();
      init_NoopContextManager();
      API_NAME2 = "context";
      NOOP_CONTEXT_MANAGER = new NoopContextManager();
      NOOP_TOKEN = Object.freeze({ dispose: () => {
      } });
      ContextAPI = class ContextAPI2 {
        /** Empty private constructor prevents end users from constructing a new instance of the API */
        constructor() {
          this._attachUnsupportedWarned = false;
        }
        /** Get the singleton instance of the Context API */
        static getInstance() {
          if (!this._instance) this._instance = new ContextAPI2();
          return this._instance;
        }
        /**
        * Set the current context manager.
        *
        * @returns true if the context manager was successfully registered, else false
        */
        setGlobalContextManager(contextManager) {
          return registerGlobal(API_NAME2, contextManager, DiagAPI.instance());
        }
        /**
        * Get the currently active context
        */
        active() {
          return this._getContextManager().active();
        }
        /**
        * Execute a function with an active context
        *
        * @param context context to be active during function execution
        * @param fn function to execute in a context
        * @param thisArg optional receiver to be used for calling fn
        * @param args optional arguments forwarded to fn
        */
        with(context2, fn2, thisArg, ...args) {
          return this._getContextManager().with(context2, fn2, thisArg, ...args);
        }
        /**
        * Bind a context to a target function or event emitter
        *
        * @param context context to bind to the event emitter or function. Defaults to the currently active context
        * @param target function or event emitter to bind
        */
        bind(context2, target) {
          return this._getContextManager().bind(context2, target);
        }
        /**
        * Imperatively sets `context` as active, returning a {@link ContextManagementToken} whose
        * {@link ContextManagementToken.dispose} restores the previous context.
        *
        * This is a delicate, low-level API - prefer {@link with}/{@link bind}, which
        * restore context automatically. Use `attach` only to bridge callback
        * boundaries that `with` cannot wrap. Call `token.dispose()` when the
        * operation is done.
        *
        * **Caveat for async functions:** If called inside an async function before
        * the first `await`, the context change may leak into the caller's context
        * and remain active there. Prefer {@link with} for async code.
        *
        * Support is best-effort and varies by the active ContextManager (see
        * {@link ContextManager.attach}); if it does not implement `attach`, this logs
        * a warning and returns a no-op token.
        *
        * @param context The Context to attach
        * @returns A {@link ContextManagementToken} whose dispose() restores the previous Context
        * @since 1.10.0
        * @experimental This API is experimental and may change in minor releases without prior notice.
        */
        attach(context2) {
          const contextManager = this._getContextManager();
          if (contextManager.attach) return contextManager.attach(context2);
          if (!this._attachUnsupportedWarned) {
            this._attachUnsupportedWarned = true;
            DiagAPI.instance().warn("The current ContextManager does not implement attach(). The context will not be attached. Use a ContextManager that supports attach() (e.g. AsyncLocalStorageContextManager) or use with()/bind() instead.");
          }
          return NOOP_TOKEN;
        }
        _getContextManager() {
          return getGlobal(API_NAME2) || NOOP_CONTEXT_MANAGER;
        }
        /** Disable and remove the global context manager */
        disable() {
          this._getContextManager().disable();
          unregisterGlobal(API_NAME2, DiagAPI.instance());
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/context-utils.mjs
  function getSpan(context2) {
    return context2.getValue(SPAN_KEY) || void 0;
  }
  function getActiveSpan() {
    return getSpan(ContextAPI.getInstance().active());
  }
  function setSpan(context2, span) {
    return context2.setValue(SPAN_KEY, span);
  }
  function deleteSpan(context2) {
    return context2.deleteValue(SPAN_KEY);
  }
  function setSpanContext(context2, spanContext) {
    return setSpan(context2, new NonRecordingSpan(spanContext));
  }
  function getSpanContext(context2) {
    var _getSpan;
    return (_getSpan = getSpan(context2)) === null || _getSpan === void 0 ? void 0 : _getSpan.spanContext();
  }
  var SPAN_KEY;
  var init_context_utils = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/context-utils.mjs"() {
      init_context();
      init_context2();
      init_NonRecordingSpan();
      SPAN_KEY = createContextKey("OpenTelemetry Context Key SPAN");
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/NoopTracer.mjs
  function isSpanContext(spanContext) {
    return spanContext !== null && typeof spanContext === "object" && "spanId" in spanContext && typeof spanContext["spanId"] === "string" && "traceId" in spanContext && typeof spanContext["traceId"] === "string" && "traceFlags" in spanContext && typeof spanContext["traceFlags"] === "number";
  }
  var contextApi, NoopTracer;
  var init_NoopTracer = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/NoopTracer.mjs"() {
      init_context2();
      init_NonRecordingSpan();
      init_context_utils();
      init_spancontext_utils();
      contextApi = ContextAPI.getInstance();
      NoopTracer = class {
        startSpan(name, options, context2 = contextApi.active()) {
          if (Boolean(options === null || options === void 0 ? void 0 : options.root)) return new NonRecordingSpan();
          const parentFromContext = context2 && getSpanContext(context2);
          if (isSpanContext(parentFromContext) && isSpanContextValid(parentFromContext)) return new NonRecordingSpan(parentFromContext);
          else return new NonRecordingSpan();
        }
        startActiveSpan(name, arg2, arg3, arg4) {
          var _ctx;
          let opts;
          let ctx;
          let fn2;
          if (arguments.length < 2) return;
          else if (arguments.length === 2) fn2 = arg2;
          else if (arguments.length === 3) {
            opts = arg2;
            fn2 = arg3;
          } else {
            opts = arg2;
            ctx = arg3;
            fn2 = arg4;
          }
          const parentContext = (_ctx = ctx) !== null && _ctx !== void 0 ? _ctx : contextApi.active();
          const span = this.startSpan(name, opts, parentContext);
          const contextWithSpanSet = setSpan(parentContext, span);
          return contextApi.with(contextWithSpanSet, fn2, void 0, span);
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/ProxyTracer.mjs
  var NOOP_TRACER, ProxyTracer;
  var init_ProxyTracer = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/ProxyTracer.mjs"() {
      init_NoopTracer();
      NOOP_TRACER = new NoopTracer();
      ProxyTracer = class {
        constructor(provider, name, version, options) {
          this._provider = provider;
          this.name = name;
          this.version = version;
          this.options = options;
        }
        startSpan(name, options, context2) {
          return this._getTracer().startSpan(name, options, context2);
        }
        startActiveSpan(_name, _options, _context, _fn) {
          const tracer = this._getTracer();
          return Reflect.apply(tracer.startActiveSpan, tracer, arguments);
        }
        /**
        * Try to get a tracer from the proxy tracer provider.
        * If the proxy tracer provider has no delegate, return a noop tracer.
        */
        _getTracer() {
          if (this._delegate) return this._delegate;
          const tracer = this._provider.getDelegateTracer(this.name, this.version, this.options);
          if (!tracer) return NOOP_TRACER;
          this._delegate = tracer;
          return this._delegate;
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/span_kind.mjs
  var SpanKind;
  var init_span_kind = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/span_kind.mjs"() {
      SpanKind = /* @__PURE__ */ (function(SpanKind2) {
        SpanKind2[SpanKind2["INTERNAL"] = 0] = "INTERNAL";
        SpanKind2[SpanKind2["SERVER"] = 1] = "SERVER";
        SpanKind2[SpanKind2["CLIENT"] = 2] = "CLIENT";
        SpanKind2[SpanKind2["PRODUCER"] = 3] = "PRODUCER";
        SpanKind2[SpanKind2["CONSUMER"] = 4] = "CONSUMER";
        return SpanKind2;
      })({});
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/status.mjs
  var SpanStatusCode;
  var init_status = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/status.mjs"() {
      SpanStatusCode = /* @__PURE__ */ (function(SpanStatusCode2) {
        SpanStatusCode2[SpanStatusCode2["UNSET"] = 0] = "UNSET";
        SpanStatusCode2[SpanStatusCode2["OK"] = 1] = "OK";
        SpanStatusCode2[SpanStatusCode2["ERROR"] = 2] = "ERROR";
        return SpanStatusCode2;
      })({});
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/NoopTracerProvider.mjs
  var NoopTracerProvider;
  var init_NoopTracerProvider = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/NoopTracerProvider.mjs"() {
      init_NoopTracer();
      NoopTracerProvider = class {
        getTracer(_name, _version, _options) {
          return new NoopTracer();
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/ProxyTracerProvider.mjs
  var NOOP_TRACER_PROVIDER, ProxyTracerProvider;
  var init_ProxyTracerProvider = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/ProxyTracerProvider.mjs"() {
      init_ProxyTracer();
      init_NoopTracerProvider();
      NOOP_TRACER_PROVIDER = new NoopTracerProvider();
      ProxyTracerProvider = class {
        /**
        * Get a {@link ProxyTracer}
        */
        getTracer(name, version, options) {
          var _this$getDelegateTrac;
          return (_this$getDelegateTrac = this.getDelegateTracer(name, version, options)) !== null && _this$getDelegateTrac !== void 0 ? _this$getDelegateTrac : new ProxyTracer(this, name, version, options);
        }
        getDelegate() {
          var _this$_delegate;
          return (_this$_delegate = this._delegate) !== null && _this$_delegate !== void 0 ? _this$_delegate : NOOP_TRACER_PROVIDER;
        }
        /**
        * Set the delegate tracer provider
        */
        setDelegate(delegate) {
          this._delegate = delegate;
        }
        getDelegateTracer(name, version, options) {
          var _this$_delegate2;
          return (_this$_delegate2 = this._delegate) === null || _this$_delegate2 === void 0 ? void 0 : _this$_delegate2.getTracer(name, version, options);
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/SamplingResult.mjs
  var SamplingDecision;
  var init_SamplingResult = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace/SamplingResult.mjs"() {
      SamplingDecision = /* @__PURE__ */ (function(SamplingDecision2) {
        SamplingDecision2[SamplingDecision2["NOT_RECORD"] = 0] = "NOT_RECORD";
        SamplingDecision2[SamplingDecision2["RECORD"] = 1] = "RECORD";
        SamplingDecision2[SamplingDecision2["RECORD_AND_SAMPLED"] = 2] = "RECORD_AND_SAMPLED";
        return SamplingDecision2;
      })({});
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/context-api.mjs
  var context;
  var init_context_api = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/context-api.mjs"() {
      init_context2();
      context = ContextAPI.getInstance();
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/diag-api.mjs
  var diag2;
  var init_diag_api = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/diag-api.mjs"() {
      init_diag();
      diag2 = DiagAPI.instance();
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/api/trace.mjs
  var API_NAME3, TraceAPI;
  var init_trace = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/api/trace.mjs"() {
      init_global_utils();
      init_diag();
      init_context_utils();
      init_spancontext_utils();
      init_ProxyTracerProvider();
      API_NAME3 = "trace";
      TraceAPI = class TraceAPI2 {
        /** Empty private constructor prevents end users from constructing a new instance of the API */
        constructor() {
          this._proxyTracerProvider = new ProxyTracerProvider();
          this.wrapSpanContext = wrapSpanContext;
          this.isSpanContextValid = isSpanContextValid;
          this.deleteSpan = deleteSpan;
          this.getSpan = getSpan;
          this.getActiveSpan = getActiveSpan;
          this.getSpanContext = getSpanContext;
          this.setSpan = setSpan;
          this.setSpanContext = setSpanContext;
        }
        /** Get the singleton instance of the Trace API */
        static getInstance() {
          if (!this._instance) this._instance = new TraceAPI2();
          return this._instance;
        }
        /**
        * Set the current global tracer.
        *
        * @returns true if the tracer provider was successfully registered, else false
        */
        setGlobalTracerProvider(provider) {
          const success = registerGlobal(API_NAME3, this._proxyTracerProvider, DiagAPI.instance());
          if (success) this._proxyTracerProvider.setDelegate(provider);
          return success;
        }
        /**
        * Returns the global tracer provider.
        */
        getTracerProvider() {
          return getGlobal(API_NAME3) || this._proxyTracerProvider;
        }
        /**
        * Returns a tracer from the global tracer provider.
        */
        getTracer(name, version) {
          return this.getTracerProvider().getTracer(name, version);
        }
        /** Remove the global tracer provider */
        disable() {
          unregisterGlobal(API_NAME3, DiagAPI.instance());
          this._proxyTracerProvider = new ProxyTracerProvider();
        }
      };
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace-api.mjs
  var trace;
  var init_trace_api = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/trace-api.mjs"() {
      init_trace();
      trace = TraceAPI.getInstance();
    }
  });

  // ../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/index.mjs
  var init_dist = __esm({
    "../../../.yarn/cache/@opentelemetry-api-npm-1.10.0-7fbec5d3dd-c666f89d88.zip/node_modules/@opentelemetry/api/dist/index.mjs"() {
      init_utils();
      init_context();
      init_NoopMeter();
      init_trace_flags();
      init_invalid_span_constants();
      init_spancontext_utils();
      init_span_kind();
      init_status();
      init_SamplingResult();
      init_context_api();
      init_diag_api();
      init_trace_api();
    }
  });

  // ../../../.yarn/cache/object-hash-npm-3.0.0-d941e0cabe-a068445371.zip/node_modules/object-hash/index.js
  var require_object_hash = __commonJS({
    "../../../.yarn/cache/object-hash-npm-3.0.0-d941e0cabe-a068445371.zip/node_modules/object-hash/index.js"(exports, module) {
      "use strict";
      var crypto = __require("crypto");
      exports = module.exports = objectHash2;
      function objectHash2(object, options) {
        options = applyDefaults(object, options);
        return hash(object, options);
      }
      exports.sha1 = function(object) {
        return objectHash2(object);
      };
      exports.keys = function(object) {
        return objectHash2(object, { excludeValues: true, algorithm: "sha1", encoding: "hex" });
      };
      exports.MD5 = function(object) {
        return objectHash2(object, { algorithm: "md5", encoding: "hex" });
      };
      exports.keysMD5 = function(object) {
        return objectHash2(object, { algorithm: "md5", encoding: "hex", excludeValues: true });
      };
      var hashes = crypto.getHashes ? crypto.getHashes().slice() : ["sha1", "md5"];
      hashes.push("passthrough");
      var encodings = ["buffer", "hex", "binary", "base64"];
      function applyDefaults(object, sourceOptions) {
        sourceOptions = sourceOptions || {};
        var options = {};
        options.algorithm = sourceOptions.algorithm || "sha1";
        options.encoding = sourceOptions.encoding || "hex";
        options.excludeValues = sourceOptions.excludeValues ? true : false;
        options.algorithm = options.algorithm.toLowerCase();
        options.encoding = options.encoding.toLowerCase();
        options.ignoreUnknown = sourceOptions.ignoreUnknown !== true ? false : true;
        options.respectType = sourceOptions.respectType === false ? false : true;
        options.respectFunctionNames = sourceOptions.respectFunctionNames === false ? false : true;
        options.respectFunctionProperties = sourceOptions.respectFunctionProperties === false ? false : true;
        options.unorderedArrays = sourceOptions.unorderedArrays !== true ? false : true;
        options.unorderedSets = sourceOptions.unorderedSets === false ? false : true;
        options.unorderedObjects = sourceOptions.unorderedObjects === false ? false : true;
        options.replacer = sourceOptions.replacer || void 0;
        options.excludeKeys = sourceOptions.excludeKeys || void 0;
        if (typeof object === "undefined") {
          throw new Error("Object argument required.");
        }
        for (var i = 0; i < hashes.length; ++i) {
          if (hashes[i].toLowerCase() === options.algorithm.toLowerCase()) {
            options.algorithm = hashes[i];
          }
        }
        if (hashes.indexOf(options.algorithm) === -1) {
          throw new Error('Algorithm "' + options.algorithm + '"  not supported. supported values: ' + hashes.join(", "));
        }
        if (encodings.indexOf(options.encoding) === -1 && options.algorithm !== "passthrough") {
          throw new Error('Encoding "' + options.encoding + '"  not supported. supported values: ' + encodings.join(", "));
        }
        return options;
      }
      function isNativeFunction(f2) {
        if (typeof f2 !== "function") {
          return false;
        }
        var exp = /^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i;
        return exp.exec(Function.prototype.toString.call(f2)) != null;
      }
      function hash(object, options) {
        var hashingStream;
        if (options.algorithm !== "passthrough") {
          hashingStream = crypto.createHash(options.algorithm);
        } else {
          hashingStream = new PassThrough();
        }
        if (typeof hashingStream.write === "undefined") {
          hashingStream.write = hashingStream.update;
          hashingStream.end = hashingStream.update;
        }
        var hasher = typeHasher(options, hashingStream);
        hasher.dispatch(object);
        if (!hashingStream.update) {
          hashingStream.end("");
        }
        if (hashingStream.digest) {
          return hashingStream.digest(options.encoding === "buffer" ? void 0 : options.encoding);
        }
        var buf = hashingStream.read();
        if (options.encoding === "buffer") {
          return buf;
        }
        return buf.toString(options.encoding);
      }
      exports.writeToStream = function(object, options, stream) {
        if (typeof stream === "undefined") {
          stream = options;
          options = {};
        }
        options = applyDefaults(object, options);
        return typeHasher(options, stream).dispatch(object);
      };
      function typeHasher(options, writeTo, context2) {
        context2 = context2 || [];
        var write = function(str) {
          if (writeTo.update) {
            return writeTo.update(str, "utf8");
          } else {
            return writeTo.write(str, "utf8");
          }
        };
        return {
          dispatch: function(value) {
            if (options.replacer) {
              value = options.replacer(value);
            }
            var type = typeof value;
            if (value === null) {
              type = "null";
            }
            return this["_" + type](value);
          },
          _object: function(object) {
            var pattern = /\[object (.*)\]/i;
            var objString = Object.prototype.toString.call(object);
            var objType = pattern.exec(objString);
            if (!objType) {
              objType = "unknown:[" + objString + "]";
            } else {
              objType = objType[1];
            }
            objType = objType.toLowerCase();
            var objectNumber = null;
            if ((objectNumber = context2.indexOf(object)) >= 0) {
              return this.dispatch("[CIRCULAR:" + objectNumber + "]");
            } else {
              context2.push(object);
            }
            if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
              write("buffer:");
              return write(object);
            }
            if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
              if (this["_" + objType]) {
                this["_" + objType](object);
              } else if (options.ignoreUnknown) {
                return write("[" + objType + "]");
              } else {
                throw new Error('Unknown object type "' + objType + '"');
              }
            } else {
              var keys = Object.keys(object);
              if (options.unorderedObjects) {
                keys = keys.sort();
              }
              if (options.respectType !== false && !isNativeFunction(object)) {
                keys.splice(0, 0, "prototype", "__proto__", "constructor");
              }
              if (options.excludeKeys) {
                keys = keys.filter(function(key) {
                  return !options.excludeKeys(key);
                });
              }
              write("object:" + keys.length + ":");
              var self2 = this;
              return keys.forEach(function(key) {
                self2.dispatch(key);
                write(":");
                if (!options.excludeValues) {
                  self2.dispatch(object[key]);
                }
                write(",");
              });
            }
          },
          _array: function(arr, unordered) {
            unordered = typeof unordered !== "undefined" ? unordered : options.unorderedArrays !== false;
            var self2 = this;
            write("array:" + arr.length + ":");
            if (!unordered || arr.length <= 1) {
              return arr.forEach(function(entry) {
                return self2.dispatch(entry);
              });
            }
            var contextAdditions = [];
            var entries = arr.map(function(entry) {
              var strm = new PassThrough();
              var localContext = context2.slice();
              var hasher = typeHasher(options, strm, localContext);
              hasher.dispatch(entry);
              contextAdditions = contextAdditions.concat(localContext.slice(context2.length));
              return strm.read().toString();
            });
            context2 = context2.concat(contextAdditions);
            entries.sort();
            return this._array(entries, false);
          },
          _date: function(date) {
            return write("date:" + date.toJSON());
          },
          _symbol: function(sym) {
            return write("symbol:" + sym.toString());
          },
          _error: function(err) {
            return write("error:" + err.toString());
          },
          _boolean: function(bool) {
            return write("bool:" + bool.toString());
          },
          _string: function(string) {
            write("string:" + string.length + ":");
            write(string.toString());
          },
          _function: function(fn2) {
            write("fn:");
            if (isNativeFunction(fn2)) {
              this.dispatch("[native]");
            } else {
              this.dispatch(fn2.toString());
            }
            if (options.respectFunctionNames !== false) {
              this.dispatch("function-name:" + String(fn2.name));
            }
            if (options.respectFunctionProperties) {
              this._object(fn2);
            }
          },
          _number: function(number) {
            return write("number:" + number.toString());
          },
          _xml: function(xml) {
            return write("xml:" + xml.toString());
          },
          _null: function() {
            return write("Null");
          },
          _undefined: function() {
            return write("Undefined");
          },
          _regexp: function(regex2) {
            return write("regex:" + regex2.toString());
          },
          _uint8array: function(arr) {
            write("uint8array:");
            return this.dispatch(Array.prototype.slice.call(arr));
          },
          _uint8clampedarray: function(arr) {
            write("uint8clampedarray:");
            return this.dispatch(Array.prototype.slice.call(arr));
          },
          _int8array: function(arr) {
            write("int8array:");
            return this.dispatch(Array.prototype.slice.call(arr));
          },
          _uint16array: function(arr) {
            write("uint16array:");
            return this.dispatch(Array.prototype.slice.call(arr));
          },
          _int16array: function(arr) {
            write("int16array:");
            return this.dispatch(Array.prototype.slice.call(arr));
          },
          _uint32array: function(arr) {
            write("uint32array:");
            return this.dispatch(Array.prototype.slice.call(arr));
          },
          _int32array: function(arr) {
            write("int32array:");
            return this.dispatch(Array.prototype.slice.call(arr));
          },
          _float32array: function(arr) {
            write("float32array:");
            return this.dispatch(Array.prototype.slice.call(arr));
          },
          _float64array: function(arr) {
            write("float64array:");
            return this.dispatch(Array.prototype.slice.call(arr));
          },
          _arraybuffer: function(arr) {
            write("arraybuffer:");
            return this.dispatch(new Uint8Array(arr));
          },
          _url: function(url) {
            return write("url:" + url.toString(), "utf8");
          },
          _map: function(map) {
            write("map:");
            var arr = Array.from(map);
            return this._array(arr, options.unorderedSets !== false);
          },
          _set: function(set) {
            write("set:");
            var arr = Array.from(set);
            return this._array(arr, options.unorderedSets !== false);
          },
          _file: function(file) {
            write("file:");
            return this.dispatch([file.name, file.size, file.type, file.lastModfied]);
          },
          _blob: function() {
            if (options.ignoreUnknown) {
              return write("[blob]");
            }
            throw Error('Hashing Blob objects is currently not supported\n(see https://github.com/puleos/object-hash/issues/26)\nUse "options.replacer" or "options.ignoreUnknown"\n');
          },
          _domwindow: function() {
            return write("domwindow");
          },
          _bigint: function(number) {
            return write("bigint:" + number.toString());
          },
          /* Node.js standard native objects */
          _process: function() {
            return write("process");
          },
          _timer: function() {
            return write("timer");
          },
          _pipe: function() {
            return write("pipe");
          },
          _tcp: function() {
            return write("tcp");
          },
          _udp: function() {
            return write("udp");
          },
          _tty: function() {
            return write("tty");
          },
          _statwatcher: function() {
            return write("statwatcher");
          },
          _securecontext: function() {
            return write("securecontext");
          },
          _connection: function() {
            return write("connection");
          },
          _zlib: function() {
            return write("zlib");
          },
          _context: function() {
            return write("context");
          },
          _nodescript: function() {
            return write("nodescript");
          },
          _httpparser: function() {
            return write("httpparser");
          },
          _dataview: function() {
            return write("dataview");
          },
          _signal: function() {
            return write("signal");
          },
          _fsevent: function() {
            return write("fsevent");
          },
          _tlswrap: function() {
            return write("tlswrap");
          }
        };
      }
      function PassThrough() {
        return {
          buf: "",
          write: function(b) {
            this.buf += b;
          },
          end: function(b) {
            this.buf += b;
          },
          read: function() {
            return this.buf;
          }
        };
      }
    }
  });

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default
  });

  // ../plugin-build/src/commands/build/index.ts
  var import_cli = __require("@yarnpkg/cli");
  var import_core16 = __require("@yarnpkg/core");
  var import_clipanion = __require("clipanion");
  var import_path3 = __toESM(__require("path"), 1);
  var import_micromatch3 = __toESM(require_micromatch(), 1);
  var import_os3 = __require("os");

  // ../shared/src/config.ts
  var import_fslib = __require("@yarnpkg/fslib");
  var t = __toESM(__require("typanion"), 1);

  // ../../../.yarn/cache/js-yaml-npm-5.6.0-54be4d42c9-ce17a1209c.zip/node_modules/js-yaml/dist/js-yaml.mjs
  var NOT_RESOLVED = /* @__PURE__ */ Symbol("NOT_RESOLVED");
  function defineScalarTag(tagName, options) {
    return {
      tagName,
      nodeKind: "scalar",
      implicit: options.implicit ?? false,
      matchByTagPrefix: options.matchByTagPrefix ?? false,
      implicitFirstChars: options.implicitFirstChars ?? null,
      resolve: options.resolve,
      checkPattern: options.checkPattern ?? ((source) => options.resolve(source, false, tagName) !== NOT_RESOLVED),
      identify: options.identify,
      represent: options.represent ?? ((data) => String(data)),
      representTagName: options.representTagName ?? (() => tagName)
    };
  }
  function defineSequenceTag(tagName, options) {
    const carrierIsResult = options.finalize === void 0;
    return {
      tagName,
      nodeKind: "sequence",
      implicit: false,
      matchByTagPrefix: options.matchByTagPrefix ?? false,
      create: options.create,
      addItem: options.addItem,
      finalize: options.finalize ?? ((carrier) => carrier),
      carrierIsResult,
      identify: options.identify,
      represent: options.represent ?? ((data) => data),
      representTagName: options.representTagName ?? (() => tagName)
    };
  }
  function defineMappingTag(tagName, options) {
    const carrierIsResult = options.finalize === void 0;
    return {
      tagName,
      nodeKind: "mapping",
      implicit: false,
      matchByTagPrefix: options.matchByTagPrefix ?? false,
      create: options.create,
      addPair: options.addPair,
      has: options.has,
      keys: options.keys,
      get: options.get,
      finalize: options.finalize ?? ((carrier) => carrier),
      carrierIsResult,
      identify: options.identify,
      represent: options.represent ?? ((data) => data),
      representTagName: options.representTagName ?? (() => tagName)
    };
  }
  var strTag = defineScalarTag("tag:yaml.org,2002:str", {
    resolve: (source) => source,
    identify: (data) => typeof data === "string"
  });
  var NULL_VALUES$1 = [
    "",
    "~",
    "null",
    "Null",
    "NULL"
  ];
  var nullCoreTag = defineScalarTag("tag:yaml.org,2002:null", {
    implicit: true,
    implicitFirstChars: [
      "",
      "~",
      "n",
      "N"
    ],
    resolve: (source) => {
      if (NULL_VALUES$1.indexOf(source) !== -1) return null;
      return NOT_RESOLVED;
    },
    identify: (object) => object === null,
    represent: () => "null"
  });
  var nullJsonTag = defineScalarTag("tag:yaml.org,2002:null", {
    implicit: true,
    implicitFirstChars: ["n"],
    resolve: (source, isExplicit) => {
      if (source === "null" || isExplicit && source === "") return null;
      return NOT_RESOLVED;
    },
    identify: (object) => object === null,
    represent: () => "null"
  });
  var NULL_VALUES = [
    "",
    "~",
    "null",
    "Null",
    "NULL"
  ];
  var nullYaml11Tag = defineScalarTag("tag:yaml.org,2002:null", {
    implicit: true,
    implicitFirstChars: [
      "",
      "~",
      "n",
      "N"
    ],
    resolve: (source) => {
      if (NULL_VALUES.indexOf(source) !== -1) return null;
      return NOT_RESOLVED;
    },
    identify: (object) => object === null,
    represent: () => "null"
  });
  var TRUE_VALUES$2 = [
    "true",
    "True",
    "TRUE"
  ];
  var FALSE_VALUES$2 = [
    "false",
    "False",
    "FALSE"
  ];
  var boolCoreTag = defineScalarTag("tag:yaml.org,2002:bool", {
    implicit: true,
    implicitFirstChars: [
      "t",
      "T",
      "f",
      "F"
    ],
    resolve: (source) => {
      if (TRUE_VALUES$2.indexOf(source) !== -1) return true;
      if (FALSE_VALUES$2.indexOf(source) !== -1) return false;
      return NOT_RESOLVED;
    },
    identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
    represent: (object) => object ? "true" : "false"
  });
  var TRUE_VALUES$1 = ["true"];
  var FALSE_VALUES$1 = ["false"];
  var boolJsonTag = defineScalarTag("tag:yaml.org,2002:bool", {
    implicit: true,
    implicitFirstChars: ["t", "f"],
    resolve: (source) => {
      if (TRUE_VALUES$1.indexOf(source) !== -1) return true;
      if (FALSE_VALUES$1.indexOf(source) !== -1) return false;
      return NOT_RESOLVED;
    },
    identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
    represent: (object) => object ? "true" : "false"
  });
  var TRUE_VALUES = [
    "true",
    "True",
    "TRUE",
    "y",
    "Y",
    "yes",
    "Yes",
    "YES",
    "on",
    "On",
    "ON"
  ];
  var FALSE_VALUES = [
    "false",
    "False",
    "FALSE",
    "n",
    "N",
    "no",
    "No",
    "NO",
    "off",
    "Off",
    "OFF"
  ];
  var boolYaml11Tag = defineScalarTag("tag:yaml.org,2002:bool", {
    implicit: true,
    implicitFirstChars: [
      "y",
      "Y",
      "n",
      "N",
      "t",
      "T",
      "f",
      "F",
      "o",
      "O"
    ],
    resolve: (source) => {
      if (TRUE_VALUES.indexOf(source) !== -1) return true;
      if (FALSE_VALUES.indexOf(source) !== -1) return false;
      return NOT_RESOLVED;
    },
    identify: (object) => Object.prototype.toString.call(object) === "[object Boolean]",
    represent: (object) => object ? "true" : "false"
  });
  var YAML_INTEGER_IMPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
  var YAML_INTEGER_EXPLICIT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
  function parseYamlInteger$2(source) {
    let value = source;
    let sign = 1;
    if (value[0] === "-" || value[0] === "+") {
      if (value[0] === "-") sign = -1;
      value = value.slice(1);
    }
    if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
    if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
    if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
    return sign * parseInt(value, 10);
  }
  function checkYamlInteger$2(source) {
    return YAML_INTEGER_IMPLICIT_PATTERN$1.test(source);
  }
  function resolveYamlInteger$2(source, isExplicit) {
    if (isExplicit) {
      if (!YAML_INTEGER_EXPLICIT_PATTERN$1.test(source)) return NOT_RESOLVED;
    } else if (!checkYamlInteger$2(source)) return NOT_RESOLVED;
    const result = parseYamlInteger$2(source);
    return Number.isFinite(result) ? result : NOT_RESOLVED;
  }
  var intCoreTag = defineScalarTag("tag:yaml.org,2002:int", {
    implicit: true,
    implicitFirstChars: [
      "-",
      "+",
      ..."0123456789"
    ],
    resolve: resolveYamlInteger$2,
    checkPattern: checkYamlInteger$2,
    identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
    represent: (object) => object.toString(10)
  });
  var YAML_INTEGER_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)$");
  var YAML_INTEGER_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
  function parseYamlInteger$1(source) {
    let value = source;
    let sign = 1;
    if (value[0] === "-" || value[0] === "+") {
      if (value[0] === "-") sign = -1;
      value = value.slice(1);
    }
    if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
    if (value.startsWith("0o")) return sign * parseInt(value.slice(2), 8);
    if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
    return sign * parseInt(value, 10);
  }
  function checkYamlInteger$1(source) {
    return YAML_INTEGER_IMPLICIT_PATTERN.test(source);
  }
  function resolveYamlInteger$1(source, isExplicit) {
    if (isExplicit) {
      if (!YAML_INTEGER_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
    } else if (!checkYamlInteger$1(source)) return NOT_RESOLVED;
    const result = parseYamlInteger$1(source);
    return Number.isFinite(result) ? result : NOT_RESOLVED;
  }
  var intJsonTag = defineScalarTag("tag:yaml.org,2002:int", {
    implicit: true,
    implicitFirstChars: ["-", ..."0123456789"],
    resolve: resolveYamlInteger$1,
    checkPattern: checkYamlInteger$1,
    identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
    represent: (object) => object.toString(10)
  });
  var YAML_INTEGER_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
  function parseYamlInteger(source) {
    let value = source.replace(/_/g, "");
    let sign = 1;
    if (value[0] === "-" || value[0] === "+") {
      if (value[0] === "-") sign = -1;
      value = value.slice(1);
    }
    if (value.startsWith("0b")) return sign * parseInt(value.slice(2), 2);
    if (value.startsWith("0x")) return sign * parseInt(value.slice(2), 16);
    if (value.includes(":")) {
      let result = 0;
      for (const part of value.split(":")) result = result * 60 + Number(part);
      return sign * result;
    }
    if (value !== "0" && value[0] === "0") return sign * parseInt(value, 8);
    return sign * parseInt(value, 10);
  }
  function checkYamlInteger(source) {
    return YAML_INTEGER_PATTERN.test(source);
  }
  function resolveYamlInteger(source) {
    if (!checkYamlInteger(source)) return NOT_RESOLVED;
    const result = parseYamlInteger(source);
    return Number.isFinite(result) ? result : NOT_RESOLVED;
  }
  var intYaml11Tag = defineScalarTag("tag:yaml.org,2002:int", {
    implicit: true,
    implicitFirstChars: [
      "-",
      "+",
      ..."0123456789"
    ],
    resolve: resolveYamlInteger,
    checkPattern: checkYamlInteger,
    identify: (object) => Number.isInteger(object) && !Object.is(object, -0) && object.toString(10).indexOf("e") < 0,
    represent: (object) => object.toString(10)
  });
  var YAML_FLOAT_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
  var YAML_FLOAT_SPECIAL_PATTERN$1 = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
  function checkYamlFloat$2(source) {
    return YAML_FLOAT_PATTERN$1.test(source);
  }
  function resolveYamlFloat$2(source) {
    if (!checkYamlFloat$2(source)) return NOT_RESOLVED;
    let value = source.toLowerCase();
    const sign = value[0] === "-" ? -1 : 1;
    if ("+-".includes(value[0])) value = value.slice(1);
    if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    if (value === ".nan") return NaN;
    const result = sign * parseFloat(value);
    if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN$1.test(source)) return result;
    return NOT_RESOLVED;
  }
  function representYamlFloat$2(object) {
    if (isNaN(object)) return ".nan";
    if (object === Number.POSITIVE_INFINITY) return ".inf";
    if (object === Number.NEGATIVE_INFINITY) return "-.inf";
    if (Object.is(object, -0)) return "-0.0";
    const result = object.toString(10);
    return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
  }
  var floatCoreTag = defineScalarTag("tag:yaml.org,2002:float", {
    implicit: true,
    implicitFirstChars: [
      "-",
      "+",
      ".",
      ..."0123456789"
    ],
    resolve: resolveYamlFloat$2,
    checkPattern: checkYamlFloat$2,
    identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
    represent: representYamlFloat$2
  });
  var YAML_FLOAT_IMPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$");
  var YAML_FLOAT_EXPLICIT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
  function checkYamlFloat$1(source) {
    return YAML_FLOAT_IMPLICIT_PATTERN.test(source);
  }
  function resolveYamlFloat$1(source, isExplicit) {
    if (isExplicit) {
      if (!YAML_FLOAT_EXPLICIT_PATTERN.test(source)) return NOT_RESOLVED;
      let value = source.toLowerCase();
      const sign = value[0] === "-" ? -1 : 1;
      if ("+-".includes(value[0])) value = value.slice(1);
      if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
      if (value === ".nan") return NaN;
      const result2 = sign * parseFloat(value);
      return Number.isFinite(result2) ? result2 : NOT_RESOLVED;
    }
    if (!checkYamlFloat$1(source)) return NOT_RESOLVED;
    const result = Number(source);
    if (Number.isFinite(result)) return result;
    return NOT_RESOLVED;
  }
  function representYamlFloat$1(object) {
    if (isNaN(object)) return ".nan";
    if (object === Number.POSITIVE_INFINITY) return ".inf";
    if (object === Number.NEGATIVE_INFINITY) return "-.inf";
    if (Object.is(object, -0)) return "-0.0";
    const result = object.toString(10);
    return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
  }
  var floatJsonTag = defineScalarTag("tag:yaml.org,2002:float", {
    implicit: true,
    implicitFirstChars: ["-", ..."0123456789"],
    resolve: resolveYamlFloat$1,
    checkPattern: checkYamlFloat$1,
    identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
    represent: representYamlFloat$1
  });
  var YAML_FLOAT_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
  var YAML_FLOAT_SPECIAL_PATTERN = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
  function checkYamlFloat(source) {
    return YAML_FLOAT_PATTERN.test(source);
  }
  function resolveYamlFloat(source) {
    if (!checkYamlFloat(source)) return NOT_RESOLVED;
    let value = source.toLowerCase().replace(/_/g, "");
    const sign = value[0] === "-" ? -1 : 1;
    if ("+-".includes(value[0])) value = value.slice(1);
    if (value === ".inf") return sign === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    if (value === ".nan") return NaN;
    let result = 0;
    if (value.includes(":")) {
      for (const part of value.split(":")) result = result * 60 + Number(part);
      result *= sign;
    } else result = sign * parseFloat(value);
    if (Number.isFinite(result) || YAML_FLOAT_SPECIAL_PATTERN.test(source)) return result;
    return NOT_RESOLVED;
  }
  function representYamlFloat(object) {
    if (isNaN(object)) return ".nan";
    if (object === Number.POSITIVE_INFINITY) return ".inf";
    if (object === Number.NEGATIVE_INFINITY) return "-.inf";
    if (Object.is(object, -0)) return "-0.0";
    const result = object.toString(10);
    return /^[-+]?[0-9]+e/.test(result) ? result.replace("e", ".e") : result;
  }
  var floatYaml11Tag = defineScalarTag("tag:yaml.org,2002:float", {
    implicit: true,
    implicitFirstChars: [
      "-",
      "+",
      ".",
      ..."0123456789"
    ],
    resolve: resolveYamlFloat,
    checkPattern: checkYamlFloat,
    identify: (object) => typeof object === "number" && (!Number.isInteger(object) || Object.is(object, -0) || object.toString(10).indexOf("e") >= 0),
    represent: representYamlFloat
  });
  var mergeTag = defineScalarTag("tag:yaml.org,2002:merge", {
    implicit: true,
    implicitFirstChars: ["<"],
    resolve: (source, isExplicit) => {
      if (source === "<<" || isExplicit && source === "") return "<<";
      return NOT_RESOLVED;
    },
    identify: () => false
  });
  var BASE64_PATTERN = /^[A-Za-z0-9+/]*={0,2}$/;
  function resolveYamlBinary(source) {
    const input = source.replace(/\s/g, "");
    if (input.length % 4 !== 0 || !BASE64_PATTERN.test(input)) return NOT_RESOLVED;
    const binary = atob(input);
    const result = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index++) result[index] = binary.charCodeAt(index);
    return result;
  }
  function representYamlBinary(object) {
    let binary = "";
    for (let index = 0; index < object.length; index++) binary += String.fromCharCode(object[index]);
    return btoa(binary);
  }
  var binaryTag = defineScalarTag("tag:yaml.org,2002:binary", {
    resolve: resolveYamlBinary,
    identify: (object) => Object.prototype.toString.call(object) === "[object Uint8Array]",
    represent: representYamlBinary
  });
  var YAML_DATE_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$");
  var YAML_TIMESTAMP_REGEXP = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
  function makeUtcDate(year, month, day, hour = 0, minute = 0, second = 0, fraction = 0) {
    const date = new Date(Date.UTC(year, month, day, hour, minute, second, fraction));
    date.setUTCFullYear(year, month, day);
    return date;
  }
  function checkYamlTimestamp(source) {
    return YAML_DATE_REGEXP.test(source) || YAML_TIMESTAMP_REGEXP.test(source);
  }
  function resolveYamlTimestamp(source) {
    let match = YAML_DATE_REGEXP.exec(source);
    if (match === null) match = YAML_TIMESTAMP_REGEXP.exec(source);
    if (match === null) return NOT_RESOLVED;
    const year = +match[1];
    const month = +match[2] - 1;
    const day = +match[3];
    if (!match[4]) {
      const date2 = makeUtcDate(year, month, day);
      if (date2.getUTCFullYear() !== year || date2.getUTCMonth() !== month || date2.getUTCDate() !== day) return NOT_RESOLVED;
      return date2;
    }
    const hour = +match[4];
    const minute = +match[5];
    const second = +match[6];
    let fraction = 0;
    if (hour > 23 || minute > 59 || second > 59) return NOT_RESOLVED;
    if (match[7]) {
      let value = match[7].slice(0, 3);
      while (value.length < 3) value += "0";
      fraction = +value;
    }
    const date = makeUtcDate(year, month, day, hour, minute, second, fraction);
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return NOT_RESOLVED;
    if (match[9]) {
      const offsetHour = +match[10];
      const offsetMinute = +(match[11] || 0);
      if (offsetHour > 23 || offsetMinute > 59) return NOT_RESOLVED;
      const offset = (offsetHour * 60 + offsetMinute) * 6e4;
      date.setTime(date.getTime() - (match[9] === "-" ? -offset : offset));
    }
    return date;
  }
  var timestampTag = defineScalarTag("tag:yaml.org,2002:timestamp", {
    implicit: true,
    implicitFirstChars: [..."0123456789"],
    resolve: resolveYamlTimestamp,
    checkPattern: checkYamlTimestamp,
    identify: (object) => object instanceof Date,
    represent: (object) => object.toISOString()
  });
  var seqTag = defineSequenceTag("tag:yaml.org,2002:seq", {
    create: () => [],
    addItem: (container, item) => {
      container.push(item);
    },
    identify: Array.isArray
  });
  function isPlainObject(data) {
    if (data === null || typeof data !== "object" || Array.isArray(data)) return false;
    const prototype = Object.getPrototypeOf(data);
    return prototype === null || prototype === Object.prototype;
  }
  function pick(object, keys) {
    const result = {};
    for (const key of keys) if (object[key] !== void 0) result[key] = object[key];
    return result;
  }
  var omapTag = defineSequenceTag("tag:yaml.org,2002:omap", {
    create: () => ({
      list: [],
      seen: /* @__PURE__ */ new Set()
    }),
    addItem: (carrier, item) => {
      let key;
      if (item instanceof Map) {
        if (item.size !== 1) return "cannot resolve an ordered map item";
        key = item.keys().next().value;
      } else if (isPlainObject(item)) {
        const itemKeys = Object.keys(item);
        if (itemKeys.length !== 1) return "cannot resolve an ordered map item";
        key = itemKeys[0];
      } else return "cannot resolve an ordered map item";
      if (carrier.seen.has(key)) return "duplicate key in ordered map";
      carrier.seen.add(key);
      carrier.list.push(item);
      return "";
    },
    finalize: (carrier) => carrier.list,
    identify: () => false
  });
  var pairsTag = defineSequenceTag("tag:yaml.org,2002:pairs", {
    create: () => [],
    addItem: (container, item) => {
      if (item instanceof Map) {
        if (item.size !== 1) return "cannot resolve a pairs item";
        container.push(item.entries().next().value);
        return "";
      }
      if (Object.prototype.toString.call(item) !== "[object Object]") return "cannot resolve a pairs item";
      const object = item;
      const keys = Object.keys(object);
      if (keys.length !== 1) return "cannot resolve a pairs item";
      container.push([keys[0], object[keys[0]]]);
      return "";
    },
    identify: () => false
  });
  var mapTag = defineMappingTag("tag:yaml.org,2002:map", {
    create: () => ({}),
    identify: isPlainObject,
    represent: (o) => {
      const map = /* @__PURE__ */ new Map();
      for (const key of Object.keys(o)) map.set(key, o[key]);
      return map;
    },
    addPair: (container, key, value) => {
      if (key !== null && typeof key === "object") return "object-based map does not support complex keys";
      const normalizedKey = String(key);
      if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
        value,
        enumerable: true,
        configurable: true,
        writable: true
      });
      else container[normalizedKey] = value;
      return "";
    },
    has: (container, key) => {
      if (key !== null && typeof key === "object") return false;
      return Object.prototype.hasOwnProperty.call(container, String(key));
    },
    keys: (container) => Object.keys(container),
    get: (container, key) => {
      const normalizedKey = String(key);
      if (!Object.prototype.hasOwnProperty.call(container, normalizedKey)) return null;
      return container[normalizedKey];
    }
  });
  var setTag = defineMappingTag("tag:yaml.org,2002:set", {
    create: () => /* @__PURE__ */ new Set(),
    identify: (data) => data instanceof Set,
    represent: (data) => {
      const map = /* @__PURE__ */ new Map();
      for (const key of data) map.set(key, null);
      return map;
    },
    addPair: (container, key, value) => {
      if (value !== null) return "cannot resolve a set item";
      container.add(key);
      return "";
    },
    has: (container, key) => container.has(key),
    keys: (container) => container.keys(),
    get: () => null
  });
  function createTagDefinitionMap() {
    return {
      scalar: /* @__PURE__ */ Object.create(null),
      sequence: /* @__PURE__ */ Object.create(null),
      mapping: /* @__PURE__ */ Object.create(null)
    };
  }
  function createTagDefinitionListMap() {
    return {
      scalar: [],
      sequence: [],
      mapping: []
    };
  }
  function compileTags(tags) {
    const result = [];
    for (const tag of tags) {
      let index = result.length;
      for (let previousIndex = 0; previousIndex < result.length; previousIndex++) {
        const previous = result[previousIndex];
        if (previous.nodeKind === tag.nodeKind && previous.tagName === tag.tagName && previous.matchByTagPrefix === tag.matchByTagPrefix) {
          index = previousIndex;
          break;
        }
      }
      result[index] = tag;
    }
    return result;
  }
  var Schema = class Schema2 {
    tags;
    /** @internal */
    implicitScalarTags;
    /**
    * Dispatch implicit scalar resolvers by `source.charAt(0)`. Each bucket holds
    * the resolvers that may match that key, in schema order; a key absent from
    * the map uses
    * {@link Schema.implicitScalarAnyFirstChar}
    * (resolvers that declared no first-char constraint, so they apply to any
    * first character).
    */
    implicitScalarByFirstChar;
    implicitScalarAnyFirstChar;
    /**
    * The default scalar tag (`!!str`), resolved once so the composer's fallback
    * for unresolved plain scalars avoids a keyed lookup per scalar.
    *
    * @internal
    */
    defaultScalarTag;
    /**
    * The default container tags (`!!seq` / `!!map`), used by the dumper: when a
    * value is identified by its default tag, the tag is implicit and not
    * printed. Undefined if the schema does not define them (then such values
    * can't be dumped).
    *
    * @internal
    */
    defaultSequenceTag;
    /** @internal */
    defaultMappingTag;
    exact;
    prefix;
    constructor(tags) {
      const compiledTags = compileTags(tags);
      const implicitScalarTags = [];
      const exact = createTagDefinitionMap();
      const prefix = createTagDefinitionListMap();
      for (const tag of compiledTags) {
        if (tag.nodeKind === "scalar" && tag.implicit) {
          if (tag.matchByTagPrefix) throw new Error("Implicit scalar tags cannot match by tag prefix");
          implicitScalarTags.push(tag);
        }
        switch (tag.nodeKind) {
          case "scalar":
            if (tag.matchByTagPrefix) prefix.scalar.push(tag);
            else exact.scalar[tag.tagName] = tag;
            break;
          case "sequence":
            if (tag.matchByTagPrefix) prefix.sequence.push(tag);
            else exact.sequence[tag.tagName] = tag;
            break;
          case "mapping":
            if (tag.matchByTagPrefix) prefix.mapping.push(tag);
            else exact.mapping[tag.tagName] = tag;
        }
      }
      const implicitScalarAnyFirstChar = implicitScalarTags.filter((tag) => tag.implicitFirstChars === null);
      const keys = /* @__PURE__ */ new Set();
      for (const tag of implicitScalarTags) if (tag.implicitFirstChars !== null) for (const key of tag.implicitFirstChars) keys.add(key);
      const implicitScalarByFirstChar = /* @__PURE__ */ new Map();
      for (const key of keys) implicitScalarByFirstChar.set(key, implicitScalarTags.filter((tag) => tag.implicitFirstChars === null || tag.implicitFirstChars.indexOf(key) !== -1));
      const defaultScalarTag = exact.scalar["tag:yaml.org,2002:str"];
      if (!defaultScalarTag) throw new Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
      this.tags = compiledTags;
      this.implicitScalarTags = implicitScalarTags;
      this.implicitScalarByFirstChar = implicitScalarByFirstChar;
      this.implicitScalarAnyFirstChar = implicitScalarAnyFirstChar;
      this.defaultScalarTag = defaultScalarTag;
      this.defaultSequenceTag = exact.sequence["tag:yaml.org,2002:seq"];
      this.defaultMappingTag = exact.mapping["tag:yaml.org,2002:map"];
      this.exact = exact;
      this.prefix = prefix;
    }
    /** @internal */
    lookupScalarTag(tagName) {
      const exactTag = this.exact.scalar[tagName];
      if (exactTag) return exactTag;
      for (const tag of this.prefix.scalar) if (tagName.startsWith(tag.tagName)) return tag;
    }
    /** @internal */
    lookupSequenceTag(tagName) {
      const exactTag = this.exact.sequence[tagName];
      if (exactTag) return exactTag;
      for (const tag of this.prefix.sequence) if (tagName.startsWith(tag.tagName)) return tag;
    }
    /** @internal */
    lookupMappingTag(tagName) {
      const exactTag = this.exact.mapping[tagName];
      if (exactTag) return exactTag;
      for (const tag of this.prefix.mapping) if (tagName.startsWith(tag.tagName)) return tag;
    }
    /** @internal */
    resolveImplicitScalarTag(source) {
      const candidates = this.implicitScalarByFirstChar.get(source.charAt(0)) ?? this.implicitScalarAnyFirstChar;
      for (const tag2 of candidates) {
        const value = tag2.resolve(source, false, tag2.tagName);
        if (value !== NOT_RESOLVED) return {
          value,
          tag: tag2
        };
      }
      const tag = this.defaultScalarTag;
      return {
        value: tag.resolve(source, false, tag.tagName),
        tag
      };
    }
    /** @internal */
    checkImplicitScalarTag(source) {
      const candidates = this.implicitScalarByFirstChar.get(source.charAt(0)) ?? this.implicitScalarAnyFirstChar;
      for (const tag of candidates) if (tag.checkPattern(source)) return tag;
      return this.defaultScalarTag;
    }
    /**
    * Creates a new schema with the specified tags added. If a tag already
    * exists, it is replaced by the specified tag.
    *
    * @example
    *
    * ```javascript
    * import { CORE_SCHEMA, mergeTag, realMapTag } from 'js-yaml'
    *
    * const schema = CORE_SCHEMA.withTags(mergeTag, realMapTag)
    * ```
    */
    withTags(...tags) {
      let flatTags = [];
      for (const tag of tags) flatTags = flatTags.concat(tag);
      return new Schema2([...this.tags, ...flatTags]);
    }
  };
  var FAILSAFE_SCHEMA = new Schema([
    strTag,
    seqTag,
    mapTag
  ]);
  var JSON_SCHEMA = new Schema([
    ...FAILSAFE_SCHEMA.tags,
    nullJsonTag,
    boolJsonTag,
    intJsonTag,
    floatJsonTag
  ]);
  var CORE_SCHEMA = new Schema([
    ...FAILSAFE_SCHEMA.tags,
    nullCoreTag,
    boolCoreTag,
    intCoreTag,
    floatCoreTag
  ]);
  var YAML11_SCHEMA = new Schema([
    ...FAILSAFE_SCHEMA.tags,
    nullYaml11Tag,
    boolYaml11Tag,
    intYaml11Tag,
    floatYaml11Tag,
    timestampTag,
    mergeTag,
    binaryTag,
    omapTag,
    pairsTag,
    setTag
  ]);
  var DUMP_SCHEMA = YAML11_SCHEMA.withTags({
    ...intYaml11Tag,
    checkPattern: (source) => intYaml11Tag.checkPattern(source) || intCoreTag.checkPattern(source)
  }, {
    ...floatYaml11Tag,
    checkPattern: (source) => floatYaml11Tag.checkPattern(source) || floatCoreTag.checkPattern(source)
  });
  var realMapTag = defineMappingTag("tag:yaml.org,2002:map", {
    create: () => /* @__PURE__ */ new Map(),
    addPair: (container, key, value) => {
      container.set(key, value);
      return "";
    },
    has: (container, key) => container.has(key),
    keys: (container) => container.keys(),
    get: (container, key) => container.get(key),
    identify: (data) => data instanceof Map || isPlainObject(data),
    represent: (data) => {
      if (data instanceof Map) return data;
      const map = /* @__PURE__ */ new Map();
      const obj = data;
      for (const key of Object.keys(obj)) map.set(key, obj[key]);
      return map;
    }
  });
  var MAX_SEQ_KEY_ITEMS = 20;
  var MAX_SEQ_KEY_LENGTH = 256;
  function normalizeKey(key) {
    if (Array.isArray(key)) {
      let result = "";
      for (let index = 0; index < key.length; index++) {
        if (index === MAX_SEQ_KEY_ITEMS || result.length === MAX_SEQ_KEY_LENGTH) return result + "...";
        let item = key[index];
        if (Array.isArray(item)) return null;
        if (index > 0) result += ",";
        const remaining = MAX_SEQ_KEY_LENGTH - result.length;
        if (item === null || item === void 0) item = "";
        else if (typeof item === "object") {
          const cls = Object.prototype.toString.call(item);
          if (cls === "[object Object]") item = "[object Object]";
          else if (cls === "[object Uint8Array]") item = "[Binary]";
        }
        const part = String(item);
        if (part.length > remaining) return result + part.slice(0, remaining) + "...";
        result += part;
      }
      return result;
    }
    if (typeof key === "object" && key !== null) {
      const cls = Object.prototype.toString.call(key);
      if (cls === "[object Object]") return "[object Object]";
      if (cls === "[object Uint8Array]") return null;
    }
    return String(key);
  }
  var legacyMapTag = defineMappingTag("tag:yaml.org,2002:map", {
    create: () => ({}),
    identify: isPlainObject,
    represent: (o) => {
      const map = /* @__PURE__ */ new Map();
      for (const key of Object.keys(o)) map.set(key, o[key]);
      return map;
    },
    addPair: (container, key, value) => {
      const normalizedKey = normalizeKey(key);
      if (normalizedKey === null) return Array.isArray(key) ? "nested arrays are not supported inside keys" : "binary keys are not supported";
      if (normalizedKey === "__proto__") Object.defineProperty(container, normalizedKey, {
        value,
        enumerable: true,
        configurable: true,
        writable: true
      });
      else container[normalizedKey] = value;
      return "";
    },
    has: (container, key) => {
      const normalizedKey = normalizeKey(key);
      return normalizedKey !== null && Object.prototype.hasOwnProperty.call(container, normalizedKey);
    },
    keys: (container) => Object.keys(container),
    get: (container, key) => {
      const normalizedKey = String(key);
      if (!Object.prototype.hasOwnProperty.call(container, normalizedKey)) return null;
      return container[normalizedKey];
    }
  });
  var DEFAULT_SNIPPET_OPTIONS = {
    maxLength: 79,
    indent: 1,
    linesBefore: 3,
    linesAfter: 2
  };
  function getLine(buffer, lineStart, lineEnd, position, maxLineLength) {
    let head = "";
    let tail = "";
    const maxHalfLength = Math.floor(maxLineLength / 2) - 1;
    if (position - lineStart > maxHalfLength) {
      head = " ... ";
      lineStart = position - maxHalfLength + head.length;
    }
    if (lineEnd - position > maxHalfLength) {
      tail = " ...";
      lineEnd = position + maxHalfLength - tail.length;
    }
    return {
      str: head + buffer.slice(lineStart, lineEnd).replace(/\t/g, "\u2192") + tail,
      pos: position - lineStart + head.length
    };
  }
  function padStart(string, max) {
    return " ".repeat(Math.max(max - string.length, 0)) + string;
  }
  function makeSnippet(mark, options) {
    if (!mark.buffer) return null;
    const opts = {
      ...DEFAULT_SNIPPET_OPTIONS,
      ...options
    };
    const re3 = /\r?\n|\r|\0/g;
    const lineStarts = [0];
    const lineEnds = [];
    let match;
    let foundLineNo = -1;
    while (match = re3.exec(mark.buffer)) {
      lineEnds.push(match.index);
      lineStarts.push(match.index + match[0].length);
      if (mark.position <= match.index && foundLineNo < 0) foundLineNo = lineStarts.length - 2;
    }
    if (foundLineNo < 0) foundLineNo = lineStarts.length - 1;
    let result = "";
    const lineNoLength = Math.min(mark.line + opts.linesAfter, lineEnds.length).toString().length;
    const maxLineLength = opts.maxLength - (opts.indent + lineNoLength + 3);
    for (let i = 1; i <= opts.linesBefore; i++) {
      if (foundLineNo - i < 0) break;
      const line2 = getLine(mark.buffer, lineStarts[foundLineNo - i], lineEnds[foundLineNo - i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo - i]), maxLineLength);
      result = `${" ".repeat(opts.indent)}${padStart((mark.line - i + 1).toString(), lineNoLength)} | ${line2.str}
${result}`;
    }
    const line = getLine(mark.buffer, lineStarts[foundLineNo], lineEnds[foundLineNo], mark.position, maxLineLength);
    result += `${" ".repeat(opts.indent)}${padStart((mark.line + 1).toString(), lineNoLength)} | ${line.str}
`;
    result += `${"-".repeat(opts.indent + lineNoLength + 3 + line.pos)}^
`;
    for (let i = 1; i <= opts.linesAfter; i++) {
      if (foundLineNo + i >= lineEnds.length) break;
      const line2 = getLine(mark.buffer, lineStarts[foundLineNo + i], lineEnds[foundLineNo + i], mark.position - (lineStarts[foundLineNo] - lineStarts[foundLineNo + i]), maxLineLength);
      result += `${" ".repeat(opts.indent)}${padStart((mark.line + i + 1).toString(), lineNoLength)} | ${line2.str}
`;
    }
    return result.replace(/\n$/, "");
  }
  function formatError(exception, compact) {
    let where = "";
    if (!exception.mark) return exception.reason;
    if (exception.mark.name) where += `in "${exception.mark.name}" `;
    where += `(${exception.mark.line + 1}:${exception.mark.column + 1})`;
    if (!compact && exception.mark.snippet) where += `

${exception.mark.snippet}`;
    return `${exception.reason} ${where}`;
  }
  var YAMLException = class YAMLException2 extends Error {
    reason;
    mark;
    /**
    * Optional `mark` contains source snippet data. Usually, use
    * {@link YAMLException.throwAt} instead of passing it directly.
    */
    constructor(reason, mark) {
      super();
      this.name = "YAMLException";
      this.reason = reason;
      this.mark = mark;
      this.message = formatError(this, false);
      if (Error.captureStackTrace) Error.captureStackTrace(this, this.constructor);
    }
    /**
    * Returns the formatted error, omitting the source snippet in compact mode.
    */
    toString(compact) {
      return `${this.name}: ${formatError(this, compact)}`;
    }
    /**
    * Builds a YAMLException with a source snippet and throws it. `source` is
    * the raw input text; `position` is an offset into it.
    */
    static throwAt(source, position, message, filename = "") {
      let line = 0;
      let lineStart = 0;
      for (let index = 0; index < position; index++) {
        const ch = source.charCodeAt(index);
        if (ch === 10) {
          line++;
          lineStart = index + 1;
        } else if (ch === 13) {
          line++;
          if (source.charCodeAt(index + 1) === 10) index++;
          lineStart = index + 1;
        }
      }
      const mark = {
        name: filename,
        buffer: source,
        position,
        line,
        column: position - lineStart
      };
      mark.snippet = makeSnippet(mark);
      throw new YAMLException2(message, mark);
    }
  };
  var EVENT_ID = {
    DOCUMENT: 1,
    SEQUENCE: 2,
    MAPPING: 3,
    SCALAR: 4,
    ALIAS: 5,
    POP: 6
  };
  var SCALAR_STYLE = {
    PLAIN: 1,
    SINGLE_QUOTED: 2,
    DOUBLE_QUOTED: 3,
    LITERAL_BLOCK: 4,
    FOLDED_BLOCK: 5
  };
  var COLLECTION_STYLE = {
    BLOCK: 1,
    FLOW: 2
  };
  var CHOMPING_MODE = {
    CLIP: 1,
    STRIP: 2,
    KEEP: 3
  };
  var NO_RANGE$3 = -1;
  function simpleEscapeSequence(c) {
    switch (c) {
      case 48:
        return "\0";
      case 97:
        return "\x07";
      case 98:
        return "\b";
      case 116:
        return "	";
      case 9:
        return "	";
      case 110:
        return "\n";
      case 118:
        return "\v";
      case 102:
        return "\f";
      case 114:
        return "\r";
      case 101:
        return "\x1B";
      case 32:
        return " ";
      case 34:
        return '"';
      case 47:
        return "/";
      case 92:
        return "\\";
      case 78:
        return "\x85";
      case 95:
        return "\xA0";
      case 76:
        return "\u2028";
      case 80:
        return "\u2029";
      default:
        return "";
    }
  }
  var simpleEscapeCheck = new Array(256);
  var simpleEscapeMap = new Array(256);
  for (let i = 0; i < 256; i++) {
    simpleEscapeCheck[i] = simpleEscapeSequence(i) ? 1 : 0;
    simpleEscapeMap[i] = simpleEscapeSequence(i);
  }
  function charFromCodepoint(c) {
    if (c <= 65535) return String.fromCharCode(c);
    return String.fromCharCode((c - 65536 >> 10) + 55296, (c - 65536 & 1023) + 56320);
  }
  function fromHexCode$1(c) {
    if (c >= 48 && c <= 57) return c - 48;
    return (c | 32) - 97 + 10;
  }
  function escapedHexLen$1(c) {
    if (c === 120) return 2;
    if (c === 117) return 4;
    return 8;
  }
  function skipFoldedBreaks(input, position, end) {
    let breaks = 0;
    while (position < end) {
      const ch = input.charCodeAt(position);
      if (ch === 10) {
        breaks++;
        position++;
      } else if (ch === 13) {
        breaks++;
        position++;
        if (input.charCodeAt(position) === 10) position++;
      } else if (ch === 32 || ch === 9) position++;
      else break;
    }
    return {
      position,
      breaks
    };
  }
  function foldedBreaks(count) {
    if (count === 1) return " ";
    return "\n".repeat(count - 1);
  }
  function getPlainValue(input, start, end) {
    let result = "";
    let position = start;
    let captureStart = start;
    let captureEnd = start;
    while (position < end) {
      const ch = input.charCodeAt(position);
      if (ch === 10 || ch === 13) {
        result += input.slice(captureStart, captureEnd);
        const fold = skipFoldedBreaks(input, position, end);
        result += foldedBreaks(fold.breaks);
        position = captureStart = captureEnd = fold.position;
      } else {
        position++;
        if (ch !== 32 && ch !== 9) captureEnd = position;
      }
    }
    return result + input.slice(captureStart, captureEnd);
  }
  function getSingleQuotedValue(input, start, end) {
    let result = "";
    let position = start;
    let captureStart = start;
    let captureEnd = start;
    while (position < end) {
      const ch = input.charCodeAt(position);
      if (ch === 39) {
        result += input.slice(captureStart, position) + "'";
        position += 2;
        captureStart = captureEnd = position;
      } else if (ch === 10 || ch === 13) {
        result += input.slice(captureStart, captureEnd);
        const fold = skipFoldedBreaks(input, position, end);
        result += foldedBreaks(fold.breaks);
        position = captureStart = captureEnd = fold.position;
      } else {
        position++;
        if (ch !== 32 && ch !== 9) captureEnd = position;
      }
    }
    return result + input.slice(captureStart, end);
  }
  function getDoubleQuotedValue(input, start, end) {
    let result = "";
    let position = start;
    let captureStart = start;
    let captureEnd = start;
    while (position < end) {
      const ch = input.charCodeAt(position);
      if (ch === 92) {
        result += input.slice(captureStart, position);
        position++;
        const escaped = input.charCodeAt(position);
        if (escaped === 10 || escaped === 13) position = skipFoldedBreaks(input, position, end).position;
        else if (escaped < 256 && simpleEscapeCheck[escaped]) {
          result += simpleEscapeMap[escaped];
          position++;
        } else {
          let hexLength = escapedHexLen$1(escaped);
          let hexResult = 0;
          for (; hexLength > 0; hexLength--) {
            position++;
            const digit = fromHexCode$1(input.charCodeAt(position));
            hexResult = (hexResult << 4) + digit;
          }
          result += charFromCodepoint(hexResult);
          position++;
        }
        captureStart = captureEnd = position;
      } else if (ch === 10 || ch === 13) {
        result += input.slice(captureStart, captureEnd);
        const fold = skipFoldedBreaks(input, position, end);
        result += foldedBreaks(fold.breaks);
        position = captureStart = captureEnd = fold.position;
      } else {
        position++;
        if (ch !== 32 && ch !== 9) captureEnd = position;
      }
    }
    return result + input.slice(captureStart, end);
  }
  function getBlockValue(input, start, end, indent, chomping, folded) {
    const textIndent = indent < 0 ? 0 : indent;
    const region = input.slice(start, end).replace(/\r\n?/g, "\n");
    const lines = region === "" ? [] : (region.endsWith("\n") ? region.slice(0, -1) : region).split("\n");
    let result = "";
    let didReadContent = false;
    let emptyLines = 0;
    let atMoreIndented = false;
    for (const line of lines) {
      let column = 0;
      while (column < textIndent && line.charCodeAt(column) === 32) column++;
      if (indent < 0 || column >= line.length) {
        emptyLines++;
        continue;
      }
      const content = line.slice(textIndent);
      const first = content.charCodeAt(0);
      if (folded) {
        if (first === 32 || first === 9) {
          atMoreIndented = true;
          result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
        } else if (atMoreIndented) {
          atMoreIndented = false;
          result += "\n".repeat(emptyLines + 1);
        } else if (emptyLines === 0) {
          if (didReadContent) result += " ";
        } else result += "\n".repeat(emptyLines);
      } else result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
      result += content;
      didReadContent = true;
      emptyLines = 0;
    }
    if (chomping === CHOMPING_MODE.KEEP) result += "\n".repeat(didReadContent ? 1 + emptyLines : emptyLines);
    else if (chomping !== CHOMPING_MODE.STRIP) {
      if (didReadContent) result += "\n";
    }
    return result;
  }
  function getScalarValue(input, scalar) {
    if (scalar.valueStart === NO_RANGE$3) return "";
    const { valueStart, valueEnd } = scalar;
    if (scalar.fast) return input.slice(valueStart, valueEnd);
    switch (scalar.style) {
      case SCALAR_STYLE.SINGLE_QUOTED:
        return getSingleQuotedValue(input, valueStart, valueEnd);
      case SCALAR_STYLE.DOUBLE_QUOTED:
        return getDoubleQuotedValue(input, valueStart, valueEnd);
      case SCALAR_STYLE.LITERAL_BLOCK:
        return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, false);
      case SCALAR_STYLE.FOLDED_BLOCK:
        return getBlockValue(input, valueStart, valueEnd, scalar.indent, scalar.chomping, true);
      default:
        return getPlainValue(input, valueStart, valueEnd);
    }
  }
  var DEFAULT_TAG_HANDLERS = Object.assign(/* @__PURE__ */ Object.create(null), {
    "!": "!",
    "!!": "tag:yaml.org,2002:"
  });
  var TAG_SUFFIX_CHARS = "-#;/?:@&=+$_.~*'()";
  var TAG_URI_CHARS = TAG_SUFFIX_CHARS + "!,[]";
  function tagPercentDecode(source) {
    let result = "";
    let index = 0;
    while (index < source.length) {
      if (source.charCodeAt(index) !== 37) {
        result += source[index++];
        continue;
      }
      let ch = parseInt(source.slice(index + 1, index + 3), 16);
      index += 3;
      if (ch >= 192) {
        let remaining = ch < 224 ? 1 : ch < 240 ? 2 : 3;
        ch &= (1 << 6 - remaining) - 1;
        while (remaining-- > 0) {
          ch = ch << 6 | parseInt(source.slice(index + 1, index + 3), 16) & 63;
          index += 3;
        }
      }
      if (ch < 65536) result += String.fromCharCode(ch);
      else {
        ch -= 65536;
        result += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
      }
    }
    return result;
  }
  function tagNameFull(rawTag, tagHandlers) {
    if (rawTag.startsWith("!<") && rawTag.endsWith(">")) return tagPercentDecode(rawTag.slice(2, -1));
    const handleEnd = rawTag.indexOf("!", 1);
    const handle = handleEnd === -1 ? "!" : rawTag.slice(0, handleEnd + 1);
    return tagPercentDecode(tagHandlers?.[handle] ?? DEFAULT_TAG_HANDLERS[handle] ?? handle) + tagPercentDecode(rawTag.slice(handle.length));
  }
  var NO_RANGE$2 = -1;
  var MERGE_TAG_NAME = "tag:yaml.org,2002:merge";
  var DEFAULT_CONSTRUCTOR_OPTIONS = {
    filename: "",
    schema: CORE_SCHEMA,
    json: false,
    maxTotalMergeKeys: 1e4,
    maxAliases: -1
  };
  function eventPosition$1(event) {
    if ("tagStart" in event && event.tagStart !== NO_RANGE$2) return event.tagStart;
    if ("anchorStart" in event && event.anchorStart !== NO_RANGE$2) return event.anchorStart;
    if ("valueStart" in event && event.valueStart !== NO_RANGE$2) return event.valueStart;
    if ("start" in event) return event.start;
    return 0;
  }
  function throwError$1(state, message) {
    YAMLException.throwAt(state.source, state.position, message, state.filename);
  }
  function finalizeCollection(state, position, tag, carrier) {
    try {
      return tag.finalize(carrier);
    } catch (error) {
      if (error instanceof YAMLException) throw error;
      YAMLException.throwAt(state.source, position, error instanceof Error ? error.message : String(error), state.filename);
    }
  }
  function constructScalar(state, event) {
    const source = getScalarValue(state.source, event);
    const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
    const strTag2 = state.schema.defaultScalarTag;
    if (rawTag !== "") {
      if (rawTag === "!") return {
        value: source,
        tag: strTag2
      };
      const tagName = tagNameFull(rawTag, state.tagHandlers);
      const scalarTag = state.schema.lookupScalarTag(tagName);
      if (scalarTag) {
        const result = scalarTag.resolve(source, true, tagName);
        if (result === NOT_RESOLVED) throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
        return {
          value: result,
          tag: scalarTag
        };
      }
      const collectionTagDef = state.schema.lookupMappingTag(tagName) ?? state.schema.lookupSequenceTag(tagName);
      if (collectionTagDef) {
        if (source !== "") throwError$1(state, `cannot resolve a node with !<${tagName}> explicit tag`);
        const carrier = collectionTagDef.create(tagName);
        return {
          value: collectionTagDef.carrierIsResult ? carrier : finalizeCollection(state, state.position, collectionTagDef, carrier),
          tag: collectionTagDef
        };
      }
      throwError$1(state, `unknown scalar tag !<${tagName}>`);
    }
    if (event.style === SCALAR_STYLE.PLAIN) return state.schema.resolveImplicitScalarTag(source);
    return {
      value: strTag2.resolve(source, false, strTag2.tagName),
      tag: strTag2
    };
  }
  function collectionTagName(state, event, defaultTagName) {
    const rawTag = event.tagStart === NO_RANGE$2 ? "" : state.source.slice(event.tagStart, event.tagEnd);
    return rawTag === "" || rawTag === "!" ? defaultTagName : tagNameFull(rawTag, state.tagHandlers);
  }
  function isMappingTag(tag) {
    return tag.nodeKind === "mapping";
  }
  function chargeMergeWork(state) {
    state.totalMergeKeys++;
    if (state.maxTotalMergeKeys !== -1 && state.totalMergeKeys > state.maxTotalMergeKeys) throwError$1(state, `merge keys exceeded maxTotalMergeKeys (${state.maxTotalMergeKeys})`);
  }
  function mergeKeys(state, frame, source, sourceTag) {
    chargeMergeWork(state);
    for (const sourceKey of sourceTag.keys(source)) {
      chargeMergeWork(state);
      if (frame.tag.has(frame.value, sourceKey)) continue;
      const err = frame.tag.addPair(frame.value, sourceKey, sourceTag.get(source, sourceKey));
      if (err) throwError$1(state, err);
      frame.overridable ??= /* @__PURE__ */ new Set();
      frame.overridable.add(sourceKey);
    }
  }
  function mergeSource(state, frame, source, sourceTag) {
    state.position = frame.keyPosition;
    if (isMappingTag(sourceTag)) mergeKeys(state, frame, source, sourceTag);
    else if (sourceTag.nodeKind === "sequence" && Array.isArray(source)) {
      if (source.length > 100) throwError$1(state, "abnormal merge sequence size");
      for (const element of source) {
        const elementTag = state.nodeTags.get(element);
        if (!elementTag) throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
        mergeKeys(state, frame, element, elementTag);
      }
    } else throwError$1(state, "cannot merge mappings; the provided source object is unacceptable");
  }
  function addMappingValue(state, frame, key, value, tag) {
    state.position = frame.keyPosition;
    if (frame.keyIsMerge) {
      mergeSource(state, frame, value, tag);
      return;
    }
    if (!state.json && frame.tag.has(frame.value, key) && !frame.overridable?.has(key)) throwError$1(state, "duplicated mapping key");
    const err = frame.tag.addPair(frame.value, key, value);
    if (err) throwError$1(state, err);
    frame.overridable?.delete(key);
  }
  function addValue(state, value, tag) {
    const frame = state.frames[state.frames.length - 1];
    if (frame.kind === "document") {
      frame.value = value;
      frame.hasValue = true;
    } else if (frame.kind === "sequence") {
      if (isMappingTag(tag)) state.nodeTags.set(value, tag);
      const err = frame.tag.addItem(frame.value, value, frame.index++);
      if (err) throwError$1(state, err);
    } else if (frame.hasKey) {
      const key = frame.key;
      frame.key = void 0;
      frame.hasKey = false;
      addMappingValue(state, frame, key, value, tag);
    } else {
      frame.key = value;
      frame.keyPosition = state.position;
      frame.hasKey = true;
      frame.keyIsMerge = tag.tagName === MERGE_TAG_NAME;
    }
  }
  function storeAnchor(state, event, value, tag, isValueFinal) {
    if (event.anchorStart !== NO_RANGE$2) {
      const anchor = {
        value,
        tag,
        isValueFinal
      };
      state.anchors.set(state.source.slice(event.anchorStart, event.anchorEnd), anchor);
      return anchor;
    }
    return null;
  }
  function constructFromEvents(events, options) {
    const state = {
      ...DEFAULT_CONSTRUCTOR_OPTIONS,
      ...options,
      events,
      documents: [],
      eventIndex: 0,
      position: 0,
      frames: [],
      anchors: /* @__PURE__ */ new Map(),
      nodeTags: /* @__PURE__ */ new Map(),
      tagHandlers: /* @__PURE__ */ Object.create(null),
      totalMergeKeys: 0,
      aliasCount: 0
    };
    while (state.eventIndex < state.events.length) {
      const event = state.events[state.eventIndex++];
      state.position = eventPosition$1(event);
      switch (event.type) {
        case EVENT_ID.DOCUMENT:
          state.anchors = /* @__PURE__ */ new Map();
          state.nodeTags = /* @__PURE__ */ new Map();
          state.aliasCount = 0;
          state.tagHandlers = /* @__PURE__ */ Object.create(null);
          for (const directive of event.directives) if (directive.kind === "tag") state.tagHandlers[directive.handle] = directive.prefix;
          state.frames.push({
            kind: "document",
            position: state.position,
            value: void 0,
            hasValue: false
          });
          break;
        case EVENT_ID.SCALAR: {
          const { value, tag } = constructScalar(state, event);
          storeAnchor(state, event, value, tag, true);
          addValue(state, value, tag);
          break;
        }
        case EVENT_ID.SEQUENCE: {
          const tagName = collectionTagName(state, event, "tag:yaml.org,2002:seq");
          const tag = state.schema.lookupSequenceTag(tagName);
          if (!tag) throwError$1(state, `unknown sequence tag !<${tagName}>`);
          const value = tag.create(tagName);
          const anchor = storeAnchor(state, event, value, tag, tag.carrierIsResult);
          state.frames.push({
            kind: "sequence",
            position: state.position,
            value,
            tag,
            anchor,
            index: 0
          });
          break;
        }
        case EVENT_ID.MAPPING: {
          const tagName = collectionTagName(state, event, "tag:yaml.org,2002:map");
          const tag = state.schema.lookupMappingTag(tagName);
          if (!tag) throwError$1(state, `unknown mapping tag !<${tagName}>`);
          const value = tag.create(tagName);
          const anchor = storeAnchor(state, event, value, tag, tag.carrierIsResult);
          state.frames.push({
            kind: "mapping",
            position: state.position,
            value,
            tag,
            anchor,
            key: void 0,
            keyPosition: state.position,
            hasKey: false,
            keyIsMerge: false,
            overridable: null
          });
          break;
        }
        case EVENT_ID.ALIAS: {
          if (state.maxAliases !== -1 && ++state.aliasCount > state.maxAliases) throwError$1(state, `aliases exceeded maxAliases (${state.maxAliases})`);
          const name = state.source.slice(event.anchorStart, event.anchorEnd);
          const anchor = state.anchors.get(name);
          if (!anchor) throwError$1(state, `unidentified alias "${name}"`);
          if (!anchor.isValueFinal) throwError$1(state, `recursive alias "${name}" is not supported for tag ${anchor.tag.tagName} because it uses finalize()`);
          addValue(state, anchor.value, anchor.tag);
          break;
        }
        case EVENT_ID.POP: {
          const frame = state.frames.pop();
          if (frame.kind === "mapping" && frame.hasKey) {
            state.position = frame.keyPosition;
            throwError$1(state, "incomplete mapping pair in event stream");
          }
          if (frame.kind === "document") state.documents.push(frame.value);
          else {
            const value = frame.tag.carrierIsResult ? frame.value : finalizeCollection(state, frame.position, frame.tag, frame.value);
            if (frame.anchor) {
              frame.anchor.value = value;
              frame.anchor.isValueFinal = true;
            }
            addValue(state, value, frame.tag);
          }
          break;
        }
      }
    }
    return state.documents;
  }
  var NO_RANGE$1 = -1;
  var HAS_OWN = Object.prototype.hasOwnProperty;
  var CONTEXT_FLOW_IN = 1;
  var CONTEXT_FLOW_OUT = 2;
  var CONTEXT_BLOCK_IN = 3;
  var CONTEXT_BLOCK_OUT = 4;
  var PATTERN_NON_PRINTABLE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
  var PATTERN_FLOW_INDICATORS = /[,\[\]{}]/;
  var PATTERN_TAG_HANDLE = /^(?:!|!!|![0-9A-Za-z-]+!)$/;
  var NS_URI_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`;
  var NS_TAG_CHAR = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
  var PATTERN_TAG_URI = new RegExp(`^(?:${NS_URI_CHAR})*$`);
  var PATTERN_TAG_SUFFIX = new RegExp(`^(?:${NS_TAG_CHAR})+$`);
  var PATTERN_TAG_PREFIX = new RegExp(`^(?:!(?:${NS_URI_CHAR})*|${NS_TAG_CHAR}(?:${NS_URI_CHAR})*)$`);
  var DEFAULT_PARSER_OPTIONS = {
    filename: "",
    maxDepth: 100
  };
  function addDocumentEvent(state, explicitStart, explicitEnd) {
    state.events.push({
      type: EVENT_ID.DOCUMENT,
      explicitStart,
      explicitEnd,
      directives: state.directives
    });
  }
  function addSequenceEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
    state.events.push({
      type: EVENT_ID.SEQUENCE,
      start,
      anchorStart,
      anchorEnd,
      tagStart,
      tagEnd,
      style
    });
  }
  function addMappingEvent(state, start, anchorStart, anchorEnd, tagStart, tagEnd, style) {
    state.events.push({
      type: EVENT_ID.MAPPING,
      start,
      anchorStart,
      anchorEnd,
      tagStart,
      tagEnd,
      style
    });
  }
  function insertFlowPairMappingEvent(state, snapshot) {
    state.events.splice(snapshot.eventsLength, 0, {
      type: EVENT_ID.MAPPING,
      start: snapshot.position,
      anchorStart: NO_RANGE$1,
      anchorEnd: NO_RANGE$1,
      tagStart: NO_RANGE$1,
      tagEnd: NO_RANGE$1,
      style: COLLECTION_STYLE.FLOW
    });
  }
  function addScalarEvent(state, valueStart, valueEnd, anchorStart, anchorEnd, tagStart, tagEnd, style, chomping = CHOMPING_MODE.CLIP, indent = -1, fast = false) {
    state.events.push({
      type: EVENT_ID.SCALAR,
      valueStart,
      valueEnd,
      anchorStart,
      anchorEnd,
      tagStart,
      tagEnd,
      style,
      chomping,
      indent,
      fast
    });
  }
  function addAliasEvent(state, anchorStart, anchorEnd) {
    state.events.push({
      type: EVENT_ID.ALIAS,
      anchorStart,
      anchorEnd
    });
  }
  function addPopEvent(state) {
    state.events.push({ type: EVENT_ID.POP });
  }
  function addEmptyScalarEvent(state) {
    addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, NO_RANGE$1, SCALAR_STYLE.PLAIN);
  }
  function emptyProperties() {
    return {
      anchorStart: NO_RANGE$1,
      anchorEnd: NO_RANGE$1,
      tagStart: NO_RANGE$1,
      tagEnd: NO_RANGE$1
    };
  }
  function snapshotState(state) {
    return {
      position: state.position,
      line: state.line,
      lineStart: state.lineStart,
      lineIndent: state.lineIndent,
      firstTabInLine: state.firstTabInLine,
      eventsLength: state.events.length
    };
  }
  function restoreState(state, snapshot) {
    state.position = snapshot.position;
    state.line = snapshot.line;
    state.lineStart = snapshot.lineStart;
    state.lineIndent = snapshot.lineIndent;
    state.firstTabInLine = snapshot.firstTabInLine;
    state.events.length = snapshot.eventsLength;
  }
  function throwError(state, message) {
    YAMLException.throwAt(state.input.slice(0, state.length), state.position, message, state.filename);
  }
  function isEol(c) {
    return c === 10 || c === 13;
  }
  function isWhiteSpace(c) {
    return c === 9 || c === 32;
  }
  function isWsOrEol(c) {
    return isWhiteSpace(c) || isEol(c);
  }
  function isWsOrEolOrEnd(c) {
    return c === 0 || isWsOrEol(c);
  }
  function isFlowIndicator(c) {
    return c === 44 || c === 91 || c === 93 || c === 123 || c === 125;
  }
  function fromDecimalCode(c) {
    return c >= 48 && c <= 57 ? c - 48 : -1;
  }
  function fromHexCode(c) {
    if (c >= 48 && c <= 57) return c - 48;
    const lc = c | 32;
    if (lc >= 97 && lc <= 102) return lc - 97 + 10;
    return -1;
  }
  function escapedHexLen(c) {
    if (c === 120) return 2;
    if (c === 117) return 4;
    if (c === 85) return 8;
    return 0;
  }
  function isSimpleEscape(c) {
    return c === 48 || c === 97 || c === 98 || c === 116 || c === 9 || c === 110 || c === 118 || c === 102 || c === 114 || c === 101 || c === 32 || c === 34 || c === 47 || c === 92 || c === 78 || c === 95 || c === 76 || c === 80;
  }
  function consumeLineBreak(state) {
    if (state.input.charCodeAt(state.position) === 10) state.position++;
    else {
      state.position++;
      if (state.input.charCodeAt(state.position) === 10) state.position++;
    }
    state.line++;
    state.lineStart = state.position;
    state.lineIndent = 0;
    state.firstTabInLine = -1;
  }
  function skipSeparationSpace(state, allowComments) {
    let lineBreaks = 0;
    let ch = state.input.charCodeAt(state.position);
    let hasSeparation = state.position === state.lineStart || isWsOrEol(state.input.charCodeAt(state.position - 1));
    while (ch !== 0) {
      while (isWhiteSpace(ch)) {
        hasSeparation = true;
        if (ch === 9 && state.firstTabInLine === -1) state.firstTabInLine = state.position;
        ch = state.input.charCodeAt(++state.position);
      }
      if (allowComments && hasSeparation && ch === 35) do
        ch = state.input.charCodeAt(++state.position);
      while (!isEol(ch) && ch !== 0);
      if (!isEol(ch)) break;
      consumeLineBreak(state);
      lineBreaks++;
      hasSeparation = true;
      ch = state.input.charCodeAt(state.position);
      while (ch === 32) {
        state.lineIndent++;
        ch = state.input.charCodeAt(++state.position);
      }
    }
    return lineBreaks;
  }
  function testDocumentSeparator(state, position = state.position) {
    const ch = state.input.charCodeAt(position);
    if ((ch === 45 || ch === 46) && ch === state.input.charCodeAt(position + 1) && ch === state.input.charCodeAt(position + 2)) {
      const following = state.input.charCodeAt(position + 3);
      return following === 0 || isWsOrEol(following);
    }
    return false;
  }
  function skipByteOrderMark(state) {
    if (state.position === state.lineStart && state.input.charCodeAt(state.position) === 65279) {
      state.position++;
      state.lineStart = state.position;
    }
  }
  function testDocumentBoundary(state) {
    if (state.position !== state.lineStart) return false;
    if (testDocumentSeparator(state)) return true;
    if (state.input.charCodeAt(state.position) !== 65279) return false;
    const snapshot = snapshotState(state);
    skipByteOrderMark(state);
    skipSeparationSpace(state, true);
    const ch = state.input.charCodeAt(state.position);
    const result = state.position === state.lineStart && (ch === 37 || ch === 45 && testDocumentSeparator(state));
    restoreState(state, snapshot);
    return result;
  }
  function skipUntilLineEnd(state) {
    let ch = state.input.charCodeAt(state.position);
    while (ch !== 0 && !isEol(ch)) ch = state.input.charCodeAt(++state.position);
  }
  function checkPrintable(state, start, end) {
    const match = PATTERN_NON_PRINTABLE.exec(state.input.slice(start, end));
    if (match !== null) {
      state.position = start + match.index + match[0].length - 1;
      throwError(state, "the stream contains non-printable characters");
    }
  }
  function readTagProperty(state, props, inFlow) {
    if (state.input.charCodeAt(state.position) !== 33) return false;
    if (props.tagStart !== NO_RANGE$1) throwError(state, "duplication of a tag property");
    const start = state.position;
    let isVerbatim = false;
    let isNamed = false;
    let tagHandle = "!";
    let ch = state.input.charCodeAt(++state.position);
    if (ch === 60) {
      isVerbatim = true;
      ch = state.input.charCodeAt(++state.position);
    } else if (ch === 33) {
      isNamed = true;
      tagHandle = "!!";
      ch = state.input.charCodeAt(++state.position);
    }
    let suffixStart = state.position;
    let tagName;
    if (isVerbatim) {
      while (ch !== 0 && ch !== 62) ch = state.input.charCodeAt(++state.position);
      if (ch !== 62) throwError(state, "unexpected end of the stream within a verbatim tag");
      tagName = state.input.slice(suffixStart, state.position);
      state.position++;
    } else {
      while (ch !== 0 && !isWsOrEol(ch) && !(inFlow && isFlowIndicator(ch))) {
        if (ch === 33) {
          if (!isNamed) {
            tagHandle = state.input.slice(suffixStart - 1, state.position + 1);
            if (!PATTERN_TAG_HANDLE.test(tagHandle)) throwError(state, "named tag handle cannot contain such characters");
            isNamed = true;
            suffixStart = state.position + 1;
          } else throwError(state, "tag suffix cannot contain exclamation marks");
        }
        ch = state.input.charCodeAt(++state.position);
      }
      tagName = state.input.slice(suffixStart, state.position);
      if (PATTERN_FLOW_INDICATORS.test(tagName)) throwError(state, "tag suffix cannot contain flow indicator characters");
    }
    if (tagName && !(isVerbatim ? PATTERN_TAG_URI.test(tagName) : PATTERN_TAG_SUFFIX.test(tagName))) throwError(state, `tag name cannot contain such characters: ${tagName}`);
    if (!isVerbatim && tagHandle !== "!" && tagHandle !== "!!" && !HAS_OWN.call(state.tagHandlers, tagHandle)) throwError(state, `undeclared tag handle "${tagHandle}"`);
    props.tagStart = start;
    props.tagEnd = state.position;
    return true;
  }
  function readAnchorProperty(state, props) {
    if (state.input.charCodeAt(state.position) !== 38) return false;
    if (props.anchorStart !== NO_RANGE$1) throwError(state, "duplication of an anchor property");
    state.position++;
    const start = state.position;
    while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
    if (state.position === start) throwError(state, "name of an anchor node must contain at least one character");
    props.anchorStart = start;
    props.anchorEnd = state.position;
    return true;
  }
  function readAlias(state, props) {
    if (state.input.charCodeAt(state.position) !== 42) return false;
    if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) throwError(state, "alias node should not have any properties");
    state.position++;
    const start = state.position;
    while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position)) && !isFlowIndicator(state.input.charCodeAt(state.position))) state.position++;
    if (state.position === start) throwError(state, "name of an alias node must contain at least one character");
    addAliasEvent(state, start, state.position);
    return true;
  }
  function readFlowScalarBreak(state, nodeIndent) {
    skipSeparationSpace(state, false);
    if (state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
  }
  function readSingleQuotedScalar(state, nodeIndent, props) {
    if (state.input.charCodeAt(state.position) !== 39) return false;
    state.position++;
    const start = state.position;
    let simple = true;
    while (state.input.charCodeAt(state.position) !== 0) {
      const ch = state.input.charCodeAt(state.position);
      if (ch === 39) {
        if (state.input.charCodeAt(state.position + 1) === 39) {
          simple = false;
          state.position += 2;
          continue;
        }
        const end = state.position;
        state.position++;
        addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.SINGLE_QUOTED, CHOMPING_MODE.CLIP, -1, simple);
        return true;
      }
      if (isEol(ch)) {
        simple = false;
        readFlowScalarBreak(state, nodeIndent);
      } else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a single quoted scalar");
      else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
      else state.position++;
    }
    throwError(state, "unexpected end of the stream within a single quoted scalar");
  }
  function readDoubleQuotedScalar(state, nodeIndent, props) {
    if (state.input.charCodeAt(state.position) !== 34) return false;
    state.position++;
    const start = state.position;
    let simple = true;
    while (state.input.charCodeAt(state.position) !== 0) {
      const ch = state.input.charCodeAt(state.position);
      if (ch === 34) {
        const end = state.position;
        state.position++;
        addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.DOUBLE_QUOTED, CHOMPING_MODE.CLIP, -1, simple);
        return true;
      }
      if (ch === 92) {
        simple = false;
        const escaped = state.input.charCodeAt(++state.position);
        if (isEol(escaped)) readFlowScalarBreak(state, nodeIndent);
        else if (isSimpleEscape(escaped)) state.position++;
        else {
          let hexLength = escapedHexLen(escaped);
          if (hexLength === 0) throwError(state, "unknown escape sequence");
          while (hexLength-- > 0) {
            state.position++;
            if (fromHexCode(state.input.charCodeAt(state.position)) < 0) throwError(state, "expected hexadecimal character");
          }
          state.position++;
        }
      } else if (isEol(ch)) {
        simple = false;
        readFlowScalarBreak(state, nodeIndent);
      } else if (state.position === state.lineStart && testDocumentSeparator(state)) throwError(state, "unexpected end of the document within a double quoted scalar");
      else if (ch !== 9 && ch < 32) throwError(state, "expected valid JSON character");
      else state.position++;
    }
    throwError(state, "unexpected end of the stream within a double quoted scalar");
  }
  function readBlockScalar(state, parentIndent, props) {
    const ch = state.input.charCodeAt(state.position);
    let chomping = CHOMPING_MODE.CLIP;
    let indent = -1;
    let detectedIndent = false;
    if (ch !== 124 && ch !== 62) return false;
    const style = ch === 124 ? SCALAR_STYLE.LITERAL_BLOCK : SCALAR_STYLE.FOLDED_BLOCK;
    state.position++;
    while (state.input.charCodeAt(state.position) !== 0) {
      const current = state.input.charCodeAt(state.position);
      const digit = fromDecimalCode(current);
      if (current === 43 || current === 45) {
        if (chomping !== CHOMPING_MODE.CLIP) throwError(state, "repeat of a chomping mode identifier");
        chomping = current === 43 ? CHOMPING_MODE.KEEP : CHOMPING_MODE.STRIP;
        state.position++;
      } else if (digit >= 0) {
        if (digit === 0) throwError(state, "bad explicit indentation width of a block scalar; it cannot be less than one");
        if (detectedIndent) throwError(state, "repeat of an indentation width identifier");
        indent = parentIndent + digit - 1;
        detectedIndent = true;
        state.position++;
      } else break;
    }
    let hadWhitespace = false;
    while (isWhiteSpace(state.input.charCodeAt(state.position))) {
      hadWhitespace = true;
      state.position++;
    }
    if (hadWhitespace && state.input.charCodeAt(state.position) === 35) skipUntilLineEnd(state);
    if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
    else if (state.input.charCodeAt(state.position) !== 0) throwError(state, "a line break is expected");
    let contentIndent = detectedIndent ? indent : -1;
    let maxLeadingIndent = 0;
    const valueStart = state.position;
    let valueEnd = state.position;
    while (state.input.charCodeAt(state.position) !== 0) {
      const linePosition = state.position;
      let column = 0;
      while (state.input.charCodeAt(linePosition + column) === 32) column++;
      const first = state.input.charCodeAt(linePosition + column);
      if (first === 0) {
        if (contentIndent >= 0) {
          if (column > contentIndent) valueEnd = linePosition + column;
        } else if (column > 0) valueEnd = linePosition + column;
        break;
      }
      if (testDocumentBoundary(state)) break;
      if (!detectedIndent && contentIndent === -1 && isEol(first)) maxLeadingIndent = Math.max(maxLeadingIndent, column);
      if (!detectedIndent && contentIndent === -1 && !isEol(first)) {
        if (first === 9 && column < parentIndent) {
          state.position = linePosition + column;
          throwError(state, "tab characters must not be used in indentation");
        }
        if (column >= parentIndent && column < maxLeadingIndent) {
          state.position = linePosition + column;
          throwError(state, "bad indentation of a mapping entry");
        }
      }
      if (contentIndent === -1 && first !== 0 && !isEol(first) && column < parentIndent) {
        state.lineIndent = column;
        state.position = linePosition + column;
        break;
      }
      if (!detectedIndent && first !== 0 && !isEol(first) && contentIndent === -1) contentIndent = column;
      const requiredIndent = contentIndent === -1 ? parentIndent + 1 : contentIndent;
      if (first !== 0 && !isEol(first) && column < requiredIndent) {
        state.lineIndent = column;
        state.position = linePosition + column;
        break;
      }
      skipUntilLineEnd(state);
      valueEnd = state.position;
      if (isEol(state.input.charCodeAt(state.position))) {
        consumeLineBreak(state);
        valueEnd = state.position;
      }
    }
    checkPrintable(state, valueStart, valueEnd);
    addScalarEvent(state, valueStart, valueEnd, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, style, chomping, contentIndent);
    return true;
  }
  function canStartPlainScalar(state, nodeContext) {
    const ch = state.input.charCodeAt(state.position);
    const inFlow = nodeContext === CONTEXT_FLOW_IN;
    if (ch === 0 || isWsOrEol(ch) || ch === 35 || ch === 38 || ch === 42 || ch === 33 || ch === 124 || ch === 62 || ch === 39 || ch === 34 || ch === 37 || ch === 64 || ch === 96 || isFlowIndicator(ch)) return false;
    if (ch === 63 || ch === 45) {
      const following = state.input.charCodeAt(state.position + 1);
      if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) return false;
    }
    return true;
  }
  function readPlainScalar(state, nodeIndent, nodeContext, props) {
    if (!canStartPlainScalar(state, nodeContext)) return false;
    const start = state.position;
    let end = state.position;
    let ch = state.input.charCodeAt(state.position);
    const inFlow = nodeContext === CONTEXT_FLOW_IN;
    let multiline = false;
    while (ch !== 0) {
      if (testDocumentBoundary(state)) break;
      if (ch === 58) {
        const following = state.input.charCodeAt(state.position + 1);
        if (isWsOrEolOrEnd(following) || inFlow && isFlowIndicator(following)) break;
      } else if (ch === 35) {
        if (isWsOrEol(state.input.charCodeAt(state.position - 1))) break;
      } else if (inFlow && isFlowIndicator(ch)) break;
      else if (isEol(ch)) {
        const savedPosition = state.position;
        const savedLine = state.line;
        const savedLineStart = state.lineStart;
        const savedLineIndent = state.lineIndent;
        skipSeparationSpace(state, false);
        if (state.lineIndent >= nodeIndent) {
          multiline = true;
          ch = state.input.charCodeAt(state.position);
          continue;
        }
        state.position = savedPosition;
        state.line = savedLine;
        state.lineStart = savedLineStart;
        state.lineIndent = savedLineIndent;
        break;
      }
      if (!isWhiteSpace(ch)) end = state.position + 1;
      ch = state.input.charCodeAt(++state.position);
    }
    if (end === start) return false;
    checkPrintable(state, start, end);
    addScalarEvent(state, start, end, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.PLAIN, CHOMPING_MODE.CLIP, -1, !multiline);
    return true;
  }
  function skipFlowSeparationSpace(state, nodeIndent) {
    const startLine = state.line;
    skipSeparationSpace(state, true);
    if (state.line > startLine && state.lineIndent < nodeIndent || state.firstTabInLine !== -1 && state.lineIndent < nodeIndent) throwError(state, "deficient indentation");
  }
  function readFlowCollection(state, nodeIndent, props) {
    const ch = state.input.charCodeAt(state.position);
    const isMapping = ch === 123;
    const start = state.position;
    let readNext = true;
    if (ch !== 91 && ch !== 123) return false;
    const terminator = isMapping ? 125 : 93;
    if (isMapping) addMappingEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.FLOW);
    else addSequenceEvent(state, start, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.FLOW);
    state.position++;
    while (state.input.charCodeAt(state.position) !== 0) {
      skipFlowSeparationSpace(state, nodeIndent);
      let ch2 = state.input.charCodeAt(state.position);
      if (ch2 === terminator) {
        state.position++;
        addPopEvent(state);
        return true;
      } else if (!readNext) throwError(state, "missed comma between flow collection entries");
      else if (ch2 === 44) throwError(state, "expected the node content, but found ','");
      let isPair = false;
      let isExplicitPair = false;
      if (ch2 === 63 && isWsOrEol(state.input.charCodeAt(state.position + 1))) {
        isPair = isExplicitPair = true;
        state.position += 1;
        skipFlowSeparationSpace(state, nodeIndent);
      }
      const entryLine = state.line;
      const entryStart = snapshotState(state);
      const keyWasRead = parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true);
      skipFlowSeparationSpace(state, nodeIndent);
      ch2 = state.input.charCodeAt(state.position);
      if ((isMapping || isExplicitPair || state.line === entryLine) && ch2 === 58) {
        isPair = true;
        state.position++;
        skipFlowSeparationSpace(state, nodeIndent);
        if (!isMapping) {
          insertFlowPairMappingEvent(state, entryStart);
          if (!keyWasRead) addEmptyScalarEvent(state);
        } else if (!keyWasRead) addEmptyScalarEvent(state);
        if (!parseNode(state, nodeIndent, CONTEXT_FLOW_IN, false, true)) addEmptyScalarEvent(state);
        skipFlowSeparationSpace(state, nodeIndent);
        if (!isMapping) addPopEvent(state);
      } else if (isMapping && isPair) {
        if (!keyWasRead) addEmptyScalarEvent(state);
        addEmptyScalarEvent(state);
      } else if (isMapping) addEmptyScalarEvent(state);
      else if (isPair) {
        insertFlowPairMappingEvent(state, entryStart);
        if (!keyWasRead) addEmptyScalarEvent(state);
        addEmptyScalarEvent(state);
        addPopEvent(state);
      }
      ch2 = state.input.charCodeAt(state.position);
      if (ch2 === 44) {
        readNext = true;
        state.position++;
      } else readNext = false;
    }
    throwError(state, "unexpected end of the stream within a flow collection");
  }
  function readBlockSequence(state, nodeIndent, props) {
    if (state.firstTabInLine !== -1 || state.input.charCodeAt(state.position) !== 45 || !isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) return false;
    addSequenceEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.BLOCK);
    while (state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) {
      if (state.firstTabInLine !== -1) {
        state.position = state.firstTabInLine;
        throwError(state, "tab characters must not be used in indentation");
      }
      const entryLine = state.line;
      state.position++;
      const hadBreak = skipSeparationSpace(state, true) > 0;
      if (state.firstTabInLine !== -1 && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
      if (hadBreak && state.lineIndent <= nodeIndent) addEmptyScalarEvent(state);
      else parseNode(state, nodeIndent, CONTEXT_BLOCK_IN, false, true);
      skipSeparationSpace(state, true);
      if (state.lineIndent < nodeIndent || state.position >= state.length) break;
      if (state.lineIndent > nodeIndent) throwError(state, "bad indentation of a sequence entry");
      if (state.line === entryLine && state.input.charCodeAt(state.position) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 1))) throwError(state, "bad indentation of a sequence entry");
    }
    addPopEvent(state);
    return true;
  }
  function readBlockMapping(state, nodeIndent, flowIndent, props) {
    let atExplicitKey = false;
    let detected = false;
    let mappingOpened = false;
    let pendingExplicitKey = false;
    if (state.firstTabInLine !== -1) return false;
    let ch = state.input.charCodeAt(state.position);
    while (ch !== 0) {
      if (!atExplicitKey && state.firstTabInLine !== -1) {
        state.position = state.firstTabInLine;
        throwError(state, "tab characters must not be used in indentation");
      }
      const following = state.input.charCodeAt(state.position + 1);
      const entryLine = state.line;
      if ((ch === 63 || ch === 58) && isWsOrEolOrEnd(following)) {
        if (!mappingOpened) {
          addMappingEvent(state, state.position, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, COLLECTION_STYLE.BLOCK);
          mappingOpened = true;
        }
        if (ch === 63) {
          if (atExplicitKey) addEmptyScalarEvent(state);
          detected = true;
          atExplicitKey = true;
        } else if (atExplicitKey) atExplicitKey = false;
        else {
          addEmptyScalarEvent(state);
          detected = true;
          atExplicitKey = false;
        }
        state.position += 1;
        pendingExplicitKey = true;
      } else {
        if (atExplicitKey) {
          addEmptyScalarEvent(state);
          atExplicitKey = false;
        }
        const beforeKey = snapshotState(state);
        if (!parseNode(state, flowIndent, CONTEXT_FLOW_OUT, false, true)) break;
        if (state.line === entryLine) {
          ch = state.input.charCodeAt(state.position);
          while (isWhiteSpace(ch)) ch = state.input.charCodeAt(++state.position);
          if (ch === 58) {
            ch = state.input.charCodeAt(++state.position);
            if (!isWsOrEolOrEnd(ch)) throwError(state, "a whitespace character is expected after the key-value separator within a block mapping");
            if (!mappingOpened) {
              state.events.splice(beforeKey.eventsLength, 0, {
                type: EVENT_ID.MAPPING,
                start: beforeKey.position,
                anchorStart: props.anchorStart,
                anchorEnd: props.anchorEnd,
                tagStart: props.tagStart,
                tagEnd: props.tagEnd,
                style: COLLECTION_STYLE.BLOCK
              });
              mappingOpened = true;
            }
            detected = true;
            atExplicitKey = false;
            pendingExplicitKey = false;
          } else if (detected) throwError(state, "expected ':' after a mapping key");
          else {
            if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
              restoreState(state, beforeKey);
              return false;
            }
            return true;
          }
        } else if (detected) throwError(state, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else {
          if (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1) {
            restoreState(state, beforeKey);
            return false;
          }
          return true;
        }
      }
      if (parseNode(state, nodeIndent, CONTEXT_BLOCK_OUT, true, pendingExplicitKey)) pendingExplicitKey = false;
      if (!atExplicitKey) {
        if (pendingExplicitKey) {
          addEmptyScalarEvent(state);
          pendingExplicitKey = false;
        }
      }
      skipSeparationSpace(state, true);
      ch = state.input.charCodeAt(state.position);
      if ((state.line === entryLine || state.lineIndent > nodeIndent) && ch !== 0) throwError(state, "bad indentation of a mapping entry");
      else if (state.lineIndent < nodeIndent) break;
    }
    if (!detected) return false;
    if (atExplicitKey) addEmptyScalarEvent(state);
    if (mappingOpened) addPopEvent(state);
    return true;
  }
  function parseNode(state, parentIndent, nodeContext, allowToSeek, allowCompact, allowPropertyMapping = true) {
    if (state.depth >= state.maxDepth) throwError(state, `nesting exceeded maxDepth (${state.maxDepth})`);
    state.depth++;
    let indentStatus = 1;
    let atNewLine = false;
    let hasContent = false;
    let propertyStart = null;
    const props = emptyProperties();
    let allowBlockScalars = nodeContext === CONTEXT_BLOCK_OUT || nodeContext === CONTEXT_BLOCK_IN;
    let allowBlockCollections = allowBlockScalars;
    const allowBlockStyles = allowBlockScalars;
    if (allowToSeek && skipSeparationSpace(state, true)) {
      atNewLine = true;
      if (state.lineIndent > parentIndent) indentStatus = 1;
      else if (state.lineIndent === parentIndent) indentStatus = 0;
      else indentStatus = -1;
    }
    if (indentStatus === 1) while (true) {
      const ch = state.input.charCodeAt(state.position);
      if (ch !== 33 && ch !== 38) break;
      if (atNewLine && indentStatus !== 1) break;
      if (atNewLine && allowBlockStyles && (props.tagStart !== NO_RANGE$1 || props.anchorStart !== NO_RANGE$1)) {
        const fallbackState = snapshotState(state);
        const flowIndent = parentIndent + 1;
        if (readBlockMapping(state, state.position - state.lineStart, flowIndent, props) && state.events[fallbackState.eventsLength]?.type === EVENT_ID.MAPPING) {
          state.depth--;
          return true;
        }
        restoreState(state, fallbackState);
      }
      if (atNewLine && (ch === 33 && props.tagStart !== NO_RANGE$1 || ch === 38 && props.anchorStart !== NO_RANGE$1)) break;
      const propertyState = snapshotState(state);
      if (!readTagProperty(state, props, nodeContext === CONTEXT_FLOW_IN) && !readAnchorProperty(state, props)) break;
      if (propertyStart === null) propertyStart = propertyState;
      if (skipSeparationSpace(state, true)) {
        atNewLine = true;
        allowBlockCollections = allowBlockStyles;
        if (state.lineIndent > parentIndent) indentStatus = 1;
        else if (state.lineIndent === parentIndent) indentStatus = 0;
        else indentStatus = -1;
      } else allowBlockCollections = false;
    }
    if (allowBlockCollections) allowBlockCollections = atNewLine || allowCompact;
    if (indentStatus === 1 || nodeContext === CONTEXT_BLOCK_OUT) {
      const flowIndent = nodeContext === CONTEXT_FLOW_IN || nodeContext === CONTEXT_FLOW_OUT ? parentIndent : parentIndent + 1;
      const blockIndent = state.position - state.lineStart;
      if (indentStatus === 1) {
        if (allowBlockCollections && (readBlockSequence(state, blockIndent, props) || readBlockMapping(state, blockIndent, flowIndent, props)) || readFlowCollection(state, flowIndent, props)) hasContent = true;
        else {
          const ch = state.input.charCodeAt(state.position);
          if (propertyStart !== null && allowPropertyMapping && allowBlockStyles && !allowBlockCollections && ch !== 124 && ch !== 62) {
            const fallbackState = snapshotState(state);
            const propertyIndent = propertyStart.position - propertyStart.lineStart;
            restoreState(state, propertyStart);
            if (readBlockMapping(state, propertyIndent, flowIndent, emptyProperties()) && state.events[fallbackState.eventsLength]?.type === EVENT_ID.MAPPING) hasContent = true;
            else restoreState(state, fallbackState);
          }
          if (!hasContent && (allowBlockScalars && readBlockScalar(state, flowIndent, props) || readSingleQuotedScalar(state, flowIndent, props) || readDoubleQuotedScalar(state, flowIndent, props) || readAlias(state, props) || readPlainScalar(state, flowIndent, nodeContext, props))) hasContent = true;
        }
      } else if (indentStatus === 0) hasContent = allowBlockCollections && readBlockSequence(state, blockIndent, props);
    }
    allowBlockScalars = allowBlockScalars && !hasContent;
    if (!hasContent && (props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1 || allowBlockScalars)) {
      addScalarEvent(state, NO_RANGE$1, NO_RANGE$1, props.anchorStart, props.anchorEnd, props.tagStart, props.tagEnd, SCALAR_STYLE.PLAIN);
      hasContent = true;
    }
    state.depth--;
    return hasContent || props.anchorStart !== NO_RANGE$1 || props.tagStart !== NO_RANGE$1;
  }
  function readDirective(state) {
    if (state.lineIndent > 0 || state.input.charCodeAt(state.position) !== 37) return false;
    state.position++;
    const nameStart = state.position;
    while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
    const name = state.input.slice(nameStart, state.position);
    const args = [];
    if (name.length === 0) throwError(state, "directive name must not be less than one character in length");
    while (state.input.charCodeAt(state.position) !== 0 && !isEol(state.input.charCodeAt(state.position))) {
      while (isWhiteSpace(state.input.charCodeAt(state.position))) state.position++;
      if (state.input.charCodeAt(state.position) === 35 || isEol(state.input.charCodeAt(state.position)) || state.input.charCodeAt(state.position) === 0) break;
      const start = state.position;
      while (state.input.charCodeAt(state.position) !== 0 && !isWsOrEol(state.input.charCodeAt(state.position))) state.position++;
      args.push(state.input.slice(start, state.position));
    }
    if (isEol(state.input.charCodeAt(state.position))) consumeLineBreak(state);
    if (name === "YAML") {
      if (state.directives.some((directive) => directive.kind === "yaml")) throwError(state, "duplication of %YAML directive");
      if (args.length !== 1) throwError(state, "YAML directive accepts exactly one argument");
      const match = /^([0-9]+)\.([0-9]+)$/.exec(args[0]);
      if (match === null) throwError(state, "ill-formed argument of the YAML directive");
      if (parseInt(match[1], 10) !== 1) throwError(state, "unacceptable YAML version of the document");
      state.directives.push({
        kind: "yaml",
        version: args[0]
      });
    } else if (name === "TAG") {
      if (args.length !== 2) throwError(state, "TAG directive accepts exactly two arguments");
      const [handle, prefix] = args;
      if (!PATTERN_TAG_HANDLE.test(handle)) throwError(state, "ill-formed tag handle (first argument) of the TAG directive");
      if (HAS_OWN.call(state.tagHandlers, handle)) throwError(state, `there is a previously declared suffix for "${handle}" tag handle`);
      if (!PATTERN_TAG_PREFIX.test(prefix)) throwError(state, "ill-formed tag prefix (second argument) of the TAG directive");
      state.tagHandlers[handle] = prefix;
      state.directives.push({
        kind: "tag",
        handle,
        prefix
      });
    }
    return true;
  }
  function readDocument(state) {
    state.directives = [];
    state.tagHandlers = /* @__PURE__ */ Object.create(null);
    let hasDirectives = false;
    skipSeparationSpace(state, true);
    while (readDirective(state)) {
      hasDirectives = true;
      skipSeparationSpace(state, true);
    }
    let explicitStart = false;
    let explicitEnd = false;
    let allowCompact = true;
    if (state.lineIndent === 0 && state.input.charCodeAt(state.position) === 45 && state.input.charCodeAt(state.position + 1) === 45 && state.input.charCodeAt(state.position + 2) === 45 && isWsOrEolOrEnd(state.input.charCodeAt(state.position + 3))) {
      explicitStart = true;
      const markerLine = state.line;
      state.position += 3;
      skipSeparationSpace(state, true);
      allowCompact = state.line > markerLine;
    } else if (hasDirectives) throwError(state, "directives end mark is expected");
    const documentEventIndex = state.events.length;
    if (!explicitStart && state.position === state.lineStart && state.input.charCodeAt(state.position) === 46 && testDocumentSeparator(state)) {
      const markerLine = state.line;
      state.position += 3;
      skipSeparationSpace(state, true);
      if (state.line === markerLine && state.position < state.length) throwError(state, "end of the stream or a document separator is expected");
      return;
    }
    addDocumentEvent(state, explicitStart, false);
    if (!parseNode(state, state.lineIndent - 1, CONTEXT_BLOCK_OUT, false, allowCompact, allowCompact)) addEmptyScalarEvent(state);
    skipSeparationSpace(state, true);
    if (state.position === state.lineStart && testDocumentSeparator(state)) {
      explicitEnd = state.input.charCodeAt(state.position) === 46;
      if (explicitEnd) {
        const markerLine = state.line;
        state.position += 3;
        skipSeparationSpace(state, true);
        if (state.line === markerLine && state.position < state.length) throwError(state, "end of the stream or a document separator is expected");
      }
    }
    const documentEvent = state.events[documentEventIndex];
    if (documentEvent?.type === EVENT_ID.DOCUMENT) documentEvent.explicitEnd = explicitEnd;
    addPopEvent(state);
    if (!explicitEnd && state.position < state.length && !testDocumentBoundary(state)) throwError(state, "end of the stream or a document separator is expected");
  }
  function parseEvents(input, options) {
    const length = input.length;
    const state = {
      ...DEFAULT_PARSER_OPTIONS,
      ...options,
      input: `${input}\0`,
      length,
      position: 0,
      line: 0,
      lineStart: 0,
      lineIndent: 0,
      firstTabInLine: -1,
      depth: 0,
      directives: [],
      tagHandlers: /* @__PURE__ */ Object.create(null),
      events: []
    };
    const nullpos = input.indexOf("\0");
    if (nullpos !== -1) YAMLException.throwAt(input, nullpos, "null byte is not allowed in input", state.filename);
    while (state.position < state.length) {
      skipByteOrderMark(state);
      skipSeparationSpace(state, true);
      if (state.position >= state.length) break;
      const documentStart = state.position;
      readDocument(state);
      if (state.position === documentStart)
        throwError(state, "can not read a document");
    }
    return state.events;
  }
  var DEFAULT_LOAD_OPTIONS = {
    ...DEFAULT_PARSER_OPTIONS,
    ...DEFAULT_CONSTRUCTOR_OPTIONS
  };
  function loadDocuments(input, options = {}) {
    const opts = {
      ...DEFAULT_LOAD_OPTIONS,
      ...options
    };
    const source = String(input);
    const PARSER_OPT_KEYS = Object.keys(DEFAULT_PARSER_OPTIONS);
    const CONSTRUCTOR_OPT_KEYS = Object.keys(DEFAULT_CONSTRUCTOR_OPTIONS);
    return constructFromEvents(parseEvents(source, pick(opts, PARSER_OPT_KEYS)), {
      ...pick(opts, CONSTRUCTOR_OPT_KEYS),
      source
    });
  }
  function load(input, options) {
    const documents = loadDocuments(input, options);
    if (documents.length === 0) throw new YAMLException("expected a document, but the input is empty");
    if (documents.length === 1) return documents[0];
    throw new YAMLException("expected a single document in the stream, but found more");
  }
  function hasBit(mask, bit) {
    return (mask & 1 << bit) !== 0;
  }
  var DEFAULT_SCALAR_STYLE_RULES = {
    applyQuoteFlowKeysOption,
    doubleQuoteForInvisibles,
    doubleQuoteWhitespaceOnly,
    applyForceQuotesOption,
    tryLongOrMultilineAsBlock,
    forbidRootBlockScalarWithIndentIndicator,
    quoteInvalidPlain,
    fallbackToDoubleQuoted
  };
  function _preferredQuotedStyle(layout) {
    if (layout.presenterOptions.quoteStyle === "single" && hasBit(layout.allowedStylesMask, SCALAR_STYLE.SINGLE_QUOTED)) return SCALAR_STYLE.SINGLE_QUOTED;
    return SCALAR_STYLE.DOUBLE_QUOTED;
  }
  function applyQuoteFlowKeysOption(layout) {
    if (!layout.presenterOptions.quoteFlowKeys) return;
    if (!layout.isKey || !layout.flowOnly || layout.style !== SCALAR_STYLE.PLAIN) return;
    layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
  }
  function doubleQuoteForInvisibles(layout) {
    if (layout.style === SCALAR_STYLE.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(layout.node.value)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
  }
  function doubleQuoteWhitespaceOnly(layout) {
    if (layout.style === SCALAR_STYLE.PLAIN && /^\s+$/.test(layout.node.value)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
  }
  function applyForceQuotesOption(layout) {
    if (!layout.presenterOptions.forceQuotes) return;
    if (layout.isKey || layout.style !== SCALAR_STYLE.PLAIN) return;
    if (layout.node.tag !== layout.presenterOptions.schema.defaultScalarTag.tagName) return;
    layout.style = layout.node.value.includes("\n") ? SCALAR_STYLE.DOUBLE_QUOTED : _preferredQuotedStyle(layout);
  }
  function tryLongOrMultilineAsBlock(layout) {
    if (layout.style !== SCALAR_STYLE.PLAIN || layout.isKey) return;
    const value = layout.node.value;
    const multiline = value.indexOf("\n") !== -1;
    if (!hasBit(layout.allowedStylesMask, SCALAR_STYLE.LITERAL_BLOCK)) {
      if (multiline) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
      return;
    }
    const w2 = layout.presenterOptions.lineWidth;
    if (w2 === -1) {
      if (multiline) layout.style = SCALAR_STYLE.LITERAL_BLOCK;
      return;
    }
    const availableWidth = Math.max(Math.min(w2, 40), w2 - layout.shiftOfContent);
    let position = 0;
    let shouldFold = false;
    while (position <= value.length) {
      let lineEnd = value.length;
      const nextLineBreak = value.indexOf("\n", position);
      if (nextLineBreak !== -1) lineEnd = nextLineBreak;
      const line = value.slice(position, lineEnd);
      if (line.length > availableWidth && line[0] !== " " && / [^ \t]/.test(line)) shouldFold = true;
      if (nextLineBreak === -1) break;
      position = nextLineBreak + 1;
    }
    if (shouldFold) layout.style = SCALAR_STYLE.FOLDED_BLOCK;
    else if (multiline) layout.style = SCALAR_STYLE.LITERAL_BLOCK;
  }
  function forbidRootBlockScalarWithIndentIndicator(layout) {
    if (layout.parent !== null) return;
    if (layout.style !== SCALAR_STYLE.LITERAL_BLOCK && layout.style !== SCALAR_STYLE.FOLDED_BLOCK) return;
    if (/^\n* /.test(layout.node.value)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
  }
  function quoteInvalidPlain(layout) {
    if (layout.style === SCALAR_STYLE.PLAIN && !hasBit(layout.allowedStylesMask, SCALAR_STYLE.PLAIN)) layout.style = _preferredQuotedStyle(layout);
  }
  function fallbackToDoubleQuoted(layout) {
    if (!hasBit(layout.allowedStylesMask, layout.style)) layout.style = SCALAR_STYLE.DOUBLE_QUOTED;
  }
  var SRC_C_PRINTABLE = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]";
  var SRC_B_CHAR = "[\\n\\r]";
  var SRC_C_BYTE_ORDER_MARK = "\\uFEFF";
  var SRC_S_WHITE = "[ \\t]";
  var SRC_NB_CHAR = `(?:(?!(?:${SRC_B_CHAR}|${SRC_C_BYTE_ORDER_MARK}))${SRC_C_PRINTABLE})`;
  var SRC_NS_CHAR = `(?:(?!${SRC_S_WHITE})${SRC_NB_CHAR})`;
  var SRC_NB_JSON = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]";
  var SRC_C_INDICATOR = "[-?:,\\[\\]{}#&*!|>'\"%@`]";
  var SRC_C_FLOW_INDICATOR = "[,\\[\\]{}]";
  var SRC_NS_PLAIN_SAFE_FLOW_OUT = SRC_NS_CHAR;
  var SRC_NS_PLAIN_SAFE_FLOW_IN = `(?:(?!${SRC_C_FLOW_INDICATOR})${SRC_NS_CHAR})`;
  var SRC_NS_PLAIN_FIRST_FLOW_OUT = `(?:(?:(?!${SRC_C_INDICATOR})${SRC_NS_CHAR})|[?:-](?=${SRC_NS_PLAIN_SAFE_FLOW_OUT}))`;
  var SRC_NS_PLAIN_FIRST_FLOW_IN = `(?:(?:(?!${SRC_C_INDICATOR})${SRC_NS_CHAR})|[?:-](?=${SRC_NS_PLAIN_SAFE_FLOW_IN}))`;
  var SRC_NS_PLAIN_CHAR_FLOW_OUT = `(?:(?:(?![:#])${SRC_NS_PLAIN_SAFE_FLOW_OUT})|:(?=${SRC_NS_PLAIN_SAFE_FLOW_OUT}))#*`;
  var SRC_NS_PLAIN_CHAR_FLOW_IN = `(?:(?:(?![:#])${SRC_NS_PLAIN_SAFE_FLOW_IN})|:(?=${SRC_NS_PLAIN_SAFE_FLOW_IN}))#*`;
  var SRC_NB_NS_PLAIN_IN_LINE_FLOW_OUT = `(?:${SRC_S_WHITE}*${SRC_NS_PLAIN_CHAR_FLOW_OUT})*`;
  var SRC_NB_NS_PLAIN_IN_LINE_FLOW_IN = `(?:${SRC_S_WHITE}*${SRC_NS_PLAIN_CHAR_FLOW_IN})*`;
  var SRC_NS_PLAIN_ONE_LINE_FLOW_OUT = `${SRC_NS_PLAIN_FIRST_FLOW_OUT}#*${SRC_NB_NS_PLAIN_IN_LINE_FLOW_OUT}`;
  var SRC_NS_PLAIN_ONE_LINE_FLOW_IN = `${SRC_NS_PLAIN_FIRST_FLOW_IN}#*${SRC_NB_NS_PLAIN_IN_LINE_FLOW_IN}`;
  var SRC_NS_PLAIN_ONE_LINE_BLOCK_KEY = SRC_NS_PLAIN_ONE_LINE_FLOW_OUT;
  var SRC_NS_PLAIN_ONE_LINE_FLOW_KEY = SRC_NS_PLAIN_ONE_LINE_FLOW_IN;
  var SRC_S_NS_PLAIN_NEXT_LINE_FLOW_OUT = `\\n+${SRC_NS_PLAIN_CHAR_FLOW_OUT}${SRC_NB_NS_PLAIN_IN_LINE_FLOW_OUT}`;
  var SRC_S_NS_PLAIN_NEXT_LINE_FLOW_IN = `\\n+${SRC_NS_PLAIN_CHAR_FLOW_IN}${SRC_NB_NS_PLAIN_IN_LINE_FLOW_IN}`;
  var SRC_NS_PLAIN_MULTI_LINE_FLOW_OUT = `${SRC_NS_PLAIN_ONE_LINE_FLOW_OUT}(?:${SRC_S_NS_PLAIN_NEXT_LINE_FLOW_OUT})*`;
  var SRC_NS_PLAIN_MULTI_LINE_FLOW_IN = `${SRC_NS_PLAIN_ONE_LINE_FLOW_IN}(?:${SRC_S_NS_PLAIN_NEXT_LINE_FLOW_IN})*`;
  var NS_PLAIN_FLOW_OUT = new RegExp(`^(?:${SRC_NS_PLAIN_MULTI_LINE_FLOW_OUT})$`, "u");
  var NS_PLAIN_FLOW_IN = new RegExp(`^(?:${SRC_NS_PLAIN_MULTI_LINE_FLOW_IN})$`, "u");
  var NS_PLAIN_BLOCK_KEY = new RegExp(`^(?:${SRC_NS_PLAIN_ONE_LINE_BLOCK_KEY})$`, "u");
  var NS_PLAIN_FLOW_KEY = new RegExp(`^(?:${SRC_NS_PLAIN_ONE_LINE_FLOW_KEY})$`, "u");
  var NB_SINGLE_ONE_LINE = new RegExp(`^(?:${SRC_NB_JSON})*$`, "u");
  var NB_SINGLE_MULTI_LINE = new RegExp(`^(?:${SRC_NB_JSON}|\\n)*$`, "u");
  var BLOCK_SCALAR_CONTENT = new RegExp(`^(?:${SRC_NB_CHAR}|\\n)*$`, "u");
  var DEFAULT_PRESENTER_OPTIONS = {
    indent: 2,
    seqNoIndent: false,
    seqInlineFirst: true,
    lineWidth: 80,
    flowBracketPadding: false,
    flowSkipCommaSpace: false,
    flowSkipColonSpace: false,
    quoteFlowKeys: false,
    quoteStyle: "single",
    forceQuotes: false,
    scalarStyleRules: Object.keys(DEFAULT_SCALAR_STYLE_RULES).map((name) => Reflect.get(DEFAULT_SCALAR_STYLE_RULES, name)),
    tagBeforeAnchor: false
  };
  var DEFAULT_DUMP_OPTIONS = {
    ...DEFAULT_PRESENTER_OPTIONS,
    schema: DUMP_SCHEMA,
    skipInvalid: false,
    noRefs: false,
    flowLevel: -1,
    sortKeys: false,
    transform: () => {
    }
  };
  var EVENT_DOCUMENT = EVENT_ID.DOCUMENT;
  var EVENT_SEQUENCE = EVENT_ID.SEQUENCE;
  var EVENT_MAPPING = EVENT_ID.MAPPING;
  var EVENT_SCALAR = EVENT_ID.SCALAR;
  var EVENT_ALIAS = EVENT_ID.ALIAS;
  var EVENT_POP = EVENT_ID.POP;
  var SCALAR_STYLE_PLAIN = SCALAR_STYLE.PLAIN;
  var SCALAR_STYLE_SINGLE_QUOTED = SCALAR_STYLE.SINGLE_QUOTED;
  var SCALAR_STYLE_DOUBLE_QUOTED = SCALAR_STYLE.DOUBLE_QUOTED;
  var SCALAR_STYLE_LITERAL_BLOCK = SCALAR_STYLE.LITERAL_BLOCK;
  var SCALAR_STYLE_FOLDED_BLOCK = SCALAR_STYLE.FOLDED_BLOCK;
  var COLLECTION_STYLE_BLOCK = COLLECTION_STYLE.BLOCK;
  var COLLECTION_STYLE_FLOW = COLLECTION_STYLE.FLOW;
  var CHOMPING_CLIP = CHOMPING_MODE.CLIP;
  var CHOMPING_STRIP = CHOMPING_MODE.STRIP;
  var CHOMPING_KEEP = CHOMPING_MODE.KEEP;

  // ../shared/src/config.ts
  var DEFAULT_YARN_BUILD_CONFIGURATION_FILENAME = `.yarnbuildrc.yml`;
  var DEFAULT_IGNORE_FILE = ".bundleignore";
  var PLUGIN_VERSION = "0.9.1";
  var isYarnBuildConfiguration = t.isObject({
    folders: t.isObject({
      input: t.isOneOf([t.isString(), t.isArray(t.isString())]),
      output: t.isNullable(t.isOneOf([t.isString(), t.isArray(t.isString())]))
    }),
    exclude: t.isArray(t.isString()),
    bail: t.isBoolean(),
    hideYarnBuildBadge: t.isBoolean(),
    ignoreFile: t.isString()
  });
  var isPartialYarnBuildConfiguration = t.isObject({
    folders: t.isOptional(
      t.isObject({
        input: t.isOptional(t.isOneOf([t.isString(), t.isArray(t.isString())])),
        output: t.isOptional(
          t.isNullable(t.isOneOf([t.isString(), t.isArray(t.isString())]))
        )
      })
    ),
    exclude: t.isOptional(t.isArray(t.isString())),
    bail: t.isOptional(t.isBoolean()),
    hideYarnBuildBadge: t.isOptional(t.isBoolean()),
    ignoreFile: t.isOptional(t.isString())
  });
  var isYarnBuildManifestConfiguration = t.isObject({
    input: t.isOptional(t.isOneOf([t.isString(), t.isArray(t.isString())])),
    output: t.isOptional(
      t.isNullable(t.isOneOf([t.isString(), t.isArray(t.isString())]))
    ),
    tsconfig: t.isOptional(t.isString())
  });
  var DEFAULT_CONFIG = {
    folders: {
      input: ".",
      output: null
    },
    exclude: [],
    bail: true,
    hideYarnBuildBadge: false,
    ignoreFile: DEFAULT_IGNORE_FILE
  };
  async function getConfiguration(configuration) {
    const rcFilename = DEFAULT_YARN_BUILD_CONFIGURATION_FILENAME;
    const rcPath = import_fslib.ppath.join(
      configuration.projectCwd || configuration.startingCwd,
      rcFilename
    );
    if (import_fslib.xfs.existsSync(rcPath)) {
      const content = await import_fslib.xfs.readFilePromise(rcPath, `utf8`);
      const errors = [];
      try {
        const isEmpty = !/^\s*[^\s#]/m.test(content);
        const configOnDisk = isEmpty ? {} : load(content, { schema: JSON_SCHEMA }) ?? {};
        if (isPartialYarnBuildConfiguration(configOnDisk, { errors })) {
          return configOnDisk;
        }
        console.warn(
          `Ignoring ${rcPath} and using the default configuration: ${errors.join("; ")}`
        );
      } catch {
        let tip = ``;
        if (content.match(/^\s+(?!-)[^:]+\s+\S+/m))
          tip = ` (config is corrupted, please check it matches the shape in the yarn.build readme.`;
        throw new Error(
          `Parse error when loading ${rcPath}; please check it's proper Yaml${tip}`
        );
      }
    }
    return DEFAULT_CONFIG;
  }
  async function GetPluginConfiguration(configuration) {
    const data = await getConfiguration(configuration);
    return {
      ...DEFAULT_CONFIG,
      ...data,
      folders: {
        ...DEFAULT_CONFIG.folders,
        ...data.folders
      }
    };
  }
  function getWorkspaceConfiguration(packageJsonManifest) {
    const configuration = {
      ...packageJsonManifest["yarn.build"]
    };
    if (isYarnBuildManifestConfiguration(configuration)) {
      return configuration;
    }
    return {};
  }

  // ../shared/src/supervisor/index.ts
  var import_core14 = __require("@yarnpkg/core");
  var import_is_ci = __toESM(require_is_ci(), 1);
  var import_os2 = __require("os");
  var import_fslib2 = __require("@yarnpkg/fslib");

  // ../../../.yarn/cache/globby-npm-17.0.0-88b55a40e2-574167c29a.zip/node_modules/globby/index.js
  var import_node_fs3 = __toESM(__require("fs"), 1);
  var import_node_process2 = __toESM(__require("process"), 1);
  var import_node_path4 = __toESM(__require("path"), 1);
  var import_fast_glob3 = __toESM(require_out4(), 1);

  // ../../../.yarn/cache/globby-npm-17.0.0-88b55a40e2-574167c29a.zip/node_modules/globby/ignore.js
  var import_node_fs2 = __toESM(__require("fs"), 1);
  var import_node_process = __toESM(__require("process"), 1);
  var import_node_path3 = __toESM(__require("path"), 1);
  var import_node_os = __toESM(__require("os"), 1);
  var import_fast_glob2 = __toESM(require_out4(), 1);
  var import_ignore2 = __toESM(require_ignore(), 1);

  // ../../../.yarn/cache/is-path-inside-npm-4.0.0-2af2bde69d-51188d7e2b.zip/node_modules/is-path-inside/index.js
  var import_node_path = __toESM(__require("path"), 1);
  function isPathInside(childPath, parentPath) {
    const relation = import_node_path.default.relative(parentPath, childPath);
    return Boolean(
      relation && relation !== ".." && !relation.startsWith(`..${import_node_path.default.sep}`) && relation !== import_node_path.default.resolve(childPath)
    );
  }

  // ../../../.yarn/cache/globby-npm-17.0.0-88b55a40e2-574167c29a.zip/node_modules/globby/ignore.js
  var import_micromatch2 = __toESM(require_micromatch(), 1);

  // ../../../.yarn/cache/globby-npm-17.0.0-88b55a40e2-574167c29a.zip/node_modules/globby/utilities.js
  var import_node_buffer = __require("buffer");
  var import_node_fs = __toESM(__require("fs"), 1);
  var import_node_path2 = __toESM(__require("path"), 1);
  var import_node_url2 = __require("url");
  var import_node_util2 = __require("util");
  var import_fast_glob = __toESM(require_out4(), 1);

  // ../../../.yarn/cache/unicorn-magic-npm-0.4.1-b0970afa98-cfca4505b0.zip/node_modules/unicorn-magic/node.js
  var import_node_util = __require("util");
  var import_node_child_process = __require("child_process");
  var import_node_url = __require("url");
  var execFileOriginal = (0, import_node_util.promisify)(import_node_child_process.execFile);
  function toPath(urlOrPath) {
    return urlOrPath instanceof URL ? (0, import_node_url.fileURLToPath)(urlOrPath) : urlOrPath;
  }
  var TEN_MEGABYTES_IN_BYTES = 10 * 1024 * 1024;

  // ../../../.yarn/cache/globby-npm-17.0.0-88b55a40e2-574167c29a.zip/node_modules/globby/utilities.js
  var import_ignore = __toESM(require_ignore(), 1);
  var import_micromatch = __toESM(require_micromatch(), 1);
  var unescapePath = (pattern) => pattern.replaceAll(/\\(?<character>[^/])/gu, "$<character>");
  var escapeLiteralPatternText = (pattern) => pattern.replaceAll(/\\[^/]|["'`\u{A0}\u{FEFF}]/gu, (text) => text.startsWith("\\") ? text : `\\${text}`);
  var expandBraces = (pattern) => {
    const escaped = escapeLiteralPatternText(pattern);
    const alternatives = import_micromatch.default.braces(escaped, { expand: true, nodupes: true, keepEscaping: true }).filter(Boolean);
    return alternatives.length === 1 && unescapePath(alternatives[0]) === unescapePath(pattern) ? [pattern] : alternatives;
  };
  var isNegativePattern = (pattern) => pattern[0] === "!";
  var isNegativeGlob = (pattern) => isNegativePattern(pattern) && pattern[1] !== "(";
  var toFileSystemPath = (urlOrPath) => {
    try {
      return typeof urlOrPath === "string" && urlOrPath.startsWith("file:") ? (0, import_node_url2.fileURLToPath)(urlOrPath) : toPath(urlOrPath);
    } catch {
      return urlOrPath;
    }
  };
  var assertStringArray = (values, name) => {
    if (values.some((value) => typeof value !== "string" || value === "")) {
      throw new TypeError(`${name} must be a non-empty string or an array of non-empty strings`);
    }
  };
  var toIgnorePatterns = (ignore) => {
    const patterns = ignore ? [ignore].flat() : [];
    if (patterns.some((pattern) => typeof pattern !== "string")) {
      throw new TypeError("The `ignore` option must be a string or an array of strings");
    }
    return patterns.filter((pattern) => pattern !== "" && !isNegativeGlob(pattern));
  };
  var toPatternsArray = (patterns, name = "Patterns") => {
    patterns = [patterns].flat();
    assertStringArray(patterns, name);
    return patterns;
  };
  var normalizeCwdOption = (cwd) => {
    if (!cwd) {
      return void 0;
    }
    const filePath = toFileSystemPath(cwd);
    if (typeof filePath !== "string") {
      throw new TypeError("The `cwd` option must be a path or a `file:` URL");
    }
    return filePath;
  };
  var checkCwdOption = (cwd, fsImplementation) => {
    if (!cwd) {
      return;
    }
    const statSyncMethod = getStatSyncMethod(fsImplementation);
    let stats;
    try {
      stats = statSyncMethod(cwd);
    } catch {
      return;
    }
    checkCwdStats(cwd, stats);
  };
  var checkCwdStats = (cwd, stats) => {
    if (stats?.isDirectory() === false) {
      throw new Error(`The \`cwd\` option must be a path to a directory, got: ${cwd}`);
    }
  };
  var checkCwdOptionAsync = async (cwd, fsImplementation) => {
    if (!cwd) {
      return;
    }
    let stats;
    try {
      stats = await getAsyncStatMethod(fsImplementation)(cwd);
    } catch {
      return;
    }
    checkCwdStats(cwd, stats);
  };
  var toPosixPath = (value) => import_node_path2.default.sep === "/" ? value : value.split(import_node_path2.default.sep).join("/");
  var normalizeAbsolutePatternToRelative = (pattern) => {
    if (!pattern.startsWith("/")) {
      return pattern;
    }
    const inner = pattern.slice(1);
    const firstSlashIndex = inner.indexOf("/");
    const firstSegment = firstSlashIndex > 0 ? inner.slice(0, firstSlashIndex) : inner;
    return firstSlashIndex > 0 && !import_fast_glob.default.isDynamicPattern(firstSegment) ? pattern : inner;
  };
  var absolutePrefixesMatch = (positivePrefix, negativePrefix) => negativePrefix.startsWith(positivePrefix) || positivePrefix.startsWith(negativePrefix);
  var getStaticAbsolutePathPrefix = (pattern) => {
    if (!import_node_path2.default.isAbsolute(pattern)) {
      return void 0;
    }
    const staticSegments = [];
    for (const segment of pattern.split("/")) {
      if (!segment) {
        continue;
      }
      if (import_fast_glob.default.isDynamicPattern(segment)) {
        break;
      }
      staticSegments.push(segment);
    }
    return staticSegments.length === 0 ? void 0 : import_node_path2.default.posix.normalize(`/${staticSegments.join("/")}/`);
  };
  var normalizeNegativePattern = (pattern, positiveAbsolutePathPrefixes = [], hasRelativePositivePattern = false) => {
    if (!pattern.startsWith("/")) {
      return pattern;
    }
    const normalizedPattern = normalizeAbsolutePatternToRelative(pattern);
    if (normalizedPattern !== pattern) {
      return normalizedPattern;
    }
    if (hasRelativePositivePattern) {
      return pattern.slice(1);
    }
    const negativeAbsolutePathPrefix = getStaticAbsolutePathPrefix(pattern);
    const preserveAsAbsolutePattern = negativeAbsolutePathPrefix !== void 0 && positiveAbsolutePathPrefixes.some((positiveAbsolutePathPrefix) => absolutePrefixesMatch(positiveAbsolutePathPrefix, negativeAbsolutePathPrefix));
    return preserveAsAbsolutePattern ? pattern : pattern.slice(1);
  };
  var bindFsMethod = (object, methodName) => {
    const method = object?.[methodName];
    return typeof method === "function" ? method.bind(object) : void 0;
  };
  var FILE_SYSTEM_METHODS = ["lstat", "lstatSync", "stat", "statSync", "readdir", "readdirSync", "readFile", "readFileSync", "realpath", "realpathSync"];
  var toSearchFileSystem = (fsImplementation) => {
    if (!fsImplementation || typeof fsImplementation !== "object") {
      return void 0;
    }
    const searchFileSystem = {};
    for (const name of FILE_SYSTEM_METHODS) {
      const method = bindFsMethod(fsImplementation, name);
      if (method) {
        searchFileSystem[name] = method;
      }
    }
    if (fsImplementation.promises) {
      searchFileSystem.promises = fsImplementation.promises;
    }
    return searchFileSystem;
  };
  var filterDirectoryReads = (fileSystem, mayRead) => {
    const { readdir = import_node_fs.default.readdir, readdirSync = import_node_fs.default.readdirSync } = fileSystem ?? {};
    return {
      ...fileSystem,
      readdir(directory, ...arguments_) {
        if (!mayRead(directory)) {
          const callback = arguments_.at(-1);
          queueMicrotask(() => callback(null, []));
          return;
        }
        readdir(directory, ...arguments_);
      },
      readdirSync(directory, ...arguments_) {
        return mayRead(directory) ? readdirSync(directory, ...arguments_) : [];
      }
    };
  };
  var promisifyFsMethod = (object, methodName) => {
    const bound = bindFsMethod(object, methodName);
    if (!bound) {
      return void 0;
    }
    return (...arguments_) => new Promise((resolve2, reject) => {
      const result = bound(...arguments_, (error, value) => {
        if (error) {
          reject(error);
          return;
        }
        resolve2(value);
      });
      if (typeof result?.then === "function") {
        result.then((value) => {
          if (value !== void 0) {
            resolve2(value);
          }
        }, reject);
      }
    });
  };
  var normalizeDirectoryPatternForFastGlob = (pattern) => {
    if (!pattern.endsWith("/")) {
      return pattern;
    }
    const trimmedPattern = pattern.replace(/(?<!\/)\/+$/u, "");
    if (!trimmedPattern) {
      return "/**";
    }
    if (trimmedPattern === "**") {
      return "**/**";
    }
    const recursivePrefix = trimmedPattern.includes("/") ? "" : "**/";
    return `${recursivePrefix}${trimmedPattern}/**`;
  };
  var getParentDirectoryPrefix = (pattern) => {
    const normalizedPattern = isNegativePattern(pattern) ? pattern.slice(1) : pattern;
    const match = normalizedPattern.match(/^(?:\.\.(?:\/|$))+/u);
    return match ? `${match[0].replace(/(?<!\/)\/+$/u, "")}/` : "";
  };
  var adjustIgnorePatternsForParentDirectories = (patterns, ignorePatterns) => {
    if (patterns.length === 0 || ignorePatterns.length === 0) {
      return ignorePatterns;
    }
    const parentPrefixes = patterns.map((pattern) => getParentDirectoryPrefix(pattern));
    const firstPrefix = parentPrefixes[0];
    if (!firstPrefix) {
      return ignorePatterns;
    }
    const allSamePrefix = parentPrefixes.every((prefix) => prefix === firstPrefix);
    if (!allSamePrefix) {
      return ignorePatterns;
    }
    return ignorePatterns.map(
      (pattern) => (
        // Only adjust patterns starting with **/; they cannot already have a parent reference.
        pattern.startsWith("**/") ? firstPrefix + pattern : pattern
      )
    );
  };
  var getCustomAsyncFsMethod = (fsImplementation, name) => bindFsMethod(fsImplementation?.promises, name) ?? promisifyFsMethod(fsImplementation, name) ?? bindFsMethod(fsImplementation, `${name}Sync`);
  var getAsyncFsMethod = (fsImplementation, name) => getCustomAsyncFsMethod(fsImplementation, name) ?? bindFsMethod(import_node_fs.default.promises, name);
  var getFallbackAsyncLstat = (stat) => {
    const lstat = bindFsMethod(import_node_fs.default.promises, "lstat");
    if (!stat) {
      return lstat;
    }
    return async (filePath) => {
      try {
        const stats = await lstat(filePath);
        if (stats.isSymbolicLink()) {
          return stats;
        }
      } catch (error) {
        if (error?.code !== "ENOENT" && error?.code !== "ENOTDIR") {
          throw error;
        }
      }
      return stat(filePath);
    };
  };
  var toAsyncSearchFileSystem = (fsImplementation) => {
    if (!fsImplementation) {
      return void 0;
    }
    const getSearchMethod = (name) => promisifyFsMethod(fsImplementation, name) ?? getCustomAsyncFsMethod(fsImplementation, name);
    const stat = getSearchMethod("stat");
    const lstat = getSearchMethod("lstat") ?? (stat && getFallbackAsyncLstat(stat));
    return {
      ...fsImplementation,
      ...stat && { stat: (0, import_node_util2.callbackify)(async (filePath) => stat(filePath)) },
      ...lstat && { lstat: (0, import_node_util2.callbackify)(async (filePath) => lstat(filePath)) }
    };
  };
  var getCustomSyncFsMethod = (fsImplementation, name) => bindFsMethod(fsImplementation, `${name}Sync`);
  var getSyncFsMethod = (fsImplementation, name) => getCustomSyncFsMethod(fsImplementation, name) ?? bindFsMethod(import_node_fs.default, `${name}Sync`);
  var getAsyncRealpathMethod = (fsImplementation) => getAsyncFsMethod(fsImplementation, "realpath");
  var getAsyncStatMethod = (fsImplementation) => getAsyncFsMethod(fsImplementation, "stat");
  var getStatSyncMethod = (fsImplementation) => getSyncFsMethod(fsImplementation, "stat");
  var getReadFileMethod = (fsImplementation) => getAsyncFsMethod(fsImplementation, "readFile");
  var getReadFileSyncMethod = (fsImplementation) => getSyncFsMethod(fsImplementation, "readFile");
  var getAsyncLstatMethod = (fsImplementation) => getCustomAsyncFsMethod(fsImplementation, "lstat") ?? getFallbackAsyncLstat(getCustomAsyncFsMethod(fsImplementation, "stat"));
  var getLstatSyncMethod = (fsImplementation) => {
    const customLstat = getCustomSyncFsMethod(fsImplementation, "lstat");
    if (customLstat) {
      return customLstat;
    }
    const lstat = bindFsMethod(import_node_fs.default, "lstatSync");
    const stat = getCustomSyncFsMethod(fsImplementation, "stat");
    if (!stat) {
      return lstat;
    }
    return (filePath) => {
      try {
        const stats = lstat(filePath);
        if (stats.isSymbolicLink()) {
          return stats;
        }
      } catch (error) {
        if (error?.code !== "ENOENT" && error?.code !== "ENOTDIR") {
          throw error;
        }
      }
      return stat(filePath);
    };
  };
  var toSyncSearchFileSystem = (fsImplementation) => !fsImplementation?.statSync || fsImplementation.lstatSync ? fsImplementation : { ...fsImplementation, lstatSync: getLstatSyncMethod(fsImplementation) };
  var hasGitDirectory = (stats) => Boolean(stats?.isDirectory?.() || stats?.isFile?.());
  var buildPathChain = (startPath, rootPath) => {
    const chain = [];
    let currentPath = startPath;
    chain.push(currentPath);
    while (currentPath !== rootPath) {
      const parentPath = import_node_path2.default.dirname(currentPath);
      if (parentPath === currentPath) {
        break;
      }
      currentPath = parentPath;
      chain.push(currentPath);
    }
    return chain;
  };
  var findGitRootInChain = async (paths, statMethod) => {
    for (const directory of paths) {
      const gitPath = import_node_path2.default.join(directory, ".git");
      try {
        const stats = await statMethod(gitPath);
        if (hasGitDirectory(stats)) {
          return directory;
        }
      } catch {
      }
    }
    return void 0;
  };
  var findGitRootSync = (cwd, fsImplementation) => {
    if (typeof cwd !== "string") {
      throw new TypeError("cwd must be a string");
    }
    const statSyncMethod = getStatSyncMethod(fsImplementation);
    const currentPath = import_node_path2.default.resolve(cwd);
    const { root } = import_node_path2.default.parse(currentPath);
    const chain = buildPathChain(currentPath, root);
    for (const directory of chain) {
      const gitPath = import_node_path2.default.join(directory, ".git");
      try {
        const stats = statSyncMethod(gitPath);
        if (hasGitDirectory(stats)) {
          return directory;
        }
      } catch {
      }
    }
    return void 0;
  };
  var findGitRoot = async (cwd, fsImplementation) => {
    if (typeof cwd !== "string") {
      throw new TypeError("cwd must be a string");
    }
    const statMethod = getAsyncStatMethod(fsImplementation);
    const currentPath = import_node_path2.default.resolve(cwd);
    const { root } = import_node_path2.default.parse(currentPath);
    const chain = buildPathChain(currentPath, root);
    return findGitRootInChain(chain, statMethod);
  };
  var getParentGitignorePaths = (gitRoot, cwd) => {
    if (gitRoot && typeof gitRoot !== "string") {
      throw new TypeError("gitRoot must be a string or undefined");
    }
    if (typeof cwd !== "string") {
      throw new TypeError("cwd must be a string");
    }
    if (!gitRoot) {
      return [];
    }
    const resolvedGitRoot = import_node_path2.default.resolve(gitRoot);
    const resolvedCwd = import_node_path2.default.resolve(cwd);
    if (resolvedCwd !== resolvedGitRoot && !isPathInside(resolvedCwd, resolvedGitRoot)) {
      return [];
    }
    const chain = buildPathChain(resolvedCwd, resolvedGitRoot);
    return chain.toReversed().map((directory) => import_node_path2.default.join(directory, ".gitignore"));
  };
  var GITIGNORE_WILDCARDS = /(?<!\\)[*?[]/u;
  var hasGitignoreWildcards = (value) => GITIGNORE_WILDCARDS.test(value);
  var MICROMATCH_ONLY_SYNTAX = /[()\\{|}]/u;
  var UNTRANSLATABLE_SYNTAX = /[()?[\\\]{|}]/u;
  var unescapeGitignorePattern = (value) => value.replaceAll(/\\(?<character>.)/gu, "$<character>");
  var toIgnoreMatcherText = (value) => value.replaceAll(new RegExp("\\P{ASCII}+", "gu"), (characters) => Array.from(import_node_buffer.Buffer.from(characters), (byte) => String.fromCodePoint(57344 + byte)).join(""));
  var toIgnoreMatcherRule = (rule) => {
    const preserved = rule.replace(/(?<!\\)(?<backslashes>\\*)\r$/u, (match, backslashes) => backslashes.slice(0, backslashes.length - backslashes.length % 2) + "[\r]");
    return toIgnoreMatcherText(preserved);
  };
  var toLiteralPattern = (value) => import_fast_glob.default.escapePath(unescapeGitignorePattern(value));
  var finalSegment = (value) => value.replace(/(?<!\/)\/+$/u, "").split("/").pop();
  var toStandaloneRule = (value) => value.replace(/^(?<character>[!#])/u, String.raw`\$<character>`);
  var resolveCwd = (filePath, fsImplementation) => {
    try {
      return (bindFsMethod(fsImplementation, "realpathSync") ?? bindFsMethod(import_node_fs.default, "realpathSync"))(filePath);
    } catch {
      return filePath;
    }
  };
  var resolveCwdAsync = async (filePath, fsImplementation) => {
    try {
      return await getAsyncRealpathMethod(fsImplementation)(filePath);
    } catch {
      return filePath;
    }
  };
  var isInsideCwd = (relativePath) => relativePath !== "" && relativePath !== ".." && !relativePath.startsWith("../") && !import_node_path2.default.isAbsolute(relativePath);
  var prefixForRule = (directory, cwd) => {
    const relativeDirectory = toPosixPath(import_node_path2.default.relative(cwd, directory));
    if (relativeDirectory.includes("\\")) {
      return void 0;
    }
    if (isInsideCwd(relativeDirectory)) {
      return `${import_fast_glob.default.escapePath(relativeDirectory)}/`;
    }
    const fromDirectory = toPosixPath(import_node_path2.default.relative(directory, cwd));
    return relativeDirectory === "" || isInsideCwd(fromDirectory) ? "" : void 0;
  };
  var anchorToCwd = (directory, body, cwd, isGlob) => {
    const prefix = prefixForRule(directory, cwd);
    if (prefix === void 0) {
      return void 0;
    }
    if (isGlob && prefix !== "") {
      return prefix + body;
    }
    const target = import_node_path2.default.join(directory, isGlob ? body : unescapeGitignorePattern(body));
    const relativePath = toPosixPath(import_node_path2.default.relative(cwd, target));
    return isInsideCwd(relativePath) ? relativePath : void 0;
  };
  var MAXIMUM_CACHED_RULES = 1e4;
  var readableRules = /* @__PURE__ */ new Map();
  var canReadRule = (rule) => {
    const readable = readableRules.get(rule);
    if (readable !== void 0) {
      return readable;
    }
    let canRead;
    try {
      (0, import_ignore.default)().add([rule]).test("globby");
      canRead = true;
    } catch {
      canRead = false;
    }
    if (readableRules.size >= MAXIMUM_CACHED_RULES) {
      readableRules.clear();
    }
    readableRules.set(rule, canRead);
    return canRead;
  };
  var createNameComparer = () => {
    const nameMatchers = /* @__PURE__ */ new Map();
    const matchesName = (pattern, name) => {
      const namePath = unescapeGitignorePattern(name);
      if (!(0, import_ignore.isPathValid)(namePath)) {
        return true;
      }
      const standaloneRule = toIgnoreMatcherRule(toStandaloneRule(pattern));
      let nameMatcher = nameMatchers.get(standaloneRule);
      if (!nameMatcher) {
        if (!canReadRule(standaloneRule)) {
          return true;
        }
        nameMatcher = (0, import_ignore.default)().add([standaloneRule]);
        nameMatchers.set(standaloneRule, nameMatcher);
      }
      return nameMatcher.ignores(namePath);
    };
    return (pattern, name) => {
      if (new RegExp("\\P{ASCII}", "u").test(pattern) || new RegExp("\\P{ASCII}", "u").test(name) || hasGitignoreWildcards(pattern) && hasGitignoreWildcards(name)) {
        return true;
      }
      return hasGitignoreWildcards(name) ? matchesName(name, pattern) : matchesName(pattern, name);
    };
  };
  var NOT_A_PLAIN_NAME = /\[|\\(?:\\|\s)|\s\/*$/u;
  var getNegationFinalSegments = (rules) => rules.filter((rule) => isNegativePattern(rule.pattern)).map((rule) => NOT_A_PLAIN_NAME.test(rule.pattern) ? "*" : finalSegment(rule.pattern.slice(1))).filter(Boolean);
  var negationsCouldRescue = (rules, names) => {
    if (names.length === 0) {
      return false;
    }
    const couldNameTheSamePath = createNameComparer();
    return getNegationFinalSegments(rules).some((negation) => names.some((name) => couldNameTheSamePath(name, negation)));
  };
  var expandBraceGroups = (pattern) => {
    if (!pattern.includes("{")) {
      return [pattern];
    }
    const expandedPatterns = import_fast_glob.default.generateTasks(pattern).flatMap((task) => task.patterns);
    return expandedPatterns.length > 0 ? expandedPatterns : [pattern];
  };
  var getIgnoreFileNames = (expandedSearchPatterns) => expandedSearchPatterns.map((pattern) => finalSegment(pattern)).filter(Boolean);
  var convertIgnorePatternsForIgnoreFileSearch = (ignorePatterns, searchPatterns) => {
    if (ignorePatterns.length === 0) {
      return ignorePatterns;
    }
    const couldNameTheSamePath = createNameComparer();
    const expandedSearchPatterns = searchPatterns.flatMap((pattern) => expandBraceGroups(pattern));
    if (expandedSearchPatterns.some((pattern) => MICROMATCH_ONLY_SYNTAX.test(pattern.slice(0, pattern.lastIndexOf("/") + 1)))) {
      return [];
    }
    const ignoreFileNames = getIgnoreFileNames(expandedSearchPatterns);
    const couldNameAnIgnoreFile = (pattern) => {
      const name = finalSegment(pattern.replace(/\/\*\*$/u, ""));
      if (!name || MICROMATCH_ONLY_SYNTAX.test(name)) {
        return true;
      }
      return ignoreFileNames.some((ignoreFileName) => MICROMATCH_ONLY_SYNTAX.test(ignoreFileName) ? hasGitignoreWildcards(name) || import_micromatch.default.isMatch(unescapeGitignorePattern(name), ignoreFileName, { dot: true, nocase: true }) : couldNameTheSamePath(name, ignoreFileName));
    };
    return ignorePatterns.filter((pattern) => !import_node_path2.default.posix.normalize(pattern).startsWith("../") && expandBraceGroups(pattern).every((expanded) => !couldNameAnIgnoreFile(expanded)));
  };
  var EVERY_DIRECTORY_BELOW = /^(?:\*\*\/)+$/u;
  var checkDirectory = (absolutePath, statSyncMethod) => {
    try {
      return Boolean(statSyncMethod(absolutePath)?.isDirectory());
    } catch {
      return false;
    }
  };
  var isIgnoredInEveryForm = (matcher, targetPath, isDirectoryPattern) => matcher(targetPath + import_node_path2.default.sep).ignored && (isDirectoryPattern || matcher(targetPath).ignored);
  var toFastGlobPatterns = (value, isDirectoryPattern, searchesForIgnoreFiles) => {
    const toFastGlob = (pattern) => normalizeDirectoryPatternForFastGlob(`/${pattern}${isDirectoryPattern ? "/" : ""}`).replace(/^\//u, "");
    if (!isDirectoryPattern || searchesForIgnoreFiles) {
      return [toFastGlob(value)];
    }
    const base = toFastGlob(value).replace(/\/\*\*$/u, "");
    return base.endsWith("**") ? [`${base}/*/*`] : [`${base}/*`, `${base}/*/**`];
  };
  var NAMES_DIRECTORY_CONTENTS = /\/(?:\*\*)?$/u;
  var isKnownNonDirectory = (target, isGlob, isDirectoryPattern, isDirectoryPath) => isGlob || isDirectoryPattern ? false : !isDirectoryPath(target);
  var withoutAnyDepthPrefix = (clean) => clean.startsWith("**/") && !clean.slice(3).includes("/") ? clean.slice(3) : clean;
  var everyDirectoryPrune = ({ directory, cwd, isDirectoryPattern, canSkipAtAnyDepth, searchesForIgnoreFiles }) => {
    if (!canSkipAtAnyDepth("**")) {
      return void 0;
    }
    const prefix = prefixForRule(directory, cwd);
    if (prefix === void 0) {
      return void 0;
    }
    return isDirectoryPattern ? toFastGlobPatterns(`${prefix}*/`, true, searchesForIgnoreFiles) : [`${prefix}*`, `${prefix}*/**`];
  };
  var escapeLeadingNegation = (pattern) => pattern.startsWith("!") ? `\\${pattern}` : pattern;
  var getRulePrune = ({ pattern, directory }, { cwd, matcher, isDirectoryPath, hasNegations, canSkipAtAnyDepth, canMatchIgnoreFile, gitignoreOnlySearch, searchesForIgnoreFiles }) => {
    if (isNegativePattern(pattern)) {
      return void 0;
    }
    const clean = pattern.replace(/(?<!\/)\/+$/u, "");
    if (!clean) {
      return void 0;
    }
    const isDirectoryPattern = NAMES_DIRECTORY_CONTENTS.test(pattern);
    const body = withoutAnyDepthPrefix(clean);
    if (canMatchIgnoreFile(finalSegment(body))) {
      return void 0;
    }
    const isGlob = hasGitignoreWildcards(body);
    if (isGlob ? UNTRANSLATABLE_SYNTAX.test(body) : unescapeGitignorePattern(body).includes("\\")) {
      return void 0;
    }
    if (body === "**") {
      const patterns = everyDirectoryPrune({
        directory,
        cwd,
        isDirectoryPattern,
        canSkipAtAnyDepth,
        searchesForIgnoreFiles
      });
      return patterns && { patterns, guardName: body };
    }
    if (!body.includes("/") && canSkipAtAnyDepth(body)) {
      const prefix = prefixForRule(directory, cwd);
      return prefix === void 0 ? void 0 : { patterns: toFastGlobPatterns(`${prefix}**/${isGlob ? body : toLiteralPattern(body)}`, isDirectoryPattern, searchesForIgnoreFiles), guardName: body };
    }
    const anchoredBody = body.replace(/^\//u, "");
    const target = anchorToCwd(directory, anchoredBody, cwd, isGlob);
    if (target === void 0 || isKnownNonDirectory(import_node_path2.default.resolve(cwd, target), isGlob, isDirectoryPattern, isDirectoryPath)) {
      return void 0;
    }
    const guardName = finalSegment(anchoredBody);
    if (isGlob) {
      return hasNegations ? void 0 : { patterns: toFastGlobPatterns(target, isDirectoryPattern, searchesForIgnoreFiles), guardName };
    }
    const absoluteTarget = import_node_path2.default.resolve(cwd, target);
    if (!isIgnoredInEveryForm(matcher, absoluteTarget, isDirectoryPattern)) {
      return void 0;
    }
    const needsGuard = !gitignoreOnlySearch || target.includes("/");
    return {
      patterns: toFastGlobPatterns(import_fast_glob.default.escapePath(target), isDirectoryPattern, searchesForIgnoreFiles),
      guardName: needsGuard ? guardName : void 0
    };
  };
  var buildPrunePatternsAndGuards = (rules, matcher, cwd, {
    gitignoreOnlySearch = false,
    ignoreFileSearchPatterns = [],
    fs: fsImplementation,
    baseNameMatch = false
  } = {}) => {
    if (baseNameMatch || !matcher || !cwd || !rules || rules.length === 0) {
      return { patterns: [], guardNames: [] };
    }
    const statSyncMethod = getStatSyncMethod(fsImplementation);
    const directoryCache = /* @__PURE__ */ new Map();
    const isDirectoryPath = (absolutePath) => {
      let isDirectory2 = directoryCache.get(absolutePath);
      if (isDirectory2 === void 0) {
        isDirectory2 = checkDirectory(absolutePath, statSyncMethod);
        directoryCache.set(absolutePath, isDirectory2);
      }
      return isDirectory2;
    };
    const negationNames = getNegationFinalSegments(rules);
    const ignoreFileNames = getIgnoreFileNames(ignoreFileSearchPatterns.flatMap((pattern) => expandBraceGroups(pattern)));
    const couldNameTheSamePath = createNameComparer();
    const context2 = {
      cwd: resolveCwd(cwd, fsImplementation),
      matcher,
      isDirectoryPath,
      hasNegations: negationNames.length > 0,
      canSkipAtAnyDepth: (pattern) => negationNames.every((name) => !couldNameTheSamePath(pattern, name)),
      // An ignore file a rule could name is still searched for, or its own rules never apply. A name the comparison cannot read, such as the extglob in `+(.npmignore)`, is one a rule could name.
      canMatchIgnoreFile: (pattern) => ignoreFileNames.some((name) => MICROMATCH_ONLY_SYNTAX.test(name) || couldNameTheSamePath(pattern, name)),
      gitignoreOnlySearch,
      searchesForIgnoreFiles: ignoreFileSearchPatterns.length > 0
    };
    const patterns = [];
    const guardNames = [];
    for (const rule of rules) {
      const prune = getRulePrune(rule, context2);
      if (!prune) {
        continue;
      }
      patterns.push(...prune.patterns.map((pattern) => escapeLeadingNegation(pattern)));
      if (prune.guardName !== void 0) {
        guardNames.push(prune.guardName);
      }
    }
    return { patterns: [...new Set(patterns)], guardNames: [...new Set(guardNames)] };
  };

  // ../../../.yarn/cache/globby-npm-17.0.0-88b55a40e2-574167c29a.zip/node_modules/globby/ignore.js
  var defaultIgnoredDirectories = [
    "**/.git",
    "**/node_modules"
  ];
  var ignoreFilesGlobOptions = {
    absolute: false,
    dot: true
  };
  var GITIGNORE_FILES_PATTERN = "**/.gitignore";
  var MAX_INCLUDE_DEPTH = 10;
  var shouldSkipIgnoreFileError = (error, suppressErrors) => error?.code === "ENOENT" || error?.code === "ENOTDIR" || Boolean(suppressErrors);
  var createReadError = (kind, filePath, error) => {
    const prefix = `Failed to read ${kind} at ${filePath}`;
    return error instanceof Error ? new Error(`${prefix}: ${error.message}`, { cause: error }) : new Error(`${prefix}: ${String(error)}`);
  };
  var runSync = (generator, readFileSync2, readRegularFileSync) => {
    let step = generator.next();
    while (!step.done) {
      let content;
      try {
        content = typeof step.value === "string" ? readFileSync2(step.value, "utf8") : readRegularFileSync(step.value.filePath);
      } catch (error) {
        step = generator.throw(error);
        continue;
      }
      step = generator.next(content);
    }
    return step.value;
  };
  var runAsync = async (generator, readFile, readRegularFile) => {
    let step = generator.next();
    while (!step.done) {
      let content;
      try {
        content = await (typeof step.value === "string" ? readFile(step.value, "utf8") : readRegularFile(step.value.filePath));
      } catch (error) {
        step = generator.throw(error);
        continue;
      }
      step = generator.next(content);
    }
    return step.value;
  };
  function* readFileOrSkip(filePath, suppressErrors, kind = "ignore file", { skipsAccessError = false, regularFile = false } = {}) {
    try {
      const content = yield regularFile ? { filePath } : filePath;
      return content === void 0 ? void 0 : { filePath, content };
    } catch (error) {
      if (shouldSkipIgnoreFileError(error, suppressErrors) || skipsAccessError && error?.code === "EACCES") {
        return void 0;
      }
      throw createReadError(kind, filePath, error);
    }
  }
  var repositoryMetadataFlags = import_node_fs2.default.constants.O_RDONLY | (import_node_fs2.default.constants.O_NONBLOCK ?? 0);
  var getReadRegularFileSyncMethod = (fsImplementation, readFileSync2) => {
    if (fsImplementation?.readFileSync) {
      const stat = getStatSyncMethod(fsImplementation);
      return (filePath) => stat(filePath)?.isFile?.() ? readFileSync2(filePath, "utf8") : void 0;
    }
    const customStat = fsImplementation?.statSync && getStatSyncMethod(fsImplementation);
    return (filePath) => {
      if (customStat && !customStat(filePath)?.isFile?.()) {
        return void 0;
      }
      const descriptor = import_node_fs2.default.openSync(filePath, repositoryMetadataFlags);
      try {
        return import_node_fs2.default.fstatSync(descriptor).isFile() ? import_node_fs2.default.readFileSync(descriptor, "utf8") : void 0;
      } finally {
        import_node_fs2.default.closeSync(descriptor);
      }
    };
  };
  var getReadRegularFileMethod = (fsImplementation, readFile) => {
    if (typeof fsImplementation?.promises?.readFile === "function" || fsImplementation?.readFile || fsImplementation?.readFileSync) {
      const stat = getAsyncStatMethod(fsImplementation);
      return async (filePath) => {
        const metadata = await stat(filePath);
        return metadata?.isFile?.() ? readFile(filePath, "utf8") : void 0;
      };
    }
    const customStat = fsImplementation?.stat && getAsyncStatMethod(fsImplementation);
    return async (filePath) => {
      if (customStat) {
        const metadata = await customStat(filePath);
        if (!metadata?.isFile?.()) {
          return void 0;
        }
      }
      const file = await import_node_fs2.default.promises.open(filePath, repositoryMetadataFlags);
      try {
        const metadata = await file.stat();
        return metadata.isFile() ? await file.readFile("utf8") : void 0;
      } finally {
        await file.close();
      }
    };
  };
  function* readIgnoreFile(filePath, suppressErrors) {
    const file = yield* readFileOrSkip(filePath, suppressErrors);
    return file && {
      filePath,
      directory: import_node_path3.default.dirname(filePath),
      lines: readIgnoreFileLines(file.content),
      isGitignore: import_node_path3.default.basename(filePath) === ".gitignore"
    };
  }
  var readIgnoreFilesSafely = async (paths, readFileMethod, suppressErrors) => {
    const outcomes = await Promise.allSettled(paths.map((filePath) => runAsync(readIgnoreFile(filePath, suppressErrors), readFileMethod)));
    const files = [];
    for (const outcome of outcomes) {
      if (outcome.status === "rejected") {
        throw outcome.reason;
      }
      if (outcome.value) {
        files.push(outcome.value);
      }
    }
    return files;
  };
  var readIgnoreFilesSafelySync = (paths, readFileSyncMethod, suppressErrors) => paths.map((filePath) => runSync(readIgnoreFile(filePath, suppressErrors), readFileSyncMethod)).filter(Boolean);
  var hasGitignoreBasename = (pattern) => import_node_path3.default.posix.basename(pattern) === ".gitignore";
  var expandIgnoreFilePatterns = (patterns) => patterns.some((pattern) => pattern.includes("{")) ? [...new Set(import_fast_glob2.default.generateTasks(patterns).flatMap((task) => task.patterns))] : patterns;
  var getIgnoreFileSearches = (patterns, normalizedOptions) => {
    const options = { ...normalizedOptions, ...ignoreFilesGlobOptions };
    if (options.mayReadDirectory && patterns.includes(GITIGNORE_FILES_PATTERN)) {
      options.fs = filterDirectoryReads(options.fs, options.mayReadDirectory);
    }
    if (!options.followSymbolicLinks) {
      return [{ patterns, options }];
    }
    const negative = patterns.filter((pattern) => isNegativeGlob(pattern));
    const positive = patterns.filter((pattern) => !isNegativeGlob(pattern));
    const gitignore = positive.filter((pattern) => hasGitignoreBasename(pattern));
    const custom = positive.filter((pattern) => !hasGitignoreBasename(pattern));
    return [
      { patterns: [...gitignore, ...negative], options: { ...options, followSymbolicLinks: false } },
      { patterns: [...custom, ...negative], options }
    ].filter((search) => search.patterns.length > negative.length);
  };
  var globIgnoreFiles = async (patterns, normalizedOptions) => {
    const searches = getIgnoreFileSearches(patterns, normalizedOptions);
    const matches = await Promise.all(searches.map((search) => (0, import_fast_glob2.default)(search.patterns, search.options)));
    return matches.flat();
  };
  var globIgnoreFilesSync = (patterns, normalizedOptions) => getIgnoreFileSearches(patterns, normalizedOptions).flatMap((search) => import_fast_glob2.default.sync(search.patterns, search.options));
  var normalizeIgnoreFileLine = (line) => {
    let whitespaceStart = line.length;
    while (whitespaceStart > 0 && line[whitespaceStart - 1] === " ") {
      whitespaceStart--;
    }
    if (whitespaceStart === line.length) {
      return line;
    }
    let backslashCount = 0;
    for (let index = whitespaceStart - 1; index >= 0 && line[index] === "\\"; index--) {
      backslashCount++;
    }
    return backslashCount % 2 === 1 ? line.slice(0, whitespaceStart) + " " : line.slice(0, whitespaceStart);
  };
  var isEmptyPattern = (line) => line === "!";
  var endsInOddBackslashes = (line) => {
    const match = /(?<!\\)(?<backslashes>\\+)$/u.exec(line);
    return match !== null && match.groups.backslashes.length % 2 === 1;
  };
  var ruleBody = (line) => isNegativePattern(line) ? line.slice(1) : line;
  var ONLY_SEPARATORS = /^\/+$/u;
  var isIgnoreFileDirectoryRule = (line) => /^\/(?:\.\/?)*$/u.test(ruleBody(line)) || ONLY_SEPARATORS.test(ruleBody(line));
  var getBracketExpressionEnd = (text, start) => {
    let index = start + 1;
    if (text[index] === "!" || text[index] === "^") {
      index++;
    }
    let hasPreviousMember = false;
    while (index < text.length) {
      const character = text[index];
      if (character === "\\") {
        index++;
        hasPreviousMember = true;
      } else if (character === "-" && hasPreviousMember && text[index + 1] !== "]") {
        index += text[index + 1] === "\\" ? 2 : 1;
        hasPreviousMember = false;
      } else if (text.startsWith("[:", index)) {
        const closingBracket = text.indexOf("]", index + 2);
        if (closingBracket === -1) {
          return void 0;
        }
        hasPreviousMember = closingBracket <= index + 2 || text[closingBracket - 1] !== ":";
        if (!hasPreviousMember) {
          index = closingBracket;
        }
      } else {
        hasPreviousMember = true;
      }
      index++;
      if (text[index] === "]") {
        return index + 1;
      }
    }
  };
  var isUnreadableRule = (line) => {
    const text = ruleBody(line);
    const isDirectoryRule = text.endsWith("/") && !text.endsWith(String.raw`\/`);
    for (let index = 0; index < text.length; index++) {
      switch (text[index]) {
        case "\\": {
          let end = index;
          while (text[end] === "\\") {
            end++;
          }
          const isAnEscape = (end - index) % 2 === 1;
          if (isAnEscape && text[end] === "/") {
            const before = text[index - 1];
            const after = text[end + 1];
            const betweenTwoNames = before !== void 0 && before !== "/" && (after === void 0 ? isDirectoryRule : after !== "/");
            if (!betweenTwoNames) {
              return true;
            }
          }
          index = isAnEscape ? end : end - 1;
          break;
        }
        case "[": {
          const end = getBracketExpressionEnd(text, index);
          if (end === void 0) {
            return true;
          }
          index = end - 1;
          break;
        }
        case "/": {
          if (text[index + 1] === "/") {
            return true;
          }
          break;
        }
        case ".": {
          if (index === 0 || text[index - 1] === "/") {
            const after = index + (text[index + 1] === "." ? 2 : 1);
            if (after === text.length || text[after] === "/") {
              return true;
            }
          }
          break;
        }
        default: {
          break;
        }
      }
    }
    return false;
  };
  var readStarRunsAsGlobstars = (pattern) => {
    const isNegated = pattern.startsWith("!");
    const rule = isNegated ? pattern.slice(1) : pattern;
    let normalized = isNegated ? "!" : "";
    for (let index = 0; index < rule.length; index++) {
      if (rule[index] === "\\") {
        normalized += rule[index + 1] === "/" ? "/" : rule.slice(index, index + 2);
        index++;
        continue;
      }
      if (rule[index] === "[") {
        const end2 = getBracketExpressionEnd(rule, index);
        normalized += rule.slice(index, end2);
        index = end2 - 1;
        continue;
      }
      if (rule[index] !== "*") {
        normalized += rule[index];
        continue;
      }
      let end = index + 1;
      while (rule[end] === "*") {
        end++;
      }
      const escapedSeparator = rule.startsWith(String.raw`\/`, end);
      const isGlobstar = end - index > 1 && (index === 0 || rule[index - 1] === "/") && (end === rule.length || rule[end] === "/" || escapedSeparator);
      if (isGlobstar) {
        normalized += escapedSeparator ? "*/**" : "**";
      } else {
        normalized += "*";
      }
      index = end - 1;
    }
    return normalized;
  };
  var withoutWhatIsBehindANullByte = (line) => {
    const end = line.indexOf("\0");
    return end === -1 ? line : line.slice(0, end);
  };
  var readIgnoreFileLines = (content) => content.split("\n").map((line) => withoutWhatIsBehindANullByte(line)).map((line) => line.endsWith("\r") ? line.slice(0, -1) : line).map((line, index) => normalizeIgnoreFileLine(index === 0 ? line.replace(/^\u{FEFF}/u, "") : line)).filter((line) => line && !line.startsWith("#") && !isEmptyPattern(line) && !endsInOddBackslashes(line) && !isIgnoreFileDirectoryRule(line) && !isUnreadableRule(line)).map((line) => readStarRunsAsGlobstars(line));
  var getIgnoreRules = (files, baseDir) => files.flatMap((file) => {
    const { directory } = file;
    return directory !== baseDir && !isPathInside(directory, baseDir) ? [] : file.lines.map((pattern) => ({ pattern, directory }));
  });
  var getBaseDirectory = (files, cwd, gitRoot) => {
    let baseDir = gitRoot || cwd;
    for (const { directory } of files) {
      while (!isInsideOrEqual(directory, baseDir) && import_node_path3.default.dirname(baseDir) !== baseDir) {
        baseDir = import_node_path3.default.dirname(baseDir);
      }
    }
    return baseDir;
  };
  var buildIgnoreResult = (files, normalizedOptions, gitRoot, globalIgnoreFile) => {
    if (globalIgnoreFile) {
      files = [{
        directory: gitRoot ?? normalizedOptions.cwd,
        lines: readIgnoreFileLines(globalIgnoreFile.content),
        isGitignore: true
      }, ...files];
    }
    const baseDir = getBaseDirectory(files, normalizedOptions.cwd, gitRoot);
    const patternGroups = getIgnorePatternGroups(files, baseDir, normalizedOptions.ignoreCase);
    const matcher = createIgnoreMatcher(patternGroups, normalizedOptions.cwd, baseDir, normalizedOptions);
    return {
      patterns: patternGroups.flatMap((group) => group.patterns),
      rules: getIgnoreRules(files, baseDir),
      matcher,
      predicate: (fileOrDirectory) => matcher(fileOrDirectory).ignored,
      usingGitRoot: Boolean(gitRoot && gitRoot !== normalizedOptions.cwd)
    };
  };
  var applyBaseToPattern = (pattern, base) => {
    const isNegative = isNegativePattern(pattern);
    const sign = isNegative ? "!" : "";
    const cleanPattern = ruleBody(pattern);
    if (!base) {
      return sign + cleanPattern.replace(/^\/\*\*(?=\/|$)/u, "**");
    }
    const body = cleanPattern.startsWith("/") ? cleanPattern.slice(1) : cleanPattern;
    const slashIndex = cleanPattern.indexOf("/");
    const hasNonTrailingSlash = slashIndex !== -1 && slashIndex !== cleanPattern.length - 1;
    const prefix = hasNonTrailingSlash || EVERY_DIRECTORY_BELOW.test(body) ? "" : "**/";
    return `${sign}${base}/${prefix}${body}`;
  };
  var MATCHER_SYNTAX_CHARACTER = /[!#*?[\\\]]/gu;
  var parseIgnoreFile = (directory, lines, cwd) => {
    const base = toPosixPath(import_node_path3.default.relative(cwd, directory)).replaceAll(MATCHER_SYNTAX_CHARACTER, (character) => "\\" + character);
    return lines.map((pattern) => toIgnoreMatcherRule(applyBaseToPattern(pattern, base)));
  };
  var resolveInside = (filePath, base, fsImplementation) => {
    const resolved = resolveCwd(filePath, fsImplementation);
    return isPathInside(resolved, base) ? import_node_path3.default.relative(base, resolved) : void 0;
  };
  var toRelativePath = (fileOrDirectory, cwd, fsImplementation) => {
    if (!fileOrDirectory) {
      return fileOrDirectory;
    }
    const relativePath = import_node_path3.default.relative(cwd, fileOrDirectory);
    if (relativePath === ".." || relativePath.startsWith(`..${import_node_path3.default.sep}`) || import_node_path3.default.isAbsolute(relativePath) && relativePath === import_node_path3.default.resolve(fileOrDirectory)) {
      return resolveInside(fileOrDirectory, cwd, fsImplementation);
    }
    return relativePath;
  };
  var notIgnored = { ignored: false, unignored: false };
  var isInsideOrEqual = (filePath, directory) => import_node_path3.default.relative(directory, filePath) === "" || isPathInside(filePath, directory);
  var createIgnoreMatcher = (groups, cwd, baseDir, { fs: fsImplementation, requestedCwd = cwd } = {}) => {
    const matchers = groups.map(({ patterns, ignoreCase }) => (0, import_ignore2.default)({ ignoreCase }).add(patterns.filter((pattern) => canReadRule(pattern))));
    const ignores = matchers.length === 1 ? matchers[0] : (0, import_ignore2.default)().add(matchers);
    const resolvedCwd = import_node_path3.default.resolve(cwd);
    const resolvedBaseDir = import_node_path3.default.resolve(baseDir);
    const requestedBaseDir = import_node_path3.default.resolve(requestedCwd, import_node_path3.default.relative(resolvedCwd, resolvedBaseDir));
    const respellings = requestedCwd === resolvedCwd ? [] : [[requestedCwd, resolvedCwd]];
    if (requestedBaseDir !== resolvedBaseDir && resolveCwd(requestedBaseDir, fsImplementation) === resolvedBaseDir) {
      respellings.push([requestedBaseDir, resolvedBaseDir]);
    }
    return (fileOrDirectory) => {
      fileOrDirectory = toFileSystemPath(fileOrDirectory);
      if (typeof fileOrDirectory !== "string") {
        throw new TypeError("The path to filter must be a path or a `file:` URL");
      }
      const hasTrailingSeparator = fileOrDirectory.endsWith("/") || import_node_path3.default.sep === "\\" && fileOrDirectory.endsWith("\\");
      if (fileOrDirectory && !import_node_path3.default.isAbsolute(fileOrDirectory)) {
        fileOrDirectory = import_node_path3.default.resolve(cwd, fileOrDirectory) + (hasTrailingSeparator ? import_node_path3.default.sep : "");
      } else {
        const respelling = respellings.find(([requested]) => isInsideOrEqual(fileOrDirectory, requested));
        if (respelling) {
          const [requested, resolved] = respelling;
          fileOrDirectory = import_node_path3.default.resolve(resolved, import_node_path3.default.relative(requested, fileOrDirectory)) + (hasTrailingSeparator ? import_node_path3.default.sep : "");
        }
      }
      let relativePath = toRelativePath(fileOrDirectory, resolvedBaseDir, fsImplementation);
      if (!relativePath) {
        return notIgnored;
      }
      if (hasTrailingSeparator && !relativePath.endsWith(import_node_path3.default.sep)) {
        relativePath += import_node_path3.default.sep;
      }
      return ignores.test(toIgnoreMatcherText(toPosixPath(relativePath)));
    };
  };
  var normalizeOptions = (options = {}, { suppressDiscoveryErrors = options.suppressErrors ?? false, getDiscoveryScope } = {}, resolvedCwd) => {
    const ignoreOption = toIgnorePatterns(options.ignore);
    const requestedCwd = normalizeCwdOption(options.cwd) ?? import_node_process.default.cwd();
    const cwd = resolvedCwd ?? resolveCwd(requestedCwd, options.fs);
    const scope = getDiscoveryScope?.(cwd);
    const depth = scope?.depth ?? options.deep;
    const deep = typeof depth === "number" ? Math.max(0, depth) + 1 : Infinity;
    return {
      cwd,
      requestedCwd,
      // Discovery for a glob can reach directories that its actual patterns never search. A predicate has no second search and uses the caller's error policy for discovery as well.
      suppressErrors: suppressDiscoveryErrors,
      // Whether an ignore file that cannot be read is reported at all.
      reportUnreadableIgnoreFiles: options.suppressErrors ?? false,
      deep,
      includesDirectory: scope?.includesDirectory,
      mayReadDirectory: scope?.mayReadDirectory,
      ignore: [...ignoreOption, ...defaultIgnoredDirectories],
      followSymbolicLinks: options.followSymbolicLinks ?? true,
      concurrency: options.concurrency,
      throwErrorOnBrokenSymbolicLink: options.throwErrorOnBrokenSymbolicLink ?? false,
      fs: toSearchFileSystem(options.fs)
    };
  };
  var patternsFromResolvedCwd = (patterns, { cwd, requestedCwd }) => {
    const directoryPrefix = (directory) => import_fast_glob2.default.convertPathToPattern(import_node_path3.default.resolve(directory)).replace(/\/?$/u, "/");
    const requestedPrefix = directoryPrefix(requestedCwd);
    const resolvedPrefix = directoryPrefix(cwd);
    if (requestedPrefix === resolvedPrefix) {
      return patterns;
    }
    return patterns.map((pattern) => {
      const sign = isNegativeGlob(pattern) ? "!" : "";
      const body = pattern.slice(sign.length);
      if (!body.startsWith(requestedPrefix)) {
        return pattern;
      }
      const suffix = body.slice(requestedPrefix.length);
      return suffix.split("/").includes("..") ? pattern : sign + resolvedPrefix + suffix;
    });
  };
  var GIT_CONFIG_ESCAPES = { b: "\b", n: "\n", t: "	" };
  var parseGitConfigValue = (value) => {
    let result = "";
    let pendingWhitespace = "";
    let isQuoted = false;
    for (let index = 0; index < value.length; index++) {
      const character = value[index];
      if (!isQuoted && (character === " " || character === "	")) {
        if (result !== "") {
          pendingWhitespace += character;
        }
        continue;
      }
      if (!isQuoted && (character === "#" || character === ";")) {
        break;
      }
      result += pendingWhitespace;
      pendingWhitespace = "";
      if (character === '"') {
        isQuoted = !isQuoted;
        continue;
      }
      if (character === "\\" && index + 1 < value.length) {
        index++;
        result += GIT_CONFIG_ESCAPES[value[index]] ?? value[index];
        continue;
      }
      result += character;
    }
    return result;
  };
  var resolveConfigPath = (configPath, baseDirectory) => {
    configPath = configPath.replace(/^:\(optional\)/u, "");
    if (configPath.startsWith("~/")) {
      return import_node_path3.default.join(import_node_os.default.homedir(), configPath.slice(2));
    }
    return import_node_path3.default.isAbsolute(configPath) ? configPath : import_node_path3.default.resolve(baseDirectory, configPath);
  };
  var parseGitConfigSection = (line) => {
    let isInQuotes = false;
    for (let index = 1; index < line.length; index++) {
      const character = line[index];
      if (character === "\\") {
        index++;
        continue;
      }
      if (character === '"') {
        isInQuotes = !isInQuotes;
        continue;
      }
      if (character === "]" && !isInQuotes) {
        return { section: line.slice(1, index).trim(), remainder: line.slice(index + 1).trim() };
      }
    }
    return void 0;
  };
  var parseGitConfigEntry = (line) => {
    const match = line.match(/^(?<key>[\d\-.A-Za-z]+)(?:\s*=\s*(?<value>(?:\S.*)?)|\s*(?:[#;].*)?)$/u);
    if (!match) {
      return void 0;
    }
    const { key, value } = match.groups;
    return { key: key.toLowerCase(), value: value === void 0 ? void 0 : parseGitConfigValue(value) };
  };
  var parseIncludeIfCondition = (section) => section?.match(/^includeif\s+"(?<condition>[^"]+)"$/iu)?.groups.condition;
  var normalizeGitConfigConditionPattern = (pattern, configFilePath, fsImplementation) => {
    pattern = toPosixPath(pattern);
    if (pattern.startsWith("~/")) {
      pattern = `${toPosixPath(import_node_os.default.homedir())}/${pattern.slice(2)}`;
    } else if (pattern.startsWith("./")) {
      const directory = toPosixPath(import_node_path3.default.dirname(resolveCwd(configFilePath, fsImplementation))).replaceAll(/[*?[\\]/gu, String.raw`\$&`);
      pattern = `${directory}/${pattern.slice(2)}`;
    } else if (!import_node_path3.default.isAbsolute(pattern)) {
      pattern = `**/${pattern}`;
    }
    if (pattern.endsWith("/")) {
      pattern += "**";
    }
    return pattern;
  };
  var gitConfigGlobToRegex = (pattern, flags) => {
    let regex2 = "";
    for (let index = 0; index < pattern.length; index++) {
      let character = pattern[index];
      if (character === "*") {
        let runEnd = index + 1;
        while (pattern[runEnd] === "*") {
          runEnd++;
        }
        const isGlobstar = runEnd - index > 1 && (index === 0 || pattern[index - 1] === "/");
        if (isGlobstar && pattern[runEnd] === "/") {
          regex2 += "(?:.*/)?";
          index = runEnd;
        } else if (isGlobstar && (runEnd === pattern.length || pattern.startsWith(String.raw`\/`, runEnd))) {
          regex2 += ".*";
          index = runEnd - 1;
        } else {
          regex2 += "[^/]*";
          index = runEnd - 1;
        }
        continue;
      }
      if (character === "?") {
        regex2 += "[^/]";
        continue;
      }
      if (character === "[") {
        const closingBracketIndex = pattern.indexOf("]", index + 1);
        if (closingBracketIndex !== -1) {
          const bracketContent = pattern.slice(index + 1, closingBracketIndex);
          if (bracketContent) {
            const negatedBracketContent = bracketContent[0] === "!" ? `^${bracketContent.slice(1)}` : bracketContent;
            regex2 += `[${negatedBracketContent}]`;
            index = closingBracketIndex;
            continue;
          }
        }
      }
      if (character === "\\" && index + 1 < pattern.length) {
        character = pattern[index + 1];
        index++;
      }
      regex2 += /[$()*+.?[\\\]^{|}]/u.test(character) ? `\\${character}` : character;
    }
    try {
      return new RegExp(`^${regex2}$`, flags);
    } catch {
      return void 0;
    }
  };
  var unescapeConditionPattern = (pattern) => pattern.replaceAll(/\\(?<character>.)/gsu, "$<character>");
  var matchesIncludeIfCondition = (condition, gitDirectories, configFilePath, fsImplementation) => {
    if (gitDirectories.length === 0) {
      return false;
    }
    const match = condition.match(/^(?<keyword>gitdir|gitdir\/i):(?<rawPattern>.*)$/u);
    if (!match) {
      return false;
    }
    const { keyword, rawPattern } = match.groups;
    const pattern = normalizeGitConfigConditionPattern(unescapeConditionPattern(rawPattern), configFilePath, fsImplementation);
    const isCaseInsensitive = keyword === "gitdir/i";
    const regularExpression = gitConfigGlobToRegex(pattern, isCaseInsensitive ? "i" : void 0);
    return regularExpression !== void 0 && gitDirectories.some((gitDirectory) => regularExpression.test(toPosixPath(import_node_path3.default.resolve(gitDirectory))));
  };
  var shouldIncludeConfigSection = (section, gitDirectories, configFilePath, fsImplementation) => {
    if (section?.toLowerCase() === "include") {
      return true;
    }
    const condition = parseIncludeIfCondition(section);
    return condition ? matchesIncludeIfCondition(condition, gitDirectories, configFilePath, fsImplementation) : false;
  };
  function* readGitConfigEntries(content) {
    let section;
    for (let line of content.split(/\r?\n/u)) {
      line = line.trim();
      if (!line || line.startsWith("#") || line.startsWith(";")) {
        continue;
      }
      if (line.startsWith("[")) {
        const header = parseGitConfigSection(line);
        section = header?.section;
        line = header?.remainder ?? "";
      }
      const entry = parseGitConfigEntry(line);
      if (entry) {
        yield { ...entry, section };
      }
    }
  }
  function* readCoreConfigValue(file, options, includeChain = []) {
    const { gitDirectories, readValue, readIncludedFile, fs: fsImplementation } = options;
    includeChain = [...includeChain, file.filePath];
    let result;
    for (const { key, value, section } of readGitConfigEntries(file.content)) {
      if (section?.toLowerCase() === "core") {
        result = readValue(key, value) ?? result;
      }
      if (key !== "path" || !value || includeChain.length > MAX_INCLUDE_DEPTH || !shouldIncludeConfigSection(section, gitDirectories, file.filePath, fsImplementation)) {
        continue;
      }
      const includePath = import_node_path3.default.resolve(resolveConfigPath(value, import_node_path3.default.dirname(file.filePath)));
      if (includeChain.includes(includePath)) {
        continue;
      }
      const includedFile = yield* readIncludedFile(includePath);
      if (includedFile) {
        result = (yield* readCoreConfigValue(includedFile, options, includeChain)) ?? result;
      }
    }
    return result;
  }
  var gitDirectoryFilePrefix = "gitdir:";
  var resolveGitDirectoryFromFile = (gitFilePath, content, fsImplementation) => {
    if (!content.toLowerCase().startsWith(gitDirectoryFilePrefix)) {
      return gitFilePath;
    }
    const value = content.slice(gitDirectoryFilePrefix.length).trim();
    return value === "" || value.includes("\n") ? gitFilePath : resolveCwd(import_node_path3.default.resolve(import_node_path3.default.dirname(gitFilePath), value), fsImplementation);
  };
  function* readGitDirectories(gitRoot, fsImplementation) {
    if (!gitRoot) {
      return [];
    }
    const gitFilePath = import_node_path3.default.join(gitRoot, ".git");
    try {
      return [resolveGitDirectoryFromFile(gitFilePath, yield gitFilePath, fsImplementation)];
    } catch {
      const resolved = resolveCwd(gitFilePath, fsImplementation);
      return resolved === gitFilePath ? [gitFilePath] : [resolved, gitFilePath];
    }
  }
  var readRepositoryMetadata = (filePath) => readFileOrSkip(filePath, true, "git config", { regularFile: true });
  function* readRepositoryIgnoreCase(gitRoot, fsImplementation) {
    if (!gitRoot) {
      return true;
    }
    const gitPath = import_node_path3.default.join(gitRoot, ".git");
    let gitDirectories;
    let configuration = yield* readRepositoryMetadata(import_node_path3.default.join(gitPath, "config"));
    if (!configuration) {
      gitDirectories = yield* readGitDirectories(gitRoot, fsImplementation);
      const [gitDirectory] = gitDirectories;
      if (gitDirectory !== gitPath) {
        const commonDirectory = yield* readRepositoryMetadata(import_node_path3.default.join(gitDirectory, "commondir"));
        const configDirectory = import_node_path3.default.resolve(gitDirectory, commonDirectory?.content.trim() ?? "");
        configuration = yield* readRepositoryMetadata(import_node_path3.default.join(configDirectory, "config"));
      }
    }
    if (!configuration) {
      return true;
    }
    return (yield* readCoreConfigValue(configuration, {
      gitDirectories: gitDirectories ?? [gitPath, resolveCwd(gitPath, fsImplementation)],
      readValue: (key, value) => key === "ignorecase" ? value === void 0 || /^(?:true|yes|on|1)$/iu.test(value) : void 0,
      readIncludedFile: readRepositoryMetadata,
      fs: fsImplementation
    })) ?? false;
  }
  var getXdgConfigHome = () => import_node_process.default.env.XDG_CONFIG_HOME || import_node_path3.default.join(import_node_os.default.homedir(), ".config");
  var getGitConfigPaths = () => {
    if ("GIT_CONFIG_GLOBAL" in import_node_process.default.env) {
      const value = import_node_process.default.env.GIT_CONFIG_GLOBAL;
      return value ? [value] : [];
    }
    return [
      import_node_path3.default.join(getXdgConfigHome(), "git", "config"),
      import_node_path3.default.join(import_node_os.default.homedir(), ".gitconfig")
    ];
  };
  var getDefaultGlobalGitignorePath = () => import_node_path3.default.join(getXdgConfigHome(), "git", "ignore");
  var resolveExcludesFilePath = (excludesFileValue, workingTreeRoot) => {
    if (excludesFileValue === "") {
      return void 0;
    }
    return excludesFileValue === void 0 ? getDefaultGlobalGitignorePath() : resolveConfigPath(excludesFileValue, workingTreeRoot);
  };
  var getLogicalCwd = (cwd, fsImplementation) => {
    const { PWD } = import_node_process.default.env;
    return PWD && cwd === import_node_process.default.cwd() && import_node_path3.default.isAbsolute(PWD) && resolveCwd(PWD, fsImplementation) === cwd ? PWD : cwd;
  };
  function* readGlobalGitignoreFile(cwd, gitRoot, suppressErrors, fsImplementation) {
    const gitDirectories = yield* readGitDirectories(gitRoot, fsImplementation);
    const logicalCwd = getLogicalCwd(cwd, fsImplementation);
    if (gitRoot && logicalCwd !== gitRoot && gitDirectories.includes(import_node_path3.default.join(gitRoot, ".git")) && resolveCwd(logicalCwd, fsImplementation) === gitRoot) {
      gitDirectories.push(import_node_path3.default.join(logicalCwd, ".git"));
    }
    const workingTreeRoot = gitRoot ?? cwd;
    let excludesFile;
    for (const gitConfigPath of getGitConfigPaths()) {
      const config = yield* readFileOrSkip(import_node_path3.default.resolve(workingTreeRoot, gitConfigPath), suppressErrors, "git config", { skipsAccessError: true });
      if (config) {
        excludesFile = (yield* readCoreConfigValue(config, {
          gitDirectories,
          readValue: (key, value) => key === "excludesfile" ? value : void 0,
          readIncludedFile: (filePath2) => readFileOrSkip(filePath2, suppressErrors, "git config"),
          fs: fsImplementation
        })) ?? excludesFile;
      }
    }
    const filePath = resolveExcludesFilePath(excludesFile, workingTreeRoot);
    if (filePath === void 0) {
      return void 0;
    }
    const file = yield* readFileOrSkip(filePath, suppressErrors);
    return file === void 0 && excludesFile?.startsWith(":(optional)") ? yield* readFileOrSkip(getDefaultGlobalGitignorePath(), suppressErrors) : file;
  }
  var getKnownIgnoreFilePaths = (patterns, normalizedOptions, gitRoot) => {
    const isGitignoreSearch = patterns.includes(GITIGNORE_FILES_PATTERN);
    if (!isGitignoreSearch) {
      return [];
    }
    return gitRoot ? getParentGitignorePaths(gitRoot, normalizedOptions.cwd) : [import_node_path3.default.join(normalizedOptions.cwd, ".gitignore")];
  };
  var getKnownIgnoreFileSearchOptions = (patterns, normalizedOptions) => ({
    ...normalizedOptions,
    ignore: [
      ...normalizedOptions.ignore,
      // Keep negative search patterns active when the known candidates are matched independently.
      ...patterns.filter((pattern) => isNegativeGlob(pattern)).map((pattern) => pattern.slice(1))
    ]
  });
  var isExcludedAboveTheCwd = (filePath, { cwd, requestedCwd, ignore, fs: fsImplementation }) => {
    const relativePath = toPosixPath(import_node_path3.default.relative(cwd, filePath));
    const absolutePaths = [toPosixPath(filePath)];
    const requestedFilePath = import_node_path3.default.resolve(requestedCwd, relativePath);
    if (requestedFilePath !== filePath && resolveCwd(import_node_path3.default.dirname(requestedFilePath), fsImplementation) === import_node_path3.default.dirname(filePath)) {
      absolutePaths.push(toPosixPath(requestedFilePath));
    }
    return ignore.some((pattern) => {
      const isUncPath = pattern.startsWith("//") && !pattern.startsWith("///");
      const normalizedPattern = `${isUncPath ? "/" : ""}${import_node_path3.default.posix.normalize(pattern)}`;
      return import_node_path3.default.isAbsolute(pattern) ? absolutePaths.some((absolutePath) => import_micromatch2.default.isMatch(absolutePath, normalizedPattern, { dot: true })) : import_micromatch2.default.isMatch(relativePath, normalizedPattern, { dot: true });
    });
  };
  var getKnownIgnoreFileSearches = (knownPaths, patterns, normalizedOptions) => {
    normalizedOptions = getKnownIgnoreFileSearchOptions(patterns, normalizedOptions);
    const { cwd } = normalizedOptions;
    const searches = knownPaths.filter((filePath) => !isPathInside(filePath, cwd) && !isExcludedAboveTheCwd(filePath, normalizedOptions)).map((filePath) => ({
      patterns: [import_fast_glob2.default.escapePath(import_node_path3.default.basename(filePath))],
      options: { ...normalizedOptions, cwd: import_node_path3.default.dirname(filePath), ignore: [] }
    }));
    const inside = knownPaths.filter((filePath) => isPathInside(filePath, cwd));
    if (inside.length > 0) {
      searches.push({
        patterns: inside.map((filePath) => import_fast_glob2.default.convertPathToPattern(import_node_path3.default.relative(cwd, filePath))),
        options: normalizedOptions
      });
    }
    return searches;
  };
  var keepFoundPaths = (knownPaths, foundPaths) => {
    const found = new Set(foundPaths);
    return knownPaths.filter((filePath) => found.has(import_node_path3.default.resolve(filePath)));
  };
  var filterKnownIgnoreFilePathsAsync = async (knownPaths, patterns, normalizedOptions) => {
    const foundPaths = await Promise.all(getKnownIgnoreFileSearches(knownPaths, patterns, normalizedOptions).map(async (search) => {
      const matches = await globIgnoreFiles(search.patterns, search.options);
      return matches.map((filePath) => import_node_path3.default.resolve(search.options.cwd, filePath));
    }));
    return keepFoundPaths(knownPaths, foundPaths.flat());
  };
  var filterKnownIgnoreFilePathsSync = (knownPaths, patterns, normalizedOptions) => {
    const foundPaths = getKnownIgnoreFileSearches(knownPaths, patterns, normalizedOptions).flatMap((search) => globIgnoreFilesSync(search.patterns, search.options).map((filePath) => import_node_path3.default.resolve(search.options.cwd, filePath)));
    return keepFoundPaths(knownPaths, foundPaths);
  };
  var getIgnoreFileSearchPrune = (searchPatterns, files, normalizedOptions, gitRoot) => {
    if (files.length === 0 || searchPatterns.some((pattern) => !isNegativeGlob(pattern) && (import_node_path3.default.isAbsolute(pattern) || pattern.split("/").includes("..")))) {
      return { patterns: [], guardNames: [] };
    }
    const { cwd } = normalizedOptions;
    const baseDir = getBaseDirectory(files, cwd, gitRoot);
    const patternGroups = getIgnorePatternGroups(files, baseDir, normalizedOptions.ignoreCase);
    const matcher = createIgnoreMatcher(patternGroups, cwd, baseDir, normalizedOptions);
    const gitignoreOnlySearch = searchPatterns.every((pattern) => pattern === GITIGNORE_FILES_PATTERN);
    return buildPrunePatternsAndGuards(getIgnoreRules(files, baseDir), matcher, cwd, {
      gitignoreOnlySearch,
      ignoreFileSearchPatterns: searchPatterns,
      fs: normalizedOptions.fs
    });
  };
  var withPrunedSearch = (normalizedOptions, prunePatterns) => prunePatterns.length === 0 ? normalizedOptions : { ...normalizedOptions, ignore: [...normalizedOptions.ignore, ...prunePatterns] };
  var depthOf = (filePath) => filePath.split(import_node_path3.default.sep).length;
  var byDepth = (files) => files.toSorted((a2, b) => depthOf(a2.filePath) - depthOf(b.filePath));
  var byDepthThenPath = (a2, b) => {
    const depthDifference = depthOf(a2) - depthOf(b);
    if (depthDifference !== 0) {
      return depthDifference;
    }
    return a2 < b ? -1 : a2 > b ? 1 : 0;
  };
  var getUnreadPaths = (childPaths, knownPaths, { cwd, requestedCwd, fs: fsImplementation, includesDirectory }) => {
    const alreadyRead = new Set(knownPaths.map((filePath) => import_node_path3.default.resolve(filePath)));
    const inResolvedCwd = (filePath) => {
      if (isInsideOrEqual(filePath, requestedCwd)) {
        return import_node_path3.default.resolve(cwd, import_node_path3.default.relative(requestedCwd, filePath));
      }
      return isInsideOrEqual(filePath, cwd) ? filePath : import_node_path3.default.join(resolveCwd(import_node_path3.default.dirname(filePath), fsImplementation), import_node_path3.default.basename(filePath));
    };
    return [...new Set(childPaths.map((filePath) => inResolvedCwd(import_node_path3.default.resolve(cwd, filePath))))].filter((filePath) => !alreadyRead.has(filePath) && (!includesDirectory || includesDirectory(import_node_path3.default.dirname(filePath)))).toSorted(byDepthThenPath);
  };
  var collectIgnoreFileArtifactsAsync = async (patterns, options, shouldIncludeParentIgnoreFiles, discoveryOptions) => {
    const requestedCwd = normalizeCwdOption(options?.cwd) ?? import_node_process.default.cwd();
    const cwd = await resolveCwdAsync(requestedCwd, options?.fs);
    const normalizedOptions = normalizeOptions(options, discoveryOptions, cwd);
    normalizedOptions.fs = toAsyncSearchFileSystem(normalizedOptions.fs);
    patterns = patternsFromResolvedCwd(expandIgnoreFilePatterns(toPatternsArray(patterns)), normalizedOptions);
    normalizedOptions.ignore = patternsFromResolvedCwd(normalizedOptions.ignore, normalizedOptions);
    const readFileMethod = getReadFileMethod(normalizedOptions.fs);
    const gitRoot = shouldIncludeParentIgnoreFiles || options?.globalGitignore || patterns.some((pattern) => !isNegativeGlob(pattern) && hasGitignoreBasename(pattern)) ? await findGitRoot(normalizedOptions.cwd, normalizedOptions.fs) : void 0;
    normalizedOptions.ignoreCase = await runAsync(
      readRepositoryIgnoreCase(gitRoot, normalizedOptions.fs),
      readFileMethod,
      getReadRegularFileMethod(normalizedOptions.fs, readFileMethod)
    );
    const globalIgnoreFile = options?.globalGitignore ? await runAsync(readGlobalGitignoreFile(normalizedOptions.requestedCwd, gitRoot, options.suppressErrors, normalizedOptions.fs), readFileMethod) : void 0;
    const knownPaths = await filterKnownIgnoreFilePathsAsync(
      getKnownIgnoreFilePaths(patterns, normalizedOptions, shouldIncludeParentIgnoreFiles ? gitRoot : void 0),
      patterns,
      normalizedOptions
    );
    const knownFiles = await readIgnoreFilesSafely(knownPaths, readFileMethod, normalizedOptions.reportUnreadableIgnoreFiles);
    const { patterns: prunePatterns, guardNames } = getIgnoreFileSearchPrune(patterns, knownFiles, normalizedOptions, gitRoot);
    const childPaths = await globIgnoreFiles(patterns, withPrunedSearch(normalizedOptions, prunePatterns));
    let childFiles = await readIgnoreFilesSafely(getUnreadPaths(childPaths, knownPaths, normalizedOptions), readFileMethod, normalizedOptions.reportUnreadableIgnoreFiles);
    if (guardNames.length > 0 && negationsCouldRescue(getIgnoreRules(childFiles, getBaseDirectory(childFiles, normalizedOptions.cwd, gitRoot)), guardNames)) {
      const allPaths = await globIgnoreFiles(patterns, normalizedOptions);
      const alreadyRead = [...knownPaths, ...childFiles.map((file) => file.filePath)];
      childFiles = [...childFiles, ...await readIgnoreFilesSafely(getUnreadPaths(allPaths, alreadyRead, normalizedOptions), readFileMethod, normalizedOptions.reportUnreadableIgnoreFiles)];
    }
    return {
      files: byDepth([...knownFiles, ...childFiles]),
      normalizedOptions,
      gitRoot,
      globalIgnoreFile
    };
  };
  var collectIgnoreFileArtifactsSync = (patterns, options, shouldIncludeParentIgnoreFiles, discoveryOptions) => {
    const normalizedOptions = normalizeOptions(options, discoveryOptions);
    normalizedOptions.fs = toSyncSearchFileSystem(normalizedOptions.fs);
    patterns = patternsFromResolvedCwd(expandIgnoreFilePatterns(toPatternsArray(patterns)), normalizedOptions);
    normalizedOptions.ignore = patternsFromResolvedCwd(normalizedOptions.ignore, normalizedOptions);
    const readFileSyncMethod = getReadFileSyncMethod(normalizedOptions.fs);
    const gitRoot = shouldIncludeParentIgnoreFiles || options?.globalGitignore || patterns.some((pattern) => !isNegativeGlob(pattern) && hasGitignoreBasename(pattern)) ? findGitRootSync(normalizedOptions.cwd, normalizedOptions.fs) : void 0;
    normalizedOptions.ignoreCase = runSync(
      readRepositoryIgnoreCase(gitRoot, normalizedOptions.fs),
      readFileSyncMethod,
      getReadRegularFileSyncMethod(normalizedOptions.fs, readFileSyncMethod)
    );
    const globalIgnoreFile = options?.globalGitignore ? runSync(readGlobalGitignoreFile(normalizedOptions.requestedCwd, gitRoot, options.suppressErrors, normalizedOptions.fs), readFileSyncMethod) : void 0;
    const knownPaths = filterKnownIgnoreFilePathsSync(
      getKnownIgnoreFilePaths(patterns, normalizedOptions, shouldIncludeParentIgnoreFiles ? gitRoot : void 0),
      patterns,
      normalizedOptions
    );
    const knownFiles = readIgnoreFilesSafelySync(knownPaths, readFileSyncMethod, normalizedOptions.reportUnreadableIgnoreFiles);
    const { patterns: prunePatterns, guardNames } = getIgnoreFileSearchPrune(patterns, knownFiles, normalizedOptions, gitRoot);
    const childPaths = globIgnoreFilesSync(patterns, withPrunedSearch(normalizedOptions, prunePatterns));
    let childFiles = readIgnoreFilesSafelySync(getUnreadPaths(childPaths, knownPaths, normalizedOptions), readFileSyncMethod, normalizedOptions.reportUnreadableIgnoreFiles);
    if (guardNames.length > 0 && negationsCouldRescue(getIgnoreRules(childFiles, getBaseDirectory(childFiles, normalizedOptions.cwd, gitRoot)), guardNames)) {
      const allPaths = globIgnoreFilesSync(patterns, normalizedOptions);
      const alreadyRead = [...knownPaths, ...childFiles.map((file) => file.filePath)];
      childFiles = [...childFiles, ...readIgnoreFilesSafelySync(getUnreadPaths(allPaths, alreadyRead, normalizedOptions), readFileSyncMethod, normalizedOptions.reportUnreadableIgnoreFiles)];
    }
    return {
      files: byDepth([...knownFiles, ...childFiles]),
      normalizedOptions,
      gitRoot,
      globalIgnoreFile
    };
  };
  var getIgnorePatternGroups = (files, baseDir, gitIgnoreCase) => {
    const groups = [];
    for (const file of files) {
      const ignoreCase = file.isGitignore ? gitIgnoreCase : true;
      const group = groups.at(-1);
      if (group?.ignoreCase === ignoreCase) {
        group.files.push(file);
      } else {
        groups.push({ ignoreCase, files: [file] });
      }
    }
    return groups.map(({ ignoreCase, files: groupFiles }) => ({
      ignoreCase,
      patterns: groupFiles.flatMap((file) => parseIgnoreFile(file.directory, file.lines, baseDir))
    }));
  };
  var getIgnorePatternsAndPredicate = async (patterns, options, shouldIncludeParentIgnoreFiles = false, getDiscoveryScope) => {
    const { files, normalizedOptions, gitRoot, globalIgnoreFile } = await collectIgnoreFileArtifactsAsync(
      patterns,
      options,
      shouldIncludeParentIgnoreFiles,
      { suppressDiscoveryErrors: true, getDiscoveryScope }
    );
    return buildIgnoreResult(files, normalizedOptions, gitRoot, globalIgnoreFile);
  };
  var getIgnorePatternsAndPredicateSync = (patterns, options, shouldIncludeParentIgnoreFiles = false, getDiscoveryScope) => {
    const { files, normalizedOptions, gitRoot, globalIgnoreFile } = collectIgnoreFileArtifactsSync(
      patterns,
      options,
      shouldIncludeParentIgnoreFiles,
      { suppressDiscoveryErrors: true, getDiscoveryScope }
    );
    return buildIgnoreResult(files, normalizedOptions, gitRoot, globalIgnoreFile);
  };

  // ../../../.yarn/cache/globby-npm-17.0.0-88b55a40e2-574167c29a.zip/node_modules/globby/index.js
  var isDirectory = async (path7, fsMethod, statLink) => {
    try {
      let stats = await fsMethod(path7);
      if (statLink && stats?.isSymbolicLink?.()) {
        stats = await statLink(path7);
      }
      return Boolean(stats?.isDirectory());
    } catch {
      return false;
    }
  };
  var isDirectorySync = (path7, fsMethod, statLink) => {
    try {
      let stats = fsMethod(path7);
      if (statLink && stats?.isSymbolicLink?.()) {
        stats = statLink(path7);
      }
      return Boolean(stats?.isDirectory());
    } catch {
      return false;
    }
  };
  var normalizePathForDirectoryGlob = (filePath, cwd) => {
    const literalPath = unescapePath(filePath);
    if (import_fast_glob3.default.posix.convertPathToPattern(literalPath) === filePath) {
      return import_node_path4.default.resolve(cwd, literalPath);
    }
    const segments = filePath.split("/");
    const lastParentIndex = segments.lastIndexOf("..");
    return lastParentIndex !== -1 && segments.slice(0, lastParentIndex).some((segment) => segment !== "" && import_fast_glob3.default.isDynamicPattern(segment)) ? void 0 : import_node_path4.default.resolve(cwd, filePath);
  };
  var shouldExpandGlobstarDirectory = (pattern) => {
    const match = pattern.match(/(?:^|\/)\*\*\/(?<directory>[^/]+)\/?$/u);
    if (!match) {
      return false;
    }
    const dirname = match.groups.directory;
    const hasWildcards = /[*?[\]{}]/u.test(dirname) || /(?<!\\)\(/u.test(dirname);
    const hasExtension = !dirname.startsWith(".") && Boolean(import_node_path4.default.extname(dirname));
    return !hasWildcards && !hasExtension;
  };
  var getDirectoryGlob = (directoryPath, { files, extensions, globstar = true }, isInferred = false) => {
    const names = extensions?.map((extension) => extension.replace(/^\./u, "")) ?? [];
    const extensionGlob = names.length > 0 ? `.${names.length > 1 ? `{${names.join(",")}}` : names[0]}` : "";
    const isWholeName = (file) => {
      const basename = import_node_path4.default.posix.basename(file);
      return import_node_path4.default.posix.extname(basename) !== "" || basename.startsWith(".") && (!import_fast_glob3.default.isDynamicPattern(basename) || import_fast_glob3.default.posix.convertPathToPattern(unescapePath(basename)) === basename);
    };
    if (files?.length > 0) {
      return files.map((file) => import_node_path4.default.posix.join(directoryPath, `**/${isWholeName(file) ? file : `${file}${extensionGlob}`}`));
    }
    if (files === void 0 && names.length === 0) {
      const descendants = isInferred && globstar && directoryPath.endsWith("/") ? "**/*" : "**";
      return [directoryPath, import_node_path4.default.posix.join(directoryPath, descendants)];
    }
    return names.length > 0 ? [import_node_path4.default.posix.join(directoryPath, `**/*${extensionGlob}`)] : [];
  };
  var directoryToGlob = async (directoryPaths, options) => {
    const { cwd = import_node_process2.default.cwd(), fs: fsImplementation, followSymbolicLinks = true, expandExcludedLinks } = options;
    const globs = await Promise.all(directoryPaths.map(async (directoryPath) => {
      const pathToCheck = isNegativePattern(directoryPath) ? void 0 : normalizePathForDirectoryGlob(directoryPath, cwd);
      if (pathToCheck === void 0) {
        return directoryPath;
      }
      if (shouldExpandGlobstarDirectory(directoryPath)) {
        return getDirectoryGlob(directoryPath, options, true);
      }
      const fsMethod = followSymbolicLinks || pathToCheck === import_node_path4.default.resolve(cwd) ? getAsyncStatMethod(fsImplementation) : getAsyncLstatMethod(fsImplementation);
      const statLink = expandExcludedLinks && !followSymbolicLinks ? getAsyncStatMethod(fsImplementation) : void 0;
      return await isDirectory(pathToCheck, fsMethod, statLink) ? getDirectoryGlob(directoryPath, options) : directoryPath;
    }));
    return globs.flat();
  };
  var directoryToGlobSync = (directoryPaths, options) => {
    const { cwd = import_node_process2.default.cwd(), fs: fsImplementation, followSymbolicLinks = true, expandExcludedLinks } = options;
    return directoryPaths.flatMap((directoryPath) => {
      const pathToCheck = isNegativePattern(directoryPath) ? void 0 : normalizePathForDirectoryGlob(directoryPath, cwd);
      if (pathToCheck === void 0) {
        return directoryPath;
      }
      if (shouldExpandGlobstarDirectory(directoryPath)) {
        return getDirectoryGlob(directoryPath, options, true);
      }
      const fsMethod = followSymbolicLinks || pathToCheck === import_node_path4.default.resolve(cwd) ? getStatSyncMethod(fsImplementation) : getLstatSyncMethod(fsImplementation);
      const statLink = expandExcludedLinks && !followSymbolicLinks ? getStatSyncMethod(fsImplementation) : void 0;
      return isDirectorySync(pathToCheck, fsMethod, statLink) ? getDirectoryGlob(directoryPath, options) : directoryPath;
    });
  };
  var normalizeOptions2 = (options) => {
    options ??= {};
    options = {
      ...options,
      ignore: toIgnorePatterns(options.ignore),
      expandDirectories: options.expandDirectories ?? true,
      cwd: normalizeCwdOption(options.cwd),
      // A search reads the tree with the methods the fs object owns. Doing it here as well as in the search for the ignore files covers the search itself.
      fs: toSearchFileSystem(options.fs)
    };
    return options;
  };
  var normalizeArguments = (function_) => async (patterns, options) => {
    patterns = toPatternsArray(patterns);
    options = normalizeOptions2(options);
    await checkCwdOptionAsync(options.cwd, options.fs);
    return function_(patterns, options);
  };
  var normalizeArgumentsSync = (function_) => (patterns, options) => {
    patterns = toPatternsArray(patterns);
    options = normalizeOptions2(options);
    checkCwdOption(options.cwd, options.fs);
    return function_(patterns, options);
  };
  var getIgnoreFilesPatterns = (options) => {
    const { ignoreFiles, gitignore } = options;
    const patterns = ignoreFiles ? toPatternsArray(ignoreFiles, "The `ignoreFiles` option") : [];
    if (gitignore) {
      patterns.push(GITIGNORE_FILES_PATTERN);
    }
    return patterns;
  };
  var MAXIMUM_PRUNE_PATTERNS = 200;
  var buildIgnoreFilterResult = ({ options, cwd, ignoreResult: { patterns, rules, matcher, predicate }, createFilter }) => {
    const finalPredicate = patterns.some((pattern) => !isNegativePattern(pattern)) ? predicate : false;
    const { patterns: pruneIgnorePatterns } = options.caseSensitiveMatch === false ? { patterns: [] } : buildPrunePatternsAndGuards(rules, matcher, cwd, { fs: options.fs, baseNameMatch: options.baseNameMatch });
    const { onlyFiles = true, onlyDirectories } = options;
    const needsDirectoryCheck = (!onlyFiles || onlyDirectories) && patterns.some((pattern) => pattern.endsWith("/"));
    const directoryCheck = needsDirectoryCheck ? {
      cwd: toPosixPath(import_node_path4.default.resolve(cwd)),
      // In a native mixed search, unmarked entries are already known to be non-directories. An adapter's directory entries and metadata can describe different types.
      useDirectoryMarks: !onlyDirectories && !options.fs
    } : void 0;
    return {
      pruneIgnorePatterns: pruneIgnorePatterns.slice(0, MAXIMUM_PRUNE_PATTERNS),
      directoryPredicate: options.caseSensitiveMatch === false ? finalPredicate : void 0,
      markDirectoriesForFilter: finalPredicate && directoryCheck?.useDirectoryMarks,
      filter: createFilter(finalPredicate, options.fs, directoryCheck)
    };
  };
  var getRelativeDirectoryDepth = (base, directory) => {
    const relative = toPosixPath(import_node_path4.default.relative(base, directory));
    if (relative === "") {
      return 0;
    }
    if (import_node_path4.default.isAbsolute(relative)) {
      return -Infinity;
    }
    const segments = relative.split("/");
    if (segments[0] !== "..") {
      return segments.length;
    }
    return segments.every((segment) => segment === "..") ? -segments.length : -Infinity;
  };
  var getResultDirectories = (tasks, cwd) => tasks.flatMap(({ dynamic, base, positive }) => {
    const directories = dynamic ? [base] : positive.map((pattern) => import_node_path4.default.posix.dirname(pattern));
    return directories.map((directory) => ({ path: import_node_path4.default.resolve(cwd, unescapePath(directory)), dynamic }));
  });
  var getAbsoluteAlternatives = (pattern, { braceExpansion }) => {
    const alternatives = braceExpansion !== false && pattern.includes("{") ? expandBraces(pattern) : [pattern];
    return alternatives.filter((alternative) => import_node_path4.default.isAbsolute(alternative));
  };
  var hasAbsolutePattern = ({ patterns, options }) => patterns.some((pattern) => getAbsoluteAlternatives(pattern, options).length > 0);
  var hasRelativePathSteps = (pattern) => pattern.split("/").some((segment, index) => segment === ".." || index > 0 && segment === ".");
  var getDiscoveryExclusions = (tasks, cwd, { globstar = true }) => {
    const [firstTask, ...otherTasks] = tasks;
    if (!firstTask) {
      return [];
    }
    const resultPatterns = tasks.flatMap((task) => task.positive);
    const relativeResults = resultPatterns.every((pattern) => !import_node_path4.default.isAbsolute(pattern));
    const isOutsideCwd = (pattern) => import_node_path4.default.isAbsolute(pattern) && getRelativeDirectoryDepth(cwd, import_node_path4.default.resolve(unescapePath(pattern))) < 0;
    if (resultPatterns.some((pattern) => hasRelativePathSteps(pattern) || isOutsideCwd(pattern))) {
      return [];
    }
    const canPruneBareDirectory = relativeResults && tasks.every(({ base, dynamic }) => dynamic && base === ".");
    return firstTask.negative.flatMap((pattern) => {
      if (otherTasks.some(({ negative }) => !negative.includes(pattern))) {
        return [];
      }
      const isSubtree = globstar && pattern.endsWith("/**");
      const exclusion = !isSubtree && globstar ? pattern.replace(/^\*\*\//u, "") : pattern;
      const directory = isSubtree ? exclusion.slice(0, -3) : exclusion;
      if (!directory || hasRelativePathSteps(directory) || import_fast_glob3.default.posix.escapePath(directory) !== directory || escapeLiteralPatternText(directory) !== directory || (import_node_path4.default.isAbsolute(directory) ? isOutsideCwd(directory) : !relativeResults)) {
        return [];
      }
      return isSubtree || canPruneBareDirectory ? [exclusion] : [];
    });
  };
  var getIgnoreFileScope = (resultDirectories, searchPatterns, { cwd: requestedCwd, deep, fs: fsImplementation }, cwd) => {
    const resolutionFileSystem = fsImplementation?.realpathSync ? fsImplementation : { realpathSync: import_node_fs3.default.realpathSync.native };
    const fromResolvedCwd = (directory) => requestedCwd === cwd || getRelativeDirectoryDepth(requestedCwd, directory) < 0 ? directory : import_node_path4.default.resolve(cwd, import_node_path4.default.relative(requestedCwd, directory));
    const searchDirectories = new Set(searchPatterns.flatMap((pattern) => import_fast_glob3.default.generateTasks(pattern)).filter((task) => task.dynamic).map((task) => fromResolvedCwd(import_node_path4.default.resolve(cwd, unescapePath(task.base)))));
    const dynamicDepth = Math.max(0, Math.ceil(deep) - 1);
    const depthsByDirectory = /* @__PURE__ */ new Map();
    const addDirectory = (directory, depth) => {
      depthsByDirectory.set(directory, Math.max(depthsByDirectory.get(directory) ?? 0, depth));
    };
    for (const { path: directory, dynamic } of resultDirectories) {
      addDirectory(fromResolvedCwd(directory), dynamic ? dynamicDepth : 0);
    }
    const baseDepths = [...depthsByDirectory];
    for (const [directory, depth] of baseDepths) {
      addDirectory(resolveCwd(directory, resolutionFileSystem), depth);
    }
    let maximumDepth = 0;
    for (const base of searchDirectories) {
      const resolvedBase = resolveCwd(base, resolutionFileSystem);
      for (const [directory, depth] of depthsByDirectory) {
        maximumDepth = Math.max(maximumDepth, depth + Math.max(getRelativeDirectoryDepth(base, directory), getRelativeDirectoryDepth(resolvedBase, directory)));
      }
    }
    return {
      depth: maximumDepth,
      // The walker has one depth limit. Only read files in a result base, its reachable descendants, or its ancestors.
      includesDirectory(candidate) {
        for (const [directory, depth] of depthsByDirectory) {
          const distance = getRelativeDirectoryDepth(directory, candidate);
          if (distance !== -Infinity && distance <= depth) {
            return true;
          }
        }
        return false;
      }
    };
  };
  var getMaximumIgnoreFileDepth = (tasks) => {
    let depth = 0;
    for (const { patterns } of tasks) {
      for (const pattern of patterns) {
        const segments = pattern.split("/");
        if (pattern.startsWith("/") || segments.includes("..") || /[():[\\\]{}]|\*\*/u.test(pattern)) {
          return void 0;
        }
        depth = Math.max(depth, segments.length - 1);
      }
    }
    return depth;
  };
  var getBranchDiscoveryScope = (tasks) => {
    const branches = /* @__PURE__ */ new Set();
    for (const { patterns } of tasks) {
      for (const pattern of patterns) {
        const match = /^(?:\.\/)?(?<branch>[\w\-.]+)\/[\w*\-./?]+$/u.exec(pattern);
        if (!match || match.groups.branch === "." || hasRelativePathSteps(pattern)) {
          return void 0;
        }
        branches.add(match.groups.branch.toLowerCase());
      }
    }
    if (branches.size === 0) {
      return void 0;
    }
    return (cwd) => ({
      mayReadDirectory(directory) {
        const relative = import_node_path4.default.relative(cwd, directory);
        return relative === "" || branches.has(relative.split(import_node_path4.default.sep, 1)[0].toLowerCase());
      }
    });
  };
  var getIgnoreFileSearch = (options, tasks) => {
    const patterns = getIgnoreFilesPatterns(options);
    if (patterns.length === 0 && !options.globalGitignore) {
      return void 0;
    }
    const cwd = import_node_path4.default.resolve(options.cwd ?? import_node_process2.default.cwd());
    const hasDepthLimit = Number.isFinite(options.deep);
    const canInferScope = !hasDepthLimit && options.gitignore && !options.ignoreFiles && !options.baseNameMatch;
    const inferredDepth = canInferScope ? getMaximumIgnoreFileDepth(tasks) : void 0;
    const branchScope = canInferScope ? getBranchDiscoveryScope(tasks) : void 0;
    const hasExclusions = options.ignore.length > 0;
    const resultTasks = hasDepthLimit || hasExclusions ? tasks.flatMap((task) => import_fast_glob3.default.generateTasks(task.patterns, task.options)) : [];
    const exclusions = hasExclusions ? getDiscoveryExclusions(resultTasks, cwd, options) : [];
    const resultDirectories = hasDepthLimit ? getResultDirectories(resultTasks, cwd) : [];
    return {
      patterns,
      // Read parent .gitignore files for any truthy value of the gitignore option, the same as local files.
      includeParentIgnoreFiles: Boolean(options.gitignore),
      getDiscoveryScope: hasDepthLimit ? (resolvedCwd) => getIgnoreFileScope(resultDirectories, patterns, { ...options, cwd }, resolvedCwd) : branchScope,
      options: {
        ...options,
        deep: inferredDepth ?? options.deep,
        ignore: convertIgnorePatternsForIgnoreFileSearch(exclusions, patterns)
      }
    };
  };
  var getIgnoreFilter = async (options, tasks) => {
    const search = getIgnoreFileSearch(options, tasks);
    if (!search) {
      return {
        pruneIgnorePatterns: [],
        filter: void 0
      };
    }
    const ignoreResult = await getIgnorePatternsAndPredicate(search.patterns, search.options, search.includeParentIgnoreFiles, search.getDiscoveryScope);
    return buildIgnoreFilterResult({
      options,
      cwd: options.cwd ?? import_node_process2.default.cwd(),
      ignoreResult,
      createFilter: createFilterFunctionAsync
    });
  };
  var getIgnoreFilterSync = (options, tasks) => {
    const search = getIgnoreFileSearch(options, tasks);
    if (!search) {
      return {
        pruneIgnorePatterns: [],
        filter: createFilterFunction(false, options.fs)
      };
    }
    const ignoreResult = getIgnorePatternsAndPredicateSync(search.patterns, search.options, search.includeParentIgnoreFiles, search.getDiscoveryScope);
    return buildIgnoreFilterResult({
      options,
      cwd: options.cwd ?? import_node_process2.default.cwd(),
      ignoreResult,
      createFilter: createFilterFunction
    });
  };
  var assertGlobalGitignoreSyncSupport = (options) => {
    if (options.globalGitignore && options.fs && !options.fs.statSync) {
      throw new Error("The `globalGitignore` option in `globbySync()` requires `fs.statSync` when a custom `fs` is provided.");
    }
  };
  var globalGitignoreAsyncStatErrorMessage = "The `globalGitignore` option in `globby()` and `globbyStream()` requires `fs.promises.stat`, `fs.stat`, or `fs.statSync` when a custom `fs` is provided.";
  var assertGlobalGitignoreAsyncSupport = (options) => {
    if (!options.globalGitignore || !options.fs) {
      return;
    }
    if (!options.fs.promises?.stat && !options.fs.stat && !options.fs.statSync) {
      throw new Error(globalGitignoreAsyncStatErrorMessage);
    }
  };
  var isMarkedDirectory = (fastGlobResult) => (fastGlobResult.path ?? fastGlobResult).endsWith("/");
  var createFilterFunctionAsync = (isIgnored, fsImplementation, directoryCheck) => {
    if (!isIgnored) {
      return void 0;
    }
    if (!directoryCheck) {
      return (absolutePath) => !isIgnored(absolutePath);
    }
    const lstatMethod = getAsyncLstatMethod(fsImplementation);
    return async (absolutePath, fastGlobResult) => {
      const couldBeDirectory = !directoryCheck.useDirectoryMarks || isMarkedDirectory(fastGlobResult);
      const isDirectoryEntry = absolutePath === directoryCheck.cwd || couldBeDirectory && await isDirectory(absolutePath, lstatMethod);
      return !isIgnored(isDirectoryEntry ? `${absolutePath}${import_node_path4.default.sep}` : absolutePath);
    };
  };
  var resultPath = (fastGlobResult, cwd) => {
    const rawPath = fastGlobResult.path ?? fastGlobResult;
    const normalized = import_node_path4.default.posix.normalize(rawPath);
    const value = rawPath.startsWith("//") && !rawPath.startsWith("///") ? `/${normalized}` : normalized;
    const withoutTrailingSeparator = value.endsWith("/") ? value.slice(0, -1) : value;
    const path7 = import_node_path4.default.isAbsolute(value) && !import_node_path4.default.isAbsolute(withoutTrailingSeparator) ? value : withoutTrailingSeparator;
    return cwd ? toPosixPath(import_node_path4.default.resolve(cwd, path7)) : path7;
  };
  var resultKey = (path7, base) => {
    if (import_node_path4.default.isAbsolute(path7)) {
      return import_node_path4.default.sep === "/" && path7.startsWith("//") ? path7.slice(1) : path7;
    }
    return path7 === "." || path7.startsWith("..") ? import_node_path4.default.posix.join(base, path7) : `${base}${base.endsWith("/") ? "" : "/"}${path7}`;
  };
  var resultValue = (fastGlobResult, markDirectories, path7) => {
    const value = markDirectories && !path7.endsWith("/") && isMarkedDirectory(fastGlobResult) ? `${path7}/` : path7;
    return typeof fastGlobResult === "string" ? value : { ...fastGlobResult, path: value };
  };
  var searchAskedForRelativePaths = (options) => options.absolute ? { ...options, absolute: false } : options;
  var resultPathOptions = (options) => {
    const cwd = options.cwd ?? import_node_process2.default.cwd();
    return { cwd, absolute: Boolean(options.absolute), base: toPosixPath(import_node_path4.default.resolve(cwd)) };
  };
  var createFilterFunction = (isIgnored, fsImplementation, directoryCheck) => {
    const seen = /* @__PURE__ */ new Set();
    const lstatMethod = directoryCheck ? getLstatSyncMethod(fsImplementation) : void 0;
    return (pathKey, fastGlobResult) => {
      if (seen.has(pathKey)) {
        return false;
      }
      seen.add(pathKey);
      if (isIgnored) {
        const couldBeDirectory = directoryCheck && (!directoryCheck.useDirectoryMarks || isMarkedDirectory(fastGlobResult));
        const isDirectoryEntry = directoryCheck && (pathKey === directoryCheck.cwd || couldBeDirectory && isDirectorySync(pathKey, lstatMethod));
        const pathToAsk = isDirectoryEntry ? `${pathKey}${import_node_path4.default.sep}` : pathKey;
        if (isIgnored(pathToAsk)) {
          return false;
        }
      }
      return true;
    };
  };
  var unionFastGlobResults = (results, filter, markDirectories, { cwd, absolute, base }) => {
    const kept = [];
    for (const fastGlobResult of results.flat()) {
      const path7 = resultPath(fastGlobResult, absolute ? cwd : void 0);
      if (filter(resultKey(path7, base), fastGlobResult)) {
        kept.push(resultValue(fastGlobResult, markDirectories, path7));
      }
    }
    return kept;
  };
  var unionFastGlobResultsAsync = async (results, filter, markDirectories, { cwd, absolute, base }) => {
    if (!filter) {
      return unionFastGlobResults(results, createFilterFunction(false), markDirectories, { cwd, absolute, base });
    }
    const seen = /* @__PURE__ */ new Set();
    const entries = [];
    for (const fastGlobResult of results.flat()) {
      const path7 = resultPath(fastGlobResult, absolute ? cwd : void 0);
      const pathKey = resultKey(path7, base);
      if (seen.has(pathKey)) {
        continue;
      }
      seen.add(pathKey);
      entries.push({ fastGlobResult, path: path7, pathKey });
    }
    const matches = await Promise.all(entries.map(async ({ fastGlobResult, path: path7, pathKey }) => await filter(pathKey, fastGlobResult) ? resultValue(fastGlobResult, markDirectories, path7) : void 0));
    return matches.filter((result) => result !== void 0);
  };
  var convertNegativePatterns = (patterns, options) => {
    if (patterns.length > 0 && patterns.every((pattern) => isNegativeGlob(pattern))) {
      if (options.expandNegationOnlyPatterns === false) {
        return [];
      }
      patterns = ["**/*", ...patterns];
    }
    const positiveAbsolutePathPrefixes = [];
    let hasRelativePositivePattern = false;
    const normalizedPatterns = [];
    for (const pattern of patterns) {
      if (isNegativeGlob(pattern)) {
        let body = normalizeNegativePattern(pattern.slice(1), positiveAbsolutePathPrefixes, hasRelativePositivePattern);
        const name = import_node_path4.default.posix.normalize(body).replace(/(?<!\/)\/+$/u, "");
        if (body === "" || name === "") {
          continue;
        }
        if (name === "." || name === "..") {
          const directoryPath = normalizePathForDirectoryGlob(body, options.cwd ?? import_node_process2.default.cwd());
          if (directoryPath !== void 0) {
            body = import_fast_glob3.default.convertPathToPattern(directoryPath);
          }
        }
        normalizedPatterns.push(`!${body}`);
        continue;
      }
      normalizedPatterns.push(pattern);
      const staticAbsolutePathPrefix = getStaticAbsolutePathPrefix(pattern);
      if (staticAbsolutePathPrefix === void 0) {
        hasRelativePositivePattern = true;
        continue;
      }
      positiveAbsolutePathPrefixes.push(staticAbsolutePathPrefix);
    }
    const tasks = [];
    let startIndex = 0;
    for (const [index, pattern] of normalizedPatterns.entries()) {
      if (!isNegativeGlob(pattern)) {
        continue;
      }
      const ignorePattern = pattern.slice(1);
      for (const task of tasks) {
        task.options.ignore.push(ignorePattern);
      }
      if (index !== startIndex) {
        tasks.push({
          patterns: normalizedPatterns.slice(startIndex, index),
          options: {
            ...options,
            ignore: [
              ...options.ignore,
              ignorePattern
            ]
          }
        });
      }
      startIndex = index + 1;
    }
    if (startIndex < normalizedPatterns.length) {
      tasks.push({ patterns: normalizedPatterns.slice(startIndex), options });
    }
    return tasks;
  };
  var appendPruneIgnorePatterns = (tasks, pruneIgnorePatterns) => pruneIgnorePatterns.length === 0 ? tasks : tasks.map((task) => {
    let patterns = pruneIgnorePatterns;
    if (hasAbsolutePattern(task)) {
      const cwd = toPosixPath(import_node_path4.default.resolve(task.options.cwd ?? import_node_process2.default.cwd()));
      if (cwd.includes("\\") || escapeLiteralPatternText(cwd) !== cwd) {
        return task;
      }
      const prefix = import_fast_glob3.default.convertPathToPattern(cwd).replace(/\/?$/u, "/");
      patterns = pruneIgnorePatterns.map((pattern) => prefix + pattern);
    }
    return {
      patterns: task.patterns,
      options: {
        ...task.options,
        ignore: [...task.options.ignore, ...patterns]
      }
    };
  });
  var prepareResultTasks = (tasks, { pruneIgnorePatterns, directoryPredicate, markDirectoriesForFilter }) => {
    if (markDirectoriesForFilter) {
      tasks = tasks.map((task) => ({ ...task, options: { ...task.options, markDirectories: true } }));
    }
    if (!directoryPredicate) {
      return appendPruneIgnorePatterns(tasks, pruneIgnorePatterns);
    }
    return tasks.map(({ patterns, options }) => {
      const cwd = import_node_path4.default.resolve(options.cwd ?? import_node_process2.default.cwd());
      const canReadDirectory = (directory) => getRelativeDirectoryDepth(cwd, directory) < 0 || !directoryPredicate(directory + import_node_path4.default.sep);
      return {
        patterns,
        options: { ...options, fs: filterDirectoryReads(options.fs, canReadDirectory) }
      };
    });
  };
  var normalizeExpandDirectoriesOption = (options) => {
    if (Array.isArray(options)) {
      options = { files: options };
    } else if (options !== true && (typeof options !== "object" || options === null)) {
      throw new TypeError("The `expandDirectories` option must be a boolean, an array of file names, or an object with `files` and `extensions`");
    }
    for (const name of ["files", "extensions"]) {
      const names = options[name];
      if (names === void 0) {
        continue;
      }
      if (!Array.isArray(names)) {
        throw new TypeError(`The \`expandDirectories.${name}\` option must be an array of strings`);
      }
      assertStringArray(names, `The \`expandDirectories.${name}\` option`);
    }
    return options;
  };
  var getDirectoryToGlobOptions = ({ cwd, expandDirectories, fs: fsImplementation, followSymbolicLinks, globstar }) => {
    if (expandDirectories === false) {
      return void 0;
    }
    const options = {
      cwd,
      fs: fsImplementation,
      followSymbolicLinks,
      globstar
    };
    return {
      patterns: { ...normalizeExpandDirectoriesOption(expandDirectories), ...options },
      // The result search can start at an explicitly named link even when it doesn't follow links it encounters while walking.
      ignore: { ...options, expandExcludedLinks: true }
    };
  };
  var finalizeTask = (options, patterns, ignore = options.ignore) => ({
    patterns,
    // Adjust ignore patterns for parent directory references.
    options: { ...options, ignore: adjustIgnorePatternsForParentDirectories(patterns, ignore) }
  });
  var generateTasks = async (patterns, options) => {
    const tasks = convertNegativePatterns(patterns, options);
    const expansion = getDirectoryToGlobOptions(options);
    const searchFileSystem = toAsyncSearchFileSystem(options.fs);
    return Promise.all(tasks.map(async (task) => {
      const taskOptions = { ...task.options, fs: searchFileSystem };
      if (!expansion) {
        return finalizeTask(taskOptions, task.patterns);
      }
      const [expandedPatterns, ignore] = await Promise.all([
        directoryToGlob(task.patterns, expansion.patterns),
        directoryToGlob(task.options.ignore, expansion.ignore)
      ]);
      return finalizeTask(taskOptions, expandedPatterns, ignore);
    }));
  };
  var generateTasksSync = (patterns, options) => {
    const tasks = convertNegativePatterns(patterns, options);
    const expansion = getDirectoryToGlobOptions(options);
    const searchFileSystem = toSyncSearchFileSystem(options.fs);
    return tasks.map((task) => {
      const taskOptions = { ...task.options, fs: searchFileSystem };
      if (!expansion) {
        return finalizeTask(taskOptions, task.patterns);
      }
      return finalizeTask(
        taskOptions,
        directoryToGlobSync(task.patterns, expansion.patterns),
        directoryToGlobSync(task.options.ignore, expansion.ignore)
      );
    });
  };
  var prepareSearch = async (patterns, options) => {
    const tasks = await generateTasks(patterns, searchAskedForRelativePaths(options));
    const ignoreFilter = await getIgnoreFilter(options, tasks);
    return { tasks: prepareResultTasks(tasks, ignoreFilter), filter: ignoreFilter.filter };
  };
  var globby = normalizeArguments(async (patterns, options) => {
    assertGlobalGitignoreAsyncSupport(options);
    const { tasks, filter } = await prepareSearch(patterns, options);
    const results = await Promise.all(tasks.map((task) => (0, import_fast_glob3.default)(task.patterns, task.options)));
    return unionFastGlobResultsAsync(results, filter, options.markDirectories, resultPathOptions(options));
  });
  var globbySync = normalizeArgumentsSync((patterns, options) => {
    assertGlobalGitignoreSyncSupport(options);
    const tasks = generateTasksSync(patterns, searchAskedForRelativePaths(options));
    const ignoreFilter = getIgnoreFilterSync(options, tasks);
    const results = prepareResultTasks(tasks, ignoreFilter).map((task) => import_fast_glob3.default.sync(task.patterns, task.options));
    return unionFastGlobResults(results, ignoreFilter.filter, options.markDirectories, resultPathOptions(options));
  });
  var isDynamicPattern = normalizeArgumentsSync((patterns, options) => patterns.some((pattern) => import_fast_glob3.default.isDynamicPattern(pattern, options) || options.braceExpansion !== false && pattern.includes("{") && expandBraces(pattern).some((alternative) => alternative !== pattern)));
  var generateGlobTasks = normalizeArguments(generateTasks);
  var generateGlobTasksSync = normalizeArgumentsSync(generateTasksSync);
  var { convertPathToPattern } = import_fast_glob3.default;

  // ../shared/src/supervisor/index.ts
  var import_events = __require("events");

  // ../../../.yarn/cache/yocto-queue-npm-1.2.2-04a540db16-36d4793e9c.zip/node_modules/yocto-queue/index.js
  var Node = class {
    value;
    next;
    constructor(value) {
      this.value = value;
    }
  };
  var Queue = class {
    #head;
    #tail;
    #size;
    constructor() {
      this.clear();
    }
    enqueue(value) {
      const node = new Node(value);
      if (this.#head) {
        this.#tail.next = node;
        this.#tail = node;
      } else {
        this.#head = node;
        this.#tail = node;
      }
      this.#size++;
    }
    dequeue() {
      const current = this.#head;
      if (!current) {
        return;
      }
      this.#head = this.#head.next;
      this.#size--;
      if (!this.#head) {
        this.#tail = void 0;
      }
      return current.value;
    }
    peek() {
      if (!this.#head) {
        return;
      }
      return this.#head.value;
    }
    clear() {
      this.#head = void 0;
      this.#tail = void 0;
      this.#size = 0;
    }
    get size() {
      return this.#size;
    }
    *[Symbol.iterator]() {
      let current = this.#head;
      while (current) {
        yield current.value;
        current = current.next;
      }
    }
    *drain() {
      while (this.#head) {
        yield this.dequeue();
      }
    }
  };

  // ../../../.yarn/cache/p-limit-npm-7.3.3-735db2f52d-47e0125583.zip/node_modules/p-limit/index.js
  function pLimit(concurrency) {
    let rejectOnClear = false;
    if (typeof concurrency === "object") {
      ({ concurrency, rejectOnClear = false } = concurrency);
    }
    validateConcurrency(concurrency);
    if (typeof rejectOnClear !== "boolean") {
      throw new TypeError("Expected `rejectOnClear` to be a boolean");
    }
    const queue = new Queue();
    let activeCount = 0;
    const resumeNext = () => {
      if (activeCount < concurrency && queue.size > 0) {
        activeCount++;
        queue.dequeue().run();
      }
    };
    const next = () => {
      activeCount--;
      resumeNext();
    };
    const run = async (function_, resolve2, arguments_) => {
      const result = (async () => function_(...arguments_))();
      resolve2(result);
      try {
        await result;
      } catch {
      }
      next();
    };
    const enqueue = (function_, resolve2, reject, arguments_) => {
      const queueItem = { reject };
      new Promise((internalResolve) => {
        queueItem.run = internalResolve;
        queue.enqueue(queueItem);
      }).then(run.bind(void 0, function_, resolve2, arguments_));
      if (activeCount < concurrency) {
        resumeNext();
      }
    };
    const generator = (function_, ...arguments_) => new Promise((resolve2, reject) => {
      enqueue(function_, resolve2, reject, arguments_);
    });
    Object.defineProperties(generator, {
      activeCount: {
        get: () => activeCount
      },
      pendingCount: {
        get: () => queue.size
      },
      clearQueue: {
        value() {
          if (!rejectOnClear) {
            queue.clear();
            return;
          }
          const abortError = AbortSignal.abort().reason;
          while (queue.size > 0) {
            queue.dequeue().reject(abortError);
          }
        }
      },
      concurrency: {
        get: () => concurrency,
        set(newConcurrency) {
          validateConcurrency(newConcurrency);
          concurrency = newConcurrency;
          queueMicrotask(() => {
            while (activeCount < concurrency && queue.size > 0) {
              resumeNext();
            }
          });
        }
      },
      map: {
        async value(iterable, function_) {
          const promises = [];
          try {
            Array.from(iterable, (value, index) => {
              const promise = generator(function_, value, index);
              promises.push(promise);
              return promise;
            });
          } catch (error) {
            for (const promise of promises) {
              promise.catch(() => {
              });
            }
            throw error;
          }
          return Promise.all(promises);
        }
      }
    });
    return generator;
  }
  function validateConcurrency(concurrency) {
    if (!((Number.isInteger(concurrency) || concurrency === Number.POSITIVE_INFINITY) && concurrency > 0)) {
      throw new TypeError("Expected `concurrency` to be a number from 1 and up");
    }
  }

  // ../../../.yarn/cache/ansi-regex-npm-6.2.2-f2d6691eb1-05d4acb1d2.zip/node_modules/ansi-regex/index.js
  function ansiRegex({ onlyFirst = false } = {}) {
    const ST = "(?:\\u0007|\\u001B\\u005C|\\u009C)";
    const osc = `(?:\\u001B\\][\\s\\S]*?${ST})`;
    const csi = "[\\u001B\\u009B][[\\]()#;?]*(?:\\d{1,4}(?:[;:]\\d{0,4})*)?[\\dA-PR-TZcf-nq-uy=><~]";
    const pattern = `${osc}|${csi}`;
    return new RegExp(pattern, onlyFirst ? void 0 : "g");
  }

  // ../../../.yarn/cache/strip-ansi-npm-7.2.0-f2a3a63299-544d13b758.zip/node_modules/strip-ansi/index.js
  var regex = ansiRegex();
  function stripAnsi(string) {
    if (typeof string !== "string") {
      throw new TypeError(`Expected a \`string\`, got \`${typeof string}\``);
    }
    if (!string.includes("\x1B") && !string.includes("\x9B")) {
      return string;
    }
    return string.replace(regex, "");
  }

  // ../shared/src/tracing/attributes.ts
  var Attribute = {
    SERVICE_NAME: "service.name",
    SERVICE_VERSION: "service.version",
    PACKAGE_NAME: "package.name",
    PACKAGE_SCOPE: "package.scope",
    PACKAGE_VERSION: "package.version",
    PACKAGE_DIRECTORY: "package.directory",
    PACKAGE_COMMAND: "package.command",
    YARN_BUILD_MESSAGE_CODE: "yarn.build.message.code",
    // Yarn.build flags
    YARN_BUILD_CONFIG_FOLDERS_INPUT: "yarn.build.config.folders.input",
    YARN_BUILD_CONFIG_FOLDERS_OUTPUT: "yarn.build.config.folders.output",
    YARN_BUILD_CONFIG_EXCLUDE: "yarn.build.config.exclude",
    YARN_BUILD_CONFIG_BAIL: "yarn.build.config.bail",
    YARN_BUILD_CONFIG_HIDE_BADGE: "yarn.build.config.hide-badge",
    YARN_BUILD_CONFIG_MAX_CONCURRENCY: "yarn.build.config.max-concurrency",
    // yarn build
    YARN_BUILD_FLAGS_OUTPUT_JSON: "yarn.build.flags.output.json",
    YARN_BUILD_FLAGS_ALL: "yarn.build.flags.all",
    YARN_BUILD_FLAGS_TARGETS: "yarn.build.flags.targets",
    YARN_BUILD_FLAGS_COMMAND: "yarn.build.flags.command",
    YARN_BUILD_FLAGS_VERBOSE: "yarn.build.flags.verbose",
    YARN_BUILD_FLAGS_DRY_RUN: "yarn.build.flags.dry-run",
    YARN_BUILD_FLAGS_IGNORE_CACHE: "yarn.build.flags.ignore-cache",
    YARN_BUILD_FLAGS_MAX_CONCURRENCY: "yarn.build.flags.max-concurrency",
    YARN_BUILD_FLAGS_CONTINUE_ON_ERROR: "yarn.build.flags.continue-on-error",
    YARN_BUILD_FLAGS_EXCLUDE: "yarn.build.flags.exclude",
    YARN_BUILD_FLAGS_EXCLUDE_CURRENT: "yarn.build.flags.exclude.current",
    YARN_BUILD_FLAGS_CHANGES: "yarn.build.flags.changes",
    YARN_BUILD_FLAGS_SINCE: "yarn.build.flags.since",
    YARN_BUILD_FLAGS_SINCE_BRANCH: "yarn.build.flags.since-branch",
    YARN_BUILD_FLAGS_ONLY_CURRENT: "yarn.build.flags.only-current",
    YARN_BUILD_FLAGS_IGNORE_DEPENDENCIES: "yarn.build.flags.ignore-dependencies",
    // Yarn.build per package attributes
    YARN_BUILD_PACKAGE_NEEDS_RUN: "yarn.build.package.needs-run",
    YARN_BUILD_PACKAGE_RUN_COMMAND: "yarn.build.package.run.command",
    YARN_BUILD_PACKAGE_RUN_COMMAND_EXIT: "yarn.build.package.run.command.exit"
  };

  // ../shared/src/tracing/tracer.ts
  init_dist();

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/trace/suppress-tracing.mjs
  init_dist();
  var SUPPRESS_TRACING_KEY = createContextKey("OpenTelemetry SDK Context Key SUPPRESS_TRACING");
  function suppressTracing(context2) {
    return context2.setValue(SUPPRESS_TRACING_KEY, true);
  }
  function isTracingSuppressed(context2) {
    return context2.getValue(SUPPRESS_TRACING_KEY) === true;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/baggage/utils.mjs
  init_dist();
  function parsePairKeyValue(entry) {
    if (!entry) return;
    const metadataSeparatorIndex = entry.indexOf(";");
    const keyPairPart = metadataSeparatorIndex === -1 ? entry : entry.substring(0, metadataSeparatorIndex);
    const separatorIndex = keyPairPart.indexOf("=");
    if (separatorIndex <= 0) return;
    const rawKey = keyPairPart.substring(0, separatorIndex).trim();
    const rawValue = keyPairPart.substring(separatorIndex + 1).trim();
    if (!rawKey || !rawValue) return;
    let key;
    let value;
    try {
      key = decodeURIComponent(rawKey);
      value = decodeURIComponent(rawValue);
    } catch {
      return;
    }
    let metadata;
    if (metadataSeparatorIndex !== -1 && metadataSeparatorIndex < entry.length - 1) {
      const metadataString = entry.substring(metadataSeparatorIndex + 1);
      metadata = baggageEntryMetadataFromString(metadataString);
    }
    return {
      key,
      value,
      metadata
    };
  }
  function parseKeyPairsIntoRecord(value) {
    const result = {};
    if (typeof value === "string" && value.length > 0) value.split(",").forEach((entry) => {
      const keyPair = parsePairKeyValue(entry);
      if (keyPair !== void 0 && keyPair.value.length > 0) result[keyPair.key] = keyPair.value;
    });
    return result;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/common/attributes.mjs
  init_dist();
  var AddAttributeDecision = /* @__PURE__ */ (function(AddAttributeDecision2) {
    AddAttributeDecision2[AddAttributeDecision2["DROP_UNDEFINED"] = 0] = "DROP_UNDEFINED";
    AddAttributeDecision2[AddAttributeDecision2["DROP_INVALID"] = 1] = "DROP_INVALID";
    AddAttributeDecision2[AddAttributeDecision2["DROP_LIMIT_REACHED"] = 2] = "DROP_LIMIT_REACHED";
    AddAttributeDecision2[AddAttributeDecision2["ADD_NEW"] = 3] = "ADD_NEW";
    AddAttributeDecision2[AddAttributeDecision2["ADD_OVERWRITE_EXISTING"] = 4] = "ADD_OVERWRITE_EXISTING";
    return AddAttributeDecision2;
  })({});
  function maybeAddAttribute(opts) {
    return maybeAddAttributeInternal(opts, isAnyValue);
  }
  function maybeAddAttributeInternal(opts, isValidValue) {
    if (opts.value === void 0) return 0;
    if (opts.key.length === 0) {
      diag2.warn(`Invalid attribute key: ${opts.key}`);
      return 1;
    }
    const isNewKey = !Object.hasOwn(opts.attributes, opts.key);
    if (isNewKey && opts.currentAttributesCount >= opts.limits.attributeCountLimit) return 2;
    const value = opts.value;
    let attributeValueLengthLimit = opts.limits.attributeValueLengthLimit;
    if (attributeValueLengthLimit > 0 && (typeof value === "number" || typeof value === "boolean" || typeof value === "string" && value.length <= attributeValueLengthLimit)) {
      opts.attributes[opts.key] = value;
      return isNewKey ? 3 : 4;
    }
    if (!isValidValue(value)) {
      diag2.warn(`Invalid attribute value set for key: ${opts.key}`);
      return 1;
    }
    if (attributeValueLengthLimit <= 0) {
      diag2.warn(`Invalid attributeValueLengthLimit: must be positive, got ${attributeValueLengthLimit} (ignoring)`);
      attributeValueLengthLimit = Infinity;
    }
    opts.attributes[opts.key] = copyAndTruncAnyValue(opts.value, attributeValueLengthLimit);
    if (isNewKey) return 3;
    return 4;
  }
  function cleanAttributes(inAttributes, limits) {
    return cleanAttributesInternal(inAttributes, limits, isAnyValue);
  }
  function cleanSimpleAttributes(inAttributes, limits) {
    return cleanAttributesInternal(inAttributes, limits, isSimpleAttributeValue);
  }
  function cleanAttributesInternal(inAttributes, limits, isValidValue) {
    if (typeof inAttributes !== "object" || inAttributes == null) return {};
    const attributes = {};
    let droppedAttributesCount = 0;
    let attributeValueLengthLimit = limits.attributeValueLengthLimit;
    if (attributeValueLengthLimit <= 0) {
      diag2.warn(`Invalid attributeValueLengthLimit: must be positive, got ${attributeValueLengthLimit} (ignoring)`);
      attributeValueLengthLimit = Infinity;
    }
    let count = 0;
    const obj = inAttributes;
    const keys = Object.keys(obj);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const val = obj[key];
      if (val === void 0) continue;
      if (count >= limits.attributeCountLimit) {
        droppedAttributesCount++;
        continue;
      }
      if (key.length === 0) {
        diag2.warn(`Invalid attribute key: ${key}`);
        droppedAttributesCount++;
        continue;
      }
      if (typeof val === "number" || typeof val === "boolean" || typeof val === "string" && val.length <= attributeValueLengthLimit) {
        attributes[key] = val;
        count++;
        continue;
      }
      if (!isValidValue(val)) {
        diag2.warn(`Invalid attribute value set for key: ${key}`);
        droppedAttributesCount++;
        continue;
      }
      attributes[key] = copyAndTruncAnyValue(val, attributeValueLengthLimit);
      count++;
    }
    return {
      attributes,
      droppedAttributesCount
    };
  }
  function isAnyValue(val) {
    switch (typeof val) {
      case "string":
      case "number":
      case "boolean":
        return true;
      case "object":
        return isAnyValueInternal(val, /* @__PURE__ */ new WeakSet());
      default:
        return false;
    }
  }
  function isAnyValueInternal(val, visited) {
    switch (typeof val) {
      case "undefined":
      case "bigint":
      case "symbol":
      case "function":
        return false;
      case "string":
      case "number":
      case "boolean":
        return true;
      case "object":
        break;
      default:
        return false;
    }
    if (val === null) return true;
    if (val instanceof Uint8Array) return true;
    if (visited.has(val)) return false;
    visited.add(val);
    const isValid = isAnyValueObject(val, visited);
    visited.delete(val);
    return isValid;
  }
  function isAnyValueObject(val, visited) {
    if (Array.isArray(val)) {
      for (const item of val) if (item !== void 0 && !isAnyValueInternal(item, visited)) return false;
      return true;
    }
    const obj = val;
    if (obj.constructor !== Object && obj.constructor !== void 0) return false;
    for (const k of Object.keys(obj)) {
      const v3 = obj[k];
      if (v3 !== void 0 && !isAnyValueInternal(v3, visited)) return false;
    }
    return true;
  }
  function copyAndTruncAnyValue(val, limit) {
    switch (typeof val) {
      case "number":
      case "boolean":
      case "undefined":
      case "bigint":
      case "symbol":
      case "function":
        return val;
      case "string":
        if (val.length <= limit) return val;
        else return val.substring(0, limit);
      case "object":
        break;
      default:
        return val;
    }
    if (val === null) return val;
    if (val instanceof Uint8Array) {
      if (val.length <= limit) return val;
      else return val.slice(0, limit);
    }
    if (Array.isArray(val)) return val.map((elem) => copyAndTruncAnyValue(elem, limit));
    const truncObj = {};
    const obj = val;
    for (const k of Object.keys(obj)) if (obj[k] !== void 0) truncObj[k] = copyAndTruncAnyValue(obj[k], limit);
    return truncObj;
  }
  function isSimpleAttributeValue(val) {
    if (Array.isArray(val)) return isHomogeneousAttributeValueArray(val);
    return isValidPrimitiveAttributeValueType(typeof val);
  }
  function isHomogeneousAttributeValueArray(arr) {
    let type;
    for (const element of arr) {
      if (element == null) continue;
      const elementType = typeof element;
      if (elementType === type) continue;
      if (!type) {
        if (isValidPrimitiveAttributeValueType(elementType)) {
          type = elementType;
          continue;
        }
        return false;
      }
      return false;
    }
    return true;
  }
  function isValidPrimitiveAttributeValueType(valType) {
    switch (valType) {
      case "number":
      case "boolean":
      case "string":
        return true;
    }
    return false;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/common/logging-error-handler.mjs
  init_dist();
  function loggingErrorHandler() {
    return (ex) => {
      diag2.error(stringifyException(ex));
    };
  }
  function stringifyException(ex) {
    if (typeof ex === "string") return ex;
    else return JSON.stringify(flattenException(ex));
  }
  function flattenException(ex) {
    const result = {};
    let current = ex;
    while (current !== null) {
      Object.getOwnPropertyNames(current).forEach((propertyName) => {
        if (result[propertyName]) return;
        const value = current[propertyName];
        if (value) result[propertyName] = String(value);
      });
      current = Object.getPrototypeOf(current);
    }
    return result;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/common/global-error-handler.mjs
  var delegateHandler = loggingErrorHandler();
  function globalErrorHandler(ex) {
    try {
      delegateHandler(ex);
    } catch {
    }
  }

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/common/time.mjs
  var NANOSECOND_DIGITS = 9;
  var MILLISECONDS_TO_NANOSECONDS = Math.pow(10, 6);
  var SECOND_TO_NANOSECONDS = Math.pow(10, NANOSECOND_DIGITS);
  function millisToHrTime(epochMillis) {
    const epochSeconds = epochMillis / 1e3;
    return [Math.trunc(epochSeconds), Math.round(epochMillis % 1e3 * MILLISECONDS_TO_NANOSECONDS)];
  }
  function hrTime(performanceNow) {
    return addHrTimes(millisToHrTime(performance.timeOrigin), millisToHrTime(typeof performanceNow === "number" ? performanceNow : performance.now()));
  }
  function hrTimeDuration(startTime, endTime) {
    let seconds = endTime[0] - startTime[0];
    let nanos = endTime[1] - startTime[1];
    if (nanos < 0) {
      seconds -= 1;
      nanos += SECOND_TO_NANOSECONDS;
    }
    return [seconds, nanos];
  }
  function hrTimeToNanoseconds(time) {
    return time[0] * SECOND_TO_NANOSECONDS + time[1];
  }
  function hrTimeToMilliseconds(time) {
    return time[0] * 1e3 + time[1] / 1e6;
  }
  function isTimeInputHrTime(value) {
    return Array.isArray(value) && value.length === 2 && typeof value[0] === "number" && typeof value[1] === "number";
  }
  function isTimeInput(value) {
    return isTimeInputHrTime(value) || typeof value === "number" || value instanceof Date;
  }
  function addHrTimes(time1, time2) {
    const out = [time1[0] + time2[0], time1[1] + time2[1]];
    if (out[1] >= SECOND_TO_NANOSECONDS) {
      out[1] -= SECOND_TO_NANOSECONDS;
      out[0] += 1;
    }
    return out;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/ExportResult.mjs
  var ExportResultCode = /* @__PURE__ */ (function(ExportResultCode2) {
    ExportResultCode2[ExportResultCode2["SUCCESS"] = 0] = "SUCCESS";
    ExportResultCode2[ExportResultCode2["FAILED"] = 1] = "FAILED";
    return ExportResultCode2;
  })({});

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/trace/W3CTraceContextPropagator.mjs
  var TRACE_PARENT_REGEX = new RegExp(`^\\s?((?!ff)[\\da-f]{2})-((?![0]{32})[\\da-f]{32})-((?![0]{16})[\\da-f]{16})-([\\da-f]{2})(-.*)?\\s?$`);
  function parseTraceParent(traceParent) {
    const match = TRACE_PARENT_REGEX.exec(traceParent);
    if (!match) return null;
    if (match[1] === "00" && match[5]) return null;
    return {
      traceId: match[2],
      spanId: match[3],
      traceFlags: parseInt(match[4], 16)
    };
  }

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/utils/promise.mjs
  var Deferred = class {
    _promise;
    _resolve;
    _reject;
    constructor() {
      this._promise = new Promise((resolve2, reject) => {
        this._resolve = resolve2;
        this._reject = reject;
      });
    }
    get promise() {
      return this._promise;
    }
    resolve(val) {
      this._resolve(val);
    }
    reject(err) {
      this._reject(err);
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/utils/callback.mjs
  var BindOnceFuture = class {
    _isCalled = false;
    _deferred = new Deferred();
    _callback;
    _that;
    constructor(callback, that) {
      this._callback = callback;
      this._that = that;
    }
    get isCalled() {
      return this._isCalled;
    }
    get promise() {
      return this._deferred.promise;
    }
    call(...args) {
      if (!this._isCalled) {
        this._isCalled = true;
        try {
          Promise.resolve(this._callback.call(this._that, ...args)).then((val) => this._deferred.resolve(val), (err) => this._deferred.reject(err));
        } catch (err) {
          this._deferred.reject(err);
        }
      }
      return this._deferred.promise;
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/platform/node/environment.mjs
  init_dist();
  var import_util = __require("util");
  function getNumberFromEnv(key) {
    const raw = process.env[key];
    if (raw == null || raw.trim() === "") return;
    const value = Number(raw);
    if (isNaN(value)) {
      diag2.warn(`Unknown value ${(0, import_util.inspect)(raw)} for ${key}, expected a number, using defaults`);
      return;
    }
    return value;
  }
  function getStringFromEnv(key) {
    const raw = process.env[key];
    if (raw == null || raw.trim() === "") return;
    return raw;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/version.mjs
  var VERSION2 = "3.1.2";

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/semconv.mjs
  var ATTR_PROCESS_RUNTIME_NAME = "process.runtime.name";

  // ../../../.yarn/cache/@opentelemetry-semantic-conventions-npm-1.45.0-2f3bd015a2-0b29d18a61.zip/node_modules/@opentelemetry/semantic-conventions/dist/stable_attributes.mjs
  var ATTR_ERROR_TYPE = "error.type";
  var ATTR_EXCEPTION_MESSAGE = "exception.message";
  var ATTR_EXCEPTION_STACKTRACE = "exception.stacktrace";
  var ATTR_EXCEPTION_TYPE = "exception.type";
  var ATTR_SERVICE_NAME = "service.name";
  var ATTR_SERVICE_VERSION = "service.version";
  var ATTR_TELEMETRY_SDK_LANGUAGE = "telemetry.sdk.language";
  var TELEMETRY_SDK_LANGUAGE_VALUE_NODEJS = "nodejs";
  var ATTR_TELEMETRY_SDK_NAME = "telemetry.sdk.name";
  var ATTR_TELEMETRY_SDK_VERSION = "telemetry.sdk.version";

  // ../../../.yarn/__virtual__/@opentelemetry-core-virtual-4e8b95a336/0/cache/@opentelemetry-core-npm-3.1.2-0962f5376c-70f2eb3b1b.zip/node_modules/@opentelemetry/core/dist/platform/node/sdk-info.mjs
  var SDK_INFO = {
    [ATTR_TELEMETRY_SDK_NAME]: "opentelemetry",
    [ATTR_PROCESS_RUNTIME_NAME]: "node",
    [ATTR_TELEMETRY_SDK_LANGUAGE]: TELEMETRY_SDK_LANGUAGE_VALUE_NODEJS,
    [ATTR_TELEMETRY_SDK_VERSION]: VERSION2
  };

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/enums.mjs
  var ExceptionEventName = "exception";

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/inspect.mjs
  var inspectCustom = /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom");
  function settledResourceAttributes(resource) {
    const attrs = {};
    for (const [k, v3] of resource.getRawAttributes()) {
      if (typeof v3?.then === "function") continue;
      if (v3 != null) attrs[k] ??= v3;
    }
    return attrs;
  }
  function formatInspect(className, payload, depth, options, inspect2) {
    if (typeof depth === "number" && depth < 0) {
      const tag = `[${className}]`;
      return options?.stylize ? options.stylize(tag, "special") : tag;
    }
    if (typeof inspect2 !== "function" || !options) return payload;
    return `${className} ${inspect2(payload, {
      ...options,
      depth: options.depth == null ? options.depth : options.depth - 1
    })}`;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/Span.mjs
  init_dist();
  var SpanImpl = class {
    _spanContext;
    kind;
    parentSpanContext;
    attributes;
    links = [];
    events = [];
    startTime;
    resource;
    instrumentationScope;
    _droppedAttributesCount = 0;
    _droppedEventsCount = 0;
    _droppedLinksCount = 0;
    _attributesCount = 0;
    name;
    status = { code: SpanStatusCode.UNSET };
    endTime = [0, 0];
    _ended = false;
    _duration = [-1, -1];
    _spanProcessor;
    _spanLimits;
    _recordEndMetrics;
    _performanceStartTime;
    _performanceOffset;
    _startTimeProvided;
    /**
    * Constructs a new SpanImpl instance.
    *
    * `opts.attributes` must already have been sanitized by caller.
    * `attributes` in `opts.links` must already have been sanitized by caller.
    * These are typically required anyway to pass sanitized details to a
    * *sampler* before span creation.
    */
    constructor(opts) {
      const now = Date.now();
      this._spanContext = opts.spanContext;
      this._performanceStartTime = performance.now();
      this._performanceOffset = now - (this._performanceStartTime + performance.timeOrigin);
      this._startTimeProvided = opts.startTime != null;
      this._spanLimits = opts.spanLimits;
      this._spanProcessor = opts.spanProcessor;
      this.name = opts.name;
      this.parentSpanContext = opts.parentSpanContext;
      this.kind = opts.kind;
      this.startTime = this._getTime(opts.startTime ?? now);
      this.resource = opts.resource;
      this.instrumentationScope = opts.scope;
      this._recordEndMetrics = opts.recordEndMetrics;
      if (opts.links) {
        const { linkCountLimit } = this._spanLimits;
        if (opts.links.length > linkCountLimit) {
          this.links = opts.links.slice(opts.links.length - linkCountLimit, opts.links.length);
          this._droppedLinksCount = opts.links.length - linkCountLimit;
        } else {
          this.links = opts.links;
          this._droppedLinksCount = 0;
        }
      }
      this.attributes = opts.attributes ?? {};
      this._attributesCount = Object.keys(this.attributes).length;
      this._droppedAttributesCount = opts.droppedAttributesCount ?? 0;
      this._spanProcessor.onStart(this, opts.context);
    }
    spanContext() {
      return this._spanContext;
    }
    setAttribute(key, value) {
      if (this._isSpanEnded()) return this;
      const decision = maybeAddAttribute({
        key,
        value,
        attributes: this.attributes,
        limits: this._spanLimits,
        currentAttributesCount: this._attributesCount
      });
      if (decision === AddAttributeDecision.DROP_LIMIT_REACHED) {
        this._droppedAttributesCount++;
        if (this._droppedAttributesCount === 1) diag2.warn("Dropping extra attributes.");
      } else if (decision === AddAttributeDecision.ADD_NEW) this._attributesCount++;
      return this;
    }
    setAttributes(attributes) {
      for (const key in attributes) if (Object.prototype.hasOwnProperty.call(attributes, key)) this.setAttribute(key, attributes[key]);
      return this;
    }
    /**
    *
    * @param name Span event name
    * @param [attributesOrStartTime] Attributes or start time
    *     if type is {@type TimeInput} and 3rd param is undefined.
    *     Only "simple" value types are supported for span event attributes
    *     (string, number, boolean, homogeneous array of these primitive types).
    *     See OTEP 4485 and `cleanSimpleAttributes()` in `@opentelemetry/core`.
    * @param [timeStamp] Specified time stamp for the event
    */
    addEvent(name, attributesOrStartTime, timeStamp) {
      if (this._isSpanEnded()) return this;
      const { eventCountLimit } = this._spanLimits;
      if (eventCountLimit === 0) {
        diag2.warn("No events allowed.");
        this._droppedEventsCount++;
        return this;
      }
      if (eventCountLimit !== void 0 && this.events.length >= eventCountLimit) {
        if (this._droppedEventsCount === 0) diag2.debug("Dropping extra events.");
        this.events.shift();
        this._droppedEventsCount++;
      }
      if (isTimeInput(attributesOrStartTime)) {
        if (!isTimeInput(timeStamp)) timeStamp = attributesOrStartTime;
        attributesOrStartTime = void 0;
      }
      this.events.push({
        name,
        time: this._getTime(timeStamp),
        ...cleanSimpleAttributes(attributesOrStartTime, {
          attributeCountLimit: this._spanLimits.attributePerEventCountLimit,
          attributeValueLengthLimit: this._spanLimits.attributeValueLengthLimit
        })
      });
      return this;
    }
    addLink(link) {
      if (this._isSpanEnded()) return this;
      const { linkCountLimit } = this._spanLimits;
      if (linkCountLimit === 0) {
        this._droppedLinksCount++;
        return this;
      }
      if (linkCountLimit !== void 0 && this.links.length >= linkCountLimit) {
        if (this._droppedLinksCount === 0) diag2.debug("Dropping extra links.");
        this.links.shift();
        this._droppedLinksCount++;
      }
      this.links.push({
        context: link.context,
        ...cleanAttributes(link.attributes, {
          attributeCountLimit: this._spanLimits.attributePerLinkCountLimit,
          attributeValueLengthLimit: this._spanLimits.attributeValueLengthLimit
        })
      });
      return this;
    }
    addLinks(links) {
      for (const link of links) this.addLink(link);
      return this;
    }
    setStatus(status) {
      if (this._isSpanEnded()) return this;
      if (status.code === SpanStatusCode.UNSET) return this;
      if (this.status.code === SpanStatusCode.OK) return this;
      const newStatus = { code: status.code };
      if (status.code === SpanStatusCode.ERROR) {
        if (typeof status.message === "string") newStatus.message = status.message;
        else if (status.message != null) diag2.warn(`Dropping invalid status.message of type '${typeof status.message}', expected 'string'`);
      }
      this.status = newStatus;
      return this;
    }
    updateName(name) {
      if (this._isSpanEnded()) return this;
      this.name = name;
      return this;
    }
    end(endTime) {
      if (this._isSpanEnded()) {
        diag2.error(`${this.name} ${this._spanContext.traceId}-${this._spanContext.spanId} - You can only call end() on a span once.`);
        return;
      }
      this.endTime = this._getTime(endTime);
      this._duration = hrTimeDuration(this.startTime, this.endTime);
      if (this._duration[0] < 0) {
        diag2.warn("Inconsistent start and end time, startTime > endTime. Setting span duration to 0ms.", this.startTime, this.endTime);
        this.endTime = this.startTime.slice();
        this._duration = [0, 0];
      }
      if (this._droppedEventsCount > 0) diag2.warn(`Dropped ${this._droppedEventsCount} events because eventCountLimit reached`);
      if (this._droppedLinksCount > 0) diag2.warn(`Dropped ${this._droppedLinksCount} links because linkCountLimit reached`);
      if (this._spanProcessor.onEnding) this._spanProcessor.onEnding(this);
      this._recordEndMetrics?.();
      this._ended = true;
      this._spanProcessor.onEnd(this);
    }
    _getTime(inp) {
      if (typeof inp === "number" && inp <= performance.now()) return hrTime(inp + this._performanceOffset);
      if (typeof inp === "number") return millisToHrTime(inp);
      if (inp instanceof Date) return millisToHrTime(inp.getTime());
      if (isTimeInputHrTime(inp)) return inp;
      if (this._startTimeProvided) return millisToHrTime(Date.now());
      const msDuration = performance.now() - this._performanceStartTime;
      return addHrTimes(this.startTime, millisToHrTime(msDuration));
    }
    isRecording() {
      return this._ended === false;
    }
    recordException(exception, time) {
      const attributes = {};
      if (typeof exception === "string") attributes[ATTR_EXCEPTION_MESSAGE] = exception;
      else if (exception) {
        if (exception.code) attributes[ATTR_EXCEPTION_TYPE] = exception.code.toString();
        else if (exception.name) attributes[ATTR_EXCEPTION_TYPE] = exception.name;
        if (exception.message) attributes[ATTR_EXCEPTION_MESSAGE] = exception.message;
        if (exception.stack) attributes[ATTR_EXCEPTION_STACKTRACE] = exception.stack;
      }
      if (attributes[ATTR_EXCEPTION_TYPE] || attributes[ATTR_EXCEPTION_MESSAGE]) this.addEvent(ExceptionEventName, attributes, time);
      else diag2.warn(`Failed to record an exception ${exception}`);
    }
    get duration() {
      return this._duration;
    }
    get ended() {
      return this._ended;
    }
    get droppedAttributesCount() {
      return this._droppedAttributesCount;
    }
    get droppedEventsCount() {
      return this._droppedEventsCount;
    }
    get droppedLinksCount() {
      return this._droppedLinksCount;
    }
    _isSpanEnded() {
      if (this._ended) {
        const error = /* @__PURE__ */ new Error(`Operation attempted on ended Span {traceId: ${this._spanContext.traceId}, spanId: ${this._spanContext.spanId}}`);
        diag2.warn(`Cannot execute the operation on ended Span {traceId: ${this._spanContext.traceId}, spanId: ${this._spanContext.spanId}}`, error);
      }
      return this._ended;
    }
    [inspectCustom](depth, options, inspect2) {
      const payload = {
        name: this.name,
        kind: this.kind,
        spanContext: this._spanContext,
        parentSpanContext: this.parentSpanContext,
        status: this.status,
        startTime: this.startTime,
        endTime: this.endTime,
        duration: this._duration,
        ended: this._ended,
        attributes: this.attributes,
        events: this.events,
        links: this.links,
        droppedAttributesCount: this._droppedAttributesCount,
        droppedEventsCount: this._droppedEventsCount,
        droppedLinksCount: this._droppedLinksCount,
        instrumentationScope: this.instrumentationScope,
        resource: { attributes: settledResourceAttributes(this.resource) }
      };
      return formatInspect("SpanImpl", payload, depth, options, inspect2);
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/semconv.mjs
  var ATTR_OTEL_COMPONENT_NAME = "otel.component.name";
  var ATTR_OTEL_COMPONENT_TYPE = "otel.component.type";
  var ATTR_OTEL_SPAN_PARENT_ORIGIN = "otel.span.parent.origin";
  var ATTR_OTEL_SPAN_SAMPLING_RESULT = "otel.span.sampling_result";
  var METRIC_OTEL_SDK_PROCESSOR_SPAN_PROCESSED = "otel.sdk.processor.span.processed";
  var METRIC_OTEL_SDK_PROCESSOR_SPAN_QUEUE_CAPACITY = "otel.sdk.processor.span.queue.capacity";
  var METRIC_OTEL_SDK_PROCESSOR_SPAN_QUEUE_SIZE = "otel.sdk.processor.span.queue.size";
  var METRIC_OTEL_SDK_SPAN_LIVE = "otel.sdk.span.live";
  var METRIC_OTEL_SDK_SPAN_STARTED = "otel.sdk.span.started";
  var OTEL_COMPONENT_TYPE_VALUE_BATCHING_SPAN_PROCESSOR = "batching_span_processor";

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/TracerMetrics.mjs
  var TracerMetrics = class {
    startedSpans;
    liveSpans;
    constructor(meter) {
      this.startedSpans = meter.createCounter(METRIC_OTEL_SDK_SPAN_STARTED, {
        unit: "{span}",
        description: "The number of created spans."
      });
      this.liveSpans = meter.createUpDownCounter(METRIC_OTEL_SDK_SPAN_LIVE, {
        unit: "{span}",
        description: "The number of currently live spans."
      });
    }
    startSpan(parentSpanCtx, samplingDecision) {
      const samplingDecisionStr = samplingDecisionToString(samplingDecision);
      this.startedSpans.add(1, {
        [ATTR_OTEL_SPAN_PARENT_ORIGIN]: parentOrigin(parentSpanCtx),
        [ATTR_OTEL_SPAN_SAMPLING_RESULT]: samplingDecisionStr
      });
      if (samplingDecision === 0) return () => {
      };
      const liveSpanAttributes = { [ATTR_OTEL_SPAN_SAMPLING_RESULT]: samplingDecisionStr };
      this.liveSpans.add(1, liveSpanAttributes);
      return () => {
        this.liveSpans.add(-1, liveSpanAttributes);
      };
    }
  };
  function parentOrigin(parentSpanContext) {
    if (!parentSpanContext) return "none";
    if (parentSpanContext.isRemote) return "remote";
    return "local";
  }
  function samplingDecisionToString(decision) {
    switch (decision) {
      case 2:
        return "RECORD_AND_SAMPLE";
      case 1:
        return "RECORD_ONLY";
      case 0:
        return "DROP";
    }
  }

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/version.mjs
  var VERSION3 = "3.1.2";

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/Tracer.mjs
  init_dist();
  var NO_ATTR_LIMITS = {
    attributeCountLimit: Infinity,
    attributeValueLengthLimit: Infinity
  };
  var Tracer = class {
    _sampler;
    _spanLimits;
    _idGenerator;
    instrumentationScope;
    _resource;
    _spanProcessor;
    _tracerMetrics;
    /**
    * Constructs a new Tracer instance.
    */
    constructor(instrumentationScope, options) {
      this.instrumentationScope = instrumentationScope;
      this._sampler = options.sampler;
      this._spanLimits = options.spanLimits;
      this._resource = options.resource;
      this._idGenerator = options.idGenerator;
      this._spanProcessor = options.spanProcessor;
      const meter = options.meterProvider.getMeter("@opentelemetry/sdk-trace", VERSION3);
      this._tracerMetrics = new TracerMetrics(meter);
    }
    /**
    * Starts a new Span or returns the default NoopSpan based on the sampling
    * decision.
    */
    startSpan(name, options = {}, context$1 = context.active()) {
      if (options.root) context$1 = trace.deleteSpan(context$1);
      const parentSpan = trace.getSpan(context$1);
      if (isTracingSuppressed(context$1)) {
        diag2.debug("Instrumentation suppressed, returning Noop Span");
        return trace.wrapSpanContext(INVALID_SPAN_CONTEXT);
      }
      const parentSpanContext = parentSpan?.spanContext();
      const spanId = this._idGenerator.generateSpanId();
      let validParentSpanContext;
      let traceId;
      let traceState;
      if (!parentSpanContext || !trace.isSpanContextValid(parentSpanContext)) traceId = this._idGenerator.generateTraceId();
      else {
        traceId = parentSpanContext.traceId;
        traceState = parentSpanContext.traceState;
        validParentSpanContext = parentSpanContext;
      }
      const spanKind = options.kind ?? SpanKind.INTERNAL;
      const links = (options.links ?? []).map((link) => {
        return {
          context: link.context,
          ...cleanAttributes(link.attributes, {
            attributeCountLimit: this._spanLimits.attributePerLinkCountLimit,
            attributeValueLengthLimit: this._spanLimits.attributeValueLengthLimit
          })
        };
      });
      const attrsData1 = cleanAttributes(options.attributes, NO_ATTR_LIMITS);
      const attributes = attrsData1.attributes ?? {};
      const samplingResult = this._sampler.shouldSample(context$1, traceId, name, spanKind, attributes, links);
      const recordEndMetrics = this._tracerMetrics.startSpan(parentSpanContext, samplingResult.decision);
      traceState = samplingResult.traceState ?? traceState;
      const traceFlags = samplingResult.decision === SamplingDecision.RECORD_AND_SAMPLED ? TraceFlags.SAMPLED : TraceFlags.NONE;
      const spanContext = {
        traceId,
        spanId,
        traceFlags,
        traceState
      };
      if (samplingResult.decision === SamplingDecision.NOT_RECORD) {
        diag2.debug("Recording is off, propagating context in a non-recording span");
        return trace.wrapSpanContext(spanContext);
      }
      const attrsData2 = cleanAttributes(Object.assign(attributes, samplingResult.attributes), this._spanLimits);
      return new SpanImpl({
        resource: this._resource,
        scope: this.instrumentationScope,
        context: context$1,
        spanContext,
        name,
        kind: spanKind,
        links,
        parentSpanContext: validParentSpanContext,
        attributes: attrsData2.attributes,
        droppedAttributesCount: (attrsData1.droppedAttributesCount ?? 0) + (attrsData2.droppedAttributesCount ?? 0),
        startTime: options.startTime,
        spanProcessor: this._spanProcessor,
        spanLimits: this._spanLimits,
        recordEndMetrics
      });
    }
    startActiveSpan(name, arg2, arg3, arg4) {
      let opts;
      let ctx;
      let fn2;
      if (arguments.length < 2) return;
      else if (arguments.length === 2) fn2 = arg2;
      else if (arguments.length === 3) {
        opts = arg2;
        fn2 = arg3;
      } else {
        opts = arg2;
        ctx = arg3;
        fn2 = arg4;
      }
      const parentContext = ctx ?? context.active();
      const span = this.startSpan(name, opts, parentContext);
      const contextWithSpanSet = trace.setSpan(parentContext, span);
      return context.with(contextWithSpanSet, fn2, void 0, span);
    }
    [inspectCustom](depth, options, inspect2) {
      const payload = {
        instrumentationScope: this.instrumentationScope,
        resource: { attributes: settledResourceAttributes(this._resource) },
        spanLimits: this._spanLimits
      };
      return formatInspect("Tracer", payload, depth, options, inspect2);
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/MultiSpanProcessor.mjs
  var MultiSpanProcessor = class {
    _spanProcessors;
    constructor(spanProcessors) {
      this._spanProcessors = spanProcessors;
    }
    forceFlush() {
      const promises = [];
      for (const spanProcessor of this._spanProcessors) promises.push(spanProcessor.forceFlush());
      return new Promise((resolve2) => {
        Promise.all(promises).then(() => {
          resolve2();
        }).catch((error) => {
          globalErrorHandler(error || /* @__PURE__ */ new Error("MultiSpanProcessor: forceFlush failed"));
          resolve2();
        });
      });
    }
    onStart(span, context2) {
      for (const spanProcessor of this._spanProcessors) spanProcessor.onStart(span, context2);
    }
    onEnding(span) {
      for (const spanProcessor of this._spanProcessors) if (spanProcessor.onEnding) spanProcessor.onEnding(span);
    }
    onEnd(span) {
      for (const spanProcessor of this._spanProcessors) spanProcessor.onEnd(span);
    }
    shutdown() {
      const promises = [];
      for (const spanProcessor of this._spanProcessors) promises.push(spanProcessor.shutdown());
      return new Promise((resolve2, reject) => {
        Promise.all(promises).then(() => {
          resolve2();
        }, reject);
      });
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/sampler/AlwaysOffSampler.mjs
  var AlwaysOffSampler = class {
    shouldSample() {
      return { decision: 0 };
    }
    toString() {
      return "AlwaysOffSampler";
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/sampler/AlwaysOnSampler.mjs
  var AlwaysOnSampler = class {
    shouldSample() {
      return { decision: 2 };
    }
    toString() {
      return "AlwaysOnSampler";
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/sampler/ParentBasedSampler.mjs
  init_dist();
  var ParentBasedSampler = class {
    _root;
    _remoteParentSampled;
    _remoteParentNotSampled;
    _localParentSampled;
    _localParentNotSampled;
    constructor(config) {
      this._root = config.root;
      if (!this._root) {
        globalErrorHandler(/* @__PURE__ */ new Error("ParentBasedSampler must have a root sampler configured"));
        this._root = new AlwaysOnSampler();
      }
      this._remoteParentSampled = config.remoteParentSampled ?? new AlwaysOnSampler();
      this._remoteParentNotSampled = config.remoteParentNotSampled ?? new AlwaysOffSampler();
      this._localParentSampled = config.localParentSampled ?? new AlwaysOnSampler();
      this._localParentNotSampled = config.localParentNotSampled ?? new AlwaysOffSampler();
    }
    shouldSample(context2, traceId, spanName, spanKind, attributes, links) {
      const parentContext = trace.getSpanContext(context2);
      if (!parentContext || !isSpanContextValid(parentContext)) return this._root.shouldSample(context2, traceId, spanName, spanKind, attributes, links);
      if (parentContext.isRemote) {
        if (parentContext.traceFlags & TraceFlags.SAMPLED) return this._remoteParentSampled.shouldSample(context2, traceId, spanName, spanKind, attributes, links);
        return this._remoteParentNotSampled.shouldSample(context2, traceId, spanName, spanKind, attributes, links);
      }
      if (parentContext.traceFlags & TraceFlags.SAMPLED) return this._localParentSampled.shouldSample(context2, traceId, spanName, spanKind, attributes, links);
      return this._localParentNotSampled.shouldSample(context2, traceId, spanName, spanKind, attributes, links);
    }
    toString() {
      return `ParentBased{root=${this._root.toString()}, remoteParentSampled=${this._remoteParentSampled.toString()}, remoteParentNotSampled=${this._remoteParentNotSampled.toString()}, localParentSampled=${this._localParentSampled.toString()}, localParentNotSampled=${this._localParentNotSampled.toString()}}`;
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/TracerProvider.mjs
  init_dist();

  // ../../../.yarn/__virtual__/@opentelemetry-resources-virtual-343a355457/0/cache/@opentelemetry-resources-npm-3.1.2-1798274f22-5af71461cd.zip/node_modules/@opentelemetry/resources/dist/utils.mjs
  var isPromiseLike = (val) => {
    return val !== null && typeof val === "object" && typeof val.then === "function";
  };

  // ../../../.yarn/__virtual__/@opentelemetry-resources-virtual-343a355457/0/cache/@opentelemetry-resources-npm-3.1.2-1798274f22-5af71461cd.zip/node_modules/@opentelemetry/resources/dist/ResourceImpl.mjs
  init_dist();

  // ../../../.yarn/__virtual__/@opentelemetry-resources-virtual-343a355457/0/cache/@opentelemetry-resources-npm-3.1.2-1798274f22-5af71461cd.zip/node_modules/@opentelemetry/resources/dist/detectors/platform/node/default-service-name.mjs
  var serviceName;
  function defaultServiceName() {
    if (serviceName === void 0) try {
      const argv0 = globalThis.process.argv0;
      serviceName = argv0 ? `unknown_service:${argv0}` : "unknown_service";
    } catch {
      serviceName = "unknown_service";
    }
    return serviceName;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-resources-virtual-343a355457/0/cache/@opentelemetry-resources-npm-3.1.2-1798274f22-5af71461cd.zip/node_modules/@opentelemetry/resources/dist/ResourceImpl.mjs
  var ResourceImpl = class ResourceImpl2 {
    _rawAttributes;
    _asyncAttributesPending = false;
    _schemaUrl;
    _memoizedAttributes;
    static FromAttributeList(attributes, options) {
      const res = new ResourceImpl2({}, options);
      res._rawAttributes = guardedRawAttributes(attributes);
      res._asyncAttributesPending = attributes.filter(([_2, val]) => isPromiseLike(val)).length > 0;
      return res;
    }
    constructor(resource, options) {
      const attributes = resource.attributes ?? {};
      this._rawAttributes = Object.entries(attributes).map(([k, v3]) => {
        if (isPromiseLike(v3)) this._asyncAttributesPending = true;
        return [k, v3];
      });
      this._rawAttributes = guardedRawAttributes(this._rawAttributes);
      this._schemaUrl = validateSchemaUrl(options?.schemaUrl);
    }
    get asyncAttributesPending() {
      return this._asyncAttributesPending;
    }
    async waitForAsyncAttributes() {
      if (!this.asyncAttributesPending) return;
      for (let i = 0; i < this._rawAttributes.length; i++) {
        const [k, v3] = this._rawAttributes[i];
        this._rawAttributes[i] = [k, isPromiseLike(v3) ? await v3 : v3];
      }
      this._asyncAttributesPending = false;
    }
    get attributes() {
      if (this.asyncAttributesPending) diag2.error("Accessing resource attributes before async attributes settled");
      if (this._memoizedAttributes) return this._memoizedAttributes;
      const attrs = {};
      for (const [k, v3] of this._rawAttributes) {
        if (isPromiseLike(v3)) {
          diag2.debug(`Unsettled resource attribute ${k} skipped`);
          continue;
        }
        if (Object.hasOwn(attrs, k)) {
        } else if (v3 == null) {
        } else if (k.length === 0) diag2.warn("dropping invalid resource attribute key: <empty string>");
        else if (!isSimpleAttributeValue(v3)) diag2.warn(`dropping invalid resource attribute value for key "${k}"`);
        else attrs[k] = v3;
      }
      if (!this._asyncAttributesPending) this._memoizedAttributes = attrs;
      return attrs;
    }
    getRawAttributes() {
      return this._rawAttributes;
    }
    get schemaUrl() {
      return this._schemaUrl;
    }
    merge(resource) {
      if (resource == null) return this;
      const mergedSchemaUrl = mergeSchemaUrl(this, resource);
      const mergedOptions = mergedSchemaUrl ? { schemaUrl: mergedSchemaUrl } : void 0;
      return ResourceImpl2.FromAttributeList([...resource.getRawAttributes(), ...this.getRawAttributes()], mergedOptions);
    }
  };
  function resourceFromAttributes(attributes, options) {
    return ResourceImpl.FromAttributeList(Object.entries(attributes), options);
  }
  function defaultResource() {
    return resourceFromAttributes({
      [ATTR_SERVICE_NAME]: defaultServiceName(),
      [ATTR_TELEMETRY_SDK_LANGUAGE]: SDK_INFO[ATTR_TELEMETRY_SDK_LANGUAGE],
      [ATTR_TELEMETRY_SDK_NAME]: SDK_INFO[ATTR_TELEMETRY_SDK_NAME],
      [ATTR_TELEMETRY_SDK_VERSION]: SDK_INFO[ATTR_TELEMETRY_SDK_VERSION]
    });
  }
  function guardedRawAttributes(attributes) {
    return attributes.map(([k, v3]) => {
      if (isPromiseLike(v3)) return [k, v3.then((val) => val, (err) => {
        diag2.debug("promise rejection for resource attribute: %s - %s", k, err);
      })];
      return [k, v3];
    });
  }
  function validateSchemaUrl(schemaUrl) {
    if (typeof schemaUrl === "string" || schemaUrl === void 0) return schemaUrl;
    diag2.warn("Schema URL must be string or undefined, got %s. Schema URL will be ignored.", schemaUrl);
  }
  function mergeSchemaUrl(old, updating) {
    const oldSchemaUrl = old?.schemaUrl;
    const updatingSchemaUrl = updating?.schemaUrl;
    const isOldEmpty = oldSchemaUrl === void 0 || oldSchemaUrl === "";
    const isUpdatingEmpty = updatingSchemaUrl === void 0 || updatingSchemaUrl === "";
    if (isOldEmpty) return updatingSchemaUrl;
    if (isUpdatingEmpty) return oldSchemaUrl;
    if (oldSchemaUrl === updatingSchemaUrl) return oldSchemaUrl;
    diag2.warn('Schema URL merge conflict: old resource has "%s", updating resource has "%s". Resulting resource will have undefined Schema URL.', oldSchemaUrl, updatingSchemaUrl);
  }

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/export/SpanProcessorMetrics.mjs
  var componentCounter = /* @__PURE__ */ new Map();
  var SpanProcessorMetrics = class {
    processedSpans;
    queueSize;
    queueSizeCallback;
    standardAttrs;
    droppedAttrs;
    constructor(componentType, meter, queueConfig) {
      const counter = componentCounter.get(componentType) ?? 0;
      componentCounter.set(componentType, counter + 1);
      this.standardAttrs = {
        [ATTR_OTEL_COMPONENT_TYPE]: componentType,
        [ATTR_OTEL_COMPONENT_NAME]: `${componentType}/${counter}`
      };
      this.droppedAttrs = {
        ...this.standardAttrs,
        [ATTR_ERROR_TYPE]: "queue_full"
      };
      this.processedSpans = meter.createCounter(METRIC_OTEL_SDK_PROCESSOR_SPAN_PROCESSED, {
        unit: "{span}",
        description: "The number of spans for which the processing has finished, either successful or failed."
      });
      if (queueConfig) {
        const { capacity, getQueueSize } = queueConfig;
        meter.createUpDownCounter(METRIC_OTEL_SDK_PROCESSOR_SPAN_QUEUE_CAPACITY, {
          unit: "{span}",
          description: "The maximum number of spans the queue of a given instance of an SDK span processor can hold."
        }).add(capacity, this.standardAttrs);
        this.queueSize = meter.createObservableUpDownCounter(METRIC_OTEL_SDK_PROCESSOR_SPAN_QUEUE_SIZE, {
          unit: "{span}",
          description: "The number of spans in the queue of a given instance of an SDK span processor."
        });
        this.queueSizeCallback = (result) => result.observe(getQueueSize(), this.standardAttrs);
        this.queueSize.addCallback(this.queueSizeCallback);
      }
    }
    dropSpans(count) {
      this.processedSpans.add(count, this.droppedAttrs);
    }
    finishSpans(count, error) {
      if (!error) {
        this.processedSpans.add(count, this.standardAttrs);
        return;
      }
      const attrs = {
        ...this.standardAttrs,
        [ATTR_ERROR_TYPE]: error.name
      };
      this.processedSpans.add(count, attrs);
    }
    shutdown() {
      if (this.queueSize && this.queueSizeCallback) this.queueSize.removeCallback(this.queueSizeCallback);
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/export/BatchSpanProcessorBase.mjs
  init_dist();
  var BatchSpanProcessorBase = class {
    _maxExportBatchSize;
    _maxQueueSize;
    _scheduledDelayMillis;
    _exportTimeoutMillis;
    _exporter;
    _metrics;
    _isExporting = false;
    _finishedSpans = [];
    _timer;
    _shutdownOnce;
    _droppedSpansCount = 0;
    constructor(options) {
      this._exporter = options.exporter;
      this._maxExportBatchSize = options.maxExportBatchSize ?? 512;
      this._maxQueueSize = options.maxQueueSize ?? 2048;
      this._scheduledDelayMillis = options.scheduledDelayMillis ?? 5e3;
      this._exportTimeoutMillis = options.exportTimeoutMillis ?? 3e4;
      this._shutdownOnce = new BindOnceFuture(this._shutdown, this);
      if (this._maxExportBatchSize > this._maxQueueSize) {
        diag2.warn("BatchSpanProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize");
        this._maxExportBatchSize = this._maxQueueSize;
      }
      const meter = options.selfObsMeterProvider ? options.selfObsMeterProvider.getMeter("@opentelemetry/sdk-trace") : createNoopMeter();
      this._metrics = new SpanProcessorMetrics(OTEL_COMPONENT_TYPE_VALUE_BATCHING_SPAN_PROCESSOR, meter, {
        capacity: this._maxQueueSize,
        getQueueSize: () => this._finishedSpans.length
      });
    }
    forceFlush() {
      if (this._shutdownOnce.isCalled) return this._shutdownOnce.promise;
      return this._flushAll();
    }
    onStart(_span, _parentContext) {
    }
    onEnd(span) {
      if (this._shutdownOnce.isCalled) return;
      if ((span.spanContext().traceFlags & TraceFlags.SAMPLED) === 0) return;
      this._addToBuffer(span);
    }
    shutdown() {
      return this._shutdownOnce.call();
    }
    _shutdown() {
      return Promise.resolve().then(() => {
        return this.onShutdown();
      }).then(() => {
        return this._flushAll();
      }).then(() => {
        this._metrics.shutdown();
        return this._exporter.shutdown();
      });
    }
    /** Add a span in the buffer. */
    _addToBuffer(span) {
      if (this._finishedSpans.length >= this._maxQueueSize) {
        if (this._droppedSpansCount === 0) diag2.debug("maxQueueSize reached, dropping spans");
        this._droppedSpansCount++;
        this._metrics.dropSpans(1);
        return;
      }
      if (this._droppedSpansCount > 0) {
        diag2.warn(`Dropped ${this._droppedSpansCount} spans because maxQueueSize reached`);
        this._droppedSpansCount = 0;
      }
      this._finishedSpans.push(span);
      this._maybeStartTimer();
    }
    /**
    * Send all spans to the exporter respecting the batch size limit
    * This function is used only on forceFlush or shutdown,
    * for all other cases _flush should be used
    * */
    _flushAll() {
      return new Promise((resolve2, reject) => {
        const promises = [];
        const count = Math.ceil(this._finishedSpans.length / this._maxExportBatchSize);
        for (let i = 0, j = count; i < j; i++) promises.push(this._flushOneBatch());
        Promise.all(promises).then(() => {
          resolve2();
        }).catch(reject);
      });
    }
    _flushOneBatch() {
      this._clearTimer();
      if (this._finishedSpans.length === 0) return Promise.resolve();
      return new Promise((resolve2, reject) => {
        const timer = setTimeout(() => {
          reject(/* @__PURE__ */ new Error("Timeout"));
        }, this._exportTimeoutMillis);
        context.with(suppressTracing(context.active()), () => {
          let spans;
          if (this._finishedSpans.length <= this._maxExportBatchSize) {
            spans = this._finishedSpans;
            this._finishedSpans = [];
          } else spans = this._finishedSpans.splice(0, this._maxExportBatchSize);
          const doExport = () => this._exporter.export(spans, (result) => {
            clearTimeout(timer);
            this._metrics.finishSpans(spans.length, result.error);
            if (result.code === ExportResultCode.SUCCESS) resolve2();
            else reject(result.error ?? /* @__PURE__ */ new Error("BatchSpanProcessor: span export failed"));
          });
          let pendingResources = null;
          for (let i = 0, len = spans.length; i < len; i++) {
            const resource = spans[i].resource;
            if (resource.asyncAttributesPending && resource.waitForAsyncAttributes) {
              pendingResources ??= /* @__PURE__ */ new Set();
              pendingResources.add(resource);
            }
          }
          if (pendingResources === null) doExport();
          else Promise.all(Array.from(pendingResources, (resource) => resource.waitForAsyncAttributes?.())).then(doExport, (err) => {
            globalErrorHandler(err);
            reject(err);
          });
        });
      });
    }
    _maybeStartTimer() {
      if (this._isExporting) return;
      const flush = () => {
        this._isExporting = true;
        this._flushOneBatch().finally(() => {
          this._isExporting = false;
          if (this._finishedSpans.length > 0) {
            this._clearTimer();
            this._maybeStartTimer();
          }
        }).catch((e) => {
          this._isExporting = false;
          globalErrorHandler(e);
        });
      };
      if (this._finishedSpans.length >= this._maxExportBatchSize) return flush();
      if (this._timer !== void 0) return;
      this._timer = setTimeout(() => flush(), this._scheduledDelayMillis);
      unrefTimer(this._timer);
    }
    _clearTimer() {
      if (this._timer !== void 0) {
        clearTimeout(this._timer);
        this._timer = void 0;
      }
    }
  };
  function unrefTimer(timer) {
    const handle = timer;
    if (typeof handle !== "number") handle.unref?.();
  }

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/platform/node/export/BatchSpanProcessor.mjs
  var BatchSpanProcessor = class extends BatchSpanProcessorBase {
    onShutdown() {
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/platform/node/RandomIdGenerator.mjs
  var SPAN_ID_BYTES = 8;
  var TRACE_ID_BYTES = 16;
  var RandomIdGenerator = class {
    /**
    * Returns a random 16-byte trace ID formatted/encoded as a 32 lowercase hex
    * characters corresponding to 128 bits.
    */
    generateTraceId() {
      return generateId(TRACE_ID_BYTES);
    }
    /**
    * Returns a random 8-byte span ID formatted/encoded as a 16 lowercase hex
    * characters corresponding to 64 bits.
    */
    generateSpanId() {
      return generateId(SPAN_ID_BYTES);
    }
  };
  var SHARED_BUFFER = Buffer.allocUnsafe(TRACE_ID_BYTES);
  function generateId(bytes) {
    for (let i = 0; i < bytes / 4; i++) SHARED_BUFFER.writeUInt32BE(Math.random() * 2 ** 32 >>> 0, i * 4);
    for (let i = 0; i < bytes; i++) if (SHARED_BUFFER[i] > 0) break;
    else if (i === bytes - 1) SHARED_BUFFER[bytes - 1] = 1;
    return SHARED_BUFFER.toString("hex", 0, bytes);
  }

  // ../../../.yarn/__virtual__/@opentelemetry-sdk-trace-virtual-b939228fd5/0/cache/@opentelemetry-sdk-trace-npm-3.1.2-0bbcfc3f0f-587d517d0f.zip/node_modules/@opentelemetry/sdk-trace/dist/TracerProvider.mjs
  var TracerProvider = class {
    _resource;
    _activeSpanProcessor;
    _tracerOptions;
    _tracers = /* @__PURE__ */ new Map();
    constructor(options = {}) {
      this._resource = options.resource ?? defaultResource();
      const spanProcessors = options.spanProcessors ?? [];
      this._activeSpanProcessor = new MultiSpanProcessor(spanProcessors);
      this._tracerOptions = {
        resource: this._resource,
        sampler: options.sampler ?? new ParentBasedSampler({ root: new AlwaysOnSampler() }),
        spanLimits: {
          attributeCountLimit: options.spanLimits?.attributeCountLimit ?? 128,
          attributeValueLengthLimit: options.spanLimits?.attributeValueLengthLimit ?? Infinity,
          eventCountLimit: options.spanLimits?.eventCountLimit ?? 128,
          linkCountLimit: options.spanLimits?.linkCountLimit ?? 128,
          attributePerEventCountLimit: options.spanLimits?.attributePerEventCountLimit ?? 128,
          attributePerLinkCountLimit: options.spanLimits?.attributePerLinkCountLimit ?? 128
        },
        idGenerator: options.idGenerator || new RandomIdGenerator(),
        spanProcessor: this._activeSpanProcessor,
        meterProvider: options.meterProvider ?? { getMeter() {
          return createNoopMeter();
        } }
      };
    }
    getTracer(name, version, options) {
      const key = `${name}@${version || ""}:${options?.schemaUrl || ""}`;
      if (!this._tracers.has(key)) this._tracers.set(key, new Tracer({
        name,
        version,
        schemaUrl: options?.schemaUrl
      }, this._tracerOptions));
      return this._tracers.get(key);
    }
    forceFlush(options) {
      const timeout = options?.timeoutMillis ?? 3e4;
      const promises = this._activeSpanProcessor["_spanProcessors"].map((spanProcessor) => {
        return new Promise((resolve2) => {
          let state;
          const timeoutInterval = setTimeout(() => {
            resolve2(/* @__PURE__ */ new Error(`Span processor did not completed within timeout period of ${timeout} ms`));
            state = 1;
          }, timeout);
          spanProcessor.forceFlush().then(() => {
            clearTimeout(timeoutInterval);
            if (state !== 1) {
              state = 0;
              resolve2(state);
            }
          }).catch((error) => {
            clearTimeout(timeoutInterval);
            state = 2;
            resolve2(error);
          });
        });
      });
      return new Promise((resolve2, reject) => {
        Promise.all(promises).then((results) => {
          const errors = results.filter((result) => result !== 0);
          if (errors.length > 0) reject(errors);
          else resolve2();
        }).catch((error) => reject([error]));
      });
    }
    shutdown() {
      return this._activeSpanProcessor.shutdown();
    }
    [inspectCustom](depth, options, inspect2) {
      const processors = this._activeSpanProcessor["_spanProcessors"];
      const payload = {
        resource: { attributes: settledResourceAttributes(this._resource) },
        tracers: Array.from(this._tracers.keys()),
        spanProcessors: processors.map((p2) => p2.constructor?.name ?? "SpanProcessor")
      };
      return formatInspect("TracerProvider", payload, depth, options, inspect2);
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-exporter-trace-otlp-http-virtual-a190924bb7/0/cache/@opentelemetry-exporter-trace-otlp-http-npm-0.302.0-98ee97c96a-ca8782d215.zip/node_modules/@opentelemetry/exporter-trace-otlp-http/dist/semconv.mjs
  var OTEL_COMPONENT_TYPE_VALUE_OTLP_HTTP_JSON_SPAN_EXPORTER = "otlp_http_json_span_exporter";

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/OTLPExporterBase.mjs
  var OTLPExporterBase = class {
    _delegate;
    constructor(delegate) {
      this._delegate = delegate;
    }
    /**
    * Export items.
    * @param items
    * @param resultCallback
    */
    export(items, resultCallback) {
      this._delegate.export(items, resultCallback);
    }
    forceFlush() {
      return this._delegate.forceFlush();
    }
    shutdown() {
      return this._delegate.shutdown();
    }
    setMetrics(metrics) {
      this._delegate.setMetrics(metrics);
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/types.mjs
  var OTLPExporterError = class extends Error {
    code;
    name = "OTLPExporterError";
    data;
    constructor(message, code, data) {
      super(message);
      this.data = data;
      this.code = code;
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/configuration/shared-configuration.mjs
  function validateTimeoutMillis(timeoutMillis) {
    if (Number.isFinite(timeoutMillis) && timeoutMillis > 0) return timeoutMillis;
    throw new Error(`Configuration: timeoutMillis is invalid, expected number greater than 0 (actual: '${timeoutMillis}')`);
  }
  function wrapStaticHeadersInFunction(headers) {
    if (headers == null) return;
    return async () => headers;
  }
  function mergeOtlpSharedConfigurationWithDefaults(userProvidedConfiguration, fallbackConfiguration, defaultConfiguration) {
    return {
      timeoutMillis: validateTimeoutMillis(userProvidedConfiguration.timeoutMillis ?? fallbackConfiguration.timeoutMillis ?? defaultConfiguration.timeoutMillis),
      concurrencyLimit: userProvidedConfiguration.concurrencyLimit ?? fallbackConfiguration.concurrencyLimit ?? defaultConfiguration.concurrencyLimit,
      compression: userProvidedConfiguration.compression ?? fallbackConfiguration.compression ?? defaultConfiguration.compression
    };
  }
  function getSharedConfigurationDefaults() {
    return {
      timeoutMillis: 1e4,
      concurrencyLimit: 30,
      compression: "none"
    };
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/bounded-queue-export-promise-handler.mjs
  var BoundedQueueExportPromiseHandler = class {
    _concurrencyLimit;
    _sendingPromises = [];
    /**
    * @param concurrencyLimit maximum promises allowed in a queue at the same time.
    */
    constructor(concurrencyLimit) {
      this._concurrencyLimit = concurrencyLimit;
    }
    pushPromise(promise) {
      if (this.hasReachedLimit()) throw new Error("Concurrency Limit reached");
      this._sendingPromises.push(promise);
      const popPromise = () => {
        const index = this._sendingPromises.indexOf(promise);
        this._sendingPromises.splice(index, 1);
      };
      promise.then(popPromise, popPromise);
    }
    hasReachedLimit() {
      return this._sendingPromises.length >= this._concurrencyLimit;
    }
    async awaitAll() {
      await Promise.all(this._sendingPromises);
    }
  };
  function createBoundedQueueExportPromiseHandler(options) {
    return new BoundedQueueExportPromiseHandler(options.concurrencyLimit);
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/logging-response-handler.mjs
  init_dist();
  function isPartialSuccessResponse(response) {
    return Object.prototype.hasOwnProperty.call(response, "partialSuccess");
  }
  function createLoggingPartialSuccessResponseHandler() {
    return { handleResponse(response) {
      if (response == null || !isPartialSuccessResponse(response) || response.partialSuccess == null || Object.keys(response.partialSuccess).length === 0) return;
      diag2.warn("Received Partial Success response:", JSON.stringify(response.partialSuccess));
    } };
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/otlp-export-delegate.mjs
  init_dist();
  var OTLPExportDelegate = class {
    _metrics;
    _diagLogger;
    _transport;
    _serializer;
    _responseHandler;
    _promiseQueue;
    _timeout;
    constructor(transport, serializer, responseHandler, promiseQueue, metrics, timeout) {
      this._transport = transport;
      this._serializer = serializer;
      this._responseHandler = responseHandler;
      this._promiseQueue = promiseQueue;
      this._timeout = timeout;
      this._diagLogger = diag2.createComponentLogger({ namespace: "OTLPExportDelegate" });
      this._metrics = metrics;
    }
    export(internalRepresentation, resultCallback) {
      this._diagLogger.debug("items to be sent", internalRepresentation);
      if (this._promiseQueue.hasReachedLimit()) {
        resultCallback({
          code: ExportResultCode.FAILED,
          error: /* @__PURE__ */ new Error("Concurrent export limit reached")
        });
        return;
      }
      const serializedRequest = this._serializer.serializeRequest(internalRepresentation);
      if (serializedRequest == null) {
        resultCallback({
          code: ExportResultCode.FAILED,
          error: /* @__PURE__ */ new Error("Nothing to send")
        });
        return;
      }
      const finishExport = this._metrics.startExport(internalRepresentation);
      this._promiseQueue.pushPromise(this._transport.send(serializedRequest, this._timeout).then((response) => {
        if (response.status === "success") {
          finishExport(void 0);
          if (response.data != null) try {
            this._responseHandler.handleResponse(this._serializer.deserializeResponse(response.data));
          } catch (e) {
            this._diagLogger.warn("Export succeeded but could not deserialize response - is the response specification compliant?", e, response.data);
          }
          resultCallback({ code: ExportResultCode.SUCCESS });
          return;
        } else if (response.status === "failure" && response.error) {
          finishExport(response.error);
          resultCallback({
            code: ExportResultCode.FAILED,
            error: response.error
          });
          return;
        } else if (response.status === "retryable") {
          finishExport("export_max_retries");
          resultCallback({
            code: ExportResultCode.FAILED,
            error: response.error ?? new OTLPExporterError("Export failed with retryable status")
          });
        } else {
          finishExport("export_failed");
          resultCallback({
            code: ExportResultCode.FAILED,
            error: new OTLPExporterError("Export failed with unknown error")
          });
        }
      }, (reason) => {
        finishExport(reason);
        resultCallback({
          code: ExportResultCode.FAILED,
          error: reason
        });
      }));
    }
    forceFlush() {
      return this._promiseQueue.awaitAll();
    }
    setMetrics(metrics) {
      this._metrics = metrics;
    }
    async shutdown() {
      this._diagLogger.debug("shutdown started");
      await this.forceFlush();
      this._transport.shutdown();
    }
  };
  function createOtlpExportDelegate(components, settings) {
    return new OTLPExportDelegate(components.transport, components.serializer, createLoggingPartialSuccessResponseHandler(), components.promiseHandler, components.metrics, settings.timeout);
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/semconv.mjs
  var ATTR_HTTP_RESPONSE_STATUS_CODE2 = "http.response.status_code";
  var ATTR_OTEL_COMPONENT_NAME2 = "otel.component.name";
  var ATTR_OTEL_COMPONENT_TYPE2 = "otel.component.type";
  var ATTR_SERVER_ADDRESS2 = "server.address";
  var ATTR_SERVER_PORT2 = "server.port";
  var ATTR_ERROR_TYPE2 = "error.type";

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/version.mjs
  var VERSION4 = "0.302.0";

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/ExporterMetrics.mjs
  init_dist();
  var componentCounter2 = /* @__PURE__ */ new Map();
  var ExporterMetrics = class {
    inflight;
    exported;
    duration;
    standardAttrs;
    responseAttributesFromError;
    helper;
    constructor(options) {
      const { componentType, metricsHelper, meterProvider, url, responseAttributesFromError } = options;
      this.responseAttributesFromError = responseAttributesFromError;
      const meter = meterProvider ? meterProvider.getMeter("@opentelemetry/otlp-exporter", VERSION4) : createNoopMeter();
      const counter = componentCounter2.get(componentType) ?? 0;
      componentCounter2.set(componentType, counter + 1);
      this.standardAttrs = {
        [ATTR_OTEL_COMPONENT_TYPE2]: componentType,
        [ATTR_OTEL_COMPONENT_NAME2]: `${componentType}/${counter}`
      };
      if (url) {
        let urlToParse = url;
        if (!url.includes("://")) urlToParse = `http://${url}`;
        try {
          const parsedUrl = new URL(urlToParse);
          this.standardAttrs[ATTR_SERVER_ADDRESS2] = parsedUrl.hostname;
          let port = void 0;
          if (parsedUrl.port) port = Number(parsedUrl.port);
          else if (parsedUrl.protocol === "http:") port = 80;
          else if (parsedUrl.protocol === "https:") port = 443;
          if (typeof port === "number") this.standardAttrs[ATTR_SERVER_PORT2] = port;
        } catch {
        }
      }
      this.helper = metricsHelper;
      this.inflight = meter.createUpDownCounter(`otel.sdk.exporter.${this.helper.name}.inflight`, {
        unit: `{${this.helper.name}}`,
        description: `The number of ${this.helper.name}s which were passed to the exporter, but that have not been exported yet (neither successful, nor failed).`
      });
      this.exported = meter.createCounter(`otel.sdk.exporter.${this.helper.name}.exported`, {
        unit: `{${this.helper.name}}`,
        description: `The number of ${this.helper.name}s for which the export has finished, either successful or failed.`
      });
      this.duration = meter.createHistogram("otel.sdk.exporter.operation.duration", {
        unit: "s",
        description: "The duration of exporting a batch of telemetry records.",
        advice: { explicitBucketBoundaries: [] }
      });
    }
    startExport(request) {
      const numItems = this.helper.countItems(request);
      const startTime = hrTime();
      this.inflight.add(numItems, this.standardAttrs);
      return (error) => {
        const endTime = hrTime();
        this.inflight.add(-numItems, this.standardAttrs);
        const exportedAttrs = error ? {
          ...this.standardAttrs,
          [ATTR_ERROR_TYPE2]: error instanceof Error ? error.name : "export_failed"
        } : this.standardAttrs;
        this.exported.add(numItems, exportedAttrs);
        const durationAttrs = {
          ...exportedAttrs,
          ...this.responseAttributesFromError(error)
        };
        const duration = hrTimeToMilliseconds(hrTimeDuration(startTime, endTime)) / 1e3;
        this.duration.record(duration, durationAttrs);
      };
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-transformer-virtual-5b512cd6de/0/cache/@opentelemetry-otlp-transformer-npm-0.302.0-b0c1d23ef7-9ce8fa2574.zip/node_modules/@opentelemetry/otlp-transformer/dist/trace/index.mjs
  var TraceExporterMetricsHelper = {
    name: "span",
    countItems: (request) => request.length
  };

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-transformer-virtual-5b512cd6de/0/cache/@opentelemetry-otlp-transformer-npm-0.302.0-b0c1d23ef7-9ce8fa2574.zip/node_modules/@opentelemetry/otlp-transformer/dist/platform/node/base64.mjs
  function encodeBase64(bytes) {
    return Buffer.from(bytes).toString("base64");
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-transformer-virtual-5b512cd6de/0/cache/@opentelemetry-otlp-transformer-npm-0.302.0-b0c1d23ef7-9ce8fa2574.zip/node_modules/@opentelemetry/otlp-transformer/dist/common/internal.mjs
  function createResource(resource, encoder) {
    const result = { attributes: toAttributes(resource.attributes, encoder) };
    const schemaUrl = resource.schemaUrl;
    if (schemaUrl && schemaUrl !== "") result.schemaUrl = schemaUrl;
    return result;
  }
  function createInstrumentationScope(scope, encoder) {
    const result = {
      name: scope.name,
      version: scope.version
    };
    if (scope.attributes && Object.keys(scope.attributes).length > 0) {
      result.attributes = toAttributes(scope.attributes, encoder);
      result.droppedAttributesCount = scope.droppedAttributesCount || void 0;
    }
    return result;
  }
  function toAttributes(attributes, encoder) {
    return Object.keys(attributes).map((key) => toKeyValue(key, attributes[key], encoder));
  }
  function toKeyValue(key, value, encoder) {
    return {
      key,
      value: toAnyValue(value, encoder)
    };
  }
  function toAnyValue(value, encoder) {
    const t2 = typeof value;
    if (t2 === "string") return { stringValue: value };
    if (t2 === "number") {
      if (!Number.isInteger(value)) return { doubleValue: value };
      return { intValue: value };
    }
    if (t2 === "boolean") return { boolValue: value };
    if (value instanceof Uint8Array) return { bytesValue: encoder.encodeUint8Array(value) };
    if (Array.isArray(value)) {
      const values = new Array(value.length);
      for (let i = 0; i < value.length; i++) values[i] = toAnyValue(value[i], encoder);
      return { arrayValue: { values } };
    }
    if (t2 === "object" && value != null) {
      const keys = Object.keys(value);
      const values = new Array(keys.length);
      for (let i = 0; i < keys.length; i++) values[i] = {
        key: keys[i],
        value: toAnyValue(value[keys[i]], encoder)
      };
      return { kvlistValue: { values } };
    }
    return {};
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-transformer-virtual-5b512cd6de/0/cache/@opentelemetry-otlp-transformer-npm-0.302.0-b0c1d23ef7-9ce8fa2574.zip/node_modules/@opentelemetry/otlp-transformer/dist/common/utils.mjs
  function hrTimeToNanos(hrTime2) {
    const NANOSECONDS = BigInt(1e9);
    return BigInt(Math.trunc(hrTime2[0])) * NANOSECONDS + BigInt(Math.trunc(hrTime2[1]));
  }
  function encodeAsString(hrTime2) {
    return hrTimeToNanos(hrTime2).toString();
  }
  var encodeTimestamp = typeof BigInt !== "undefined" ? encodeAsString : hrTimeToNanoseconds;
  function identity(value) {
    return value;
  }
  var JSON_ENCODER = {
    encodeHrTime: encodeTimestamp,
    encodeSpanContext: identity,
    encodeOptionalSpanContext: identity,
    encodeUint8Array: encodeBase64
  };

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-transformer-virtual-5b512cd6de/0/cache/@opentelemetry-otlp-transformer-npm-0.302.0-b0c1d23ef7-9ce8fa2574.zip/node_modules/@opentelemetry/otlp-transformer/dist/trace/internal.mjs
  var SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE_MASK = 256;
  var SPAN_FLAGS_CONTEXT_IS_REMOTE_MASK = 512;
  function buildSpanFlagsFrom(traceFlags, isRemote) {
    let flags = traceFlags & 255 | SPAN_FLAGS_CONTEXT_HAS_IS_REMOTE_MASK;
    if (isRemote) flags |= SPAN_FLAGS_CONTEXT_IS_REMOTE_MASK;
    return flags;
  }
  function sdkSpanToOtlpSpan(span, encoder) {
    const ctx = span.spanContext();
    const status = span.status;
    const parentSpanId = span.parentSpanContext?.spanId ? encoder.encodeSpanContext(span.parentSpanContext?.spanId) : void 0;
    return {
      traceId: encoder.encodeSpanContext(ctx.traceId),
      spanId: encoder.encodeSpanContext(ctx.spanId),
      parentSpanId,
      traceState: ctx.traceState?.serialize(),
      name: span.name,
      kind: span.kind == null ? 0 : span.kind + 1,
      startTimeUnixNano: encoder.encodeHrTime(span.startTime),
      endTimeUnixNano: encoder.encodeHrTime(span.endTime),
      attributes: toAttributes(span.attributes, encoder),
      droppedAttributesCount: span.droppedAttributesCount || void 0,
      events: span.events.length > 0 ? span.events.map((event) => toOtlpSpanEvent(event, encoder)) : void 0,
      droppedEventsCount: span.droppedEventsCount || void 0,
      status: {
        code: status.code || void 0,
        message: status.message
      },
      links: span.links.length > 0 ? span.links.map((link) => toOtlpLink(link, encoder)) : void 0,
      droppedLinksCount: span.droppedLinksCount || void 0,
      flags: buildSpanFlagsFrom(ctx.traceFlags, span.parentSpanContext?.isRemote)
    };
  }
  function toOtlpLink(link, encoder) {
    return {
      attributes: link.attributes ? toAttributes(link.attributes, encoder) : [],
      spanId: encoder.encodeSpanContext(link.context.spanId),
      traceId: encoder.encodeSpanContext(link.context.traceId),
      traceState: link.context.traceState?.serialize(),
      droppedAttributesCount: link.droppedAttributesCount || void 0,
      flags: buildSpanFlagsFrom(link.context.traceFlags, link.context.isRemote)
    };
  }
  function toOtlpSpanEvent(timedEvent, encoder) {
    return {
      attributes: timedEvent.attributes ? toAttributes(timedEvent.attributes, encoder) : [],
      name: timedEvent.name,
      timeUnixNano: encoder.encodeHrTime(timedEvent.time),
      droppedAttributesCount: timedEvent.droppedAttributesCount || void 0
    };
  }
  function createExportTraceServiceRequest(spans, encoder) {
    return { resourceSpans: spanRecordsToResourceSpans(spans, encoder) };
  }
  function createResourceMap(readableSpans) {
    const resourceMap = /* @__PURE__ */ new Map();
    for (const record of readableSpans) {
      let ilsMap = resourceMap.get(record.resource);
      if (!ilsMap) {
        ilsMap = /* @__PURE__ */ new Map();
        resourceMap.set(record.resource, ilsMap);
      }
      const instrumentationScopeKey = `${record.instrumentationScope.name}@${record.instrumentationScope.version || ""}:${record.instrumentationScope.schemaUrl || ""}`;
      let records = ilsMap.get(instrumentationScopeKey);
      if (!records) {
        records = [];
        ilsMap.set(instrumentationScopeKey, records);
      }
      records.push(record);
    }
    return resourceMap;
  }
  function spanRecordsToResourceSpans(readableSpans, encoder) {
    const resourceMap = createResourceMap(readableSpans);
    const out = [];
    const entryIterator = resourceMap.entries();
    let entry = entryIterator.next();
    while (!entry.done) {
      const [resource, ilmMap] = entry.value;
      const scopeResourceSpans = [];
      const ilmIterator = ilmMap.values();
      let ilmEntry = ilmIterator.next();
      while (!ilmEntry.done) {
        const scopeSpans = ilmEntry.value;
        if (scopeSpans.length > 0) {
          const spans = scopeSpans.map((readableSpan) => sdkSpanToOtlpSpan(readableSpan, encoder));
          scopeResourceSpans.push({
            scope: createInstrumentationScope(scopeSpans[0].instrumentationScope, encoder),
            spans,
            schemaUrl: scopeSpans[0].instrumentationScope.schemaUrl
          });
        }
        ilmEntry = ilmIterator.next();
      }
      const processedResource = createResource(resource, encoder);
      const transformedSpans = {
        resource: processedResource,
        scopeSpans: scopeResourceSpans,
        schemaUrl: processedResource.schemaUrl
      };
      out.push(transformedSpans);
      entry = entryIterator.next();
    }
    return out;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-transformer-virtual-5b512cd6de/0/cache/@opentelemetry-otlp-transformer-npm-0.302.0-b0c1d23ef7-9ce8fa2574.zip/node_modules/@opentelemetry/otlp-transformer/dist/trace/json/trace.mjs
  init_dist();
  var JsonTraceSerializer = {
    serializeRequest: (arg) => {
      const request = createExportTraceServiceRequest(arg, JSON_ENCODER);
      return new TextEncoder().encode(JSON.stringify(request));
    },
    deserializeResponse: (arg) => {
      if (arg.length === 0) return {};
      const decoder = new TextDecoder();
      try {
        return JSON.parse(decoder.decode(arg));
      } catch (err) {
        diag2.warn(`Failed to parse trace export response: ${err.message}. Returning empty response`);
        return {};
      }
    }
  };

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/util.mjs
  init_dist();
  function validateAndNormalizeHeaders(partialHeaders) {
    const headers = {};
    Object.entries(partialHeaders ?? {}).forEach(([key, value]) => {
      if (typeof value !== "undefined") headers[key] = String(value);
      else diag2.warn(`Header "${key}" has invalid value (${value}) and will be ignored`);
    });
    return headers;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/configuration/otlp-http-configuration.mjs
  function mergeHeaders(userProvidedHeaders, fallbackHeaders, defaultHeaders) {
    return async () => {
      const requiredHeaders = { ...await defaultHeaders() };
      const headers = {};
      if (fallbackHeaders != null) Object.assign(headers, await fallbackHeaders());
      if (userProvidedHeaders != null) Object.assign(headers, validateAndNormalizeHeaders(await userProvidedHeaders()));
      return Object.assign(headers, requiredHeaders);
    };
  }
  function validateUserProvidedUrl(url) {
    if (url == null) return;
    try {
      const base = globalThis.location?.href;
      return new URL(url, base).href;
    } catch {
      throw new Error(`Configuration: Could not parse user-provided export URL: '${url}'`);
    }
  }
  function mergeOtlpHttpConfigurationWithDefaults(userProvidedConfiguration, fallbackConfiguration, defaultConfiguration) {
    return {
      ...mergeOtlpSharedConfigurationWithDefaults(userProvidedConfiguration, fallbackConfiguration, defaultConfiguration),
      headers: mergeHeaders(userProvidedConfiguration.headers, fallbackConfiguration.headers, defaultConfiguration.headers),
      url: validateUserProvidedUrl(userProvidedConfiguration.url) ?? fallbackConfiguration.url ?? defaultConfiguration.url
    };
  }
  function getHttpConfigurationDefaults(requiredHeaders, signalResourcePath) {
    return {
      ...getSharedConfigurationDefaults(),
      headers: async () => requiredHeaders,
      url: "http://localhost:4318/" + signalResourcePath
    };
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/platform/node/configuration/otlp-node-http-configuration.mjs
  function getEnvProxyAgentOptions() {
    if (!process.env.HTTP_PROXY && !process.env.http_proxy && !process.env.HTTPS_PROXY && !process.env.https_proxy) return;
    return { proxyEnv: {
      HTTP_PROXY: process.env.HTTP_PROXY,
      HTTPS_PROXY: process.env.HTTPS_PROXY,
      NO_PROXY: process.env.NO_PROXY,
      http_proxy: process.env.http_proxy,
      https_proxy: process.env.https_proxy,
      no_proxy: process.env.no_proxy
    } };
  }
  function httpAgentFactoryFromOptions(options) {
    return async (protocol) => {
      const isInsecure = protocol === "http:";
      const { Agent } = await (isInsecure ? import("http") : import("https"));
      const envProxyAgentOptions = getEnvProxyAgentOptions();
      if (isInsecure) {
        const { ca, cert, key, ...insecureOptions } = options;
        return new Agent({
          ...envProxyAgentOptions,
          ...insecureOptions
        });
      }
      return new Agent({
        ...envProxyAgentOptions,
        ...options
      });
    };
  }
  function mergeOtlpNodeHttpConfigurationWithDefaults(userProvidedConfiguration, fallbackConfiguration, defaultConfiguration) {
    return {
      ...mergeOtlpHttpConfigurationWithDefaults(userProvidedConfiguration, fallbackConfiguration, defaultConfiguration),
      agentFactory: userProvidedConfiguration.agentFactory ?? fallbackConfiguration.agentFactory ?? defaultConfiguration.agentFactory,
      userAgent: userProvidedConfiguration.userAgent
    };
  }
  function getNodeHttpConfigurationDefaults(requiredHeaders, signalResourcePath) {
    return {
      ...getHttpConfigurationDefaults(requiredHeaders, signalResourcePath),
      agentFactory: httpAgentFactoryFromOptions({ keepAlive: true })
    };
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/is-export-retryable.mjs
  function isExportHTTPErrorRetryable(statusCode) {
    return statusCode === 429 || statusCode === 502 || statusCode === 503 || statusCode === 504;
  }
  function parseRetryAfterToMills(retryAfter) {
    if (retryAfter == null) return;
    const seconds = Number.parseInt(retryAfter, 10);
    if (Number.isInteger(seconds)) return seconds > 0 ? seconds * 1e3 : -1;
    const delay2 = new Date(retryAfter).getTime() - Date.now();
    if (delay2 >= 0) return delay2;
    return 0;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/platform/node/transport/http-transport-utils.mjs
  var zlib = __toESM(__require("zlib"), 1);
  var import_stream = __require("stream");
  var DEFAULT_USER_AGENT = `OTel-OTLP-Exporter-JavaScript/${VERSION4}`;
  var MAX_RESPONSE_BODY_SIZE = 4194304;
  function sendWithHttp(request, url, headers, compression, userAgent, agent, data, timeoutMillis) {
    return new Promise((resolve2) => {
      const parsedUrl = new URL(url);
      if (userAgent) headers["User-Agent"] = `${userAgent} ${DEFAULT_USER_AGENT}`;
      else headers["User-Agent"] = DEFAULT_USER_AGENT;
      const req = request(parsedUrl, {
        method: "POST",
        headers,
        agent
      }, (res) => {
        const responseData = [];
        let responseSize = 0;
        res.on("data", (chunk) => {
          responseSize += chunk.length;
          if (responseSize > 4194304) {
            resolve2({
              status: "failure",
              error: /* @__PURE__ */ new Error(`OTLP export response body exceeded size limit of ${MAX_RESPONSE_BODY_SIZE} bytes`)
            });
            res.destroy();
            return;
          }
          responseData.push(chunk);
        });
        res.on("end", () => {
          if (res.statusCode && res.statusCode <= 299) resolve2({
            status: "success",
            data: Buffer.concat(responseData)
          });
          else if (res.statusCode && isExportHTTPErrorRetryable(res.statusCode)) resolve2({
            status: "retryable",
            retryInMillis: parseRetryAfterToMills(res.headers["retry-after"])
          });
          else resolve2({
            status: "failure",
            error: new OTLPExporterError(res.statusMessage, res.statusCode, Buffer.concat(responseData).toString())
          });
        });
        res.on("error", (error) => {
          if (res.statusCode && res.statusCode <= 299) resolve2({ status: "success" });
          else if (res.statusCode && isExportHTTPErrorRetryable(res.statusCode)) resolve2({
            status: "retryable",
            error,
            retryInMillis: parseRetryAfterToMills(res.headers["retry-after"])
          });
          else resolve2({
            status: "failure",
            error
          });
        });
      });
      req.setTimeout(timeoutMillis, () => {
        req.destroy();
        resolve2({
          status: "retryable",
          error: /* @__PURE__ */ new Error("Request timed out")
        });
      });
      req.on("error", (error) => {
        if (isHttpTransportNetworkErrorRetryable(error)) resolve2({
          status: "retryable",
          error
        });
        else resolve2({
          status: "failure",
          error
        });
      });
      compressAndSend(req, compression, data, (error) => {
        resolve2({
          status: "failure",
          error
        });
      });
    });
  }
  function compressAndSend(req, compression, data, onError) {
    let dataStream = readableFromUint8Array(data);
    if (compression === "gzip") {
      req.setHeader("Content-Encoding", "gzip");
      dataStream = dataStream.on("error", onError).pipe(zlib.createGzip()).on("error", onError);
    }
    dataStream.pipe(req).on("error", onError);
  }
  function readableFromUint8Array(buff) {
    const readable = new import_stream.Readable();
    readable.push(buff);
    readable.push(null);
    return readable;
  }
  function isHttpTransportNetworkErrorRetryable(error) {
    const RETRYABLE_NETWORK_ERROR_CODES = /* @__PURE__ */ new Set([
      "ECONNRESET",
      "ECONNREFUSED",
      "EPIPE",
      "ETIMEDOUT",
      "EAI_AGAIN",
      "ENOTFOUND",
      "ENETUNREACH",
      "EHOSTUNREACH"
    ]);
    if ("code" in error && typeof error.code === "string") return RETRYABLE_NETWORK_ERROR_CODES.has(error.code);
    return false;
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/platform/node/transport/http-exporter-transport.mjs
  var HttpExporterTransport = class {
    _utils = null;
    _parameters;
    constructor(parameters) {
      this._parameters = parameters;
    }
    async send(data, timeoutMillis) {
      const { agent, request } = await this._loadUtils();
      const headers = await this._parameters.headers();
      return sendWithHttp(request, this._parameters.url, headers, this._parameters.compression, this._parameters.userAgent, agent, data, timeoutMillis);
    }
    shutdown() {
    }
    async _loadUtils() {
      let utils = this._utils;
      if (utils === null) {
        const protocol = new URL(this._parameters.url).protocol;
        const [agent, request] = await Promise.all([this._parameters.agentFactory(protocol), requestFunctionFactory(protocol)]);
        utils = this._utils = {
          agent,
          request
        };
      }
      return utils;
    }
  };
  async function requestFunctionFactory(protocol) {
    const { request } = await (protocol === "http:" ? import("http") : import("https"));
    return request;
  }
  function createHttpExporterTransport(parameters) {
    return new HttpExporterTransport(parameters);
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/retrying-transport.mjs
  init_dist();
  var MAX_ATTEMPTS = 5;
  var INITIAL_BACKOFF = 1e3;
  var MAX_BACKOFF = 5e3;
  var BACKOFF_MULTIPLIER = 1.5;
  var JITTER = 0.2;
  function getJitter() {
    return Math.random() * (2 * JITTER) - JITTER;
  }
  var RetryingTransport = class {
    _transport;
    constructor(transport) {
      this._transport = transport;
    }
    retry(data, timeoutMillis, inMillis) {
      return new Promise((resolve2, reject) => {
        setTimeout(() => {
          this._transport.send(data, timeoutMillis).then(resolve2, reject);
        }, inMillis);
      });
    }
    async send(data, timeoutMillis) {
      let attempts = MAX_ATTEMPTS;
      let nextBackoff = INITIAL_BACKOFF;
      const deadline = Date.now() + timeoutMillis;
      let result = await this._transport.send(data, timeoutMillis);
      while (result.status === "retryable" && attempts > 0) {
        attempts--;
        const backoff = Math.max(Math.min(nextBackoff * (1 + getJitter()), MAX_BACKOFF), 0);
        nextBackoff = nextBackoff * BACKOFF_MULTIPLIER;
        const retryInMillis = result.retryInMillis ?? backoff;
        const remainingTimeoutMillis = deadline - Date.now();
        if (retryInMillis > remainingTimeoutMillis) {
          diag2.info(`Export retry time ${Math.round(retryInMillis)}ms exceeds remaining timeout ${Math.round(remainingTimeoutMillis)}ms, not retrying further.`);
          return result;
        }
        diag2.verbose(`Scheduling export retry in ${Math.round(retryInMillis)}ms`);
        result = await this.retry(data, remainingTimeoutMillis, retryInMillis);
      }
      if (result.status === "success") diag2.verbose(`Export succeeded after ${MAX_ATTEMPTS - attempts} retry attempts.`);
      else if (result.status === "retryable") diag2.info(`Export failed after maximum retry attempts (${MAX_ATTEMPTS}).`);
      else diag2.info(`Export failed with non-retryable error: ${result.error}`);
      return result;
    }
    shutdown() {
      return this._transport.shutdown();
    }
  };
  function createRetryingTransport(options) {
    return new RetryingTransport(options.transport);
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/platform/node/otlp-http-export-delegate.mjs
  function createOtlpHttpExporterMetrics(metricsComponentType, exporterMetricsHelper, url, meterProvider) {
    return new ExporterMetrics({
      componentType: metricsComponentType,
      metricsHelper: exporterMetricsHelper,
      url,
      meterProvider,
      responseAttributesFromError: (error) => {
        if (!error) return { [ATTR_HTTP_RESPONSE_STATUS_CODE2]: 200 };
        if (!(error instanceof OTLPExporterError)) return {};
        return { [ATTR_HTTP_RESPONSE_STATUS_CODE2]: error.code };
      }
    });
  }
  function createOtlpHttpExportDelegate(options, serializer, metricsComponentType, exporterMetricsHelper, meterProvider) {
    return createOtlpExportDelegate({
      transport: createRetryingTransport({ transport: createHttpExporterTransport(options) }),
      serializer,
      promiseHandler: createBoundedQueueExportPromiseHandler(options),
      metrics: createOtlpHttpExporterMetrics(metricsComponentType, exporterMetricsHelper, options.url, meterProvider)
    }, { timeout: options.timeoutMillis });
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/configuration/shared-env-configuration.mjs
  init_dist();
  function parseAndValidateTimeoutFromEnv(timeoutEnvVar) {
    const envTimeout = getNumberFromEnv(timeoutEnvVar);
    if (envTimeout != null) {
      if (Number.isFinite(envTimeout) && envTimeout > 0) return envTimeout;
      diag2.warn(`Configuration: ${timeoutEnvVar} is invalid, expected number greater than 0 (actual: ${envTimeout})`);
    }
  }
  function getTimeoutFromEnv(signalIdentifier) {
    const specificTimeout = parseAndValidateTimeoutFromEnv(`OTEL_EXPORTER_OTLP_${signalIdentifier}_TIMEOUT`);
    const nonSpecificTimeout = parseAndValidateTimeoutFromEnv("OTEL_EXPORTER_OTLP_TIMEOUT");
    return specificTimeout ?? nonSpecificTimeout;
  }
  function parseAndValidateCompressionFromEnv(compressionEnvVar) {
    const compression = getStringFromEnv(compressionEnvVar)?.trim();
    if (compression == null || compression === "none" || compression === "gzip") return compression;
    diag2.warn(`Configuration: ${compressionEnvVar} is invalid, expected 'none' or 'gzip' (actual: '${compression}')`);
  }
  function getCompressionFromEnv(signalIdentifier) {
    const specificCompression = parseAndValidateCompressionFromEnv(`OTEL_EXPORTER_OTLP_${signalIdentifier}_COMPRESSION`);
    const nonSpecificCompression = parseAndValidateCompressionFromEnv("OTEL_EXPORTER_OTLP_COMPRESSION");
    return specificCompression ?? nonSpecificCompression;
  }
  function getSharedConfigurationFromEnvironment(signalIdentifier) {
    return {
      timeoutMillis: getTimeoutFromEnv(signalIdentifier),
      compression: getCompressionFromEnv(signalIdentifier)
    };
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/platform/node/configuration/otlp-node-http-env-configuration.mjs
  init_dist();
  var fs4 = __toESM(__require("fs"), 1);
  var path4 = __toESM(__require("path"), 1);
  function getStaticHeadersFromEnv(signalIdentifier) {
    const signalSpecificRawHeaders = getStringFromEnv(`OTEL_EXPORTER_OTLP_${signalIdentifier}_HEADERS`);
    const nonSignalSpecificRawHeaders = getStringFromEnv("OTEL_EXPORTER_OTLP_HEADERS");
    const signalSpecificHeaders = parseKeyPairsIntoRecord(signalSpecificRawHeaders);
    const nonSignalSpecificHeaders = parseKeyPairsIntoRecord(nonSignalSpecificRawHeaders);
    if (Object.keys(signalSpecificHeaders).length === 0 && Object.keys(nonSignalSpecificHeaders).length === 0) return;
    return Object.assign({}, parseKeyPairsIntoRecord(nonSignalSpecificRawHeaders), parseKeyPairsIntoRecord(signalSpecificRawHeaders));
  }
  function appendRootPathToUrlIfNeeded(url) {
    try {
      return new URL(url).toString();
    } catch {
      diag2.warn(`Configuration: Could not parse environment-provided export URL: '${url}', falling back to undefined`);
      return;
    }
  }
  function appendResourcePathToUrl(url, path7) {
    try {
      new URL(url);
    } catch {
      diag2.warn(`Configuration: Could not parse environment-provided export URL: '${url}', falling back to undefined`);
      return;
    }
    if (!url.endsWith("/")) url = url + "/";
    url += path7;
    try {
      new URL(url);
    } catch {
      diag2.warn(`Configuration: Provided URL appended with '${path7}' is not a valid URL, using 'undefined' instead of '${url}'`);
      return;
    }
    return url;
  }
  function getNonSpecificUrlFromEnv(signalResourcePath) {
    const envUrl = getStringFromEnv("OTEL_EXPORTER_OTLP_ENDPOINT");
    if (envUrl === void 0) return;
    return appendResourcePathToUrl(envUrl, signalResourcePath);
  }
  function getSpecificUrlFromEnv(signalIdentifier) {
    const envUrl = getStringFromEnv(`OTEL_EXPORTER_OTLP_${signalIdentifier}_ENDPOINT`);
    if (envUrl === void 0) return;
    return appendRootPathToUrlIfNeeded(envUrl);
  }
  function readFileFromEnv(signalSpecificEnvVar, nonSignalSpecificEnvVar, warningMessage) {
    const signalSpecificPath = getStringFromEnv(signalSpecificEnvVar);
    const nonSignalSpecificPath = getStringFromEnv(nonSignalSpecificEnvVar);
    const filePath = signalSpecificPath ?? nonSignalSpecificPath;
    if (filePath != null) try {
      return fs4.readFileSync(path4.resolve(process.cwd(), filePath));
    } catch {
      diag2.warn(warningMessage);
      return;
    }
    else return;
  }
  function getClientCertificateFromEnv(signalIdentifier) {
    return readFileFromEnv(`OTEL_EXPORTER_OTLP_${signalIdentifier}_CLIENT_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CLIENT_CERTIFICATE", "Failed to read client certificate chain file");
  }
  function getClientKeyFromEnv(signalIdentifier) {
    return readFileFromEnv(`OTEL_EXPORTER_OTLP_${signalIdentifier}_CLIENT_KEY`, "OTEL_EXPORTER_OTLP_CLIENT_KEY", "Failed to read client certificate private key file");
  }
  function getRootCertificateFromEnv(signalIdentifier) {
    return readFileFromEnv(`OTEL_EXPORTER_OTLP_${signalIdentifier}_CERTIFICATE`, "OTEL_EXPORTER_OTLP_CERTIFICATE", "Failed to read root certificate file");
  }
  function getNodeHttpConfigurationFromEnvironment(signalIdentifier, signalResourcePath) {
    return {
      ...getSharedConfigurationFromEnvironment(signalIdentifier),
      url: getSpecificUrlFromEnv(signalIdentifier) ?? getNonSpecificUrlFromEnv(signalResourcePath),
      headers: wrapStaticHeadersInFunction(getStaticHeadersFromEnv(signalIdentifier)),
      agentFactory: httpAgentFactoryFromOptions({
        keepAlive: true,
        ca: getRootCertificateFromEnv(signalIdentifier),
        cert: getClientCertificateFromEnv(signalIdentifier),
        key: getClientKeyFromEnv(signalIdentifier)
      })
    };
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/configuration/convert-legacy-http-options.mjs
  function convertLegacyHeaders(config) {
    if (typeof config.headers === "function") return config.headers;
    return wrapStaticHeadersInFunction(config.headers);
  }

  // ../../../.yarn/__virtual__/@opentelemetry-otlp-exporter-base-virtual-ca0a63f6a6/0/cache/@opentelemetry-otlp-exporter-base-npm-0.302.0-5cfdd6257d-3457d993cc.zip/node_modules/@opentelemetry/otlp-exporter-base/dist/platform/node/configuration/convert-legacy-node-http-options.mjs
  init_dist();
  function convertLegacyAgentOptions(config) {
    if (typeof config.httpAgentOptions === "function") return config.httpAgentOptions;
    let legacy = config.httpAgentOptions;
    if (config.keepAlive != null) legacy = {
      keepAlive: config.keepAlive,
      ...legacy
    };
    if (legacy != null) return httpAgentFactoryFromOptions(legacy);
    else return;
  }
  function convertLegacyHttpOptions(config, signalIdentifier, signalResourcePath, requiredHeaders) {
    if (config.metadata) diag2.warn("Metadata cannot be set when using http");
    return mergeOtlpNodeHttpConfigurationWithDefaults({
      url: config.url,
      headers: convertLegacyHeaders(config),
      concurrencyLimit: config.concurrencyLimit,
      timeoutMillis: config.timeoutMillis,
      compression: config.compression,
      agentFactory: convertLegacyAgentOptions(config),
      userAgent: config.userAgent
    }, getNodeHttpConfigurationFromEnvironment(signalIdentifier, signalResourcePath), getNodeHttpConfigurationDefaults(requiredHeaders, signalResourcePath));
  }

  // ../../../.yarn/__virtual__/@opentelemetry-exporter-trace-otlp-http-virtual-a190924bb7/0/cache/@opentelemetry-exporter-trace-otlp-http-npm-0.302.0-98ee97c96a-ca8782d215.zip/node_modules/@opentelemetry/exporter-trace-otlp-http/dist/platform/node/OTLPTraceExporter.mjs
  var OTLPTraceExporter = class extends OTLPExporterBase {
    constructor(config = {}) {
      super(createOtlpHttpExportDelegate(convertLegacyHttpOptions(config, "TRACES", "v1/traces", { "Content-Type": "application/json" }), JsonTraceSerializer, OTEL_COMPONENT_TYPE_VALUE_OTLP_HTTP_JSON_SPAN_EXPORTER, TraceExporterMetricsHelper, config.selfObsMeterProvider));
    }
  };

  // ../shared/src/tracing/provider.ts
  var isExportEnabled = (env = process.env) => env.OTEL_SDK_DISABLED?.trim().toLowerCase() !== "true" && Boolean(
    env.OTEL_EXPORTER_OTLP_ENDPOINT || env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT
  );
  var FLUSH_TIMEOUT_MS = 2e3;
  var TraceProvider = class _TraceProvider {
    static haveRegisterdExitHandler = false;
    // Each package will have it's own provider, so that we can have different
    // resource associated with it. The command itself may produice telemetry,
    // and even if it doesnt the span represents work done by the command, not
    // by yarn.build. So we setup a map of providers, to ensure we can shutdown
    // and flush the traces on exit.
    static providers = /* @__PURE__ */ new Map();
    // Shut down every provider, exporting any spans not yet sent. Export
    // errors are ignored, and the wait is capped so an unreachable collector
    // cannot hold the exit.
    static async flush(timeoutMs = FLUSH_TIMEOUT_MS) {
      await Promise.race([
        Promise.all(
          Array.from(_TraceProvider.providers.values()).map(
            (provider) => provider.shutdown().catch(() => void 0)
          )
        ),
        new Promise((resolve2) => setTimeout(resolve2, timeoutMs).unref())
      ]);
    }
    static get(name, version) {
      if (!this.haveRegisterdExitHandler) {
        _TraceProvider.registerExitHandler();
      }
      return this.getTraceProvider(name, version).getTracer(name, version);
    }
    static registerExitHandler() {
      if (_TraceProvider.haveRegisterdExitHandler) {
        return;
      }
      async function exitHandler(evtOrExitCodeOrError) {
        if (evtOrExitCodeOrError instanceof Error) {
          console.error(evtOrExitCodeOrError);
        }
        try {
          await _TraceProvider.flush();
        } finally {
          process.exit(isNaN(+evtOrExitCodeOrError) ? 1 : +evtOrExitCodeOrError);
        }
      }
      ["beforeExit", "uncaughtException"].forEach(
        (evt) => process.on(evt, exitHandler)
      );
      _TraceProvider.haveRegisterdExitHandler = true;
    }
    static getTraceProvider(name, version) {
      const serviceName2 = `${name}${version ? `@${version}` : ""}`;
      let provider = _TraceProvider.providers.get(serviceName2);
      if (provider) {
        return provider;
      }
      const resourceOpts = {
        [ATTR_SERVICE_NAME]: name
      };
      if (version) {
        resourceOpts[ATTR_SERVICE_VERSION] = version;
      }
      provider = new TracerProvider({
        resource: resourceFromAttributes(resourceOpts),
        spanProcessors: isExportEnabled() ? [new BatchSpanProcessor({ exporter: new OTLPTraceExporter() })] : []
      });
      _TraceProvider.providers.set(serviceName2, provider);
      return provider;
    }
  };

  // ../shared/src/tracing/tracer.ts
  init_dist();
  var Tracer2 = class _Tracer {
    static instances = /* @__PURE__ */ new Map();
    name;
    version;
    _tracer;
    constructor(name, version) {
      this.name = name;
      this.version = version;
      this._tracer = TraceProvider.get(name, version);
    }
    static getInstance(name, version) {
      const key = `${name}${version ? `@${version}` : ""}`;
      let instance = _Tracer.instances.get(key);
      if (!instance) {
        instance = new _Tracer(name, version);
        _Tracer.instances.set(key, instance);
      }
      return instance;
    }
    recordException(span, err) {
      if (typeof err === "string" || err instanceof Error) {
        span.recordException(err);
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: err instanceof Error ? err.message : err
        });
      }
    }
    // Start a span, pass in a context to create nested spans
    //
    //   await this.tracer.startSpan(
    //    { name: "span name", ctx },
    //     async ({ span, ctx }) => {
    //       // do stuff
    //  })
    //
    async startSpan(opts, fn2) {
      let ctx;
      if (typeof opts.ctx === "undefined") {
        ctx = context.active();
      } else {
        ctx = opts.ctx;
      }
      if (opts.propagateFromEnv || opts?.spanOptions?.kind === 4) {
        const tp = process.env["TRACEPARENT"];
        if (typeof tp === "string") {
          const parent = parseTraceParent(tp ?? "");
          if (parent) {
            ctx = trace.setSpanContext(context.active(), parent);
          }
        }
      }
      const span = this._tracer.startSpan(opts.name, opts.spanOptions, ctx);
      const newCtx = trace.setSpan(ctx, span);
      try {
        return await fn2({ span, ctx: newCtx });
      } catch (err) {
        if (typeof err === "string" || err instanceof Error) {
          this.recordException(span, err);
        }
        if (!opts.supressExceptions) {
          throw err;
        }
        return void 0;
      } finally {
        span.end();
      }
    }
    // Wrap an inline chunk of code in a span.
    // Useful when you want to instrument something like a closure
    // that is too cumbersome to extract.
    //
    //     await tracer.wrap(
    //       "copy to tmp dir",
    //       ctx,
    //       async (cwd: PortablePath) =>
    //         xfs.copyPromise(tmpDir, cwd, {
    //           baseFs,
    //         }),
    //       sourceConfiguration.projectCwd
    //     );
    async wrap(opts, cb, ...args) {
      let ctx;
      if (typeof opts.ctx === "undefined") {
        ctx = context.active();
      } else {
        ctx = opts.ctx;
      }
      const c = async () => await this.startSpan(
        { name: opts.name, ctx },
        async () => await cb(...args)
      );
      return await c();
    }
  };

  // ../shared/src/supervisor/graph.ts
  var Graph = class _Graph {
    tracer = Tracer2.getInstance("yarn.build", PLUGIN_VERSION);
    nodes = {};
    size = 0;
    runSize = 0;
    ran = /* @__PURE__ */ new Set();
    dryRunCallback = () => {
      return;
    };
    // Create a new node with the ID, or retrieve the existing one
    addNode(id) {
      if (this.nodes[id]) {
        return this.nodes[id];
      }
      const newNode = new Node2(id);
      this.nodes[id] = newNode;
      this.size = Object.keys(this.nodes).length;
      this.checkCyclical(newNode);
      return newNode;
    }
    addRunCallback(node, callback) {
      let n = node;
      if (!this.nodes[node.id]) {
        n = this.addNode(node.id);
      }
      if (!n.runCallback) {
        n.addRunCallback(callback);
        this.runSize++;
      }
    }
    getNode(id) {
      if (this.nodes[id]) {
        return this.nodes[id];
      }
    }
    resetRuns() {
      this.ran = /* @__PURE__ */ new Set();
    }
    checkCyclical(node) {
      const resolved = /* @__PURE__ */ new Set();
      const unresolved = /* @__PURE__ */ new Set();
      this.resolveNode(node, resolved, unresolved);
    }
    resolveNode(node, resolved, unresolved) {
      unresolved.add(node.id);
      Object.keys(node.dependencies).forEach((k) => {
        const dep = node.dependencies[k];
        if (!resolved.has(dep.id)) {
          if (unresolved.has(dep.id)) {
            throw new CyclicDependencyError(node.id, dep.id);
          }
          this.resolveNode(dep, resolved, unresolved);
        }
      });
      resolved.add(node.id);
      unresolved.delete(node.id);
    }
    async run(ctx, nodes, dryRun = false) {
      return await this.tracer.startSpan(
        { name: "run commands", ctx },
        async ({ ctx: ctx2 }) => {
          const resolved = /* @__PURE__ */ new Set();
          const progress = /* @__PURE__ */ new Set();
          const runLog = {};
          for (const n of nodes) {
            this.resolveQueue(n, resolved, runLog);
          }
          const queue = new Set(
            [...resolved].sort(
              (a2, b) => a2.node.id < b.node.id ? -1 : a2.node.id > b.node.id ? 1 : 0
            )
          );
          if (dryRun) {
            await this.dryRunLoop(queue, runLog, progress, 0);
            return runLog;
          }
          await new Promise((resolve2) => {
            this.workLoop(ctx2, queue, runLog, progress, resolve2);
          });
          return runLog;
        }
      );
    }
    async dryRunLoop(queue, runLog, progress, iteration = 0) {
      progress.forEach((n, i) => {
        this.dryRunCallback(n, iteration - 1);
        runLog[n.id] = { success: true, done: true };
        progress.delete(i);
      });
      if (queue.size !== 0) {
        queue.forEach((q2) => {
          if (q2.canStart(runLog)) {
            if (q2?.node?.runCallback) {
              progress.add(q2.node);
              queue.delete(q2);
            }
          }
        });
      }
      if (progress.size !== 0) {
        return await this.dryRunLoop(queue, runLog, progress, iteration + 1);
      }
      return;
    }
    workLoop(ctx, queue, runLog, progress, resolve2) {
      if (queue.size !== 0) {
        queue.forEach((q2) => {
          if (q2?.node?.cancelled) {
            runLog[q2.node.id] = { success: false, done: true };
            Node2.cancelDependentJobs(q2.node)();
            queue.delete(q2);
            return;
          }
          if (q2.canStart(runLog)) {
            if (q2?.node?.runCallback) {
              q2?.node?.runCallback(ctx, runLog);
              progress.add(q2.node);
            } else {
              runLog[q2.node.id] = { success: true, done: true };
            }
            queue.delete(q2);
          }
        });
      }
      progress.forEach((n, i) => {
        if (runLog[n.id].done) {
          progress.delete(i);
        }
      });
      if (Object.keys(runLog).map((id) => runLog[id]?.done ?? true).every((v3) => v3 === true)) {
        resolve2();
        return;
      }
      setTimeout(() => this.workLoop(ctx, queue, runLog, progress, resolve2), 30);
    }
    resolveQueue(node, queue, runLog) {
      const parentDependencies = [];
      Object.keys(node.dependencies).forEach((k) => {
        const dep = node.dependencies[k];
        parentDependencies.push(dep.id);
        if (!runLog[dep.id] && dep.runCallback) {
          runLog[dep.id] = { ..._Graph.RunLogInit };
          const childDependencies = this.resolveQueue(dep, queue, runLog);
          const queueItem = {
             dep,
            canStart: _Graph.QueueItemCanStart(childDependencies)
          };
          queue.add(queueItem);
        }
      });
      if (!runLog[node.id] && node.runCallback) {
        runLog[node.id] = { ..._Graph.RunLogInit };
        const queueItem = {
          node,
          canStart: _Graph.QueueItemCanStart(parentDependencies)
        };
        queue.add(queueItem);
      }
      return parentDependencies;
    }
    static RunLogInit = { success: false, done: false };
    static QueueItemCanStart = (dependencies) => (runLog) => {
      return dependencies.map((id) => {
        if (runLog[id]?.success === false && runLog[id]?.done) {
          return false;
        }
        return runLog[id]?.done ?? true;
      }).every((v3) => v3 === true);
    };
  };
  var Node2 = class _Node {
    id;
    dependencies;
    dependents;
    cancelled = false;
    skip = false;
    runCallback;
    constructor(id) {
      this.id = id;
      this.dependencies = {};
      this.dependents = {};
    }
    addDependency(node) {
      if (!this.dependencies[node.id]) {
        this.dependencies[node.id] = node;
        node.dependents[this.id] = this;
      }
      return this;
    }
    addRunCallback(callback) {
      if (this.runCallback) {
        return this;
      }
      this.runCallback = (ctx, runLog) => {
        if (this.cancelled) {
          runLog[this.id] = { done: true, success: false };
          return;
        }
        const finish = (success, error) => {
          if (!success) {
            _Node.cancelDependentJobs(this)();
          }
          runLog[this.id] = error === void 0 ? { done: true, success } : { done: true, success, error };
        };
        return callback(ctx, _Node.cancelDependentJobs(this)).then(
          (success) => finish(success),
          (error) => finish(false, error)
        );
      };
      return this;
    }
    static cancelDependentJobs(node) {
      return () => {
        if (typeof node.dependents === `undefined`) {
          return;
        }
        Object.keys(node.dependents).forEach((k) => {
          const v3 = node.dependents[k];
          v3.cancelled = true;
        });
      };
    }
  };
  var CyclicDependencyError = class extends Error {
    code;
    node;
    dep;
    constructor(_node, _dep) {
      super("");
      this.name = "CyclicDependencyError";
      this.code = "YN0003";
      this.node = _node;
      this.dep = _dep;
    }
  };

  // ../../../.yarn/cache/ansi-styles-npm-7.0.0-c6e839b5cd-406cf8984c.zip/node_modules/ansi-styles/index.js
  var ANSI_BACKGROUND_OFFSET = 10;
  var ANSI_UNDERLINE_OFFSET = 20;
  var wrapAnsi16 = (offset = 0) => (code) => `\x1B[${code + offset}m`;
  var wrapAnsi256 = (offset = 0) => (code) => `\x1B[${38 + offset};5;${code}m`;
  var wrapAnsi16m = (offset = 0) => (red, green, blue) => `\x1B[${38 + offset};2;${red};${green};${blue}m`;
  var wrapUnderlineAnsi = (code) => `\x1B[58;5;${code < 90 ? code - 30 : code - 90 + 8}m`;
  var blackBright = [90, 39];
  var bgBlackBright = [100, 49];
  var styles = {
    modifier: {
      reset: [0, 0],
      // 21 isn't widely supported and 22 does the same thing
      bold: [1, 22],
      dim: [2, 22],
      italic: [3, 23],
      underline: [4, 24],
      // Extended underline styles (`SGR 4:x` sub-parameters). Not in upstream `ansi-styles`.
      underlineDouble: ["4:2", 24],
      underlineCurly: ["4:3", 24],
      underlineDotted: ["4:4", 24],
      underlineDashed: ["4:5", 24],
      overline: [53, 55],
      inverse: [7, 27],
      hidden: [8, 28],
      strikethrough: [9, 29]
    },
    color: {
      black: [30, 39],
      red: [31, 39],
      green: [32, 39],
      yellow: [33, 39],
      blue: [34, 39],
      magenta: [35, 39],
      cyan: [36, 39],
      white: [37, 39],
      // Bright color
      blackBright,
      gray: blackBright,
      grey: blackBright,
      redBright: [91, 39],
      greenBright: [92, 39],
      yellowBright: [93, 39],
      blueBright: [94, 39],
      magentaBright: [95, 39],
      cyanBright: [96, 39],
      whiteBright: [97, 39]
    },
    bgColor: {
      bgBlack: [40, 49],
      bgRed: [41, 49],
      bgGreen: [42, 49],
      bgYellow: [43, 49],
      bgBlue: [44, 49],
      bgMagenta: [45, 49],
      bgCyan: [46, 49],
      bgWhite: [47, 49],
      // Bright color
      bgBlackBright,
      bgGray: bgBlackBright,
      bgGrey: bgBlackBright,
      bgRedBright: [101, 49],
      bgGreenBright: [102, 49],
      bgYellowBright: [103, 49],
      bgBlueBright: [104, 49],
      bgMagentaBright: [105, 49],
      bgCyanBright: [106, 49],
      bgWhiteBright: [107, 49]
    },
    // Underline color (`SGR 58`/`59`). Not in upstream `ansi-styles`.
    underlineColor: {
      underlineBlack: ["58;5;0", 59],
      underlineRed: ["58;5;1", 59],
      underlineGreen: ["58;5;2", 59],
      underlineYellow: ["58;5;3", 59],
      underlineBlue: ["58;5;4", 59],
      underlineMagenta: ["58;5;5", 59],
      underlineCyan: ["58;5;6", 59],
      underlineWhite: ["58;5;7", 59],
      // Bright color
      underlineBlackBright: ["58;5;8", 59],
      underlineGray: ["58;5;8", 59],
      // Alias of `underlineBlackBright`
      underlineGrey: ["58;5;8", 59],
      // Alias of `underlineBlackBright`
      underlineRedBright: ["58;5;9", 59],
      underlineGreenBright: ["58;5;10", 59],
      underlineYellowBright: ["58;5;11", 59],
      underlineBlueBright: ["58;5;12", 59],
      underlineMagentaBright: ["58;5;13", 59],
      underlineCyanBright: ["58;5;14", 59],
      underlineWhiteBright: ["58;5;15", 59]
    }
  };
  var modifierNames = Object.keys(styles.modifier);
  var foregroundColorNames = Object.keys(styles.color);
  var backgroundColorNames = Object.keys(styles.bgColor);
  var underlineColorNames = Object.keys(styles.underlineColor);
  var colorNames = [...foregroundColorNames, ...backgroundColorNames];
  function assembleStyles() {
    const codes = /* @__PURE__ */ new Map();
    for (const [groupName, group] of Object.entries(styles)) {
      for (const [styleName, style] of Object.entries(group)) {
        styles[styleName] = {
          open: `\x1B[${style[0]}m`,
          close: `\x1B[${style[1]}m`
        };
        group[styleName] = styles[styleName];
        codes.set(Number(String(style[0]).split(new RegExp("[:;]", "v"), 1)[0]), style[1]);
      }
      Object.defineProperty(styles, groupName, {
        value: group,
        enumerable: false
      });
    }
    Object.defineProperty(styles, "codes", {
      value: codes,
      enumerable: false
    });
    styles.color.close = "\x1B[39m";
    styles.bgColor.close = "\x1B[49m";
    styles.underlineColor.close = "\x1B[59m";
    styles.color.ansi = wrapAnsi16();
    styles.color.ansi256 = wrapAnsi256();
    styles.color.ansi16m = wrapAnsi16m();
    styles.bgColor.ansi = wrapAnsi16(ANSI_BACKGROUND_OFFSET);
    styles.bgColor.ansi256 = wrapAnsi256(ANSI_BACKGROUND_OFFSET);
    styles.bgColor.ansi16m = wrapAnsi16m(ANSI_BACKGROUND_OFFSET);
    styles.underlineColor.ansi = wrapUnderlineAnsi;
    styles.underlineColor.ansi256 = wrapAnsi256(ANSI_UNDERLINE_OFFSET);
    styles.underlineColor.ansi16m = wrapAnsi16m(ANSI_UNDERLINE_OFFSET);
    Object.defineProperties(styles, {
      rgbToAnsi256: {
        value(red, green, blue) {
          if (red === green && green === blue) {
            if (red < 8) {
              return 16;
            }
            if (red > 248) {
              return 231;
            }
            return Math.round((red - 8) / 247 * 24) + 232;
          }
          return 16 + 36 * Math.round(red / 255 * 5) + 6 * Math.round(green / 255 * 5) + Math.round(blue / 255 * 5);
        },
        enumerable: false
      },
      hexToRgb: {
        value(hex) {
          const matches = new RegExp("[\\da-f]{6}|[\\da-f]{3}", "iv").exec(hex.toString(16));
          if (!matches) {
            return [0, 0, 0];
          }
          let [colorString] = matches;
          if (colorString.length === 3) {
            colorString = [...colorString].map((character) => character + character).join("");
          }
          const integer = Number.parseInt(colorString, 16);
          return [
            /* eslint-disable no-bitwise -- We need the speed */
            integer >> 16 & 255,
            integer >> 8 & 255,
            integer & 255
            /* eslint-enable no-bitwise */
          ];
        },
        enumerable: false
      },
      hexToAnsi256: {
        value: (hex) => styles.rgbToAnsi256(...styles.hexToRgb(hex)),
        enumerable: false
      },
      ansi256ToAnsi: {
        value(code) {
          if (code < 8) {
            return 30 + code;
          }
          if (code < 16) {
            return 90 + (code - 8);
          }
          let red;
          let green;
          let blue;
          if (code >= 232) {
            red = ((code - 232) * 10 + 8) / 255;
            green = red;
            blue = red;
          } else {
            code -= 16;
            const remainder = code % 36;
            red = Math.floor(code / 36) / 5;
            green = Math.floor(remainder / 6) / 5;
            blue = remainder % 6 / 5;
          }
          const value = Math.max(red, green, blue) * 2;
          if (value === 0) {
            return 30;
          }
          let result = 30 + (Math.round(blue) << 2 | Math.round(green) << 1 | Math.round(red));
          if (value === 2) {
            result += 60;
          }
          return result;
        },
        enumerable: false
      },
      rgbToAnsi: {
        value: (red, green, blue) => styles.ansi256ToAnsi(styles.rgbToAnsi256(red, green, blue)),
        enumerable: false
      },
      hexToAnsi: {
        value: (hex) => styles.ansi256ToAnsi(styles.hexToAnsi256(hex)),
        enumerable: false
      }
    });
    return styles;
  }
  var ansiStyles = assembleStyles();
  var ansi_styles_default = ansiStyles;

  // ../../../.yarn/cache/get-east-asian-width-npm-1.5.0-b9efadad1a-bff8bbc8d8.zip/node_modules/get-east-asian-width/lookup-data.js
  var ambiguousRanges = [161, 161, 164, 164, 167, 168, 170, 170, 173, 174, 176, 180, 182, 186, 188, 191, 198, 198, 208, 208, 215, 216, 222, 225, 230, 230, 232, 234, 236, 237, 240, 240, 242, 243, 247, 250, 252, 252, 254, 254, 257, 257, 273, 273, 275, 275, 283, 283, 294, 295, 299, 299, 305, 307, 312, 312, 319, 322, 324, 324, 328, 331, 333, 333, 338, 339, 358, 359, 363, 363, 462, 462, 464, 464, 466, 466, 468, 468, 470, 470, 472, 472, 474, 474, 476, 476, 593, 593, 609, 609, 708, 708, 711, 711, 713, 715, 717, 717, 720, 720, 728, 731, 733, 733, 735, 735, 768, 879, 913, 929, 931, 937, 945, 961, 963, 969, 1025, 1025, 1040, 1103, 1105, 1105, 8208, 8208, 8211, 8214, 8216, 8217, 8220, 8221, 8224, 8226, 8228, 8231, 8240, 8240, 8242, 8243, 8245, 8245, 8251, 8251, 8254, 8254, 8308, 8308, 8319, 8319, 8321, 8324, 8364, 8364, 8451, 8451, 8453, 8453, 8457, 8457, 8467, 8467, 8470, 8470, 8481, 8482, 8486, 8486, 8491, 8491, 8531, 8532, 8539, 8542, 8544, 8555, 8560, 8569, 8585, 8585, 8592, 8601, 8632, 8633, 8658, 8658, 8660, 8660, 8679, 8679, 8704, 8704, 8706, 8707, 8711, 8712, 8715, 8715, 8719, 8719, 8721, 8721, 8725, 8725, 8730, 8730, 8733, 8736, 8739, 8739, 8741, 8741, 8743, 8748, 8750, 8750, 8756, 8759, 8764, 8765, 8776, 8776, 8780, 8780, 8786, 8786, 8800, 8801, 8804, 8807, 8810, 8811, 8814, 8815, 8834, 8835, 8838, 8839, 8853, 8853, 8857, 8857, 8869, 8869, 8895, 8895, 8978, 8978, 9312, 9449, 9451, 9547, 9552, 9587, 9600, 9615, 9618, 9621, 9632, 9633, 9635, 9641, 9650, 9651, 9654, 9655, 9660, 9661, 9664, 9665, 9670, 9672, 9675, 9675, 9678, 9681, 9698, 9701, 9711, 9711, 9733, 9734, 9737, 9737, 9742, 9743, 9756, 9756, 9758, 9758, 9792, 9792, 9794, 9794, 9824, 9825, 9827, 9829, 9831, 9834, 9836, 9837, 9839, 9839, 9886, 9887, 9919, 9919, 9926, 9933, 9935, 9939, 9941, 9953, 9955, 9955, 9960, 9961, 9963, 9969, 9972, 9972, 9974, 9977, 9979, 9980, 9982, 9983, 10045, 10045, 10102, 10111, 11094, 11097, 12872, 12879, 57344, 63743, 65024, 65039, 65533, 65533, 127232, 127242, 127248, 127277, 127280, 127337, 127344, 127373, 127375, 127376, 127387, 127404, 917760, 917999, 983040, 1048573, 1048576, 1114109];
  var fullwidthRanges = [12288, 12288, 65281, 65376, 65504, 65510];
  var halfwidthRanges = [8361, 8361, 65377, 65470, 65474, 65479, 65482, 65487, 65490, 65495, 65498, 65500, 65512, 65518];
  var narrowRanges = [32, 126, 162, 163, 165, 166, 172, 172, 175, 175, 10214, 10221, 10629, 10630];
  var wideRanges = [4352, 4447, 8986, 8987, 9001, 9002, 9193, 9196, 9200, 9200, 9203, 9203, 9725, 9726, 9748, 9749, 9776, 9783, 9800, 9811, 9855, 9855, 9866, 9871, 9875, 9875, 9889, 9889, 9898, 9899, 9917, 9918, 9924, 9925, 9934, 9934, 9940, 9940, 9962, 9962, 9970, 9971, 9973, 9973, 9978, 9978, 9981, 9981, 9989, 9989, 9994, 9995, 10024, 10024, 10060, 10060, 10062, 10062, 10067, 10069, 10071, 10071, 10133, 10135, 10160, 10160, 10175, 10175, 11035, 11036, 11088, 11088, 11093, 11093, 11904, 11929, 11931, 12019, 12032, 12245, 12272, 12287, 12289, 12350, 12353, 12438, 12441, 12543, 12549, 12591, 12593, 12686, 12688, 12773, 12783, 12830, 12832, 12871, 12880, 42124, 42128, 42182, 43360, 43388, 44032, 55203, 63744, 64255, 65040, 65049, 65072, 65106, 65108, 65126, 65128, 65131, 94176, 94180, 94192, 94198, 94208, 101589, 101631, 101662, 101760, 101874, 110576, 110579, 110581, 110587, 110589, 110590, 110592, 110882, 110898, 110898, 110928, 110930, 110933, 110933, 110948, 110951, 110960, 111355, 119552, 119638, 119648, 119670, 126980, 126980, 127183, 127183, 127374, 127374, 127377, 127386, 127488, 127490, 127504, 127547, 127552, 127560, 127568, 127569, 127584, 127589, 127744, 127776, 127789, 127797, 127799, 127868, 127870, 127891, 127904, 127946, 127951, 127955, 127968, 127984, 127988, 127988, 127992, 128062, 128064, 128064, 128066, 128252, 128255, 128317, 128331, 128334, 128336, 128359, 128378, 128378, 128405, 128406, 128420, 128420, 128507, 128591, 128640, 128709, 128716, 128716, 128720, 128722, 128725, 128728, 128732, 128735, 128747, 128748, 128756, 128764, 128992, 129003, 129008, 129008, 129292, 129338, 129340, 129349, 129351, 129535, 129648, 129660, 129664, 129674, 129678, 129734, 129736, 129736, 129741, 129756, 129759, 129770, 129775, 129784, 131072, 196605, 196608, 262141];

  // ../../../.yarn/cache/get-east-asian-width-npm-1.5.0-b9efadad1a-bff8bbc8d8.zip/node_modules/get-east-asian-width/utilities.js
  var isInRange = (ranges, codePoint) => {
    let low = 0;
    let high = Math.floor(ranges.length / 2) - 1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      const i = mid * 2;
      if (codePoint < ranges[i]) {
        high = mid - 1;
      } else if (codePoint > ranges[i + 1]) {
        low = mid + 1;
      } else {
        return true;
      }
    }
    return false;
  };

  // ../../../.yarn/cache/get-east-asian-width-npm-1.5.0-b9efadad1a-bff8bbc8d8.zip/node_modules/get-east-asian-width/lookup.js
  var minimumAmbiguousCodePoint = ambiguousRanges[0];
  var maximumAmbiguousCodePoint = ambiguousRanges.at(-1);
  var minimumFullWidthCodePoint = fullwidthRanges[0];
  var maximumFullWidthCodePoint = fullwidthRanges.at(-1);
  var minimumHalfWidthCodePoint = halfwidthRanges[0];
  var maximumHalfWidthCodePoint = halfwidthRanges.at(-1);
  var minimumNarrowCodePoint = narrowRanges[0];
  var maximumNarrowCodePoint = narrowRanges.at(-1);
  var minimumWideCodePoint = wideRanges[0];
  var maximumWideCodePoint = wideRanges.at(-1);
  var commonCjkCodePoint = 19968;
  var [wideFastPathStart, wideFastPathEnd] = findWideFastPathRange(wideRanges);
  function findWideFastPathRange(ranges) {
    let fastPathStart = ranges[0];
    let fastPathEnd = ranges[1];
    for (let index = 0; index < ranges.length; index += 2) {
      const start = ranges[index];
      const end = ranges[index + 1];
      if (commonCjkCodePoint >= start && commonCjkCodePoint <= end) {
        return [start, end];
      }
      if (end - start > fastPathEnd - fastPathStart) {
        fastPathStart = start;
        fastPathEnd = end;
      }
    }
    return [fastPathStart, fastPathEnd];
  }
  var isAmbiguous = (codePoint) => {
    if (codePoint < minimumAmbiguousCodePoint || codePoint > maximumAmbiguousCodePoint) {
      return false;
    }
    return isInRange(ambiguousRanges, codePoint);
  };
  var isFullWidth = (codePoint) => {
    if (codePoint < minimumFullWidthCodePoint || codePoint > maximumFullWidthCodePoint) {
      return false;
    }
    return isInRange(fullwidthRanges, codePoint);
  };
  var isWide = (codePoint) => {
    if (codePoint >= wideFastPathStart && codePoint <= wideFastPathEnd) {
      return true;
    }
    if (codePoint < minimumWideCodePoint || codePoint > maximumWideCodePoint) {
      return false;
    }
    return isInRange(wideRanges, codePoint);
  };

  // ../../../.yarn/cache/get-east-asian-width-npm-1.5.0-b9efadad1a-bff8bbc8d8.zip/node_modules/get-east-asian-width/index.js
  function validate(codePoint) {
    if (!Number.isSafeInteger(codePoint)) {
      throw new TypeError(`Expected a code point, got \`${typeof codePoint}\`.`);
    }
  }
  function eastAsianWidth(codePoint, { ambiguousAsWide = false } = {}) {
    validate(codePoint);
    if (isFullWidth(codePoint) || isWide(codePoint) || ambiguousAsWide && isAmbiguous(codePoint)) {
      return 2;
    }
    return 1;
  }

  // ../../../.yarn/cache/string-width-npm-8.3.0-cffbb53b62-bc354b2777.zip/node_modules/string-width/index.js
  var segmenter = new Intl.Segmenter();
  var visibleCharacterRegex = new RegExp("[^\\p{Default_Ignorable_Code_Point}\\p{Control}\\p{Format}\\p{Nonspacing_Mark}\\p{Enclosing_Mark}\\p{Surrogate}]", "v");
  var spacingMarkRegex = new RegExp("\\p{Spacing_Mark}", "v");
  var rgiEmojiRegex = new RegExp("^\\p{RGI_Emoji}$", "v");
  var unqualifiedKeycapRegex = /^[\d#*]\u20E3$/;
  var extendedPictographicRegex = new RegExp("\\p{Extended_Pictographic}", "gu");
  function isDoubleWidthNonRgiEmojiSequence(segment) {
    if (segment.length > 50) {
      return false;
    }
    if (unqualifiedKeycapRegex.test(segment)) {
      return true;
    }
    if (segment.includes("\u200D")) {
      const pictographics = segment.match(extendedPictographicRegex);
      return pictographics !== null && pictographics.length >= 2;
    }
    return false;
  }
  function baseVisible(segment) {
    const index = segment.search(visibleCharacterRegex);
    return index === -1 ? void 0 : segment.slice(index);
  }
  function isHangulLeadingJamo(codePoint) {
    return codePoint >= 4352 && codePoint <= 4447 || codePoint >= 43360 && codePoint <= 43388;
  }
  function isHangulVowelJamo(codePoint) {
    return codePoint >= 4448 && codePoint <= 4519 || codePoint >= 55216 && codePoint <= 55238;
  }
  function isHangulTrailingJamo(codePoint) {
    return codePoint >= 4520 && codePoint <= 4607 || codePoint >= 55243 && codePoint <= 55291;
  }
  function isHangulJamo(codePoint) {
    return isHangulLeadingJamo(codePoint) || isHangulVowelJamo(codePoint) || isHangulTrailingJamo(codePoint);
  }
  function hangulClusterWidth(visibleSegment, eastAsianWidthOptions) {
    const codePoints = [];
    for (const character of visibleSegment) {
      if (!visibleCharacterRegex.test(character)) {
        continue;
      }
      codePoints.push(character.codePointAt(0));
    }
    if (codePoints.length === 0) {
      return void 0;
    }
    let width = 0;
    for (let index = 0; index < codePoints.length; index++) {
      const codePoint = codePoints[index];
      if (!isHangulJamo(codePoint)) {
        if (width === 0) {
          return void 0;
        }
        for (let remaining = index; remaining < codePoints.length; remaining++) {
          width += eastAsianWidth(codePoints[remaining], eastAsianWidthOptions);
        }
        return width;
      }
      if (isHangulLeadingJamo(codePoint) && isHangulVowelJamo(codePoints[index + 1])) {
        width += 2;
        index += isHangulTrailingJamo(codePoints[index + 2]) ? 2 : 1;
        continue;
      }
      width += eastAsianWidth(codePoint, eastAsianWidthOptions);
    }
    return width;
  }
  function trailingWidth(visibleSegment, eastAsianWidthOptions) {
    let extra = 0;
    let first = true;
    for (const character of visibleSegment) {
      if (first) {
        first = false;
        continue;
      }
      if (spacingMarkRegex.test(character) || character >= "\uFF00" && character <= "\uFFEF") {
        extra += eastAsianWidth(character.codePointAt(0), eastAsianWidthOptions);
      }
    }
    return extra;
  }
  function stringWidth(input, options = {}) {
    if (typeof input !== "string" || input.length === 0) {
      return 0;
    }
    const {
      ambiguousIsNarrow = true,
      countAnsiEscapeCodes = false
    } = options;
    let string = input;
    if (!countAnsiEscapeCodes && (string.includes("\x1B") || string.includes("\x9B"))) {
      string = stripAnsi(string);
    }
    if (string.length === 0) {
      return 0;
    }
    if (/^[\u0020-\u007E]*$/.test(string)) {
      return string.length;
    }
    let width = 0;
    const eastAsianWidthOptions = { ambiguousAsWide: !ambiguousIsNarrow };
    for (const { segment } of segmenter.segment(string)) {
      const visibleSegment = baseVisible(segment);
      if (visibleSegment === void 0) {
        continue;
      }
      if (rgiEmojiRegex.test(segment) || isDoubleWidthNonRgiEmojiSequence(segment)) {
        width += 2;
        continue;
      }
      const hangulWidth = hangulClusterWidth(visibleSegment, eastAsianWidthOptions);
      if (hangulWidth !== void 0) {
        width += hangulWidth;
        continue;
      }
      const codePoint = visibleSegment.codePointAt(0);
      width += eastAsianWidth(codePoint, eastAsianWidthOptions);
      width += trailingWidth(visibleSegment, eastAsianWidthOptions);
    }
    return width;
  }

  // ../../../.yarn/cache/slice-ansi-npm-10.0.1-cf974cf5e8-f0fbdb3b86.zip/node_modules/slice-ansi/tokenize-ansi.js
  var ESCAPE_CODE_POINT = 27;
  var C1_DCS_CODE_POINT = 144;
  var C1_SOS_CODE_POINT = 152;
  var C1_CSI_CODE_POINT = 155;
  var C1_ST_CODE_POINT = 156;
  var C1_OSC_CODE_POINT = 157;
  var C1_PM_CODE_POINT = 158;
  var C1_APC_CODE_POINT = 159;
  var CONTROL_STRING_STARTS = /* @__PURE__ */ new Set([
    C1_DCS_CODE_POINT,
    C1_SOS_CODE_POINT,
    C1_OSC_CODE_POINT,
    C1_PM_CODE_POINT,
    C1_APC_CODE_POINT
  ]);
  var ESCAPES = /* @__PURE__ */ new Set([
    ESCAPE_CODE_POINT,
    C1_CSI_CODE_POINT,
    C1_ST_CODE_POINT,
    ...CONTROL_STRING_STARTS
  ]);
  var ESCAPE = "\x1B";
  var ANSI_BELL = "\x07";
  var ANSI_CSI = "[";
  var ANSI_OSC = "]";
  var ANSI_SGR_TERMINATOR = "m";
  var ANSI_OSC_TERMINATOR = "\\";
  var ANSI_STRING_TERMINATOR = `${ESCAPE}${ANSI_OSC_TERMINATOR}`;
  var C1_OSC = "\x9D";
  var C1_STRING_TERMINATOR = "\x9C";
  var ANSI_HYPERLINK_ESC_PREFIX = `${ESCAPE}${ANSI_OSC}8;`;
  var ANSI_HYPERLINK_C1_PREFIX = `${C1_OSC}8;`;
  var CODE_POINT_CSI_PARAMETER_START = "0".codePointAt(0);
  var CODE_POINT_CSI_PARAMETER_END = "?".codePointAt(0);
  var CODE_POINT_CSI_INTERMEDIATE_START = " ".codePointAt(0);
  var CODE_POINT_CSI_INTERMEDIATE_END = "/".codePointAt(0);
  var CODE_POINT_CSI_FINAL_START = "@".codePointAt(0);
  var CODE_POINT_CSI_FINAL_END = "~".codePointAt(0);
  var SGR_RESET_CODE = 0;
  var SGR_EXTENDED_COLOR_END_CODES = /* @__PURE__ */ new Map([
    [38, 39],
    [48, 49],
    [58, 59]
  ]);
  var SGR_COLOR_LENGTHS = /* @__PURE__ */ new Map([
    [5, 3],
    [2, 5]
  ]);
  var GRAPHEME_SEGMENTER = new Intl.Segmenter(void 0, { granularity: "grapheme" });
  var endCodeNumbers = /* @__PURE__ */ new Set();
  for (const [, end] of ansi_styles_default.codes) {
    endCodeNumbers.add(end);
  }
  function isCsiParameterCharacter(codePoint) {
    return codePoint >= CODE_POINT_CSI_PARAMETER_START && codePoint <= CODE_POINT_CSI_PARAMETER_END;
  }
  function isCsiIntermediateCharacter(codePoint) {
    return codePoint >= CODE_POINT_CSI_INTERMEDIATE_START && codePoint <= CODE_POINT_CSI_INTERMEDIATE_END;
  }
  function isCsiFinalCharacter(codePoint) {
    return codePoint >= CODE_POINT_CSI_FINAL_START && codePoint <= CODE_POINT_CSI_FINAL_END;
  }
  function createControlParseResult(code, endIndex) {
    return {
      token: {
        type: "control",
        code
      },
      endIndex
    };
  }
  function getSgrPrefix(code) {
    return code.startsWith("\x9B") ? "\x9B" : `${ESCAPE}${ANSI_CSI}`;
  }
  function createSgrCode(prefix, values) {
    return `${prefix}${values.join(";")}${ANSI_SGR_TERMINATOR}`;
  }
  function getSgrFragments(code) {
    const fragments = [];
    const sgrPrefix = getSgrPrefix(code);
    const rawCodes = code.slice(sgrPrefix.length, -1).split(";");
    let index = 0;
    while (index < rawCodes.length) {
      const codeNumber = Number.parseInt(rawCodes[index] || "0", 10);
      if (Number.isNaN(codeNumber)) {
        index++;
        continue;
      }
      if (codeNumber === SGR_RESET_CODE) {
        fragments.push({ type: "reset" });
        index++;
        continue;
      }
      if (endCodeNumbers.has(codeNumber)) {
        fragments.push({
          type: "end",
          endCode: ansi_styles_default.color.ansi(codeNumber)
        });
        index++;
        continue;
      }
      const extendedColorEndCode = SGR_EXTENDED_COLOR_END_CODES.get(codeNumber);
      let fragmentLength = 1;
      if (extendedColorEndCode !== void 0 && !rawCodes[index].includes(":")) {
        const colorType = Number.parseInt(rawCodes[index + 1], 10);
        const colorLength = SGR_COLOR_LENGTHS.get(colorType);
        if (colorLength !== void 0 && index + colorLength <= rawCodes.length) {
          fragmentLength = colorLength;
        }
      }
      const endCode = extendedColorEndCode ?? ansi_styles_default.codes.get(codeNumber);
      fragments.push({
        type: "start",
        code: createSgrCode(sgrPrefix, rawCodes.slice(index, index + fragmentLength)),
        endCode: endCode === void 0 ? ansi_styles_default.reset.open : ansi_styles_default.color.ansi(endCode)
      });
      index += fragmentLength;
    }
    if (fragments.length === 0) {
      fragments.push({ type: "reset" });
    }
    return fragments;
  }
  function parseCsiCode(string, index) {
    const escapeCodePoint = string.codePointAt(index);
    let sequenceStartIndex;
    if (escapeCodePoint === ESCAPE_CODE_POINT) {
      if (string[index + 1] !== ANSI_CSI) {
        return;
      }
      sequenceStartIndex = index + 2;
    } else if (escapeCodePoint === C1_CSI_CODE_POINT) {
      sequenceStartIndex = index + 1;
    } else {
      return;
    }
    for (let sequenceIndex = sequenceStartIndex; sequenceIndex < string.length; sequenceIndex++) {
      const codePoint = string.codePointAt(sequenceIndex);
      if (isCsiFinalCharacter(codePoint)) {
        const code = string.slice(index, sequenceIndex + 1);
        if (string[sequenceIndex] !== ANSI_SGR_TERMINATOR || !new RegExp("^[\\d:;]*$", "v").test(string.slice(sequenceStartIndex, sequenceIndex))) {
          return createControlParseResult(code, sequenceIndex + 1);
        }
        return {
          token: {
            type: "sgr",
            code,
            fragments: getSgrFragments(code)
          },
          endIndex: sequenceIndex + 1
        };
      }
      if (isCsiParameterCharacter(codePoint) || isCsiIntermediateCharacter(codePoint)) {
        continue;
      }
      const endIndex = sequenceIndex;
      return createControlParseResult(string.slice(index, endIndex), endIndex);
    }
    return createControlParseResult(string.slice(index), string.length);
  }
  function createControlStringParseResult(string, index, endIndex, terminator) {
    const code = string.slice(index, endIndex);
    const hyperlinkPrefix = code.startsWith(ANSI_HYPERLINK_ESC_PREFIX) ? ANSI_HYPERLINK_ESC_PREFIX : ANSI_HYPERLINK_C1_PREFIX;
    if (!code.startsWith(hyperlinkPrefix)) {
      return createControlParseResult(code, endIndex);
    }
    const uriStart = code.indexOf(";", hyperlinkPrefix.length);
    const contentEnd = code.length - terminator.length;
    if (uriStart === -1 || uriStart >= contentEnd) {
      return createControlParseResult(code, endIndex);
    }
    return {
      token: {
        type: "hyperlink",
        code,
        action: uriStart + 1 === contentEnd ? "close" : "open",
        closePrefix: `${hyperlinkPrefix};`,
        terminator
      },
      endIndex
    };
  }
  function parseControlStringCode(string, index) {
    const codePoint = string.codePointAt(index);
    const command = codePoint === ESCAPE_CODE_POINT ? string.codePointAt(index + 1) + 64 : codePoint;
    const sequenceStartIndex = index + (codePoint === ESCAPE_CODE_POINT ? 2 : 1);
    if (command === C1_ST_CODE_POINT) {
      return createControlParseResult(string.slice(index, sequenceStartIndex), sequenceStartIndex);
    }
    if (!CONTROL_STRING_STARTS.has(command)) {
      return;
    }
    for (let sequenceIndex = sequenceStartIndex; sequenceIndex < string.length; sequenceIndex++) {
      if (command === C1_OSC_CODE_POINT && string[sequenceIndex] === ANSI_BELL) {
        return createControlStringParseResult(string, index, sequenceIndex + 1, ANSI_BELL);
      }
      if (string[sequenceIndex] === ESCAPE && string[sequenceIndex + 1] === ANSI_OSC_TERMINATOR) {
        return createControlStringParseResult(string, index, sequenceIndex + 2, ANSI_STRING_TERMINATOR);
      }
      if (string[sequenceIndex] === C1_STRING_TERMINATOR) {
        return createControlStringParseResult(string, index, sequenceIndex + 1, C1_STRING_TERMINATOR);
      }
    }
    return createControlParseResult(string.slice(index), string.length);
  }
  function parseAnsiCode(string, index) {
    return parseControlStringCode(string, index) || parseCsiCode(string, index);
  }
  function appendAnsiTokens(string, index, tokens) {
    while (index < string.length) {
      const nextCodePoint = string.codePointAt(index);
      if (!ESCAPES.has(nextCodePoint)) {
        break;
      }
      const escapeCode = parseAnsiCode(string, index);
      if (!escapeCode) {
        break;
      }
      tokens.push(escapeCode.token);
      index = escapeCode.endIndex;
    }
    return index;
  }
  function parseCharacterTokenWithRawSegmentation(index, graphemeSegments) {
    const segment = graphemeSegments.containing(index);
    if (!segment || segment.index !== index) {
      return;
    }
    return {
      token: {
        type: "character",
        // Intentionally preserve UAX29 behavior (GB3): CRLF is one grapheme cluster.
        value: segment.segment,
        visibleWidth: stringWidth(segment.segment)
      },
      endIndex: index + segment.segment.length
    };
  }
  function tokenizeAnsiWithVisibleSegmentation(string, { endCharacter = Infinity } = {}) {
    const tokens = [];
    let visibleString = "";
    let index = 0;
    while (index < string.length) {
      const codePoint = string.codePointAt(index);
      if (ESCAPES.has(codePoint)) {
        const code = parseAnsiCode(string, index);
        if (code) {
          tokens.push(code.token);
          index = code.endIndex;
          continue;
        }
      }
      const value = String.fromCodePoint(codePoint);
      visibleString += value;
      tokens.push({ type: "text", value, visibleEnd: visibleString.length });
      index += value.length;
    }
    const graphemes = [];
    let tokenIndex = 0;
    let visibleCount = 0;
    for (const { segment, index: segmentIndex } of GRAPHEME_SEGMENTER.segment(visibleString)) {
      while (tokens[tokenIndex].type !== "text") {
        graphemes.push(tokens[tokenIndex]);
        tokenIndex++;
      }
      if (segmentIndex > 0 && visibleCount >= endCharacter) {
        return graphemes;
      }
      const startIndex = tokenIndex;
      const visibleEnd = segmentIndex + segment.length;
      do {
        tokenIndex++;
      } while (tokens[tokenIndex - 1].visibleEnd !== visibleEnd);
      const visibleWidth = stringWidth(segment);
      graphemes.push({
        type: "character",
        value: segment,
        visibleWidth,
        parts: tokens.slice(startIndex, tokenIndex)
      });
      visibleCount += visibleWidth;
    }
    while (tokenIndex < tokens.length) {
      graphemes.push(tokens[tokenIndex]);
      tokenIndex++;
    }
    return graphemes;
  }
  function areValuesInSameGrapheme(leftValue, rightValue) {
    const segment = GRAPHEME_SEGMENTER.segment(leftValue + rightValue).containing(leftValue.length);
    return segment.index < leftValue.length;
  }
  function tokenizeAnsi(string, { endCharacter = Infinity } = {}) {
    const tokens = [];
    const graphemeSegments = GRAPHEME_SEGMENTER.segment(string);
    let index = 0;
    let visibleCount = 0;
    let previousCharacter;
    while (index < string.length) {
      index = appendAnsiTokens(string, index, tokens);
      if (index === string.length) {
        break;
      }
      const characterToken = parseCharacterTokenWithRawSegmentation(index, graphemeSegments);
      if (!characterToken || previousCharacter && index > previousCharacter.endIndex && areValuesInSameGrapheme(previousCharacter.token.value, characterToken.token.value)) {
        return tokenizeAnsiWithVisibleSegmentation(string, { endCharacter });
      }
      if (previousCharacter && visibleCount >= endCharacter) {
        break;
      }
      tokens.push(characterToken.token);
      index = characterToken.endIndex;
      visibleCount += characterToken.token.visibleWidth;
      previousCharacter = characterToken;
    }
    return tokens;
  }

  // ../../../.yarn/cache/slice-ansi-npm-10.0.1-cf974cf5e8-f0fbdb3b86.zip/node_modules/slice-ansi/index.js
  var SliceOutput = class {
    #phase = "before";
    #styles = /* @__PURE__ */ new Map();
    #hyperlink;
    #checkpoint;
    #output = [];
    #writeText(value) {
      if (this.#phase === "before") {
        return;
      }
      this.#output.push(value);
      this.#checkpoint = void 0;
      if (this.#hyperlink?.phase === "pending") {
        this.#hyperlink = { phase: "visible", token: this.#hyperlink.token };
      }
    }
    #writeSgr(token, isPastEnd) {
      const hasStart = token.fragments.some((fragment) => fragment.type === "start");
      if (isPastEnd) {
        const hasClosingEffect = token.fragments.some(({ type, endCode }) => type === "reset" && this.#styles.size > 0 || type === "end" && this.#styles.has(endCode));
        if (hasStart || !hasClosingEffect) {
          return;
        }
      }
      if (hasStart && !this.#checkpoint && this.#phase === "emitting") {
        this.#checkpoint = { outputLength: this.#output.length, styles: new Map(this.#styles), hyperlink: this.#hyperlink };
      }
      this.#applySgrFragments(token.fragments);
      if (this.#phase === "emitting") {
        this.#output.push(token.code);
      }
    }
    #applySgrFragments(fragments) {
      for (const fragment of fragments) {
        switch (fragment.type) {
          case "reset": {
            this.#styles.clear();
            break;
          }
          case "end": {
            this.#styles.delete(fragment.endCode);
            break;
          }
          case "start": {
            this.#styles.delete(fragment.endCode);
            this.#styles.set(fragment.endCode, fragment.code);
            break;
          }
          default: {
            break;
          }
        }
      }
    }
    #openHyperlink(token) {
      if (this.#phase === "before") {
        this.#hyperlink = { phase: "inherited", token };
        return;
      }
      this.#hyperlink = { phase: "pending", token, outputIndex: this.#output.length };
      this.#output.push(token.code);
    }
    #settleHyperlink() {
      const hyperlink = this.#hyperlink;
      if (!hyperlink) {
        return;
      }
      if (hyperlink.phase === "visible") {
        this.#output.push(`${hyperlink.token.closePrefix}${hyperlink.token.terminator}`);
      } else if (hyperlink.phase === "pending") {
        this.#output[hyperlink.outputIndex] = "";
      }
      this.#hyperlink = void 0;
    }
    #writeHyperlink(token, isPastEnd) {
      if (isPastEnd && (token.action !== "close" || !this.#hyperlink)) {
        return;
      }
      if (token.action === "open") {
        this.#settleHyperlink();
        this.#openHyperlink(token);
        return;
      }
      if (this.#hyperlink?.phase === "pending") {
        this.#settleHyperlink();
        return;
      }
      this.#hyperlink = void 0;
      if (this.#phase === "emitting") {
        this.#output.push(token.code);
      }
    }
    begin() {
      if (this.#phase === "emitting") {
        return;
      }
      this.#phase = "emitting";
      this.#output.push(...this.#styles.values());
      if (this.#hyperlink) {
        this.#openHyperlink(this.#hyperlink.token);
      }
    }
    write(token, isPastEnd = false) {
      switch (token.type) {
        case "sgr": {
          this.#writeSgr(token, isPastEnd);
          break;
        }
        case "hyperlink": {
          this.#writeHyperlink(token, isPastEnd);
          break;
        }
        case "control": {
          if (!isPastEnd && this.#phase === "emitting") {
            this.#output.push(token.code);
          }
          break;
        }
        case "text": {
          this.#writeText(token.value);
          break;
        }
        case "character": {
          if (token.parts) {
            for (const part of token.parts) {
              this.write(part);
            }
          } else {
            this.#writeText(token.value);
          }
          break;
        }
        default: {
          break;
        }
      }
    }
    discardPending() {
      if (this.#hyperlink?.phase !== "visible") {
        this.#settleHyperlink();
      }
      if (!this.#checkpoint) {
        return;
      }
      this.#output.length = this.#checkpoint.outputLength;
      this.#styles = this.#checkpoint.styles;
      this.#hyperlink = this.#checkpoint.hyperlink;
      this.#checkpoint = void 0;
    }
    finish() {
      if (this.#phase === "before") {
        return "";
      }
      this.#settleHyperlink();
      this.#output.push(...[...this.#styles.keys()].toReversed());
      return this.#output.join("");
    }
  };
  function sliceAnsi(string, start, end) {
    if (end <= start || string.length === 0) {
      return "";
    }
    const output = new SliceOutput();
    let position = 0;
    for (const token of tokenizeAnsi(string, { endCharacter: end })) {
      const isPastEnd = end !== void 0 && position >= end;
      if (token.type === "character") {
        if (isPastEnd || end !== void 0 && position + token.visibleWidth > end) {
          output.discardPending();
          break;
        }
        if (position >= start) {
          output.begin();
        }
        output.write(token);
        position += token.visibleWidth;
      } else {
        output.write(token, isPastEnd);
      }
    }
    return output.finish();
  }

  // ../shared/src/supervisor/printer.ts
  var CSI = `\x1B[`;
  var SYNC_START = `${CSI}?2026h`;
  var SYNC_END = `${CSI}?2026l`;
  var HIDE_CURSOR = `${CSI}?25l`;
  var SHOW_CURSOR = `${CSI}?25h`;
  var ERASE_LINE_END = `${CSI}K`;
  var ERASE_DOWN = `${CSI}J`;
  var cursorUp = (lines) => lines > 0 ? `${CSI}${lines}A` : ``;
  var LiveRegion = class {
    constructor(size) {
      this.size = size;
    }
    size;
    previous = [];
    columns = 0;
    cursorHidden = false;
    render(frame) {
      const { columns, rows } = this.size();
      const next = this.toRows(frame, columns, rows);
      const previous = this.previous;
      const resized = previous.length > 0 && columns !== this.columns;
      if (!resized && next.length === previous.length && next.every((row, index) => row === previous[index])) {
        return ``;
      }
      let output = this.cursorHidden ? `` : HIDE_CURSOR;
      output += `${cursorUp(previous.length)}\r`;
      if (resized) {
        output += ERASE_DOWN;
      }
      next.forEach((row, index) => {
        if (resized || row !== previous[index]) {
          output += `${row}${ERASE_LINE_END}`;
        }
        output += `\r
`;
      });
      if (!resized && next.length < previous.length) {
        output += ERASE_DOWN;
      }
      this.previous = next;
      this.columns = columns;
      this.cursorHidden = true;
      return `${SYNC_START}${output}${SYNC_END}`;
    }
    // Erase the block and show the cursor again.
    clear() {
      if (!this.cursorHidden) {
        return ``;
      }
      const output = `${cursorUp(this.previous.length)}\r${ERASE_DOWN}${SHOW_CURSOR}`;
      this.previous = [];
      this.cursorHidden = false;
      return `${SYNC_START}${output}${SYNC_END}`;
    }
    // One string per terminal row. Rows stop one column short of the width so
    // the terminal never wraps them, and the block stops one row short of the
    // height so the cursor can always move back to its top.
    toRows(frame, columns, rows) {
      const lines = frame.endsWith(`
`) ? frame.slice(0, -1).split(`
`) : frame.split(`
`);
      const width = Math.max(1, columns - 1);
      return lines.slice(0, Math.max(1, rows - 1)).map(
        (line) => stringWidth(line) > width ? sliceAnsi(line, 0, width) : line
      );
    }
  };
  var Printer = class {
    // The progress display: the header, the worker slots and the footer, each
    // a string of newline-terminated lines. Slots are dropped from the end so
    // the header and footer fit in a frame one row short of `rows`, as
    // LiveRegion requires.
    static progressFrame({
      header,
      slots,
      footer,
      rows
    }) {
      const lines = (text) => text === `` ? [] : text.replace(/\n$/, ``).split(`
`);
      const available = Math.max(
        0,
        rows - 1 - lines(header).length - lines(footer).length
      );
      const kept = lines(slots).slice(0, available);
      return `${header}${kept.map((line) => `${line}
`).join(``)}${footer}`;
    }
    static planningStatus({
      command,
      checked,
      toRun,
      time
    }) {
      const packages = checked === 1 ? `package` : `packages`;
      return `Planning ${command}: ${checked} ${packages} checked, ${toRun} to run (${time})
`;
    }
    // One running package in the progress display, split over two or three
    // lines when it does not fit in `columns`.
    static progressLine({
      index,
      name,
      at,
      path: path7,
      runScript,
      time,
      columns
    }) {
      const fits = (text) => stringWidth(text) <= columns;
      const fit = (text) => `${sliceAnsi(text, 0, columns)}
`;
      const spacer = ` `.repeat(stringWidth(index));
      const wrap = (text) => {
        const width = Math.max(1, columns - spacer.length - 1);
        const total = stringWidth(text);
        let output = ``;
        for (let start = 0; start < total; ) {
          let row = sliceAnsi(text, start, start + width);
          if (stringWidth(row) === 0) {
            row = sliceAnsi(text, start, start + 2);
          }
          const rowWidth = stringWidth(row);
          if (rowWidth === 0) {
            break;
          }
          output += `${spacer} ${row}
`;
          start += rowWidth;
        }
        return output;
      };
      const line = `${index} ${name}${at}${path7} ${runScript} ${time}`;
      if (fits(line)) {
        return `${line}
`;
      }
      const nameAtPath = `${index} ${name}${at}${path7}`;
      const scriptAndTime = wrap(`${runScript} ${time}`);
      if (fits(nameAtPath)) {
        return `${nameAtPath}
${scriptAndTime}`;
      }
      return fit(`${index} ${path7}`) + fit(`${spacer} ${name}`) + scriptAndTime;
    }
  };

  // ../shared/src/supervisor/dependents.ts
  var import_core13 = __require("@yarnpkg/core");
  var WorkspaceDependents = class {
    direct = /* @__PURE__ */ new Map();
    recursive = /* @__PURE__ */ new Map();
    constructor(project) {
      for (const workspace of project.workspaces) {
        for (const dependencyType of import_core13.Manifest.hardDependencies) {
          for (const descriptor of workspace.manifest.getForScope(dependencyType).values()) {
            const dependency = project.tryWorkspaceByDescriptor(descriptor);
            if (dependency === null) {
              continue;
            }
            const dependents = this.direct.get(dependency) ?? /* @__PURE__ */ new Set();
            dependents.add(workspace);
            this.direct.set(dependency, dependents);
          }
        }
      }
    }
    // Includes `workspace` itself only when it is part of a cycle.
    get(workspace) {
      const cached = this.recursive.get(workspace);
      if (cached) {
        return cached;
      }
      const found = /* @__PURE__ */ new Set();
      const pending = [workspace];
      for (let next = pending.pop(); next; next = pending.pop()) {
        for (const dependent of this.direct.get(next) ?? []) {
          if (!found.has(dependent)) {
            found.add(dependent);
            pending.push(dependent);
          }
        }
      }
      this.recursive.set(workspace, found);
      return found;
    }
  };

  // ../shared/src/supervisor/terminate/terminate.ts
  var import_child_process2 = __require("child_process");
  var import_fs = __toESM(__require("fs"), 1);

  // ../shared/src/supervisor/terminate/get-all-child-process.ts
  var import_child_process = __require("child_process");
  var import_util3 = __require("util");

  // ../shared/src/supervisor/terminate/get-platform.ts
  var getPlatform = () => {
    return process.platform === "win32" ? "windows" : "unix";
  };

  // ../shared/src/supervisor/terminate/get-all-child-process.ts
  var execFileAsync = (0, import_util3.promisify)(import_child_process.execFile);
  var getAllChildProccess = async (pid) => {
    const platform = getPlatform();
    let messages = [];
    try {
      let stdout;
      if (platform === "unix") {
        ({ stdout } = await execFileAsync("pgrep", ["-P", String(pid)]));
      } else if (platform === "windows") {
        ({ stdout } = await execFileAsync("wmic", [
          "process",
          "where",
          `(ParentProcessId=${pid})`,
          "get",
          "ProcessId"
        ]));
      } else {
        throw new Error("Unable to find parent process");
      }
      messages = stdout.split(`
`).filter(Boolean).map((value) => parseInt(value, 10)).filter((value) => !isNaN(value));
    } catch {
    }
    return messages;
  };

  // ../shared/src/supervisor/terminate/terminate.ts
  var terminateProcess = {
    hasBeenTerminated: false,
    callId: 0
  };
  var terminateAllChildProcesses = async (callId = 0) => {
    if (callId !== terminateProcess.callId) {
      return;
    }
    if (terminateProcess.hasBeenTerminated) {
      return;
    }
    const pid = process.pid;
    const childPids = await getAllChildProccess(pid);
    if (childPids.length === 0) {
      terminateProcess.hasBeenTerminated = true;
      return;
    }
    childPids.forEach((pid2) => {
      try {
        process.kill(pid2, "SIGKILL");
      } catch {
      }
    });
    const newCallId = terminateProcess.callId + 1;
    terminateProcess.callId = newCallId;
    setTimeout(async () => {
      terminateAllChildProcesses(newCallId);
    }, 50);
  };
  var parseTable = (text) => text.split("\n").flatMap((line) => {
    const [pid, ppid, ...start] = line.trim().split(/\s+/);
    return Number.isInteger(Number(pid)) && Number.isInteger(Number(ppid)) ? [[Number(pid), Number(ppid), start.join(" ") || void 0]] : [];
  });
  var snapshotProcesses = () => {
    for (const args of [
      ["-A", "-o", "pid=,ppid=,lstart="],
      ["-o", "pid,ppid"]
    ]) {
      try {
        const table = parseTable(
          (0, import_child_process2.execFileSync)("ps", args, { encoding: "utf8", stdio: "pipe" })
        );
        if (table.length > 0) {
          return table;
        }
      } catch {
      }
    }
    try {
      return import_fs.default.readdirSync("/proc").filter((entry) => /^\d+$/.test(entry)).flatMap((entry) => {
        try {
          const stat = import_fs.default.readFileSync(`/proc/${entry}/stat`, "utf8");
          const fields = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
          return [[Number(entry), Number(fields[1]), fields[19]]];
        } catch {
          return [];
        }
      });
    } catch {
      return [];
    }
  };
  var defaultOps = {
    snapshot: snapshotProcesses,
    kill: (pid, signal) => process.kill(pid, signal)
  };
  var EXIT_CODES = {
    SIGINT: 130,
    SIGTERM: 143
  };
  var getDescendants = (pid, table) => {
    const found = /* @__PURE__ */ new Map();
    let parents = /* @__PURE__ */ new Set([pid]);
    while (parents.size > 0) {
      const next = /* @__PURE__ */ new Set();
      for (const [child, parent, start] of table) {
        if (parents.has(parent) && child !== pid && !found.has(child)) {
          found.set(child, start);
          next.add(child);
        }
      }
      parents = next;
    }
    return found;
  };
  var send = (ops, pid, signal) => {
    try {
      ops.kill(pid, signal);
      return true;
    } catch {
      return false;
    }
  };
  var terminateDescendants = ({
    signal,
    graceMs,
    pid = process.pid,
    ops = defaultOps,
    pollMs = 50
  }) => {
    const descendants = getDescendants(pid, ops.snapshot());
    let forced = false;
    let wake = () => {
    };
    for (const child of descendants.keys()) {
      send(ops, child, signal);
    }
    const done = (async () => {
      const deadline = Date.now() + graceMs;
      let alive = [...descendants.keys()].filter((child) => send(ops, child, 0));
      while (alive.length > 0 && !forced && Date.now() < deadline) {
        await new Promise((resolve2) => {
          wake = resolve2;
          setTimeout(resolve2, pollMs);
        });
        alive = alive.filter((child) => send(ops, child, 0));
      }
      if (alive.length === 0) {
        return;
      }
      const starts = new Map(
        ops.snapshot().map(([child, , start]) => [child, start])
      );
      for (const child of alive) {
        const before = descendants.get(child);
        const now = starts.get(child);
        if (before === void 0 || now === void 0 || before === now) {
          send(ops, child, "SIGKILL");
        }
      }
    })();
    return {
      force: () => {
        forced = true;
        wake();
      },
      done
    };
  };
  var handleRunSignals = ({
    onSignal,
    flush,
    graceMs = 5e3,
    flushTimeoutMs = 2e3,
    exit = (code) => process.exit(code),
    ops = defaultOps
  }) => {
    let termination;
    const handler = (signal) => {
      if (termination) {
        termination.force();
        return;
      }
      onSignal();
      const current = terminateDescendants({ signal, graceMs, ops });
      termination = current;
      void (async () => {
        try {
          await current.done;
          await Promise.race([
            flush().catch(() => void 0),
            new Promise((resolve2) => setTimeout(resolve2, flushTimeoutMs).unref())
          ]);
        } finally {
          exit(signal === "SIGINT" ? EXIT_CODES.SIGINT : EXIT_CODES.SIGTERM);
        }
      })();
    };
    process.prependListener("SIGINT", handler);
    process.prependListener("SIGTERM", handler);
    return () => {
      process.off("SIGINT", handler);
      process.off("SIGTERM", handler);
    };
  };

  // ../shared/src/supervisor/index.ts
  init_dist();

  // ../../../.yarn/cache/get-tsconfig-npm-4.14.7-e58838facc-5213830b9b.zip/node_modules/get-tsconfig/dist/index.mjs
  var import_node_path5 = __toESM(__require("path"), 1);
  var import_node_fs4 = __toESM(__require("fs"), 1);
  var import_node_module = __toESM(__require("module"), 1);

  // ../../../.yarn/cache/resolve-pkg-maps-npm-1.0.0-135b70c854-fb8f7bbe2c.zip/node_modules/resolve-pkg-maps/dist/index.mjs
  var A = (r2) => r2 !== null && typeof r2 == "object";
  var a = (r2, t2) => Object.assign(new Error(`[${r2}]: ${t2}`), { code: r2 });
  var _ = "ERR_INVALID_PACKAGE_CONFIG";
  var E = "ERR_INVALID_PACKAGE_TARGET";
  var I = "ERR_PACKAGE_PATH_NOT_EXPORTED";
  var R = /^\d+$/;
  var O = /^(\.{1,2}|node_modules)$/i;
  var w = /\/|\\/;
  var h = ((r2) => (r2.Export = "exports", r2.Import = "imports", r2))(h || {});
  var f = (r2, t2, e, o, c) => {
    if (t2 == null) return [];
    if (typeof t2 == "string") {
      const [n, ...i] = t2.split(w);
      if (n === ".." || i.some((l) => O.test(l))) throw a(E, `Invalid "${r2}" target "${t2}" defined in the package config`);
      return [c ? t2.replace(/\*/g, c) : t2];
    }
    if (Array.isArray(t2)) return t2.flatMap((n) => f(r2, n, e, o, c));
    if (A(t2)) {
      for (const n of Object.keys(t2)) {
        if (R.test(n)) throw a(_, "Cannot contain numeric property keys");
        if (n === "default" || o.includes(n)) return f(r2, t2[n], e, o, c);
      }
      return [];
    }
    throw a(E, `Invalid "${r2}" target "${t2}"`);
  };
  var s = "*";
  var m = (r2, t2) => {
    const e = r2.indexOf(s), o = t2.indexOf(s);
    return e === o ? t2.length > r2.length : o > e;
  };
  function d(r2, t2) {
    if (!t2.includes(s) && r2.hasOwnProperty(t2)) return [t2];
    let e, o;
    for (const c of Object.keys(r2)) if (c.includes(s)) {
      const [n, i, l] = c.split(s);
      if (l === void 0 && t2.startsWith(n) && t2.endsWith(i)) {
        const g = t2.slice(n.length, -i.length || void 0);
        g && (!e || m(e, c)) && (e = c, o = g);
      }
    }
    return [e, o];
  }
  var p = (r2) => Object.keys(r2).reduce((t2, e) => {
    const o = e === "" || e[0] !== ".";
    if (t2 === void 0 || t2 === o) return o;
    throw a(_, '"exports" cannot contain some keys starting with "." and some not');
  }, void 0);
  var u = /^\w+:/;
  var v = (r2, t2, e) => {
    if (!r2) throw new Error('"exports" is required');
    t2 = t2 === "" ? "." : `./${t2}`, (typeof r2 == "string" || Array.isArray(r2) || A(r2) && p(r2)) && (r2 = { ".": r2 });
    const [o, c] = d(r2, t2), n = f(h.Export, r2[o], t2, e, c);
    if (n.length === 0) throw a(I, t2 === "." ? 'No "exports" main defined' : `Package subpath '${t2}' is not defined by "exports"`);
    for (const i of n) if (!i.startsWith("./") && !u.test(i)) throw a(E, `Invalid "exports" target "${i}" defined in the package config`);
    return n;
  };

  // ../../../.yarn/cache/get-tsconfig-npm-4.14.7-e58838facc-5213830b9b.zip/node_modules/get-tsconfig/dist/index.mjs
  var import_fs2 = __toESM(__require("fs"), 1);
  var import_os = __toESM(__require("os"), 1);
  var import_path = __toESM(__require("path"), 1);
  var Se = Object.defineProperty;
  var r = (e, t2) => Se(e, "name", { value: t2, configurable: true });
  function I2(e) {
    return e.startsWith("\\\\?\\") ? e : e.replace(/\\/g, "/");
  }
  r(I2, "slash");
  var Z = r((e) => {
    const t2 = import_node_fs4.default[e];
    return (l, ...n) => {
      const s2 = `${e}:${n.join(":")}`;
      let o = l == null ? void 0 : l.get(s2);
      return o === void 0 && (o = Reflect.apply(t2, import_node_fs4.default, n), l == null || l.set(s2, o)), o;
    };
  }, "cacheFs");
  var B = Z("existsSync");
  var Je = Z("readFileSync");
  var H = Z("statSync");
  var Ve = Z("realpathSync");
  var ze = r((...[e, t2]) => {
    const l = Ve(e, t2);
    if (typeof l != "string") throw new TypeError(`Unexpected resolved path type for ${l} in ${t2}`);
    return l;
  }, "realpath");
  var C = r((e, t2, l) => {
    for (; ; ) {
      const n = import_node_path5.default.posix.join(e, t2);
      if (B(l, n)) return n;
      const s2 = import_node_path5.default.dirname(e);
      if (s2 === e) return;
      e = s2;
    }
  }, "findUp");
  var Ge = /^\.{1,2}(\/.*)?$/;
  var ke = r((e) => {
    const t2 = I2(e);
    return Ge.test(t2) || import_node_path5.default.isAbsolute(t2) ? t2 : `./${t2}`;
  }, "normalizeRelativePath");
  function Qe(e, t2 = false) {
    const l = e.length;
    let n = 0, s2 = "", o = 0, i = 16, f2 = 0, u2 = 0, c = 0, g = 0, w2 = 0;
    function _2(a2, F) {
      let L = 0, T = 0;
      for (; L < a2; ) {
        let k = e.charCodeAt(n);
        if (k >= 48 && k <= 57) T = T * 16 + k - 48;
        else if (k >= 65 && k <= 70) T = T * 16 + k - 65 + 10;
        else if (k >= 97 && k <= 102) T = T * 16 + k - 97 + 10;
        else break;
        n++, L++;
      }
      return L < a2 && (T = -1), T;
    }
    r(_2, "scanHexDigits");
    function y(a2) {
      n = a2, s2 = "", o = 0, i = 16, w2 = 0;
    }
    r(y, "setPosition");
    function $() {
      let a2 = n;
      if (e.charCodeAt(n) === 48) n++;
      else for (n++; n < e.length && U(e.charCodeAt(n)); ) n++;
      if (n < e.length && e.charCodeAt(n) === 46) if (n++, n < e.length && U(e.charCodeAt(n))) for (n++; n < e.length && U(e.charCodeAt(n)); ) n++;
      else return w2 = 3, e.substring(a2, n);
      let F = n;
      if (n < e.length && (e.charCodeAt(n) === 69 || e.charCodeAt(n) === 101)) if (n++, (n < e.length && e.charCodeAt(n) === 43 || e.charCodeAt(n) === 45) && n++, n < e.length && U(e.charCodeAt(n))) {
        for (n++; n < e.length && U(e.charCodeAt(n)); ) n++;
        F = n;
      } else w2 = 3;
      return e.substring(a2, F);
    }
    r($, "scanNumber");
    function m2() {
      let a2 = "", F = n;
      for (; ; ) {
        if (n >= l) {
          a2 += e.substring(F, n), w2 = 2;
          break;
        }
        const L = e.charCodeAt(n);
        if (L === 34) {
          a2 += e.substring(F, n), n++;
          break;
        }
        if (L === 92) {
          if (a2 += e.substring(F, n), n++, n >= l) {
            w2 = 2;
            break;
          }
          switch (e.charCodeAt(n++)) {
            case 34:
              a2 += '"';
              break;
            case 92:
              a2 += "\\";
              break;
            case 47:
              a2 += "/";
              break;
            case 98:
              a2 += "\b";
              break;
            case 102:
              a2 += "\f";
              break;
            case 110:
              a2 += `
`;
              break;
            case 114:
              a2 += "\r";
              break;
            case 116:
              a2 += "	";
              break;
            case 117:
              const k = _2(4);
              k >= 0 ? a2 += String.fromCharCode(k) : w2 = 4;
              break;
            default:
              w2 = 5;
          }
          F = n;
          continue;
        }
        if (L >= 0 && L <= 31) if (M(L)) {
          a2 += e.substring(F, n), w2 = 2;
          break;
        } else w2 = 6;
        n++;
      }
      return a2;
    }
    r(m2, "scanString");
    function p2() {
      if (s2 = "", w2 = 0, o = n, u2 = f2, g = c, n >= l) return o = l, i = 17;
      let a2 = e.charCodeAt(n);
      if (ee(a2)) {
        do
          n++, s2 += String.fromCharCode(a2), a2 = e.charCodeAt(n);
        while (ee(a2));
        return i = 15;
      }
      if (M(a2)) return n++, s2 += String.fromCharCode(a2), a2 === 13 && e.charCodeAt(n) === 10 && (n++, s2 += `
`), f2++, c = n, i = 14;
      switch (a2) {
        case 123:
          return n++, i = 1;
        case 125:
          return n++, i = 2;
        case 91:
          return n++, i = 3;
        case 93:
          return n++, i = 4;
        case 58:
          return n++, i = 6;
        case 44:
          return n++, i = 5;
        case 34:
          return n++, s2 = m2(), i = 10;
        case 47:
          const F = n - 1;
          if (e.charCodeAt(n + 1) === 47) {
            for (n += 2; n < l && !M(e.charCodeAt(n)); ) n++;
            return s2 = e.substring(F, n), i = 12;
          }
          if (e.charCodeAt(n + 1) === 42) {
            n += 2;
            const L = l - 1;
            let T = false;
            for (; n < L; ) {
              const k = e.charCodeAt(n);
              if (k === 42 && e.charCodeAt(n + 1) === 47) {
                n += 2, T = true;
                break;
              }
              n++, M(k) && (k === 13 && e.charCodeAt(n) === 10 && n++, f2++, c = n);
            }
            return T || (n++, w2 = 1), s2 = e.substring(F, n), i = 13;
          }
          return s2 += String.fromCharCode(a2), n++, i = 16;
        case 45:
          if (s2 += String.fromCharCode(a2), n++, n === l || !U(e.charCodeAt(n))) return i = 16;
        case 48:
        case 49:
        case 50:
        case 51:
        case 52:
        case 53:
        case 54:
        case 55:
        case 56:
        case 57:
          return s2 += $(), i = 11;
        default:
          for (; n < l && j(a2); ) n++, a2 = e.charCodeAt(n);
          if (o !== n) {
            switch (s2 = e.substring(o, n), s2) {
              case "true":
                return i = 8;
              case "false":
                return i = 9;
              case "null":
                return i = 7;
            }
            return i = 16;
          }
          return s2 += String.fromCharCode(a2), n++, i = 16;
      }
    }
    r(p2, "scanNext");
    function j(a2) {
      if (ee(a2) || M(a2)) return false;
      switch (a2) {
        case 125:
        case 93:
        case 123:
        case 91:
        case 34:
        case 58:
        case 44:
        case 47:
          return false;
      }
      return true;
    }
    r(j, "isUnknownContentCharacter");
    function A2() {
      let a2;
      do
        a2 = p2();
      while (a2 >= 12 && a2 <= 15);
      return a2;
    }
    return r(A2, "scanNextNonTrivia"), { setPosition: y, getPosition: r(() => n, "getPosition"), scan: t2 ? A2 : p2, getToken: r(() => i, "getToken"), getTokenValue: r(() => s2, "getTokenValue"), getTokenOffset: r(() => o, "getTokenOffset"), getTokenLength: r(() => n - o, "getTokenLength"), getTokenStartLine: r(() => u2, "getTokenStartLine"), getTokenStartCharacter: r(() => o - g, "getTokenStartCharacter"), getTokenError: r(() => w2, "getTokenError") };
  }
  r(Qe, "createScanner");
  function ee(e) {
    return e === 32 || e === 9;
  }
  r(ee, "isWhiteSpace");
  function M(e) {
    return e === 10 || e === 13;
  }
  r(M, "isLineBreak");
  function U(e) {
    return e >= 48 && e <= 57;
  }
  r(U, "isDigit");
  var we;
  (function(e) {
    e[e.lineFeed = 10] = "lineFeed", e[e.carriageReturn = 13] = "carriageReturn", e[e.space = 32] = "space", e[e._0 = 48] = "_0", e[e._1 = 49] = "_1", e[e._2 = 50] = "_2", e[e._3 = 51] = "_3", e[e._4 = 52] = "_4", e[e._5 = 53] = "_5", e[e._6 = 54] = "_6", e[e._7 = 55] = "_7", e[e._8 = 56] = "_8", e[e._9 = 57] = "_9", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.asterisk = 42] = "asterisk", e[e.backslash = 92] = "backslash", e[e.closeBrace = 125] = "closeBrace", e[e.closeBracket = 93] = "closeBracket", e[e.colon = 58] = "colon", e[e.comma = 44] = "comma", e[e.dot = 46] = "dot", e[e.doubleQuote = 34] = "doubleQuote", e[e.minus = 45] = "minus", e[e.openBrace = 123] = "openBrace", e[e.openBracket = 91] = "openBracket", e[e.plus = 43] = "plus", e[e.slash = 47] = "slash", e[e.formFeed = 12] = "formFeed", e[e.tab = 9] = "tab";
  })(we || (we = {})), new Array(20).fill(0).map((e, t2) => " ".repeat(t2));
  var W = 200;
  new Array(W).fill(0).map((e, t2) => `
` + " ".repeat(t2)), new Array(W).fill(0).map((e, t2) => "\r" + " ".repeat(t2)), new Array(W).fill(0).map((e, t2) => `\r
` + " ".repeat(t2)), new Array(W).fill(0).map((e, t2) => `
` + "	".repeat(t2)), new Array(W).fill(0).map((e, t2) => "\r" + "	".repeat(t2)), new Array(W).fill(0).map((e, t2) => `\r
` + "	".repeat(t2));
  var X;
  (function(e) {
    e.DEFAULT = { allowTrailingComma: false };
  })(X || (X = {}));
  function Ze(e, t2 = [], l = X.DEFAULT) {
    let n = null, s2 = [];
    const o = [];
    function i(u2) {
      Array.isArray(s2) ? s2.push(u2) : n !== null && (s2[n] = u2);
    }
    return r(i, "onValue"), He(e, { onObjectBegin: r(() => {
      const u2 = {};
      i(u2), o.push(s2), s2 = u2, n = null;
    }, "onObjectBegin"), onObjectProperty: r((u2) => {
      n = u2;
    }, "onObjectProperty"), onObjectEnd: r(() => {
      s2 = o.pop();
    }, "onObjectEnd"), onArrayBegin: r(() => {
      const u2 = [];
      i(u2), o.push(s2), s2 = u2, n = null;
    }, "onArrayBegin"), onArrayEnd: r(() => {
      s2 = o.pop();
    }, "onArrayEnd"), onLiteralValue: i, onError: r((u2, c, g) => {
      t2.push({ error: u2, offset: c, length: g });
    }, "onError") }, l), s2[0];
  }
  r(Ze, "parse$1");
  function He(e, t2, l = X.DEFAULT) {
    const n = Qe(e, false), s2 = [];
    let o = 0;
    function i(b) {
      return b ? () => o === 0 && b(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter()) : () => true;
    }
    r(i, "toNoArgVisit");
    function f2(b) {
      return b ? (h2) => o === 0 && b(h2, n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter()) : () => true;
    }
    r(f2, "toOneArgVisit");
    function u2(b) {
      return b ? (h2) => o === 0 && b(h2, n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter(), () => s2.slice()) : () => true;
    }
    r(u2, "toOneArgVisitWithPath");
    function c(b) {
      return b ? () => {
        o > 0 ? o++ : b(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter(), () => s2.slice()) === false && (o = 1);
      } : () => true;
    }
    r(c, "toBeginVisit");
    function g(b) {
      return b ? () => {
        o > 0 && o--, o === 0 && b(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter());
      } : () => true;
    }
    r(g, "toEndVisit");
    const w2 = c(t2.onObjectBegin), _2 = u2(t2.onObjectProperty), y = g(t2.onObjectEnd), $ = c(t2.onArrayBegin), m2 = g(t2.onArrayEnd), p2 = u2(t2.onLiteralValue), j = f2(t2.onSeparator), A2 = i(t2.onComment), a2 = f2(t2.onError), F = l && l.disallowComments, L = l && l.allowTrailingComma;
    function T() {
      for (; ; ) {
        const b = n.scan();
        switch (n.getTokenError()) {
          case 4:
            k(14);
            break;
          case 5:
            k(15);
            break;
          case 3:
            k(13);
            break;
          case 1:
            F || k(11);
            break;
          case 2:
            k(12);
            break;
          case 6:
            k(16);
            break;
        }
        switch (b) {
          case 12:
          case 13:
            F ? k(10) : A2();
            break;
          case 16:
            k(1);
            break;
          case 15:
          case 14:
            break;
          default:
            return b;
        }
      }
    }
    r(T, "scanNext");
    function k(b, h2 = [], P = []) {
      if (a2(b), h2.length + P.length > 0) {
        let R2 = n.getToken();
        for (; R2 !== 17; ) {
          if (h2.indexOf(R2) !== -1) {
            T();
            break;
          } else if (P.indexOf(R2) !== -1) break;
          R2 = T();
        }
      }
    }
    r(k, "handleError");
    function N(b) {
      const h2 = n.getTokenValue();
      return b ? p2(h2) : (_2(h2), s2.push(h2)), T(), true;
    }
    r(N, "parseString");
    function V() {
      switch (n.getToken()) {
        case 11:
          const b = n.getTokenValue();
          let h2 = Number(b);
          isNaN(h2) && (k(2), h2 = 0), p2(h2);
          break;
        case 7:
          p2(null);
          break;
        case 8:
          p2(true);
          break;
        case 9:
          p2(false);
          break;
        default:
          return false;
      }
      return T(), true;
    }
    r(V, "parseLiteral");
    function z() {
      return n.getToken() !== 10 ? (k(3, [], [2, 5]), false) : (N(false), n.getToken() === 6 ? (j(":"), T(), S() || k(4, [], [2, 5])) : k(5, [], [2, 5]), s2.pop(), true);
    }
    r(z, "parseProperty");
    function G() {
      w2(), T();
      let b = false;
      for (; n.getToken() !== 2 && n.getToken() !== 17; ) {
        if (n.getToken() === 5) {
          if (b || k(4, [], []), j(","), T(), n.getToken() === 2 && L) break;
        } else b && k(6, [], []);
        z() || k(4, [], [2, 5]), b = true;
      }
      return y(), n.getToken() !== 2 ? k(7, [2], []) : T(), true;
    }
    r(G, "parseObject");
    function Q() {
      $(), T();
      let b = true, h2 = false;
      for (; n.getToken() !== 4 && n.getToken() !== 17; ) {
        if (n.getToken() === 5) {
          if (h2 || k(4, [], []), j(","), T(), n.getToken() === 4 && L) break;
        } else h2 && k(6, [], []);
        b ? (s2.push(0), b = false) : s2[s2.length - 1]++, S() || k(4, [], [4, 5]), h2 = true;
      }
      return m2(), b || s2.pop(), n.getToken() !== 4 ? k(8, [4], []) : T(), true;
    }
    r(Q, "parseArray");
    function S() {
      switch (n.getToken()) {
        case 3:
          return Q();
        case 1:
          return G();
        case 10:
          return N(true);
        default:
          return V();
      }
    }
    return r(S, "parseValue"), T(), n.getToken() === 17 ? l.allowEmptyContent ? true : (k(4, [], []), false) : S() ? (n.getToken() !== 17 && k(9, [], []), true) : (k(4, [], []), false);
  }
  r(He, "visit");
  var me;
  (function(e) {
    e[e.None = 0] = "None", e[e.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 4] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 6] = "InvalidCharacter";
  })(me || (me = {}));
  var ve;
  (function(e) {
    e[e.OpenBraceToken = 1] = "OpenBraceToken", e[e.CloseBraceToken = 2] = "CloseBraceToken", e[e.OpenBracketToken = 3] = "OpenBracketToken", e[e.CloseBracketToken = 4] = "CloseBracketToken", e[e.CommaToken = 5] = "CommaToken", e[e.ColonToken = 6] = "ColonToken", e[e.NullKeyword = 7] = "NullKeyword", e[e.TrueKeyword = 8] = "TrueKeyword", e[e.FalseKeyword = 9] = "FalseKeyword", e[e.StringLiteral = 10] = "StringLiteral", e[e.NumericLiteral = 11] = "NumericLiteral", e[e.LineCommentTrivia = 12] = "LineCommentTrivia", e[e.BlockCommentTrivia = 13] = "BlockCommentTrivia", e[e.LineBreakTrivia = 14] = "LineBreakTrivia", e[e.Trivia = 15] = "Trivia", e[e.Unknown = 16] = "Unknown", e[e.EOF = 17] = "EOF";
  })(ve || (ve = {}));
  var Xe = Ze;
  var be;
  (function(e) {
    e[e.InvalidSymbol = 1] = "InvalidSymbol", e[e.InvalidNumberFormat = 2] = "InvalidNumberFormat", e[e.PropertyNameExpected = 3] = "PropertyNameExpected", e[e.ValueExpected = 4] = "ValueExpected", e[e.ColonExpected = 5] = "ColonExpected", e[e.CommaExpected = 6] = "CommaExpected", e[e.CloseBraceExpected = 7] = "CloseBraceExpected", e[e.CloseBracketExpected = 8] = "CloseBracketExpected", e[e.EndOfFileExpected = 9] = "EndOfFileExpected", e[e.InvalidCommentToken = 10] = "InvalidCommentToken", e[e.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 14] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 16] = "InvalidCharacter";
  })(be || (be = {}));
  var pe = r((e, t2) => {
    const l = Je(t2, e, "utf8");
    try {
      return JSON.parse(l);
    } catch {
      return Xe(l);
    }
  }, "readJsonc");
  var ne = /* @__PURE__ */ Symbol("implicitBaseUrl");
  var D = "${configDir}";
  var Ye = r(() => {
    const { findPnpApi: e } = import_node_module.default;
    return e && e(process.cwd());
  }, "getPnpApi");
  var te = r((e, t2, l, n) => {
    const s2 = `resolveFromPackageJsonPath:${e}:${t2}:${l}`;
    if (n != null && n.has(s2)) return n.get(s2);
    const o = pe(e, n);
    if (!o) return;
    let i = t2 || "tsconfig.json";
    if (!l && o.exports) try {
      const [f2] = v(o.exports, t2, ["require", "types"]);
      i = f2;
    } catch {
      return false;
    }
    else !t2 && o.tsconfig && (i = o.tsconfig);
    return i = import_node_path5.default.join(e, "..", i), n == null || n.set(s2, i), i;
  }, "resolveFromPackageJsonPath");
  var se = "package.json";
  var le = "tsconfig.json";
  var qe = r((e, t2, l) => {
    var n;
    let s2 = e;
    if (e === ".." && (s2 = import_node_path5.default.join(s2, le)), e[0] === "." && (s2 = import_node_path5.default.resolve(t2, s2)), import_node_path5.default.isAbsolute(s2)) {
      if (B(l, s2)) {
        if (H(l, s2).isFile()) return s2;
      } else if (!s2.endsWith(".json")) {
        const m2 = `${s2}.json`;
        if (B(l, m2)) return m2;
      }
      return;
    }
    const [o, ...i] = e.split("/"), f2 = o[0] === "@" ? `${o}/${i.shift()}` : o, u2 = i.join("/"), c = Ye();
    if (c) {
      const { resolveRequest: m2 } = c;
      try {
        if (f2 === e) {
          const p2 = m2(import_node_path5.default.join(f2, se), t2);
          if (p2) {
            const j = te(p2, u2, false, l);
            if (j && B(l, j)) return j;
          }
        } else {
          let p2;
          try {
            p2 = m2(e, t2, { extensions: [".json"] });
          } catch {
            p2 = m2(import_node_path5.default.join(e, le), t2);
          }
          if (p2) return p2;
        }
      } catch {
      }
    }
    const g = C(import_node_path5.default.resolve(t2), import_node_path5.default.join("node_modules", f2), l);
    if (!g || !((n = H(l, g)) != null && n.isDirectory())) return;
    const w2 = ze(l, g), _2 = import_node_path5.default.join(w2, se);
    if (B(l, _2)) {
      const m2 = te(_2, u2, false, l);
      if (m2 === false) return;
      if (m2 && B(l, m2) && H(l, m2).isFile()) return m2;
    }
    const y = import_node_path5.default.join(w2, u2), $ = y.endsWith(".json");
    if (!$) {
      const m2 = `${y}.json`;
      if (B(l, m2)) return m2;
    }
    if (B(l, y)) {
      if (H(l, y).isDirectory()) {
        const m2 = import_node_path5.default.join(y, se);
        if (B(l, m2)) {
          const j = te(m2, "", true, l);
          if (j && B(l, j)) return j;
        }
        const p2 = import_node_path5.default.join(y, le);
        if (B(l, p2)) return p2;
      } else if ($) return y;
    }
  }, "resolveExtendsPath");
  var oe = r((e, t2) => ke(import_node_path5.default.relative(e, t2)), "pathRelative");
  var ie = r((e, t2) => import_node_path5.default.isAbsolute(t2) ? oe(e, t2) : ke(t2), "relativizeToConfig");
  var Te = ["files", "include", "exclude"];
  var Ae = ["excludeDirectories", "excludeFiles"];
  var x = r((e, t2, l) => {
    const n = import_node_path5.default.resolve(t2, l), s2 = import_node_path5.default.relative(e, n);
    return I2(s2) || "./";
  }, "resolveAndRelativize");
  var Ke = r((e, t2, l) => {
    const n = import_node_path5.default.relative(e, t2);
    if (!n || import_node_path5.default.isAbsolute(l)) return l;
    const s2 = l.startsWith("./") ? l.slice(2) : l;
    return I2(`${n}/${s2}`);
  }, "prefixPattern");
  var Oe = r((e, t2, l, n) => {
    const s2 = qe(e, t2, n);
    if (!s2) throw new Error(`File '${e}' not found.`);
    if (l.has(s2)) throw new Error(`Circularity detected while resolving configuration: ${s2}`);
    l.add(s2);
    const o = import_node_path5.default.dirname(s2), i = ye(s2, n, l, true);
    delete i.references;
    const { compilerOptions: f2 } = i;
    if (f2) {
      const { baseUrl: u2 } = f2;
      u2 && !u2.startsWith(D) && (f2.baseUrl = x(t2, o, u2));
      const { outDir: c } = f2;
      c && !c.startsWith(D) && (f2.outDir = x(t2, o, c));
      const { declarationDir: g } = f2;
      g && !g.startsWith(D) && (f2.declarationDir = x(t2, o, g));
      const { rootDir: w2 } = f2;
      w2 && !w2.startsWith(D) && (f2.rootDir = x(t2, o, w2));
      const { outFile: _2 } = f2;
      _2 && !_2.startsWith(D) && (f2.outFile = x(t2, o, _2));
      const { tsBuildInfoFile: y } = f2;
      y && !y.startsWith(D) && (f2.tsBuildInfoFile = x(t2, o, y));
      const { rootDirs: $ } = f2;
      $ && (f2.rootDirs = $.map((p2) => p2.startsWith(D) ? p2 : x(t2, o, p2)));
      const { typeRoots: m2 } = f2;
      m2 && (f2.typeRoots = m2.map((p2) => p2.startsWith(D) ? p2 : x(t2, o, p2)));
    }
    for (const u2 of Te) {
      const c = i[u2];
      c && (i[u2] = c.map((g) => g.startsWith(D) ? g : Ke(t2, o, g)));
    }
    return i;
  }, "resolveExtends");
  var _e = ["outDir", "declarationDir"];
  var ye = r((e, t2, l = /* @__PURE__ */ new Set(), n = false) => {
    let s2;
    try {
      s2 = pe(e, t2) || {};
    } catch {
      throw new Error(`Cannot resolve tsconfig at path: ${e}`);
    }
    if (typeof s2 != "object") throw new SyntaxError(`Failed to parse tsconfig at: ${e}`);
    const o = import_node_path5.default.dirname(e);
    if (s2.compilerOptions) {
      const { compilerOptions: i } = s2;
      i.paths && !i.baseUrl && (i[ne] = o);
    }
    if (s2.extends) {
      const i = Array.isArray(s2.extends) ? s2.extends : [s2.extends];
      delete s2.extends;
      for (const f2 of i.reverse()) {
        const u2 = Oe(f2, o, new Set(l), t2), c = { ...u2, ...s2, compilerOptions: { ...u2.compilerOptions, ...s2.compilerOptions } };
        u2.watchOptions && (c.watchOptions = { ...u2.watchOptions, ...s2.watchOptions }), s2 = c;
      }
    }
    if (s2.compilerOptions) {
      const { compilerOptions: i } = s2, f2 = ["baseUrl", "rootDir", "outFile", "tsBuildInfoFile"];
      for (const u2 of f2) {
        const c = i[u2];
        if (c && !c.startsWith(D)) {
          const g = import_node_path5.default.resolve(o, c), w2 = oe(o, g);
          i[u2] = w2;
        }
      }
      for (const u2 of _e) {
        let c = i[u2];
        c && (!n && !Array.isArray(s2.exclude) && (s2.exclude = _e.map((g) => i[g]).filter(Boolean)), c.startsWith(D) || (c = ie(o, c)), i[u2] = c);
      }
    } else s2.compilerOptions = {};
    if (s2.include && (s2.include = s2.include.map(I2)), s2.files && (s2.files = s2.files.map((i) => i.startsWith(D) ? i : ie(o, i))), s2.watchOptions) {
      const { watchOptions: i } = s2;
      for (const f2 of Ae) {
        const u2 = i[f2];
        u2 && (i[f2] = u2.map((c) => c.startsWith(D) ? c : I2(import_node_path5.default.resolve(o, c))));
      }
      i.watchFile && (i.watchFile = i.watchFile.toLowerCase()), i.watchDirectory && (i.watchDirectory = i.watchDirectory.toLowerCase()), i.fallbackPolling && (i.fallbackPolling = i.fallbackPolling.toLowerCase());
    }
    return s2;
  }, "_parseTsconfig");
  var J = r((e, t2) => {
    if (e.startsWith(D)) return I2(import_node_path5.default.resolve(t2, `./${e.slice(D.length)}`));
  }, "interpolateConfigDir");
  var Ce = ["outDir", "declarationDir", "outFile", "rootDir", "baseUrl", "tsBuildInfoFile"];
  var en = r((e) => {
    var t2, l, n, s2, o, i, f2, u2, c, g, w2, _2, y, $, m2, p2, j, A2, a2, F, L, T, k, N, V, z, G, Q, S, b, h2, P, R2;
    if (e.strict) {
      const d2 = ["noImplicitAny", "noImplicitThis", "strictNullChecks", "strictFunctionTypes", "strictBindCallApply", "strictPropertyInitialization", "strictBuiltinIteratorReturn", "alwaysStrict", "useUnknownInCatchVariables"];
      for (const E2 of d2) e[E2] === void 0 && (e[E2] = true);
    }
    if (e.composite && ((t2 = e.declaration) != null || (e.declaration = true), (l = e.incremental) != null || (e.incremental = true)), e.target) {
      let d2 = e.target.toLowerCase();
      d2 === "es2015" && (d2 = "es6"), e.target = d2, d2 === "esnext" && ((n = e.module) != null || (e.module = "es6"), (s2 = e.useDefineForClassFields) != null || (e.useDefineForClassFields = true)), (d2 === "es6" || d2 === "es2016" || d2 === "es2017" || d2 === "es2018" || d2 === "es2019" || d2 === "es2020" || d2 === "es2021" || d2 === "es2022" || d2 === "es2023" || d2 === "es2024") && ((o = e.module) != null || (e.module = "es6")), (d2 === "es2022" || d2 === "es2023" || d2 === "es2024") && ((i = e.useDefineForClassFields) != null || (e.useDefineForClassFields = true));
    }
    if (e.module) {
      let d2 = e.module.toLowerCase();
      if (d2 === "es2015" && (d2 = "es6"), e.module = d2, (d2 === "es6" || d2 === "es2020" || d2 === "es2022" || d2 === "esnext" || d2 === "none" || d2 === "system" || d2 === "umd" || d2 === "amd") && ((f2 = e.moduleResolution) != null || (e.moduleResolution = "classic")), d2 === "system" && ((u2 = e.allowSyntheticDefaultImports) != null || (e.allowSyntheticDefaultImports = true)), (d2 === "node16" || d2 === "node18" || d2 === "node20" || d2 === "nodenext" || d2 === "preserve") && ((c = e.esModuleInterop) != null || (e.esModuleInterop = true), (g = e.allowSyntheticDefaultImports) != null || (e.allowSyntheticDefaultImports = true)), (d2 === "node16" || d2 === "node18" || d2 === "node20" || d2 === "nodenext") && ((w2 = e.moduleDetection) != null || (e.moduleDetection = "force")), d2 === "node16" && ((_2 = e.target) != null || (e.target = "es2022"), (y = e.moduleResolution) != null || (e.moduleResolution = "node16")), d2 === "node18" && (($ = e.target) != null || (e.target = "es2022"), (m2 = e.moduleResolution) != null || (e.moduleResolution = "node16")), d2 === "node20" && ((p2 = e.target) != null || (e.target = "es2023"), (j = e.moduleResolution) != null || (e.moduleResolution = "node16"), (A2 = e.resolveJsonModule) != null || (e.resolveJsonModule = true)), d2 === "nodenext" && ((a2 = e.target) != null || (e.target = "esnext"), (F = e.moduleResolution) != null || (e.moduleResolution = "nodenext"), (L = e.resolveJsonModule) != null || (e.resolveJsonModule = true)), d2 === "node16" || d2 === "node18" || d2 === "node20" || d2 === "nodenext") {
        const E2 = e.target;
        (E2 === "es3" || E2 === "es2022" || E2 === "es2023" || E2 === "es2024" || E2 === "esnext") && ((T = e.useDefineForClassFields) != null || (e.useDefineForClassFields = true));
      }
      d2 === "preserve" && ((k = e.moduleResolution) != null || (e.moduleResolution = "bundler"));
    }
    if (e.moduleResolution) {
      let d2 = e.moduleResolution.toLowerCase();
      d2 === "node" && (d2 = "node10"), e.moduleResolution = d2, (d2 === "node16" || d2 === "nodenext" || d2 === "bundler") && ((N = e.resolvePackageJsonExports) != null || (e.resolvePackageJsonExports = true), (V = e.resolvePackageJsonImports) != null || (e.resolvePackageJsonImports = true)), d2 === "bundler" && ((z = e.allowSyntheticDefaultImports) != null || (e.allowSyntheticDefaultImports = true), (G = e.resolveJsonModule) != null || (e.resolveJsonModule = true));
    }
    e.jsx && (e.jsx = e.jsx.toLowerCase()), e.moduleDetection && (e.moduleDetection = e.moduleDetection.toLowerCase()), e.importsNotUsedAsValues && (e.importsNotUsedAsValues = e.importsNotUsedAsValues.toLowerCase()), e.newLine && (e.newLine = e.newLine.toLowerCase()), e.esModuleInterop && ((Q = e.allowSyntheticDefaultImports) != null || (e.allowSyntheticDefaultImports = true)), e.verbatimModuleSyntax && ((S = e.isolatedModules) != null || (e.isolatedModules = true), (b = e.preserveConstEnums) != null || (e.preserveConstEnums = true)), e.isolatedModules && ((h2 = e.preserveConstEnums) != null || (e.preserveConstEnums = true)), e.rewriteRelativeImportExtensions && ((P = e.allowImportingTsExtensions) != null || (e.allowImportingTsExtensions = true)), e.lib && (e.lib = e.lib.map((d2) => d2.toLowerCase())), e.checkJs && ((R2 = e.allowJs) != null || (e.allowJs = true));
  }, "normalizeCompilerOptions");
  var re2 = r((e, t2 = /* @__PURE__ */ new Map()) => {
    const l = import_node_path5.default.resolve(e), n = ye(l, t2), s2 = import_node_path5.default.dirname(l), { compilerOptions: o } = n;
    if (o) {
      for (const u2 of Ce) {
        const c = o[u2];
        if (c) {
          const g = J(c, s2);
          o[u2] = g ? oe(s2, g) : c;
        }
      }
      for (const u2 of ["rootDirs", "typeRoots"]) {
        const c = o[u2];
        c && (o[u2] = c.map((g) => {
          var w2;
          return ie(s2, (w2 = J(g, s2)) != null ? w2 : g);
        }));
      }
      const { paths: f2 } = o;
      if (f2) for (const u2 of Object.keys(f2)) f2[u2] = f2[u2].map((c) => {
        var g;
        return (g = J(c, s2)) != null ? g : c;
      });
      en(o);
    }
    for (const f2 of Te) {
      const u2 = n[f2];
      u2 && (n[f2] = u2.map((c) => {
        var g;
        return (g = J(c, s2)) != null ? g : c;
      }));
    }
    const { watchOptions: i } = n;
    if (i) for (const f2 of Ae) {
      const u2 = i[f2];
      u2 && (i[f2] = u2.map((c) => {
        var g;
        return (g = J(c, s2)) != null ? g : c;
      }));
    }
    return n;
  }, "parseTsconfig");
  var nn = Object.defineProperty;
  var Y = r((e, t2) => nn(e, "name", { value: t2, configurable: true }), "s");
  var Fe = Y((e) => {
    let t2 = "";
    for (let l = 0; l < e.length; l += 1) {
      const n = e[l], s2 = n.toUpperCase();
      t2 += n === s2 ? n.toLowerCase() : s2;
    }
    return t2;
  }, "invertCase");
  var ue = /* @__PURE__ */ new Map();
  var he = Y((e, t2) => {
    const l = import_path.default.join(e, `.is-fs-case-sensitive-test-${process.pid}`);
    try {
      return t2.writeFileSync(l, ""), !t2.existsSync(Fe(l));
    } finally {
      try {
        t2.unlinkSync(l);
      } catch {
      }
    }
  }, "checkDirectoryCaseWithWrite");
  var tn = Y((e, t2, l) => {
    try {
      return he(e, l);
    } catch (n) {
      if (t2 === void 0) return he(import_os.default.tmpdir(), l);
      throw n;
    }
  }, "checkDirectoryCaseWithFallback");
  var sn = Y((e, t2 = import_fs2.default, l = true) => {
    const n = e != null ? e : process.cwd();
    if (l && ue.has(n)) return ue.get(n);
    let s2;
    const o = Fe(n);
    return o !== n && t2.existsSync(n) ? s2 = !t2.existsSync(o) : s2 = tn(n, e, t2), l && ue.set(n, s2), s2;
  }, "isFsCaseSensitive");
  var fe = /^(?:\/\/[^/]*\/?|\\\\[^\\]*\\?|[/\\]|[a-zA-Z]:(?:[/\\]|$)|(file:\/\/(?:localhost)?\/[a-zA-Z](?::|%3[aA])(?:\/|$)|[\s\S]*?:\/\/[^/]*(?:\/|$)))/;
  var ln = r((e) => {
    var t2, l;
    return (l = (t2 = fe.exec(e)) == null ? void 0 : t2[0].length) != null ? l : 0;
  }, "getRootLength");
  var je = r((e) => fe.test(e), "pathIsAbsolute");
  var on = r((e) => {
    const t2 = fe.exec(e);
    return t2 !== null && t2[1] === void 0;
  }, "isRootedDiskPath");
  var Le = r((e) => /^\.\.?(?:$|[/\\])/.test(e), "pathIsRelative");
  var ae = r((e) => {
    if (!/\/\/|(?:^|\/)\.\.?(?:$|\/)/.test(e)) return e;
    const t2 = ln(e), { length: l } = e;
    let n, s2 = t2, o = t2;
    for (; o < l; ) {
      const i = o;
      for (; e[o] === "/" && o + 1 < l; ) o += 1;
      o > i && (n != null || (n = e.slice(0, i - 1)));
      let f2 = e.indexOf("/", o + 1);
      f2 === -1 && (f2 = l);
      const u2 = f2 - o;
      if (u2 === 1 && e[o] === ".") n != null || (n = e.slice(0, s2));
      else if (u2 === 2 && e.startsWith("..", o)) {
        const c = n != null ? n : e.slice(0, s2), g = c.lastIndexOf("/");
        n = g === -1 ? e.slice(0, t2) : c.slice(0, Math.max(t2, g));
      } else n === void 0 ? s2 = f2 : n += `${n.length === t2 ? "" : "/"}${e.slice(o, f2)}`;
      o = f2 + 1;
    }
    return n === void 0 ? l > t2 && e.endsWith("//") ? e.slice(0, -1) : e : e.endsWith("/") && !n.endsWith("/") ? `${n}/` : n;
  }, "normalizeRootedPath");
  var q = r((e, t2) => {
    const l = t2.replaceAll("\\", "/");
    if (je(l)) return ae(l);
    const n = e.replaceAll("\\", "/");
    return ae(l ? `${n.endsWith("/") ? n : `${n}/`}${l}` : n);
  }, "resolvePath");
  var ce = { ts: [".ts", ".tsx", ".d.ts"], cts: [".cts", ".d.cts"], mts: [".mts", ".d.mts"] };
  var rn = r((e) => {
    const t2 = [...ce.ts], l = [...ce.cts], n = [...ce.mts];
    return e != null && e.allowJs && (t2.push(".js", ".jsx"), l.push(".cjs"), n.push(".mjs")), [...t2, ...l, ...n];
  }, "getSupportedExtensions");
  var un = r((e) => {
    const t2 = [];
    if (!e) return t2;
    const { outDir: l, declarationDir: n } = e;
    return l && t2.push(l), n && t2.push(n), t2;
  }, "getDefaultExcludeSpec");
  var $e = r((e) => e.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`), "escapeForRegexp");
  var fn = ["node_modules", "bower_components", "jspm_packages"];
  var ge = `(?!(${fn.join("|")})(/|$))`;
  var an = /(?:^|\/)[^.*?]+$/;
  var De = "**/*";
  var cn = /(?<=[^/])\/+$/;
  var gn = /(?:^|\/)\*\*$/;
  var dn = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
  var K = "[^/]";
  var O2 = "[^./]";
  var Ie = process.platform === "win32";
  var Be = r(({ config: e, path: t2 }, l = sn()) => {
    if ("extends" in e) throw new Error("tsconfig#extends must be resolved. Use getTsconfig or parseTsconfig to resolve it.");
    if (!import_node_path5.default.isAbsolute(t2)) throw new Error("The tsconfig path must be absolute");
    Ie && (t2 = I2(t2));
    const n = import_node_path5.default.dirname(t2), { files: s2, include: o, exclude: i, compilerOptions: f2 } = e, u2 = r((A2) => q(n, A2).replace(cn, ""), "resolvePattern"), c = r((A2) => l ? A2 : A2.replaceAll(dn, (a2) => a2.toLowerCase()), "canonicalizePath"), g = s2 && new Set(s2.map((A2) => c(u2(A2)))), w2 = rn(f2), _2 = l ? "" : "i", $ = (i || un(f2)).map((A2) => {
      const a2 = u2(A2), F = $e(a2).replaceAll(String.raw`\*\*/`, "(.+/)?").replaceAll(String.raw`\*`, `${K}*`).replaceAll(String.raw`\?`, K);
      return new RegExp(`^${F}($|/)`, _2);
    }), m2 = s2 || o ? o : [De], p2 = m2 == null ? void 0 : m2.filter((A2) => !gn.test(u2(A2))), j = p2 ? p2.map((A2) => {
      let a2 = u2(A2);
      an.test(a2) && (a2 = q(a2, De));
      const F = $e(a2).replaceAll(String.raw`/\*\*`, `(/${ge}${O2}${K}*)*?`).replaceAll(/(\/)?\\\*/g, (L, T) => {
        const k = `(${O2}|(\\.(?!min\\.js$))?)*`;
        return T ? `/${ge}${O2}${k}` : k;
      }).replaceAll(/(\/)?\\\?/g, (L, T) => T ? `/${ge}${O2}` : K);
      return new RegExp(`^${F}$`, _2);
    }) : void 0;
    return (A2) => {
      if (!import_node_path5.default.isAbsolute(A2)) throw new Error("filePath must be absolute");
      if (Ie && (A2 = I2(A2)), g != null && g.has(c(A2))) return e;
      if (!(!w2.some((a2) => A2.endsWith(a2)) || $.some((a2) => a2.test(A2))) && j && j.some((a2) => a2.test(A2))) return e;
    };
  }, "createFilesMatcher");
  var Ee = r((e, t2, l) => {
    const n = import_node_path5.default.resolve(e);
    let s2 = I2(e);
    for (; ; ) {
      const o = C(s2, t2, l);
      if (!o) return;
      const i = import_node_path5.default.resolve(o), f2 = re2(i, l), u2 = { path: I2(i), config: f2 };
      if (Be(u2)(n)) return u2;
      const g = import_node_path5.default.dirname(o), w2 = import_node_path5.default.dirname(g);
      if (w2 === g) return;
      s2 = w2;
    }
  }, "findConfigApplicable");
  var xe = r((e = process.cwd(), t2 = "tsconfig.json", l = /* @__PURE__ */ new Map(), n = false) => {
    var s2;
    return n ? (s2 = Ee(e, t2, l)) == null ? void 0 : s2.path : C(I2(e), t2, l);
  }, "findTsconfig");
  var kn = r((e = process.cwd(), t2 = "tsconfig.json", l = /* @__PURE__ */ new Map(), n = false) => {
    var s2;
    if (!n) {
      const o = xe(e, t2, l);
      if (!o) return null;
      const i = re2(o, l);
      return { path: o, config: i };
    }
    return (s2 = Ee(e, t2, l)) != null ? s2 : null;
  }, "getTsconfig");
  var wn = /\*/g;
  var Re = r((e, t2) => {
    const l = e.match(wn);
    if (l && l.length > 1) throw new Error(t2);
  }, "assertStarCount");
  var mn = r((e) => {
    if (e.includes("*")) {
      const [t2, l] = e.split("*");
      return { prefix: t2, suffix: l };
    }
    return e;
  }, "parsePattern");
  var vn = r(({ prefix: e, suffix: t2 }, l) => l.length >= e.length + t2.length && l.startsWith(e) && l.endsWith(t2), "isPatternMatch");
  var bn = r((e, t2) => Object.entries(e).map(([l, n]) => (Re(l, `Pattern '${l}' can have at most one '*' character.`), { pattern: mn(l), substitutions: n.map((s2) => {
    if (Re(s2, `Substitution '${s2}' in pattern '${l}' can have at most one '*' character.`), t2 === void 0 && !Le(s2) && !je(s2)) throw new Error("Non-relative paths are not allowed when 'baseUrl' is not set. Did you forget a leading './'?");
    return s2;
  }) })), "parsePaths");
  var pn = r((e) => {
    const { compilerOptions: t2 } = e.config;
    if (!t2) return null;
    const { baseUrl: l, paths: n } = t2;
    if (l === void 0 && !n) return null;
    const s2 = ne in t2 && t2[ne], o = q(import_node_path5.default.resolve(import_node_path5.default.dirname(e.path)), l || s2 || "."), i = n ? bn(n, l) : [], f2 = r((g) => q(o, g), "toCandidate"), u2 = /* @__PURE__ */ new Map(), c = [];
    for (const { pattern: g, substitutions: w2 } of i) typeof g == "string" ? u2.set(g, w2.map(f2)) : c.push({ pattern: g, substitutions: w2 });
    return (g) => {
      if (Le(g)) return [];
      const w2 = u2.get(g);
      if (w2) return w2.slice();
      let _2, y = -1;
      for (const m2 of c) vn(m2.pattern, g) && m2.pattern.prefix.length > y && (y = m2.pattern.prefix.length, _2 = m2);
      if (!_2) return l !== void 0 && !on(g) ? [f2(g)] : [];
      const $ = g.slice(_2.pattern.prefix.length, g.length - _2.pattern.suffix.length);
      return _2.substitutions.map((m2) => f2($ ? m2.replace("*", $) : m2));
    };
  }, "createPathsMatcher");

  // ../shared/src/supervisor/index.ts
  var import_object_hash = __toESM(require_object_hash(), 1);
  var isNonInteractive = import_is_ci.default || process.env.CLAUDE_CODE === "1" || !process.stdout.isTTY;
  var YARN_RUN_CACHE_FILENAME = "yarn.build.json";
  var DIVIDER_LENGTH = 80;
  var DIVIDER = "-".repeat(DIVIDER_LENGTH);
  var RunSupervisor = class {
    tracer = Tracer2.getInstance("yarn.build", PLUGIN_VERSION);
    project;
    configuration;
    pluginConfiguration;
    report;
    runCommand;
    cli;
    runLog;
    runGraph = new Graph();
    runLength = 0;
    runTargets = [];
    currentRunTarget;
    dryRun = false;
    ignoreRunCache = false;
    verbose = false;
    continueOnError = false;
    concurrency;
    limit;
    entrypoints = /* @__PURE__ */ new Set();
    excluded = /* @__PURE__ */ new Set();
    runReporter = new import_events.EventEmitter();
    ignoreDependencies = false;
    failFast = false;
    runReport = {
      mutex: pLimit(1),
      totalJobs: 0,
      skipCount: 0,
      successCount: 0,
      failCount: 0,
      ignoredCount: 0,
      workspaces: {},
      done: false
    };
    // built on first use, once the project's workspaces are final
    dependents;
    // the interactive progress display
    progress = new LiveRegion(() => ({
      columns: process.stdout.columns || 80,
      rows: process.stdout.rows || 24
    }));
    header = "";
    nextUnitOfWork = [];
    errorLogFile;
    excludeWorkspacePredicate;
    checkIfRunIsRequiredCache = {};
    planCache = {};
    hasSetup = false;
    // set by setup(); progress is reported while the run is planned
    planning;
    // set when SIGINT or SIGTERM arrives during a run
    interrupted = false;
    constructor({
      project,
      report,
      runCommand,
      cli,
      configuration,
      pluginConfiguration,
      dryRun,
      ignoreRunCache,
      verbose,
      concurrency,
      continueOnError,
      excludeWorkspacePredicate,
      ignoreDependencies,
      failFast
    }) {
      const resolvedConcurrency = concurrency ?? (0, import_os2.cpus)().length;
      this.configuration = configuration;
      this.pluginConfiguration = pluginConfiguration;
      this.project = project;
      this.report = report;
      this.runCommand = runCommand;
      this.cli = cli;
      this.dryRun = dryRun;
      this.ignoreRunCache = ignoreRunCache;
      this.verbose = verbose;
      this.concurrency = resolvedConcurrency;
      this.continueOnError = continueOnError;
      this.limit = pLimit(resolvedConcurrency);
      this.excludeWorkspacePredicate = excludeWorkspacePredicate;
      if (this.verbose) {
        this.errorLogFile = import_fslib2.xfs.createWriteStream(this.getRunErrorPath(), {
          flags: "a"
        });
      }
      this.ignoreDependencies = ignoreDependencies;
      this.failFast = failFast;
    }
    async setup() {
      this.runLog = await this.readRunLog();
      this.setupRunReporter();
      const now = Date.now();
      this.planning = { started: now, reported: now, checked: 0, toRun: 0 };
      if (!isNonInteractive) {
        process.once("exit", () => process.stdout.write(SHOW_CURSOR));
      }
      this.hasSetup = true;
    }
    // Called once per planned workspace. Prints how far planning has got, at
    // most every 100ms on a terminal and every 5s otherwise.
    reportPlanning(rerun) {
      const planning = this.planning;
      if (!planning) {
        return;
      }
      planning.checked += 1;
      if (rerun) {
        planning.toRun += 1;
      }
      const now = Date.now();
      if (now - planning.reported < (isNonInteractive ? 5e3 : 100)) {
        return;
      }
      planning.reported = now;
      const status = Printer.planningStatus({
        command: this.runCommand,
        checked: planning.checked,
        toRun: planning.toRun,
        time: formatTimestampDifference(planning.started, now)
      });
      if (isNonInteractive) {
        process.stdout.write(status);
        return;
      }
      const frame = this.progress.render(
        status + this.grey(
          `Comparing each package's input files with .yarn/${YARN_RUN_CACHE_FILENAME}`
        ) + "\n"
      );
      if (frame !== "") {
        process.stdout.write(frame);
      }
    }
    getRunErrorPath() {
      return import_fslib2.ppath.resolve(this.project.cwd, "yarn.build-error.log");
    }
    getRunLogPath() {
      return import_fslib2.ppath.resolve(
        this.project.cwd,
        ".yarn",
        YARN_RUN_CACHE_FILENAME
      );
    }
    async readRunLog() {
      const runLog = /* @__PURE__ */ new Map();
      try {
        const runLogFile = await import_fslib2.xfs.readJsonPromise(
          this.getRunLogPath()
        );
        if (runLogFile && runLogFile.packages) {
          for (const id in runLogFile.packages) {
            runLog.set(id, {
              checksum: runLogFile.packages[id].checksum,
              status: runLogFile.packages[id].status,
              rerun: runLogFile.packages[id].rerun,
              command: this.runCommand
            });
          }
        }
      } catch {
      }
      return runLog;
    }
    async saveRunLog() {
      if (!this.runLog) {
        return;
      }
      let runLogFileOnDisk;
      try {
        runLogFileOnDisk = await import_fslib2.xfs.readJsonPromise(this.getRunLogPath());
      } catch {
      }
      const runLogFile = {
        comment: "This is an auto-generated file, it keeps track of whats been built. This is a local file, don't store this in version control.",
        packages: {
          ...runLogFileOnDisk && runLogFileOnDisk.packages
        }
      };
      for (const [id] of this.runLog) {
        runLogFile.packages[id] = {
          ...runLogFile.packages[id],
          ...this.runLog.get(id)
        };
      }
      await import_fslib2.xfs.writeJsonPromise(this.getRunLogPath(), runLogFile);
    }
    setupRunReporter = () => {
      this.runReporter.on(
        "pending" /* pending */,
        (relativeCwd, locator, name) => {
          this.runReport.mutex(() => {
            this.runReport.workspaces[relativeCwd] = {
              name,
              stdout: [],
              stderr: [],
              done: false,
              fail: false,
              locator
            };
          });
        }
      );
      this.runReporter.on(
        "start" /* start */,
        (relativeCwd, locator, name, runScript) => {
          this.runReport.mutex(() => {
            this.runReport.workspaces[relativeCwd] = {
              ...this.runReport.workspaces[relativeCwd],
              start: Date.now(),
              runScript,
              name,
              locator
            };
          });
        }
      );
      this.runReporter.on(
        "info" /* info */,
        (relativeCwd, message) => {
          this.runReport.mutex(() => {
            if (typeof message !== `undefined`) {
              this.runReport.workspaces[relativeCwd].stdout.push(message);
            }
          });
        }
      );
      this.runReporter.on(
        "error" /* error */,
        (relativeCwd, error) => {
          this.runReport.mutex(() => {
            if (typeof error !== `undefined`) {
              this.runReport.workspaces[relativeCwd].stderr.push(error);
            }
          });
        }
      );
      this.runReporter.on(
        "success" /* success */,
        (relativeCwd) => {
          this.runReport.mutex(() => {
            this.runReport.workspaces[relativeCwd] = {
              ...this.runReport.workspaces[relativeCwd],
              done: true
            };
            this.runReport.successCount++;
            const wrk = this.runReport.workspaces[relativeCwd];
            if (isNonInteractive) {
              const pkg = `\u2705 ${relativeCwd}`.padEnd(60);
              const timing = formatTimestampDifference(
                0,
                wrk.runtimeSeconds ?? 0
              ).padStart(19);
              process.stdout.write(`${pkg}${timing}
`);
            }
          });
        }
      );
      this.runReporter.on(
        "skipped" /* skipped */,
        (relativeCwd) => {
          this.runReport.mutex(() => {
            this.runReport.workspaces[relativeCwd].done = true;
            this.runReport.workspaces[relativeCwd].skipped = true;
            this.runReport.skipCount++;
            if (isNonInteractive) {
              const pkg = `\u23E9 ${relativeCwd} `.padEnd(60);
              const timing = `--`.padStart(19);
              process.stdout.write(`${pkg}${timing}
`);
            }
          });
        }
      );
      this.runReporter.on(
        "ignored" /* ignored */,
        (relativeCwd) => {
          this.runReport.mutex(() => {
            this.runReport.workspaces[relativeCwd].done = true;
            this.runReport.workspaces[relativeCwd].ignored = true;
            this.runReport.ignoredCount++;
            const wrk = this.runReport.workspaces[relativeCwd];
            const l = this.runLog?.get(`${relativeCwd}#${this.runCommand}`);
            if (isNonInteractive) {
              const pkg = `[IGNORE${l?.exitCode ? `: ${l?.exitCode}` : ""}] ${wrk.name} `.padEnd(60);
              const timing = `--`.padStart(19);
              process.stdout.write(`${pkg}${timing}
`);
            }
          });
        }
      );
      this.runReporter.on(
        "fail" /* fail */,
        (relativeCwd, error) => {
          this.runReport.mutex(() => {
            if (typeof error !== `undefined`) {
              this.runReport.workspaces[relativeCwd].stderr.push(error);
            }
            this.runReport.workspaces[relativeCwd].done = true;
            this.runReport.workspaces[relativeCwd].fail = true;
            this.runReport.failCount++;
            const wrk = this.runReport.workspaces[relativeCwd];
            const l = this.runLog?.get(`${relativeCwd}#${this.runCommand}`);
            if (isNonInteractive) {
              const pkg = `\u274C ${relativeCwd}`.padEnd(50);
              const timing = `${l?.exitCode ? `(exit code: ${l?.exitCode})` : "\u2192"} ${formatTimestampDifference(
                0,
                wrk.runtimeSeconds ?? 0
              )}`.padStart(29);
              process.stdout.write(`${pkg}${timing}
`);
            }
          });
        }
      );
    };
    // Add a run target to the run graph
    // we may call this function multiple times per package when discovering the
    // full run graph
    async addRunTarget(workspace) {
      if (this.excluded.has(workspace)) {
        return;
      }
      if (this.excludeWorkspacePredicate(workspace)) {
        this.excluded.add(workspace);
        return;
      }
      try {
        if (typeof workspace.manifest.scripts.get(this.runCommand) === `undefined`) {
          return;
        }
      } catch (err) {
        throw new Error(
          `Failed to read scripts from workspace at ${workspace.relativeCwd}. Check that its package.json is valid JSON: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err }
        );
      }
      const node = this.runGraph.addNode(workspace.relativeCwd);
      await this.plan(node, workspace);
    }
    // this function may be called more than once per package as the run graph
    // is constructed
    plan = async (node, workspace) => {
      if (!node) {
        throw new Error(
          "Internal error: lost reference to parent workspace. Please open an issue."
        );
      }
      if (typeof this.planCache[workspace.relativeCwd] !== `undefined`) {
        return this.planCache[workspace.relativeCwd];
      }
      this.runGraph.checkCyclical(node);
      let rerun = false;
      let rerunParent = false;
      if (this.ignoreDependencies === false) {
        try {
          for (const dependencyType of import_core14.Manifest.hardDependencies) {
            for (const descriptor of workspace.manifest.getForScope(dependencyType).values()) {
              const depWorkspace = this.project.tryWorkspaceByDescriptor(descriptor);
              if (depWorkspace === null || this.excludeWorkspacePredicate(depWorkspace)) {
                continue;
              }
              if (typeof depWorkspace.manifest.scripts.get(this.runCommand) === `undefined`) {
                continue;
              }
              const dep = this.runGraph.addNode(depWorkspace.relativeCwd);
              node.addDependency(dep);
              this.runGraph.checkCyclical(dep);
              const depNeedsRun = await this.plan(dep, depWorkspace);
              if (depNeedsRun) {
                this.runGraph.addRunCallback(
                  dep,
                  this.createRunItem(depWorkspace)
                );
                rerunParent = true;
                this.excluded.delete(depWorkspace);
              }
            }
          }
        } catch (err) {
          if (err instanceof CyclicDependencyError) throw err;
          throw new Error(
            `Failed to read dependencies from workspace at ${workspace.relativeCwd}. Check that its package.json is valid JSON: ${err instanceof Error ? err.message : String(err)}`,
            { cause: err }
          );
        }
      }
      let hasChanges = false;
      if (workspace !== this.project.topLevelWorkspace) {
        hasChanges = await this.checkIfRunIsRequired(workspace);
      }
      this.runReporter.emit(
        "pending" /* pending */,
        workspace.relativeCwd,
        workspace.anchoredLocator
      );
      if (rerunParent || hasChanges) {
        rerun = true;
        this.runReporter.emit(
          "pending" /* pending */,
          workspace.relativeCwd,
          workspace.anchoredLocator,
          `${workspace.manifest.name?.scope ? `@${workspace.manifest.name?.scope}/` : ""}${workspace.manifest.name?.name}`
        );
        this.runGraph.addRunCallback(node, this.createRunItem(workspace));
        this.excluded.delete(workspace);
        this.entrypoints.add(node);
        this.runTargets.push(workspace);
      } else {
        const previousRunLog = this.runLog?.get(
          `${workspace.relativeCwd}#${this.runCommand}`
        );
        if (previousRunLog) {
          this.runLog?.set(`${workspace.relativeCwd}#${this.runCommand}`, {
            checksum: previousRunLog.checksum,
            status: "succeeded" /* succeeded */,
            rerun: false,
            command: this.runCommand
          });
        }
      }
      if (rerun) {
        this.dependents ??= new WorkspaceDependents(this.project);
        for (const dependentWorkspace of this.dependents.get(workspace)) {
          this.markWorkspaceForRerun(dependentWorkspace);
        }
        const dependencyWorkspaces = Array.from(
          workspace.getRecursiveWorkspaceDependencies()
        ).filter((w2) => this.isWorkspaceMarkedForRerun(w2));
        for (const dependencyWorkspace of dependencyWorkspaces) {
          for (const dependentWorkspace of this.dependents.get(
            dependencyWorkspace
          )) {
            this.markWorkspaceForRerun(dependentWorkspace);
          }
        }
      }
      this.planCache[workspace.relativeCwd] = rerun;
      this.reportPlanning(rerun);
      return rerun;
    };
    markWorkspaceForRerun(workspace) {
      if (typeof workspace.manifest.scripts.get(this.runCommand) === `undefined`) {
        return;
      }
      const previousRunLog = this.runLog?.get(
        `${workspace.relativeCwd}#${this.runCommand}`
      );
      this.runLog?.set(`${workspace.relativeCwd}#${this.runCommand}`, {
        checksum: previousRunLog?.checksum ?? "",
        status: "succeeded" /* succeeded */,
        rerun: true,
        command: this.runCommand
      });
    }
    isWorkspaceMarkedForRerun(workspace) {
      if (typeof workspace.manifest.scripts.get(this.runCommand) === `undefined`) {
        return false;
      }
      const previousRunLog = this.runLog?.get(
        `${workspace.relativeCwd}#${this.runCommand}`
      );
      return previousRunLog?.rerun ?? false;
    }
    async checkIfRunIsRequired(workspace) {
      if (typeof this.checkIfRunIsRequiredCache[workspace.relativeCwd] !== `undefined`) {
        return this.checkIfRunIsRequiredCache[workspace.relativeCwd];
      }
      if (typeof workspace.manifest.scripts.get(this.runCommand) !== `string`) {
        this.checkIfRunIsRequiredCache[workspace.relativeCwd] = false;
        return false;
      }
      let needsRun = false;
      if (this.ignoreRunCache) {
        needsRun = true;
      }
      const previousRunLog = this.runLog?.get(
        `${workspace.relativeCwd}#${this.runCommand}`
      );
      if (previousRunLog?.rerun) {
        needsRun = true;
      }
      for (const depWorkspace of workspace.getRecursiveWorkspaceDependencies()) {
        if (this.checkIfRunIsRequiredCache[depWorkspace.relativeCwd] === true) {
          needsRun = true;
          break;
        }
      }
      const workspaceConfiguration = getWorkspaceConfiguration(
        workspace.manifest.raw
      );
      const useExplicitInputPaths = workspaceConfiguration?.input != null;
      const useExplicitOutputPaths = typeof workspaceConfiguration?.output !== "undefined";
      const baseInputPaths = workspaceConfiguration.input ?? this.pluginConfiguration.folders.input;
      const ignoredInputPaths = /* @__PURE__ */ new Set();
      const inputPaths = new Set(
        Array.isArray(baseInputPaths) ? baseInputPaths : [baseInputPaths]
      );
      const baseOutputPaths = workspaceConfiguration.output ?? [];
      const outputPaths = new Set(
        Array.isArray(baseOutputPaths) ? baseOutputPaths : [baseOutputPaths]
      );
      if (!useExplicitOutputPaths) {
        if (typeof workspace?.manifest?.raw?.bin === "string") {
          outputPaths.add(workspace.manifest.raw.bin);
        } else if (typeof workspace?.manifest?.raw?.directories?.bin === "string") {
          outputPaths.add(workspace.manifest.raw.directories.bin);
        } else if (typeof workspace?.manifest?.raw?.files === "string") {
          outputPaths.add(workspace.manifest.raw.files);
        } else if (Array.isArray(workspace?.manifest?.raw?.files)) {
          workspace.manifest.raw.files.forEach((p2) => p2 && outputPaths.add(p2));
        } else if (typeof workspace?.manifest?.raw?.main === "string") {
          outputPaths.add(workspace.manifest.raw.main);
        }
      }
      if (!useExplicitInputPaths || !useExplicitOutputPaths) {
        try {
          const tsconfigFile = workspaceConfiguration.tsconfig ?? "tsconfig.json";
          const tsconfigAbsolutePath = import_fslib2.xfs.pathUtils.join(
            workspace.cwd,
            import_fslib2.npath.toPortablePath(tsconfigFile)
          );
          const tsconfigExists = await import_fslib2.xfs.existsPromise(tsconfigAbsolutePath);
          if (tsconfigExists) {
            const tsconfig = re2(
              import_fslib2.npath.fromPortablePath(tsconfigAbsolutePath)
            );
            const tsConfigAbsoluteDirPath = import_fslib2.ppath.dirname(tsconfigAbsolutePath);
            if (!useExplicitInputPaths) {
              if (tsconfig.compilerOptions?.incremental) {
                const tsBuildInfoFile = tsconfig.compilerOptions.tsBuildInfoFile ?? `${import_fslib2.ppath.basename(
                  tsconfigAbsolutePath,
                  import_fslib2.ppath.extname(tsconfigAbsolutePath)
                )}.tsbuildinfo`;
                const tsBuildInfoAbsoluteFilePath = import_fslib2.ppath.join(
                  tsConfigAbsoluteDirPath,
                  import_fslib2.npath.toPortablePath(tsBuildInfoFile)
                );
                const tsBuildInfoRelativeFilePath = import_fslib2.ppath.relative(
                  workspace.cwd,
                  tsBuildInfoAbsoluteFilePath
                );
                ignoredInputPaths.add(tsBuildInfoRelativeFilePath);
              }
              tsconfig.include?.forEach((file) => {
                const absoluteFilePath = import_fslib2.ppath.join(
                  tsConfigAbsoluteDirPath,
                  import_fslib2.npath.toPortablePath(file)
                );
                const relativeFilePath = import_fslib2.ppath.relative(
                  workspace.cwd,
                  absoluteFilePath
                );
                inputPaths.add(relativeFilePath);
              });
              tsconfig.exclude?.forEach((file) => {
                const absoluteFilePath = import_fslib2.ppath.join(
                  tsConfigAbsoluteDirPath,
                  import_fslib2.npath.toPortablePath(file)
                );
                const relativeFilePath = import_fslib2.ppath.relative(
                  workspace.cwd,
                  absoluteFilePath
                );
                ignoredInputPaths.add(relativeFilePath);
              });
            }
            if (!useExplicitOutputPaths && tsconfig.compilerOptions?.outDir != null) {
              const absoluteFilePath = import_fslib2.ppath.join(
                tsConfigAbsoluteDirPath,
                import_fslib2.npath.toPortablePath(
                  import_fslib2.npath.toPortablePath(tsconfig.compilerOptions.outDir)
                )
              );
              const relativeFilePath = import_fslib2.ppath.relative(
                workspace.cwd,
                absoluteFilePath
              );
              outputPaths.add(relativeFilePath);
            }
          }
        } catch (err) {
          console.warn(workspace.relativeCwd, "\n", err);
        }
      }
      if (outputPaths.size === 0) {
        if (Array.isArray(this.pluginConfiguration.folders.output)) {
          this.pluginConfiguration.folders.output.forEach(
            (p2) => p2 && outputPaths.add(p2)
          );
        } else if (typeof this.pluginConfiguration.folders.output === `string`) {
          outputPaths.add(this.pluginConfiguration.folders.output);
        }
      }
      {
        const ignorePaths = [
          .../* @__PURE__ */ new Set(["node_modules", ...outputPaths, ...ignoredInputPaths])
        ].map((p2) => import_fslib2.npath.toPortablePath(p2));
        const srcPaths = [...inputPaths].map((p2) => import_fslib2.npath.toPortablePath(p2));
        await this.runReport.mutex(async () => {
          try {
            const currentHash = await getHashForPaths(
              workspace.cwd,
              srcPaths,
              ignorePaths
            );
            if (previousRunLog?.checksum !== currentHash) {
              needsRun = true;
            }
            if (!needsRun) {
              const cwd = import_fslib2.npath.fromPortablePath(workspace.cwd);
              const outputPatternsCheck = await Promise.all(
                [...outputPaths].map(async (op) => {
                  try {
                    const paths = await globby(op, {
                      dot: true,
                      cwd
                    });
                    return paths.length === 0;
                  } catch {
                    return false;
                  }
                })
              );
              if (outputPatternsCheck.some((v3) => v3 === true)) {
                needsRun = true;
              }
            }
            this.runLog?.set(`${workspace.relativeCwd}#${this.runCommand}`, {
              checksum: currentHash,
              status: needsRun ? "succeeded" /* succeeded */ : "pending" /* pending */,
              rerun: needsRun,
              command: this.runCommand
            });
          } catch (e) {
            this.runReport.workspaces[workspace.relativeCwd]?.stderr.push(
              new Error(
                `${workspace.relativeCwd}: failed to get lastModified (${e})`
              )
            );
          }
        });
      }
      this.checkIfRunIsRequiredCache[workspace.relativeCwd] = needsRun;
      return needsRun;
    }
    performDryRun = async (ctx) => await this.tracer.startSpan({ name: "dry run", ctx }, async ({ ctx: ctx2 }) => {
      const originalConcurrency = this.concurrency;
      this.concurrency = 1;
      let output = "";
      const tree = { 1: [] };
      this.runGraph.dryRunCallback = (node, iteration) => {
        if (!tree[iteration]) {
          tree[iteration] = [node.id];
        } else {
          tree[iteration].push(node.id);
        }
      };
      await this.runGraph.run(ctx2, Array.from(this.entrypoints), true);
      const printer = (depth, msg, lastLevel, final) => {
        const joiner = lastLevel ? "\u2514\u2500" : final && lastLevel ? "\u2514\u2500\u252C\u2500" : "\u251C\u2500";
        const indent = depth === 0 ? "" : "  ".repeat(depth);
        return `${indent}${joiner}[${depth}] ${msg}`;
      };
      const treekeys = Object.keys(tree);
      treekeys.forEach((depthStr, i) => {
        const depth = parseInt(depthStr);
        const level = tree[depth];
        const finalLevel = i === treekeys.length - 1;
        level.forEach((id, i2) => {
          const wrk = this.runGraph.getNode(id);
          output += printer(depth, id, i2 === level.length - 1, finalLevel);
          if (wrk instanceof Node2) {
            if (wrk.skip) {
              output += `(skip)`;
            }
          }
          output += "\n";
        });
      });
      this.concurrency = originalConcurrency;
      return output;
    });
    run = async (ctx) => await this.tracer.startSpan(
      { name: `run ${this.runCommand}`, ctx },
      async ({ ctx: ctx2 }) => {
        let output = "";
        if (this.hasSetup === false) {
          throw new Error(
            "RunSupervisor is not setup, you need to call await supervisor.setup()"
          );
        }
        this.runReport.runStart = Date.now();
        if (!isNonInteractive) {
          process.stdout.write(this.progress.clear());
        }
        if (isNonInteractive || this.dryRun) {
          output += `${this.formatHeader("Run Order") + "\n"}`;
          output += await this.performDryRun(ctx2);
          if (!isNonInteractive) {
            output += `${this.formatHeader(
              `Dry Run / Command: ${this.runCommand} / Total: ${this.runGraph.runSize}`,
              0,
              true
            ) + "\n"}`;
          }
          process.stdout.write(output);
          output = "";
          if (this.dryRun) {
            return true;
          }
        }
        if (isNonInteractive) {
          process.stdout.write(
            `
${this.formatHeader(
              `Run / Command: ${this.runCommand} / Concurrency: ${this.concurrency}`,
              0,
              false
            ) + "\n"}`
          );
        }
        this.raf(this.waitUntilDone);
        this.currentRunTarget = this.runTargets.length > 1 ? "All" : this.runTargets[0]?.relativeCwd ?? "Nothing to run";
        if (!isNonInteractive) {
          process.stderr.write("\n");
        }
        this.header = this.generateHeaderString();
        const removeSignalHandlers = handleRunSignals({
          onSignal: () => {
            this.interrupted = true;
          },
          flush: () => TraceProvider.flush()
        });
        let graphRunLog;
        try {
          graphRunLog = await this.runGraph.run(
            ctx2,
            Array.from(this.entrypoints)
          );
        } finally {
          removeSignalHandlers();
        }
        for (const [relativeCwd, entry] of Object.entries(graphRunLog)) {
          if (entry.error !== void 0) {
            this.runReporter.emit(
              "fail" /* fail */,
              relativeCwd,
              entry.error
            );
          }
        }
        await this.runReport.mutex(() => {
          this.runReport.done = true;
        });
        const finalLine = this.generateFinalReport();
        if (typeof finalLine === `string`) {
          process.stdout.write(`
${finalLine}
`);
        }
        if (!this.interrupted) {
          await this.saveRunLog();
        }
        return this.runReport.failCount === 0;
      }
    );
    // This is a very simple requestAnimationFrame polyfil
    raf = (f2) => {
      setImmediate(() => f2(Date.now()));
    };
    waitUntilDone = (timestamp) => {
      if (this.runReport.done) {
        return;
      }
      const waitTime = 90;
      if (isNonInteractive) {
        this.updateProgressCI(timestamp);
      } else {
        const frame = this.progress.render(
          this.generateProgressString(timestamp)
        );
        if (frame !== "") {
          process.stdout.write(frame);
        }
      }
      delay(waitTime).then(() => {
        this.raf(this.waitUntilDone);
      });
    };
    grey = (s2) => import_core14.formatUtils.pretty(this.configuration, s2, `grey`);
    formatHeader(name, depth = 0, withBrand = false) {
      const divTkn = "-";
      const div = divTkn.repeat(depth);
      const greyDiv = this.grey(div);
      const greyLeftBracket = this.grey("[");
      const greyRightBracket = this.grey("]");
      const label = `${greyDiv}${greyLeftBracket} ${name} ${greyRightBracket}`;
      const length = stripAnsi(label).length;
      const brand = withBrand ? "[ yarn.build ]" : "";
      const blockSize = Math.max(DIVIDER_LENGTH - (length + brand.length), 0);
      const block = divTkn.repeat(blockSize);
      const greyBlock = this.grey(block);
      const greyBrand = this.grey(brand);
      return `${label}${greyBlock}${greyBrand}`;
    }
    generateHeaderString() {
      return `${import_core14.formatUtils.pretty(
        this.configuration,
        `${this.runCommand}`,
        import_core14.FormatType.CODE
      )} for ${import_core14.formatUtils.pretty(
        this.configuration,
        this.currentRunTarget ? this.currentRunTarget : "",
        import_core14.FormatType.SCOPE
      )}${this.dryRun ? import_core14.formatUtils.pretty(this.configuration, ` --dry-run`, import_core14.FormatType.NAME) : ""}`;
    }
    updateRuntime(timestamp) {
      for (const relativePath in this.runReport.workspaces) {
        const thread = this.runReport.workspaces[relativePath];
        if (!thread || !thread.start || thread.done) {
          continue;
        }
        if (this.runReport.runStart) {
          this.runReport.workspaces[relativePath].runtimeSeconds = timestamp - thread.start;
        }
      }
    }
    updateProgressCI(timestamp) {
      this.updateRuntime(timestamp);
    }
    generateProgressString(timestamp) {
      let output = "";
      const generateIndexString = (s2) => this.grey(`[${s2}]`);
      const idleString = import_core14.formatUtils.pretty(this.configuration, `IDLE`, `grey`);
      const header = this.formatHeader(this.generateHeaderString()) + "\n";
      this.updateRuntime(timestamp);
      let i = 1;
      for (const relativePath in this.runReport.workspaces) {
        const thread = this.runReport.workspaces[relativePath];
        if (!thread || !thread.start || thread.done) {
          continue;
        }
        const pathString = import_core14.formatUtils.pretty(
          this.configuration,
          relativePath,
          import_core14.FormatType.PATH
        );
        const runScriptString = import_core14.formatUtils.pretty(
          this.configuration,
          `(${thread.runScript})`,
          import_core14.FormatType.REFERENCE
        );
        const timeString = thread.start ? import_core14.formatUtils.pretty(
          this.configuration,
          formatTimestampDifference(thread.start, timestamp),
          import_core14.FormatType.RANGE
        ) : "";
        output += Printer.progressLine({
          index: generateIndexString(i++),
          name: import_core14.formatUtils.pretty(
            this.configuration,
            thread.name,
            import_core14.FormatType.NAME
          ),
          at: import_core14.formatUtils.pretty(this.configuration, "@", "grey"),
          path: pathString,
          runScript: runScriptString,
          time: timeString,
          // the progress display keeps rows one column short of the width
          columns: Math.max(1, (process.stdout.columns || 80) - 1)
        });
      }
      for (i; i < this.concurrency + 1; ) {
        output += `${generateIndexString(i++)} ${idleString}
`;
      }
      return Printer.progressFrame({
        header,
        slots: output,
        footer: this.runReport.runStart ? this.generateRunCountString(timestamp) : "",
        rows: process.stdout.rows || 24
      });
    }
    generateRunCountString = (timestamp) => {
      let output = "";
      if (this.runReport.runStart) {
        const successString = import_core14.formatUtils.pretty(
          this.configuration,
          `${this.runReport.successCount}`,
          "green"
        );
        const failedString = import_core14.formatUtils.pretty(
          this.configuration,
          `${this.runReport.failCount}`,
          "red"
        );
        const totalString = import_core14.formatUtils.pretty(
          this.configuration,
          `${this.runGraph.runSize}`,
          "white"
        );
        output += this.formatHeader(
          `${successString}:${failedString}/${totalString} ${formatTimestampDifference(
            this.runReport.runStart,
            timestamp
          )}`,
          0,
          true
        ) + `
`;
      }
      return output;
    };
    // Totals for the final summary, derived from the run report and graph.
    getSummaryCounts = () => {
      const { successCount, failCount, ignoredCount, skipCount } = this.runReport;
      const total = this.runGraph.runSize - ignoredCount;
      const cancelled = Object.values(this.runGraph.nodes).filter(
        (node) => node.cancelled && node.runCallback
      ).length;
      const upToDate = total - failCount - successCount - skipCount - cancelled;
      return { total, upToDate, cancelled };
    };
    generateFinalReport = () => {
      if (!isNonInteractive) {
        process.stdout.write(this.progress.clear());
      }
      let printOutput = false;
      let output = "";
      if (this.runReport.failCount !== 0) {
        printOutput = true;
      }
      if (this.verbose) {
        printOutput = true;
      }
      if (isNonInteractive) {
        printOutput = true;
      }
      if (printOutput) {
        const packagesWithErrors = [];
        output += `${this.formatHeader(this.header) + "\n"}`;
        for (const relativePath in this.runReport.workspaces) {
          const workspace = this.runReport.workspaces[relativePath];
          if (workspace.fail) {
            packagesWithErrors.push(relativePath);
          }
          if (this.runReport.failCount !== 0 && workspace.fail === false) {
            continue;
          }
          if (workspace.stdout.length !== 0 || workspace.stderr.length !== 0) {
            const lineHeader = this.formatHeader(
              `Output: ${import_core14.formatUtils.pretty(
                this.configuration,
                relativePath,
                import_core14.FormatType.PATH
              )}`,
              2
            );
            output += `
${lineHeader + "\n"}`;
          }
          if (workspace.stdout.length !== 0) {
            workspace.stdout.forEach((m2) => {
              const lines = m2.split("\n");
              lines.forEach((line) => {
                if (typeof line !== `undefined` && line.length !== 0) {
                  output += `${line + "\n"}`;
                }
              });
            });
          }
          if (workspace.stderr.length !== 0) {
            const lineHeader = `[stderr]`;
            output += `
${lineHeader + "\n"}`;
            workspace.stderr.forEach((e) => {
              const err = e instanceof Error ? e.toString() : `${e}`;
              const lines = err.split("\n");
              lines.forEach((line) => {
                if (typeof line !== `undefined` && line.length !== 0) {
                  output += `${line + "\n"}`;
                }
              });
            });
          }
        }
        if (packagesWithErrors.length >= 2) {
          output += `${this.grey(DIVIDER) + "\n"}`;
          const errorHeader = this.grey(
            `ERROR for script ${this.header}
The following packages returned an error.
`
          );
          output += `${errorHeader}`;
          packagesWithErrors.forEach((relativePath) => {
            const lineTail = `- ${import_core14.formatUtils.pretty(
              this.configuration,
              relativePath,
              import_core14.FormatType.PATH
            )}`;
            output += `${lineTail + "\n"}`;
          });
        }
      }
      const heading = this.formatHeader(
        `${import_core14.formatUtils.pretty(
          this.configuration,
          `${this.runCommand} finished`,
          this.runReport.failCount === 0 ? "green" : "red"
        )}${this.runReport.failCount !== 0 ? import_core14.formatUtils.pretty(
          this.configuration,
          ` with ${this.runReport.failCount} errors`,
          "red"
        ) : ""}`,
        0,
        true
      ) + "\n";
      output += "\n" + this.formatHeader("Summary") + "\n";
      if (this.runReport.runStart) {
        const { successCount, failCount, skipCount } = this.runReport;
        const { total, upToDate, cancelled } = this.getSummaryCounts();
        const successString = import_core14.formatUtils.pretty(
          this.configuration,
          `Success: ${successCount}`,
          "green"
        );
        const failedString = import_core14.formatUtils.pretty(
          this.configuration,
          `Fail: ${failCount}`,
          "red"
        );
        const skippedString = import_core14.formatUtils.pretty(
          this.configuration,
          `Skipped: ${skipCount}`,
          "white"
        );
        const excludedString = import_core14.formatUtils.pretty(
          this.configuration,
          `Excluded: ${this.excluded.size}`,
          "white"
        );
        const upToDateString = import_core14.formatUtils.pretty(
          this.configuration,
          `Up to date: ${upToDate}`,
          "white"
        );
        const totalString = import_core14.formatUtils.pretty(
          this.configuration,
          `Total: ${total}`,
          "white"
        );
        output += successString + "\n";
        output += upToDateString + "\n";
        output += failedString + "\n";
        if (this.verbose && failCount > 0) {
          Object.keys(this.runReport.workspaces).forEach((k) => {
            const w2 = this.runReport.workspaces[k];
            if (w2.fail) {
              output += ` - ${import_core14.formatUtils.pretty(
                this.configuration,
                k,
                "grey"
              )}${import_core14.formatUtils.pretty(this.configuration, w2.locator, "IDENT")}
`;
            }
          });
        }
        if (cancelled > 0) {
          output += import_core14.formatUtils.pretty(
            this.configuration,
            `Cancelled: ${cancelled}`,
            "white"
          ) + "\n";
        }
        output += skippedString + "\n";
        if (this.verbose && skipCount > 0) {
          Object.keys(this.runReport.workspaces).forEach((k) => {
            const w2 = this.runReport.workspaces[k];
            if (w2.skipped) {
              output += ` - ${import_core14.formatUtils.pretty(
                this.configuration,
                k,
                "grey"
              )}${import_core14.formatUtils.pretty(this.configuration, w2.locator, "IDENT")}
`;
            }
          });
        }
        output += excludedString + "\n";
        if (this.verbose && this.excluded.size > 0) {
          for (const w2 of this.excluded) {
            output += ` - ${import_core14.formatUtils.pretty(
              this.configuration,
              w2.relativeCwd,
              "grey"
            )}${import_core14.formatUtils.pretty(
              this.configuration,
              w2.anchoredLocator,
              "IDENT"
            )}
`;
          }
        }
        output += totalString + "\n" + this.grey("---") + "\n";
      }
      let totalMs = 50;
      for (const relativePath in this.runReport.workspaces) {
        const workspace = this.runReport.workspaces[relativePath];
        totalMs += workspace.runtimeSeconds ?? 0;
      }
      if (this.runReport.runStart && this.runGraph.runSize > 1) {
        const cpuTime = totalMs;
        const now = Date.now();
        const wallTime = now - this.runReport.runStart;
        const savedTime = formatTimestampDifference(wallTime, cpuTime);
        output += `Cumulative: (cpu): ${formatTimestampDifference(0, totalMs)}
`;
        output += `Saved: ${savedTime}
`;
      }
      if (this.runReport.runStart) {
        output += `Runtime (wall): ` + formatTimestampDifference(Date.now(), this.runReport.runStart) + `
`;
      }
      output += heading;
      output += "\n";
      return output;
    };
    // Setup a run item, that will execute the run command when it's time comes
    createRunItem = (workspace) => {
      const prefix = workspace.relativeCwd;
      const scopedPackageName = `${workspace.manifest.name?.scope ? `@${workspace.manifest.name?.scope}/` : ""}${workspace.manifest.name?.name}`;
      return async (ctx, cancelDependentJobs) => (
        // limit to max concurrency
        await this.limit(
          // pass an async callback that will execute the run command
          async () => (
            // wrap our callback in an otel span
            this.tracer.startSpan(
              // NOTE: we update the span name below when we have access to the command
              { name: this.runCommand, ctx },
              // pass one more async callback to the span, this one runs the command
              async ({ span, ctx: ctx2 }) => {
                const attr = {
                  [Attribute.PACKAGE_NAME]: scopedPackageName,
                  [Attribute.PACKAGE_DIRECTORY]: workspace.relativeCwd,
                  [Attribute.PACKAGE_COMMAND]: this.runCommand
                };
                if (workspace.manifest.version) {
                  attr[Attribute.PACKAGE_VERSION] = workspace.manifest.version;
                }
                if (typeof workspace.anchoredLocator.scope === "string") {
                  attr[Attribute.PACKAGE_SCOPE] = `@${workspace.anchoredLocator.scope}`;
                }
                const command = workspace.manifest.scripts.get(this.runCommand);
                if (typeof command === "string") {
                  attr[Attribute.YARN_BUILD_PACKAGE_RUN_COMMAND] = command;
                }
                const currentRunLog = this.runLog?.get(
                  `${workspace.relativeCwd}#${this.runCommand}`
                );
                this.runReporter.emit(
                  "start" /* start */,
                  workspace.relativeCwd,
                  workspace.anchoredLocator,
                  scopedPackageName,
                  command
                );
                span.setAttributes(attr);
                if (!command) {
                  if (this.verbose) {
                    this.runReporter.emit(
                      "info" /* info */,
                      workspace.relativeCwd,
                      `[skip] No \`${this.runCommand}\` script in manifest.`
                    );
                  }
                  this.runReporter.emit(
                    "ignored" /* ignored */,
                    workspace.relativeCwd
                  );
                  span.addEvent("ignored");
                  return true;
                }
                span.updateName(command);
                try {
                  if (this.interrupted || this.runReport.failCount !== 0 && !this.continueOnError) {
                    this.runReporter.emit(
                      "skipped" /* skipped */,
                      workspace.relativeCwd
                    );
                    span.addEvent("skipped");
                    this.runLog?.set(
                      `${workspace.relativeCwd}#${this.runCommand}`,
                      {
                        checksum: currentRunLog?.checksum,
                        status: "skipped" /* skipped */,
                        // never built, so the next run must build it
                        rerun: true,
                        command: this.runCommand
                      }
                    );
                    span.addEvent(
                      this.interrupted ? "interrupted, exiting early" : "runReport failcount is not 0, exiting early"
                    );
                    cancelDependentJobs();
                    return false;
                  }
                  const exitCode = await this.cli(
                    ctx2,
                    this.runCommand,
                    workspace.cwd,
                    this.runReporter,
                    prefix
                  );
                  span.setAttribute(
                    Attribute.YARN_BUILD_PACKAGE_RUN_COMMAND_EXIT,
                    exitCode
                  );
                  if (exitCode !== 0) {
                    this.runReporter.emit(
                      "fail" /* fail */,
                      workspace.relativeCwd
                    );
                    this.runLog?.set(
                      `${workspace.relativeCwd}#${this.runCommand}`,
                      {
                        checksum: currentRunLog?.checksum,
                        status: "failed" /* failed */,
                        rerun: true,
                        command: this.runCommand,
                        exitCode: `${exitCode}`
                      }
                    );
                    if (this.continueOnError === false) {
                      cancelDependentJobs();
                    }
                    if (this.failFast === true) {
                      if (isNonInteractive) {
                        process.stdout.write(
                          "--fail-fast is set, terminating all processes\n"
                        );
                      }
                      void terminateAllChildProcesses();
                    }
                    return false;
                  }
                  this.runLog?.set(
                    `${workspace.relativeCwd}#${this.runCommand}`,
                    {
                      checksum: currentRunLog?.checksum,
                      status: "succeeded" /* succeeded */,
                      rerun: false,
                      command: this.runCommand
                    }
                  );
                  this.runReporter.emit(
                    "success" /* success */,
                    workspace.relativeCwd
                  );
                  return true;
                } catch (err) {
                  this.runReporter.emit(
                    "fail" /* fail */,
                    workspace.relativeCwd,
                    err
                  );
                  this.runLog?.set(
                    `${workspace.relativeCwd}#${this.runCommand}`,
                    {
                      checksum: currentRunLog?.checksum,
                      status: "failed" /* failed */,
                      rerun: true,
                      command: this.runCommand
                    }
                  );
                  if (typeof err === "string" || err instanceof Error) {
                    span.recordException(err);
                  }
                  span.setStatus({
                    code: SpanStatusCode.ERROR,
                    message: "Command failed"
                  });
                  if (this.continueOnError === false) {
                    cancelDependentJobs();
                    terminateAllChildProcesses();
                    return false;
                  }
                  return false;
                }
              }
            )
          )
        )
      );
    };
  };
  var getHashForPaths = async (cwd, paths, ignored) => {
    const allFilePaths = await globby(paths, {
      cwd: import_fslib2.npath.fromPortablePath(cwd),
      absolute: true,
      expandDirectories: true,
      dot: true,
      ignore: ignored
    });
    allFilePaths.sort();
    const fileDetails = await Promise.all(
      allFilePaths.map(async (p2) => {
        const filePath = import_fslib2.npath.toPortablePath(p2);
        const stat = await import_fslib2.xfs.statPromise(filePath);
        return {
          path: import_fslib2.ppath.relative(cwd, filePath),
          size: stat.isFile() ? stat.size : 0,
          lastModified: stat.isFile() ? stat.mtimeMs : 0
        };
      })
    );
    return (0, import_object_hash.default)(fileDetails);
  };
  var formatTimestampDifference = (from, to) => {
    let milliseconds = Math.abs(to - from);
    let output = "";
    const minutes = Math.trunc(milliseconds / 6e4);
    if (minutes) {
      output += `${minutes}m`;
      milliseconds -= minutes * 6e4;
    }
    if (milliseconds) {
      if (minutes) {
        output += ` `;
      }
      output += `${(milliseconds / 1e3).toFixed(2)}s`;
    }
    return output;
  };
  function delay(ms) {
    return new Promise((resolve2) => setTimeout(resolve2, ms));
  }
  var supervisor_default = RunSupervisor;

  // ../shared/src/changes.ts
  var import_child_process3 = __require("child_process");
  var import_util4 = __require("util");
  var import_fs3 = __toESM(__require("fs"), 1);
  var import_path2 = __toESM(__require("path"), 1);
  var import_fslib3 = __require("@yarnpkg/fslib");
  var execFileAsync2 = (0, import_util4.promisify)(import_child_process3.execFile);
  function getArgs(options) {
    const { commit, sinceBranch } = options;
    if (sinceBranch) {
      return ["diff", "--name-only", `${sinceBranch}...`];
    }
    if (commit) {
      return ["diff", "--name-only", commit, "HEAD", "--"];
    }
    return ["diff", "--name-only", "HEAD~1", "--"];
  }
  var git = async (cwd, args) => {
    try {
      const { stdout } = await execFileAsync2("git", args, { cwd });
      return stdout;
    } catch (err) {
      const stderr = err.stderr?.trim();
      throw new Error(
        `\`git ${args.join(" ")}\` failed${stderr ? `: ${stderr}` : ""}`,
        { cause: err }
      );
    }
  };
  async function GetChangedWorkspaces(options) {
    const projectCwd = import_fslib3.npath.fromPortablePath(options.root.project.cwd);
    const gitRoot = (await git(projectCwd, ["rev-parse", "--show-toplevel"])).trim();
    if (!options.commit && !options.sinceBranch) {
      try {
        await git(projectCwd, ["rev-parse", "--verify", "--quiet", "HEAD~1"]);
      } catch (err) {
        throw new Error(
          "--changes compares with HEAD~1, which does not exist in a repository with a single commit. Use --since <commit> instead.",
          { cause: err }
        );
      }
    }
    let stdout = await git(projectCwd, getArgs(options));
    if (!options.commit && !options.sinceBranch) {
      stdout += await git(projectCwd, [
        "ls-files",
        "--others",
        "--exclude-standard",
        "--full-name"
      ]);
    }
    const files = stdout.split("\n").filter((file) => file.length > 0).map((file) => import_path2.default.join(gitRoot, file));
    const workspaces = options.root.project.workspaces.map((workspace) => ({
      workspace,
      // compare real paths, as git reports the resolved git root
      dir: import_fs3.default.realpathSync(import_fslib3.npath.fromPortablePath(workspace.cwd))
    }));
    const changedWorkspaces = /* @__PURE__ */ new Set();
    for (const file of files) {
      let owner;
      for (const candidate of workspaces) {
        const contains = file.startsWith(candidate.dir + import_path2.default.sep);
        if (contains && (!owner || candidate.dir.length > owner.dir.length)) {
          owner = candidate;
        }
      }
      if (owner) {
        changedWorkspaces.add(owner.workspace);
      }
    }
    const allDependents = /* @__PURE__ */ new Set();
    const dependents = new WorkspaceDependents(options.root.project);
    for (const workspace of changedWorkspaces) {
      allDependents.add(workspace);
      for (const dependent of dependents.get(workspace)) {
        allDependents.add(dependent);
      }
    }
    return Array.from(allDependents);
  }

  // ../shared/src/supervisor/workspace.ts
  var import_core15 = __require("@yarnpkg/core");
  var getWorkspaceChildrenRecursive = (rootWorkspace, project) => {
    const workspaceList = [];
    for (const childWorkspaceCwd of rootWorkspace.workspacesCwds) {
      const childWorkspace = project.workspacesByCwd.get(childWorkspaceCwd);
      if (childWorkspace) {
        workspaceList.push(
          childWorkspace,
          ...getWorkspaceChildrenRecursive(childWorkspace, project)
        );
      }
    }
    return workspaceList;
  };
  var addTargets = async ({
    targetWorkspace,
    project,
    supervisor
  }) => {
    try {
      if (targetWorkspace.workspacesCwds.size !== 0) {
        const workspaceList = getWorkspaceChildrenRecursive(
          targetWorkspace,
          project
        );
        for (const workspace of workspaceList) {
          for (const dependencyType of import_core15.Manifest.hardDependencies) {
            for (const descriptor of workspace.manifest.getForScope(dependencyType).values()) {
              const matchingWorkspace = project.tryWorkspaceByDescriptor(descriptor);
              if (matchingWorkspace === null) continue;
              await supervisor.addRunTarget(matchingWorkspace);
            }
            await supervisor.addRunTarget(workspace);
          }
        }
        await supervisor.addRunTarget(targetWorkspace);
      } else {
        await supervisor.addRunTarget(targetWorkspace);
      }
    } catch (err) {
      if (err instanceof CyclicDependencyError) {
        let msg = `${supervisor.formatHeader("FATAL")}

You have a cyclic dependency.`;
        const topArrow = err.node.length < err.dep.length + 4 ? "\u21B0" : "";
        const btmArrow = err.node.length > err.dep.length + 4 ? "\u2934" : "";
        msg += `

${import_core15.formatUtils.pretty(supervisor.configuration, err.node, "white")} ${topArrow}
 \u21B3 ${import_core15.formatUtils.pretty(supervisor.configuration, err.dep, "red")} ${btmArrow}

`;
        msg += import_core15.formatUtils.pretty(
          supervisor.configuration,
          `
---

To fix this error you must remove the cyclic dependency.

Workspaces cannot directly or indirectly depend on each other. When running
the provided command yarn.build uses a parallelised topological sort. This
maximises throughput (saving you time) while ensuring dependencies are run in
the order declared.

In a cyclic dependency A depends on B, which depends on A. Or in an indirect cyclic
dependency, A depends on B, which depends on C, and C depends on A.

In both cases A cannot be built, because to we cannot determine which one goes
first.

---
While some tooling may adapt to cyclic dependencies yarn.build cannot. Doing so
is unsound and unpredictable which goes against the stated goals of the tool.

In most cases this issue occurs by accident when you declare a dependency on the
wrong package.

In some cases you may actually want the cyclic dependency. As that's not
possible, find the parts that are shared and move them to their own package
that both packages can depend on.
---

`,
          `grey`
        );
        msg += import_core15.formatUtils.pretty(
          supervisor.configuration,
          `FATAL: You have a cyclic dependency.`,
          "red"
        );
        console.error(msg);
        process.exit(2);
      } else {
        const workspaceName = targetWorkspace.manifest.name ? `${targetWorkspace.manifest.name.scope ? `@${targetWorkspace.manifest.name.scope}/` : ""}${targetWorkspace.manifest.name.name}` : targetWorkspace.relativeCwd;
        throw new Error(
          `Failed to process workspace ${workspaceName} (${targetWorkspace.relativeCwd}): ${err instanceof Error ? err.message : String(err)}`,
          { cause: err }
        );
      }
    }
  };

  // ../plugin-build/src/commands/build/index.ts
  init_dist();
  var resolveContinueOnError = (flag, bail) => flag ?? !bail;
  var resolveMaxConcurrency = (value, fallback, singleWorkspace = false) => {
    if (value !== void 0 && !/^[1-9][0-9]*$/.test(value)) {
      throw new import_clipanion.UsageError(
        `--max-concurrency must be a positive integer, got "${value}"`
      );
    }
    if (singleWorkspace) {
      return 1;
    }
    return value === void 0 ? fallback : Number(value);
  };
  var Build = class extends import_cli.BaseCommand {
    static paths = [[`build`]];
    json = import_clipanion.Option.Boolean(`--json`, false, {
      description: `flag is set the output will follow a JSON-stream output
      also known as NDJSON (https://github.com/ndjson/ndjson-spec).`
    });
    all = import_clipanion.Option.Boolean(`-A,--all`, false, {
      description: `run for all workspaces of a project`
    });
    buildCommand = import_clipanion.Option.String(`-c,--build-command`, `build`, {
      description: `the command to be run in each package (if available), defaults to "build"`
    });
    verbose = import_clipanion.Option.Boolean(`-v,--verbose`, false, {
      description: `more information will be logged to stdout than normal.`
    });
    dryRun = import_clipanion.Option.Boolean(`-d,--dry-run`, false, {
      description: `simulate running a job, but not actually run it`
    });
    ignoreBuildCache = import_clipanion.Option.Boolean(`-r,--ignore-cache`, false, {
      description: `every package will be built, regardless of whether is has changed or not.`
    });
    maxConcurrency = import_clipanion.Option.String(`-m,--max-concurrency`, {
      description: `is the maximum number of jobs that can run at a time, defaults to the number of logical CPUs on the current machine.`
    });
    continueOnError = import_clipanion.Option.Boolean("--continue-on-error", {
      description: `if a job fails, continue with the rest. Defaults to the inverse of \`bail\` in .yarnbuildrc.yml.`
    });
    failFast = import_clipanion.Option.Boolean("--fail-fast", false, {
      description: `if a job fails, terminate other running jobs`
    });
    exclude = import_clipanion.Option.Array(`--exclude`, {
      description: `exclude specific packages or glob paths from being built, including their dependencies.`
    });
    excludeCurrent = import_clipanion.Option.Boolean("--exclude-current", false, {
      description: `run for this workspaces dependencies, but not this workspace. Useful for running as part of a \`dev\` command.`
    });
    onlyGitChanges = import_clipanion.Option.Boolean("--changes", false, {
      description: `only run for packages changed in the last commit or not yet committed (compared with HEAD~1)`
    });
    onlyGitChangesSinceCommit = import_clipanion.Option.String("--since", {
      description: `only run for packages that were changed since the given commit`
    });
    onlyGitChangesSinceBranch = import_clipanion.Option.String("--since-branch", {
      description: `only run for packages that have changes compared to the give branch. Uses 'git diff --name-only branch...'`,
      arity: 1
    });
    onlyCurrent = import_clipanion.Option.Boolean("--only-current", false, {
      description: `only run for the current workspace`
    });
    ignoreDependencies = import_clipanion.Option.Boolean("--ignore-dependencies", false, {
      description: `when true, don't run for packages this one depends on`
    });
    buildTargets = import_clipanion.Option.Rest({ name: "workspaceNames" });
    static usage = import_clipanion.Command.Usage({
      category: `Build commands`,
      description: `build a package and all its dependencies`,
      details: `
      In a monorepo with internal packages that depend on others, this command
      will traverse the dependency graph and efficiently ensure, the packages
      are built in the right order.

    `
    });
    commandType = "build";
    async execute() {
      const tracer = Tracer2.getInstance("yarn.build", PLUGIN_VERSION);
      const commandArgIndex = process.argv.findIndex(
        (val) => val === this.commandType
      );
      const commandArgs = process.argv.slice(commandArgIndex);
      return await tracer.startSpan(
        { name: `yarn ${commandArgs.join(" ")}`, propagateFromEnv: true },
        async ({ span: rootSpan, ctx }) => {
          rootSpan.setAttributes({
            [Attribute.YARN_BUILD_FLAGS_OUTPUT_JSON]: this.json,
            [Attribute.YARN_BUILD_FLAGS_ALL]: this.all,
            [Attribute.YARN_BUILD_FLAGS_TARGETS]: this.buildTargets,
            [Attribute.YARN_BUILD_FLAGS_COMMAND]: this.buildCommand,
            [Attribute.YARN_BUILD_FLAGS_VERBOSE]: this.verbose,
            [Attribute.YARN_BUILD_FLAGS_DRY_RUN]: this.dryRun,
            [Attribute.YARN_BUILD_FLAGS_IGNORE_CACHE]: this.ignoreBuildCache,
            [Attribute.YARN_BUILD_FLAGS_MAX_CONCURRENCY]: this.maxConcurrency,
            [Attribute.YARN_BUILD_FLAGS_CONTINUE_ON_ERROR]: this.continueOnError,
            [Attribute.YARN_BUILD_FLAGS_EXCLUDE]: this.exclude,
            [Attribute.YARN_BUILD_FLAGS_EXCLUDE_CURRENT]: this.excludeCurrent,
            [Attribute.YARN_BUILD_FLAGS_CHANGES]: this.onlyGitChanges,
            [Attribute.YARN_BUILD_FLAGS_SINCE]: this.onlyGitChangesSinceCommit,
            [Attribute.YARN_BUILD_FLAGS_SINCE_BRANCH]: this.onlyGitChangesSinceBranch,
            [Attribute.YARN_BUILD_FLAGS_ONLY_CURRENT]: this.onlyCurrent
          });
          const configuration = await import_core16.Configuration.find(
            this.context.cwd,
            this.context.plugins
          );
          const { project, workspace: cwdWorkspace } = await import_core16.Project.find(
            configuration,
            this.context.cwd
          );
          if (!cwdWorkspace)
            throw new import_cli.WorkspaceRequiredError(project.cwd, this.context.cwd);
          const rootWorkspace = this.all ? project.topLevelWorkspace : cwdWorkspace;
          let isRoot = false;
          if (rootWorkspace === project.topLevelWorkspace) {
            isRoot = true;
          }
          let rootCandidates = [
            rootWorkspace,
            ...this.buildTargets.length > 0 ? rootWorkspace.getRecursiveWorkspaceChildren() : []
          ];
          if (typeof this.onlyGitChangesSinceBranch === `string`) {
            rootCandidates = await GetChangedWorkspaces({
              root: project.topLevelWorkspace,
              sinceBranch: this.onlyGitChangesSinceBranch
            });
          } else if (this.onlyGitChanges || this.onlyGitChangesSinceCommit) {
            rootCandidates = await GetChangedWorkspaces({
              root: project.topLevelWorkspace,
              commit: this.onlyGitChangesSinceCommit
            });
          }
          if (!Array.isArray(this.exclude)) {
            this.exclude = [];
          }
          if (this.excludeCurrent) {
            this.exclude.push(
              import_core16.structUtils.stringifyIdent(cwdWorkspace.anchoredLocator)
            );
          }
          const excludeWorkspacePredicate = (targetWorkspace) => {
            if (!isRoot && this.onlyCurrent) {
              return targetWorkspace !== cwdWorkspace;
            }
            return this.exclude?.some(
              (t2) => import_micromatch3.default.isMatch(
                import_core16.structUtils.stringifyIdent(targetWorkspace.anchoredLocator),
                t2
              ) || import_micromatch3.default.isMatch(
                targetWorkspace.cwd,
                `${configuration.projectCwd}${import_path3.default.posix.sep}${t2}`
              )
            ) ?? false;
          };
          const buildTargetPredicate = (targetWorkspace) => {
            if (!isRoot && this.onlyCurrent) {
              return targetWorkspace === cwdWorkspace;
            }
            return this.buildTargets.some((t2) => {
              return import_micromatch3.default.isMatch(
                import_core16.structUtils.stringifyIdent(targetWorkspace.anchoredLocator),
                t2
              ) || // match on path
              import_micromatch3.default.isMatch(
                targetWorkspace.cwd,
                `${configuration.projectCwd}${import_path3.default.posix.sep}${t2}`
              );
            });
          };
          const buildTargetCandidates = this.buildTargets.length > 0 ? rootCandidates.filter(buildTargetPredicate) : rootCandidates;
          const pluginConfiguration = await GetPluginConfiguration(configuration);
          const continueOnError = resolveContinueOnError(
            this.continueOnError,
            pluginConfiguration.bail
          );
          const maxConcurrency = resolveMaxConcurrency(
            this.maxConcurrency,
            (0, import_os3.cpus)().length,
            !isRoot && this.onlyCurrent
          );
          rootSpan.setAttributes({
            [Attribute.YARN_BUILD_CONFIG_FOLDERS_INPUT]: pluginConfiguration.folders.input,
            [Attribute.YARN_BUILD_CONFIG_FOLDERS_OUTPUT]: pluginConfiguration.folders.output,
            [Attribute.YARN_BUILD_CONFIG_EXCLUDE]: pluginConfiguration.exclude,
            [Attribute.YARN_BUILD_CONFIG_BAIL]: pluginConfiguration.bail,
            [Attribute.YARN_BUILD_CONFIG_HIDE_BADGE]: pluginConfiguration.hideYarnBuildBadge,
            [Attribute.YARN_BUILD_CONFIG_MAX_CONCURRENCY]: maxConcurrency,
            [Attribute.YARN_BUILD_FLAGS_IGNORE_DEPENDENCIES]: this.ignoreDependencies
          });
          const report = await import_core16.StreamReport.start(
            {
              configuration,
              json: this.json,
              stdout: this.context.stdout,
              includeLogs: true
            },
            async (report2) => {
              const command = async (ctx2, command2, cwd, buildReporter, prefix) => {
                const span = trace.getSpan(ctx2);
                const stdout = new import_core16.miscUtils.BufferStream();
                stdout.on(
                  "data",
                  (chunk) => buildReporter?.emit(
                    "info" /* info */,
                    prefix,
                    chunk && chunk.toString()
                  )
                );
                const stderr = new import_core16.miscUtils.BufferStream();
                stderr.on(
                  "data",
                  (chunk) => buildReporter?.emit(
                    "error" /* error */,
                    prefix,
                    chunk && chunk.toString()
                  )
                );
                try {
                  const exitCode = await this.cli.run(["run", command2], {
                    cwd,
                    stdout,
                    stderr
                  }) || 0;
                  stdout.end();
                  stderr.end();
                  return exitCode;
                } catch (err) {
                  span?.setStatus({
                    code: SpanStatusCode.ERROR,
                    message: err.message
                  });
                  if (typeof err === "string" || err instanceof Error) {
                    span?.recordException(err);
                  }
                  stdout.end();
                  stderr.end();
                }
                return 2;
              };
              const supervisor = new supervisor_default({
                project,
                configuration,
                pluginConfiguration,
                report: report2,
                runCommand: this.buildCommand,
                cli: command,
                dryRun: this.dryRun,
                ignoreRunCache: this.ignoreBuildCache,
                verbose: this.verbose,
                concurrency: maxConcurrency,
                continueOnError,
                excludeWorkspacePredicate,
                ignoreDependencies: this.ignoreDependencies,
                failFast: this.failFast
              });
              await supervisor.setup();
              for (const targetWorkspace of buildTargetCandidates) {
                await addTargets({
                  targetWorkspace,
                  project,
                  supervisor
                });
              }
              const ranWithoutErrors = await supervisor.run(ctx);
              if (ranWithoutErrors === false) {
                report2.reportError(import_core16.MessageName.BUILD_FAILED, "Build failed");
                rootSpan.setStatus({
                  code: SpanStatusCode.ERROR,
                  message: "Build failed"
                });
              }
            }
          );
          terminateProcess.hasBeenTerminated = true;
          return report.exitCode();
        }
      );
    }
  };

  // ../plugin-build/src/commands/buildQuery/index.ts
  var import_cli2 = __require("@yarnpkg/cli");
  var import_core20 = __require("@yarnpkg/core");
  var import_core21 = __require("@yarnpkg/core");
  var import_clipanion2 = __require("clipanion");

  // ../plugin-build/src/commands/buildQuery/utils/getName.ts
  var getName = (value) => {
    if (value == null) {
      throw new Error("Invalid name");
    }
    if (value.scope) {
      return `@${value.scope}/${value.name}`;
    }
    return value.name;
  };
  var getWorkspaceName = (workspace) => workspace.manifest.name ? getName(workspace.manifest.name) : workspace.relativeCwd;

  // ../plugin-build/src/commands/buildQuery/utils/getInternalDependencies.ts
  var import_core17 = __require("@yarnpkg/core");
  var getInternalDependencies = ({
    workspace,
    project
  }) => {
    const internal = /* @__PURE__ */ new Set();
    for (const dependencyType of import_core17.Manifest.hardDependencies) {
      for (const descriptor of workspace.manifest.getForScope(dependencyType).values()) {
        const dependency = project.tryWorkspaceByDescriptor(descriptor);
        if (dependency !== null) {
          internal.add(dependency);
        }
      }
    }
    return Array.from(internal);
  };

  // ../plugin-build/src/commands/buildQuery/display/workspace/dependencies/displayDependency.ts
  var import_core18 = __require("@yarnpkg/core");

  // ../plugin-build/src/commands/buildQuery/display/paddingLeft.ts
  var DefaultCharacters = {
    firstCharacters: "\u27A4 ",
    tabString: "\u2502 "
  };
  var COLOR = "gray";
  var paddingLeft = ({
    format,
    padding,
    step = 5,
    characters = DefaultCharacters
  }) => {
    const { firstCharacters, tabString } = characters;
    const tabCharacters = tabString.split("");
    for (let i = 0; i < padding; i++) {
      const chars = Array(step).fill(" ").map((empty, index) => {
        if (index < tabCharacters.length) {
          return tabCharacters[index];
        }
        return empty;
      }).join("");
      process.stdout.write(format(chars, COLOR));
    }
    process.stdout.write(format(firstCharacters, COLOR));
  };

  // ../plugin-build/src/commands/buildQuery/display/workspace/dependencies/displayDependency.ts
  var COLOR2 = import_core18.FormatType.NAME;
  var ERROR_COLOR = "red";
  var displayDependency = ({
    format,
    circular,
    dependency,
    parents,
    project,
    padding = 0
  }) => {
    if (circular) {
      paddingLeft({ format, padding: padding + 1 });
      process.stdout.write(format(getWorkspaceName(dependency), COLOR2));
      process.stdout.write(format(" -> circular dependency", ERROR_COLOR));
      process.stdout.write("\n");
      return;
    }
    displayWorkspace({
      format,
      project,
      parents,
      padding: padding + 1,
      workspace: dependency
    });
  };

  // ../plugin-build/src/commands/buildQuery/display/workspace/dependencies/displayDependencies.ts
  var displayDependencies = ({
    format,
    workspace,
    parents,
    project,
    padding = 0
  }) => {
    const ancestors = [...parents, workspace.relativeCwd];
    for (const dependency of getInternalDependencies({ workspace, project })) {
      displayDependency({
        format,
        project,
        padding,
        parents: ancestors,
        circular: ancestors.includes(dependency.relativeCwd),
        dependency
      });
    }
  };

  // ../plugin-build/src/commands/buildQuery/display/workspace/displayName.ts
  var import_core19 = __require("@yarnpkg/core");
  var COLOR3 = import_core19.FormatType.NAME;
  var displayName = ({
    format,
    workspace,
    padding = 0
  }) => {
    const name = getWorkspaceName(workspace);
    paddingLeft({ format, padding });
    process.stdout.write(format(name, COLOR3));
    process.stdout.write("\n");
  };

  // ../plugin-build/src/commands/buildQuery/display/workspace/displayWorkspace.ts
  var displayWorkspace = ({
    format,
    workspace,
    project,
    parents,
    padding = 0
  }) => {
    displayName({ workspace, padding, format });
    displayDependencies({ parents, workspace, project, padding, format });
  };

  // ../plugin-build/src/commands/buildQuery/display/paddingTop.ts
  var paddingTop = ({ padding }) => {
    for (let i = 0; i < padding; i++) {
      process.stdout.write("\n");
    }
  };

  // ../plugin-build/src/commands/buildQuery/display/welcome.ts
  var welcome = ({ workspace, format }) => {
    const name = getWorkspaceName(workspace);
    process.stdout.write(`Build query for package: ${format(name, "bold")}`);
    paddingTop({ padding: 1 });
  };

  // ../plugin-build/src/commands/buildQuery/index.ts
  var BuildQuery = class extends import_cli2.BaseCommand {
    static paths = [[`build`, "query"]];
    static usage = import_clipanion2.Command.Usage({
      category: `Build commands`,
      description: `prints the dependency graph for the current package`,
      details: `
          Prints the workspaces the current package depends on, and theirs in
          turn, through the same dependencies and devDependencies that
          \`yarn build\` follows. Circular dependencies are marked.
        `
    });
    async execute() {
      const configuration = await import_core21.Configuration.find(
        this.context.cwd,
        this.context.plugins
      );
      const { project, workspace } = await import_core21.Project.find(
        configuration,
        this.context.cwd
      );
      if (!workspace) {
        throw new import_cli2.WorkspaceRequiredError(project.cwd, this.context.cwd);
      }
      const format = (string, color) => {
        return import_core20.formatUtils.pretty(configuration, string, color);
      };
      paddingTop({ padding: 1 });
      welcome({ workspace, format });
      displayWorkspace({ parents: [], workspace, project, format });
      paddingTop({ padding: 2 });
      return 0;
    }
  };

  // ../plugin-test/src/commands/test/index.ts
  var import_clipanion3 = __require("clipanion");
  var Test = class extends Build {
    static paths = [[`test`]];
    static usage = import_clipanion3.Command.Usage({
      category: `Test commands`,
      description: `test a package and all its dependencies`,
      details: `
      In a monorepo with internal packages that depend on others, this command
      will traverse the dependency graph and efficiently ensure, the packages
      are tested in the right order.
      `
    });
    buildCommand = import_clipanion3.Option.String(`-c,--command`, `test`, {
      description: `the command to be run in each package (if available), defaults to "test"`
    });
    onlyCurrent = import_clipanion3.Option.Boolean("--only-current", true, {
      description: `only test the current workspace`
    });
    ignoreDependencies = true;
    commandType = "test";
  };

  // src/index.ts
  var plugin = {
    commands: [BuildQuery, Build, Test]
  };
  var index_default = plugin;
  return __toCommonJS(index_exports);
})();
/*! Bundled license information:

is-number/index.js:
  (*!
   * is-number <https://github.com/jonschlinkert/is-number>
   *
   * Copyright (c) 2014-present, Jon Schlinkert.
   * Released under the MIT License.
   *)

to-regex-range/index.js:
  (*!
   * to-regex-range <https://github.com/micromatch/to-regex-range>
   *
   * Copyright (c) 2015-present, Jon Schlinkert.
   * Released under the MIT License.
   *)

fill-range/index.js:
  (*!
   * fill-range <https://github.com/jonschlinkert/fill-range>
   *
   * Copyright (c) 2014-present, Jon Schlinkert.
   * Licensed under the MIT License.
   *)

is-extglob/index.js:
  (*!
   * is-extglob <https://github.com/jonschlinkert/is-extglob>
   *
   * Copyright (c) 2014-2016, Jon Schlinkert.
   * Licensed under the MIT License.
   *)

is-glob/index.js:
  (*!
   * is-glob <https://github.com/jonschlinkert/is-glob>
   *
   * Copyright (c) 2014-2017, Jon Schlinkert.
   * Released under the MIT License.
   *)

queue-microtask/index.js:
  (*! queue-microtask. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> *)

run-parallel/index.js:
  (*! run-parallel. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> *)

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 5.6.0 https://github.com/nodeca/js-yaml @license MIT *)
*/
return plugin;
}
};
