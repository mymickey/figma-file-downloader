"use strict";
var require$$0$1 = require("electron");
var require$$1$1 = require("fs");
var require$$1 = require("path");
var require$$0 = require("assert");
var require$$3 = require("https");
function _interopDefaultLegacy(e) {
  return e && typeof e === "object" && "default" in e ? e : { "default": e };
}
function _mergeNamespaces(n, m) {
  m.forEach(function(e) {
    e && typeof e !== "string" && !Array.isArray(e) && Object.keys(e).forEach(function(k) {
      if (k !== "default" && !(k in n)) {
        var d = Object.getOwnPropertyDescriptor(e, k);
        Object.defineProperty(n, k, d.get ? d : {
          enumerable: true,
          get: function() {
            return e[k];
          }
        });
      }
    });
  });
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
var require$$0__default$1 = /* @__PURE__ */ _interopDefaultLegacy(require$$0$1);
var require$$1__default$1 = /* @__PURE__ */ _interopDefaultLegacy(require$$1$1);
var require$$1__default = /* @__PURE__ */ _interopDefaultLegacy(require$$1);
var require$$0__default = /* @__PURE__ */ _interopDefaultLegacy(require$$0);
var require$$3__default = /* @__PURE__ */ _interopDefaultLegacy(require$$3);
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
function commonjsRequire(path2) {
  throw new Error('Could not dynamically require "' + path2 + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var dist$1 = {};
var re$5 = { exports: {} };
const SEMVER_SPEC_VERSION = "2.0.0";
const MAX_LENGTH$2 = 256;
const MAX_SAFE_INTEGER$1 = Number.MAX_SAFE_INTEGER || 9007199254740991;
const MAX_SAFE_COMPONENT_LENGTH = 16;
var constants = {
  SEMVER_SPEC_VERSION,
  MAX_LENGTH: MAX_LENGTH$2,
  MAX_SAFE_INTEGER: MAX_SAFE_INTEGER$1,
  MAX_SAFE_COMPONENT_LENGTH
};
const debug$3 = typeof process === "object" && process.env && {}.NODE_DEBUG && /\bsemver\b/i.test({}.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {
};
var debug_1 = debug$3;
(function(module, exports2) {
  const { MAX_SAFE_COMPONENT_LENGTH: MAX_SAFE_COMPONENT_LENGTH2 } = constants;
  const debug2 = debug_1;
  exports2 = module.exports = {};
  const re2 = exports2.re = [];
  const src = exports2.src = [];
  const t2 = exports2.t = {};
  let R = 0;
  const createToken = (name, value, isGlobal) => {
    const index2 = R++;
    debug2(name, index2, value);
    t2[name] = index2;
    src[index2] = value;
    re2[index2] = new RegExp(value, isGlobal ? "g" : void 0);
  };
  createToken("NUMERICIDENTIFIER", "0|[1-9]\\d*");
  createToken("NUMERICIDENTIFIERLOOSE", "[0-9]+");
  createToken("NONNUMERICIDENTIFIER", "\\d*[a-zA-Z-][a-zA-Z0-9-]*");
  createToken("MAINVERSION", `(${src[t2.NUMERICIDENTIFIER]})\\.(${src[t2.NUMERICIDENTIFIER]})\\.(${src[t2.NUMERICIDENTIFIER]})`);
  createToken("MAINVERSIONLOOSE", `(${src[t2.NUMERICIDENTIFIERLOOSE]})\\.(${src[t2.NUMERICIDENTIFIERLOOSE]})\\.(${src[t2.NUMERICIDENTIFIERLOOSE]})`);
  createToken("PRERELEASEIDENTIFIER", `(?:${src[t2.NUMERICIDENTIFIER]}|${src[t2.NONNUMERICIDENTIFIER]})`);
  createToken("PRERELEASEIDENTIFIERLOOSE", `(?:${src[t2.NUMERICIDENTIFIERLOOSE]}|${src[t2.NONNUMERICIDENTIFIER]})`);
  createToken("PRERELEASE", `(?:-(${src[t2.PRERELEASEIDENTIFIER]}(?:\\.${src[t2.PRERELEASEIDENTIFIER]})*))`);
  createToken("PRERELEASELOOSE", `(?:-?(${src[t2.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${src[t2.PRERELEASEIDENTIFIERLOOSE]})*))`);
  createToken("BUILDIDENTIFIER", "[0-9A-Za-z-]+");
  createToken("BUILD", `(?:\\+(${src[t2.BUILDIDENTIFIER]}(?:\\.${src[t2.BUILDIDENTIFIER]})*))`);
  createToken("FULLPLAIN", `v?${src[t2.MAINVERSION]}${src[t2.PRERELEASE]}?${src[t2.BUILD]}?`);
  createToken("FULL", `^${src[t2.FULLPLAIN]}$`);
  createToken("LOOSEPLAIN", `[v=\\s]*${src[t2.MAINVERSIONLOOSE]}${src[t2.PRERELEASELOOSE]}?${src[t2.BUILD]}?`);
  createToken("LOOSE", `^${src[t2.LOOSEPLAIN]}$`);
  createToken("GTLT", "((?:<|>)?=?)");
  createToken("XRANGEIDENTIFIERLOOSE", `${src[t2.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
  createToken("XRANGEIDENTIFIER", `${src[t2.NUMERICIDENTIFIER]}|x|X|\\*`);
  createToken("XRANGEPLAIN", `[v=\\s]*(${src[t2.XRANGEIDENTIFIER]})(?:\\.(${src[t2.XRANGEIDENTIFIER]})(?:\\.(${src[t2.XRANGEIDENTIFIER]})(?:${src[t2.PRERELEASE]})?${src[t2.BUILD]}?)?)?`);
  createToken("XRANGEPLAINLOOSE", `[v=\\s]*(${src[t2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${src[t2.XRANGEIDENTIFIERLOOSE]})(?:${src[t2.PRERELEASELOOSE]})?${src[t2.BUILD]}?)?)?`);
  createToken("XRANGE", `^${src[t2.GTLT]}\\s*${src[t2.XRANGEPLAIN]}$`);
  createToken("XRANGELOOSE", `^${src[t2.GTLT]}\\s*${src[t2.XRANGEPLAINLOOSE]}$`);
  createToken("COERCE", `${"(^|[^\\d])(\\d{1,"}${MAX_SAFE_COMPONENT_LENGTH2}})(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH2}}))?(?:\\.(\\d{1,${MAX_SAFE_COMPONENT_LENGTH2}}))?(?:$|[^\\d])`);
  createToken("COERCERTL", src[t2.COERCE], true);
  createToken("LONETILDE", "(?:~>?)");
  createToken("TILDETRIM", `(\\s*)${src[t2.LONETILDE]}\\s+`, true);
  exports2.tildeTrimReplace = "$1~";
  createToken("TILDE", `^${src[t2.LONETILDE]}${src[t2.XRANGEPLAIN]}$`);
  createToken("TILDELOOSE", `^${src[t2.LONETILDE]}${src[t2.XRANGEPLAINLOOSE]}$`);
  createToken("LONECARET", "(?:\\^)");
  createToken("CARETTRIM", `(\\s*)${src[t2.LONECARET]}\\s+`, true);
  exports2.caretTrimReplace = "$1^";
  createToken("CARET", `^${src[t2.LONECARET]}${src[t2.XRANGEPLAIN]}$`);
  createToken("CARETLOOSE", `^${src[t2.LONECARET]}${src[t2.XRANGEPLAINLOOSE]}$`);
  createToken("COMPARATORLOOSE", `^${src[t2.GTLT]}\\s*(${src[t2.LOOSEPLAIN]})$|^$`);
  createToken("COMPARATOR", `^${src[t2.GTLT]}\\s*(${src[t2.FULLPLAIN]})$|^$`);
  createToken("COMPARATORTRIM", `(\\s*)${src[t2.GTLT]}\\s*(${src[t2.LOOSEPLAIN]}|${src[t2.XRANGEPLAIN]})`, true);
  exports2.comparatorTrimReplace = "$1$2$3";
  createToken("HYPHENRANGE", `^\\s*(${src[t2.XRANGEPLAIN]})\\s+-\\s+(${src[t2.XRANGEPLAIN]})\\s*$`);
  createToken("HYPHENRANGELOOSE", `^\\s*(${src[t2.XRANGEPLAINLOOSE]})\\s+-\\s+(${src[t2.XRANGEPLAINLOOSE]})\\s*$`);
  createToken("STAR", "(<|>)?=?\\s*\\*");
  createToken("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
  createToken("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
})(re$5, re$5.exports);
const opts = ["includePrerelease", "loose", "rtl"];
const parseOptions$4 = (options) => !options ? {} : typeof options !== "object" ? { loose: true } : opts.filter((k) => options[k]).reduce((o, k) => {
  o[k] = true;
  return o;
}, {});
var parseOptions_1 = parseOptions$4;
const numeric = /^[0-9]+$/;
const compareIdentifiers$1 = (a, b) => {
  const anum = numeric.test(a);
  const bnum = numeric.test(b);
  if (anum && bnum) {
    a = +a;
    b = +b;
  }
  return a === b ? 0 : anum && !bnum ? -1 : bnum && !anum ? 1 : a < b ? -1 : 1;
};
const rcompareIdentifiers = (a, b) => compareIdentifiers$1(b, a);
var identifiers = {
  compareIdentifiers: compareIdentifiers$1,
  rcompareIdentifiers
};
const debug$2 = debug_1;
const { MAX_LENGTH: MAX_LENGTH$1, MAX_SAFE_INTEGER } = constants;
const { re: re$4, t: t$4 } = re$5.exports;
const parseOptions$3 = parseOptions_1;
const { compareIdentifiers } = identifiers;
class SemVer$e {
  constructor(version, options) {
    options = parseOptions$3(options);
    if (version instanceof SemVer$e) {
      if (version.loose === !!options.loose && version.includePrerelease === !!options.includePrerelease) {
        return version;
      } else {
        version = version.version;
      }
    } else if (typeof version !== "string") {
      throw new TypeError(`Invalid Version: ${version}`);
    }
    if (version.length > MAX_LENGTH$1) {
      throw new TypeError(`version is longer than ${MAX_LENGTH$1} characters`);
    }
    debug$2("SemVer", version, options);
    this.options = options;
    this.loose = !!options.loose;
    this.includePrerelease = !!options.includePrerelease;
    const m = version.trim().match(options.loose ? re$4[t$4.LOOSE] : re$4[t$4.FULL]);
    if (!m) {
      throw new TypeError(`Invalid Version: ${version}`);
    }
    this.raw = version;
    this.major = +m[1];
    this.minor = +m[2];
    this.patch = +m[3];
    if (this.major > MAX_SAFE_INTEGER || this.major < 0) {
      throw new TypeError("Invalid major version");
    }
    if (this.minor > MAX_SAFE_INTEGER || this.minor < 0) {
      throw new TypeError("Invalid minor version");
    }
    if (this.patch > MAX_SAFE_INTEGER || this.patch < 0) {
      throw new TypeError("Invalid patch version");
    }
    if (!m[4]) {
      this.prerelease = [];
    } else {
      this.prerelease = m[4].split(".").map((id) => {
        if (/^[0-9]+$/.test(id)) {
          const num = +id;
          if (num >= 0 && num < MAX_SAFE_INTEGER) {
            return num;
          }
        }
        return id;
      });
    }
    this.build = m[5] ? m[5].split(".") : [];
    this.format();
  }
  format() {
    this.version = `${this.major}.${this.minor}.${this.patch}`;
    if (this.prerelease.length) {
      this.version += `-${this.prerelease.join(".")}`;
    }
    return this.version;
  }
  toString() {
    return this.version;
  }
  compare(other) {
    debug$2("SemVer.compare", this.version, this.options, other);
    if (!(other instanceof SemVer$e)) {
      if (typeof other === "string" && other === this.version) {
        return 0;
      }
      other = new SemVer$e(other, this.options);
    }
    if (other.version === this.version) {
      return 0;
    }
    return this.compareMain(other) || this.comparePre(other);
  }
  compareMain(other) {
    if (!(other instanceof SemVer$e)) {
      other = new SemVer$e(other, this.options);
    }
    return compareIdentifiers(this.major, other.major) || compareIdentifiers(this.minor, other.minor) || compareIdentifiers(this.patch, other.patch);
  }
  comparePre(other) {
    if (!(other instanceof SemVer$e)) {
      other = new SemVer$e(other, this.options);
    }
    if (this.prerelease.length && !other.prerelease.length) {
      return -1;
    } else if (!this.prerelease.length && other.prerelease.length) {
      return 1;
    } else if (!this.prerelease.length && !other.prerelease.length) {
      return 0;
    }
    let i = 0;
    do {
      const a = this.prerelease[i];
      const b = other.prerelease[i];
      debug$2("prerelease compare", i, a, b);
      if (a === void 0 && b === void 0) {
        return 0;
      } else if (b === void 0) {
        return 1;
      } else if (a === void 0) {
        return -1;
      } else if (a === b) {
        continue;
      } else {
        return compareIdentifiers(a, b);
      }
    } while (++i);
  }
  compareBuild(other) {
    if (!(other instanceof SemVer$e)) {
      other = new SemVer$e(other, this.options);
    }
    let i = 0;
    do {
      const a = this.build[i];
      const b = other.build[i];
      debug$2("prerelease compare", i, a, b);
      if (a === void 0 && b === void 0) {
        return 0;
      } else if (b === void 0) {
        return 1;
      } else if (a === void 0) {
        return -1;
      } else if (a === b) {
        continue;
      } else {
        return compareIdentifiers(a, b);
      }
    } while (++i);
  }
  inc(release, identifier) {
    switch (release) {
      case "premajor":
        this.prerelease.length = 0;
        this.patch = 0;
        this.minor = 0;
        this.major++;
        this.inc("pre", identifier);
        break;
      case "preminor":
        this.prerelease.length = 0;
        this.patch = 0;
        this.minor++;
        this.inc("pre", identifier);
        break;
      case "prepatch":
        this.prerelease.length = 0;
        this.inc("patch", identifier);
        this.inc("pre", identifier);
        break;
      case "prerelease":
        if (this.prerelease.length === 0) {
          this.inc("patch", identifier);
        }
        this.inc("pre", identifier);
        break;
      case "major":
        if (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) {
          this.major++;
        }
        this.minor = 0;
        this.patch = 0;
        this.prerelease = [];
        break;
      case "minor":
        if (this.patch !== 0 || this.prerelease.length === 0) {
          this.minor++;
        }
        this.patch = 0;
        this.prerelease = [];
        break;
      case "patch":
        if (this.prerelease.length === 0) {
          this.patch++;
        }
        this.prerelease = [];
        break;
      case "pre":
        if (this.prerelease.length === 0) {
          this.prerelease = [0];
        } else {
          let i = this.prerelease.length;
          while (--i >= 0) {
            if (typeof this.prerelease[i] === "number") {
              this.prerelease[i]++;
              i = -2;
            }
          }
          if (i === -1) {
            this.prerelease.push(0);
          }
        }
        if (identifier) {
          if (compareIdentifiers(this.prerelease[0], identifier) === 0) {
            if (isNaN(this.prerelease[1])) {
              this.prerelease = [identifier, 0];
            }
          } else {
            this.prerelease = [identifier, 0];
          }
        }
        break;
      default:
        throw new Error(`invalid increment argument: ${release}`);
    }
    this.format();
    this.raw = this.version;
    return this;
  }
}
var semver$2 = SemVer$e;
const { MAX_LENGTH } = constants;
const { re: re$3, t: t$3 } = re$5.exports;
const SemVer$d = semver$2;
const parseOptions$2 = parseOptions_1;
const parse$5 = (version, options) => {
  options = parseOptions$2(options);
  if (version instanceof SemVer$d) {
    return version;
  }
  if (typeof version !== "string") {
    return null;
  }
  if (version.length > MAX_LENGTH) {
    return null;
  }
  const r = options.loose ? re$3[t$3.LOOSE] : re$3[t$3.FULL];
  if (!r.test(version)) {
    return null;
  }
  try {
    return new SemVer$d(version, options);
  } catch (er) {
    return null;
  }
};
var parse_1 = parse$5;
const parse$4 = parse_1;
const valid$1 = (version, options) => {
  const v = parse$4(version, options);
  return v ? v.version : null;
};
var valid_1 = valid$1;
const parse$3 = parse_1;
const clean = (version, options) => {
  const s = parse$3(version.trim().replace(/^[=v]+/, ""), options);
  return s ? s.version : null;
};
var clean_1 = clean;
const SemVer$c = semver$2;
const inc = (version, release, options, identifier) => {
  if (typeof options === "string") {
    identifier = options;
    options = void 0;
  }
  try {
    return new SemVer$c(version instanceof SemVer$c ? version.version : version, options).inc(release, identifier).version;
  } catch (er) {
    return null;
  }
};
var inc_1 = inc;
const SemVer$b = semver$2;
const compare$a = (a, b, loose) => new SemVer$b(a, loose).compare(new SemVer$b(b, loose));
var compare_1 = compare$a;
const compare$9 = compare_1;
const eq$2 = (a, b, loose) => compare$9(a, b, loose) === 0;
var eq_1 = eq$2;
const parse$2 = parse_1;
const eq$1 = eq_1;
const diff = (version1, version2) => {
  if (eq$1(version1, version2)) {
    return null;
  } else {
    const v1 = parse$2(version1);
    const v2 = parse$2(version2);
    const hasPre = v1.prerelease.length || v2.prerelease.length;
    const prefix = hasPre ? "pre" : "";
    const defaultResult = hasPre ? "prerelease" : "";
    for (const key in v1) {
      if (key === "major" || key === "minor" || key === "patch") {
        if (v1[key] !== v2[key]) {
          return prefix + key;
        }
      }
    }
    return defaultResult;
  }
};
var diff_1 = diff;
const SemVer$a = semver$2;
const major = (a, loose) => new SemVer$a(a, loose).major;
var major_1 = major;
const SemVer$9 = semver$2;
const minor = (a, loose) => new SemVer$9(a, loose).minor;
var minor_1 = minor;
const SemVer$8 = semver$2;
const patch = (a, loose) => new SemVer$8(a, loose).patch;
var patch_1 = patch;
const parse$1 = parse_1;
const prerelease = (version, options) => {
  const parsed = parse$1(version, options);
  return parsed && parsed.prerelease.length ? parsed.prerelease : null;
};
var prerelease_1 = prerelease;
const compare$8 = compare_1;
const rcompare = (a, b, loose) => compare$8(b, a, loose);
var rcompare_1 = rcompare;
const compare$7 = compare_1;
const compareLoose = (a, b) => compare$7(a, b, true);
var compareLoose_1 = compareLoose;
const SemVer$7 = semver$2;
const compareBuild$2 = (a, b, loose) => {
  const versionA = new SemVer$7(a, loose);
  const versionB = new SemVer$7(b, loose);
  return versionA.compare(versionB) || versionA.compareBuild(versionB);
};
var compareBuild_1 = compareBuild$2;
const compareBuild$1 = compareBuild_1;
const sort = (list, loose) => list.sort((a, b) => compareBuild$1(a, b, loose));
var sort_1 = sort;
const compareBuild = compareBuild_1;
const rsort = (list, loose) => list.sort((a, b) => compareBuild(b, a, loose));
var rsort_1 = rsort;
const compare$6 = compare_1;
const gt$3 = (a, b, loose) => compare$6(a, b, loose) > 0;
var gt_1 = gt$3;
const compare$5 = compare_1;
const lt$2 = (a, b, loose) => compare$5(a, b, loose) < 0;
var lt_1 = lt$2;
const compare$4 = compare_1;
const neq$1 = (a, b, loose) => compare$4(a, b, loose) !== 0;
var neq_1 = neq$1;
const compare$3 = compare_1;
const gte$2 = (a, b, loose) => compare$3(a, b, loose) >= 0;
var gte_1 = gte$2;
const compare$2 = compare_1;
const lte$2 = (a, b, loose) => compare$2(a, b, loose) <= 0;
var lte_1 = lte$2;
const eq = eq_1;
const neq = neq_1;
const gt$2 = gt_1;
const gte$1 = gte_1;
const lt$1 = lt_1;
const lte$1 = lte_1;
const cmp$1 = (a, op, b, loose) => {
  switch (op) {
    case "===":
      if (typeof a === "object") {
        a = a.version;
      }
      if (typeof b === "object") {
        b = b.version;
      }
      return a === b;
    case "!==":
      if (typeof a === "object") {
        a = a.version;
      }
      if (typeof b === "object") {
        b = b.version;
      }
      return a !== b;
    case "":
    case "=":
    case "==":
      return eq(a, b, loose);
    case "!=":
      return neq(a, b, loose);
    case ">":
      return gt$2(a, b, loose);
    case ">=":
      return gte$1(a, b, loose);
    case "<":
      return lt$1(a, b, loose);
    case "<=":
      return lte$1(a, b, loose);
    default:
      throw new TypeError(`Invalid operator: ${op}`);
  }
};
var cmp_1 = cmp$1;
const SemVer$6 = semver$2;
const parse = parse_1;
const { re: re$2, t: t$2 } = re$5.exports;
const coerce = (version, options) => {
  if (version instanceof SemVer$6) {
    return version;
  }
  if (typeof version === "number") {
    version = String(version);
  }
  if (typeof version !== "string") {
    return null;
  }
  options = options || {};
  let match = null;
  if (!options.rtl) {
    match = version.match(re$2[t$2.COERCE]);
  } else {
    let next;
    while ((next = re$2[t$2.COERCERTL].exec(version)) && (!match || match.index + match[0].length !== version.length)) {
      if (!match || next.index + next[0].length !== match.index + match[0].length) {
        match = next;
      }
      re$2[t$2.COERCERTL].lastIndex = next.index + next[1].length + next[2].length;
    }
    re$2[t$2.COERCERTL].lastIndex = -1;
  }
  if (match === null) {
    return null;
  }
  return parse(`${match[2]}.${match[3] || "0"}.${match[4] || "0"}`, options);
};
var coerce_1 = coerce;
var yallist = Yallist$1;
Yallist$1.Node = Node;
Yallist$1.create = Yallist$1;
function Yallist$1(list) {
  var self2 = this;
  if (!(self2 instanceof Yallist$1)) {
    self2 = new Yallist$1();
  }
  self2.tail = null;
  self2.head = null;
  self2.length = 0;
  if (list && typeof list.forEach === "function") {
    list.forEach(function(item) {
      self2.push(item);
    });
  } else if (arguments.length > 0) {
    for (var i = 0, l = arguments.length; i < l; i++) {
      self2.push(arguments[i]);
    }
  }
  return self2;
}
Yallist$1.prototype.removeNode = function(node) {
  if (node.list !== this) {
    throw new Error("removing node which does not belong to this list");
  }
  var next = node.next;
  var prev = node.prev;
  if (next) {
    next.prev = prev;
  }
  if (prev) {
    prev.next = next;
  }
  if (node === this.head) {
    this.head = next;
  }
  if (node === this.tail) {
    this.tail = prev;
  }
  node.list.length--;
  node.next = null;
  node.prev = null;
  node.list = null;
  return next;
};
Yallist$1.prototype.unshiftNode = function(node) {
  if (node === this.head) {
    return;
  }
  if (node.list) {
    node.list.removeNode(node);
  }
  var head = this.head;
  node.list = this;
  node.next = head;
  if (head) {
    head.prev = node;
  }
  this.head = node;
  if (!this.tail) {
    this.tail = node;
  }
  this.length++;
};
Yallist$1.prototype.pushNode = function(node) {
  if (node === this.tail) {
    return;
  }
  if (node.list) {
    node.list.removeNode(node);
  }
  var tail = this.tail;
  node.list = this;
  node.prev = tail;
  if (tail) {
    tail.next = node;
  }
  this.tail = node;
  if (!this.head) {
    this.head = node;
  }
  this.length++;
};
Yallist$1.prototype.push = function() {
  for (var i = 0, l = arguments.length; i < l; i++) {
    push(this, arguments[i]);
  }
  return this.length;
};
Yallist$1.prototype.unshift = function() {
  for (var i = 0, l = arguments.length; i < l; i++) {
    unshift(this, arguments[i]);
  }
  return this.length;
};
Yallist$1.prototype.pop = function() {
  if (!this.tail) {
    return void 0;
  }
  var res = this.tail.value;
  this.tail = this.tail.prev;
  if (this.tail) {
    this.tail.next = null;
  } else {
    this.head = null;
  }
  this.length--;
  return res;
};
Yallist$1.prototype.shift = function() {
  if (!this.head) {
    return void 0;
  }
  var res = this.head.value;
  this.head = this.head.next;
  if (this.head) {
    this.head.prev = null;
  } else {
    this.tail = null;
  }
  this.length--;
  return res;
};
Yallist$1.prototype.forEach = function(fn, thisp) {
  thisp = thisp || this;
  for (var walker = this.head, i = 0; walker !== null; i++) {
    fn.call(thisp, walker.value, i, this);
    walker = walker.next;
  }
};
Yallist$1.prototype.forEachReverse = function(fn, thisp) {
  thisp = thisp || this;
  for (var walker = this.tail, i = this.length - 1; walker !== null; i--) {
    fn.call(thisp, walker.value, i, this);
    walker = walker.prev;
  }
};
Yallist$1.prototype.get = function(n) {
  for (var i = 0, walker = this.head; walker !== null && i < n; i++) {
    walker = walker.next;
  }
  if (i === n && walker !== null) {
    return walker.value;
  }
};
Yallist$1.prototype.getReverse = function(n) {
  for (var i = 0, walker = this.tail; walker !== null && i < n; i++) {
    walker = walker.prev;
  }
  if (i === n && walker !== null) {
    return walker.value;
  }
};
Yallist$1.prototype.map = function(fn, thisp) {
  thisp = thisp || this;
  var res = new Yallist$1();
  for (var walker = this.head; walker !== null; ) {
    res.push(fn.call(thisp, walker.value, this));
    walker = walker.next;
  }
  return res;
};
Yallist$1.prototype.mapReverse = function(fn, thisp) {
  thisp = thisp || this;
  var res = new Yallist$1();
  for (var walker = this.tail; walker !== null; ) {
    res.push(fn.call(thisp, walker.value, this));
    walker = walker.prev;
  }
  return res;
};
Yallist$1.prototype.reduce = function(fn, initial) {
  var acc;
  var walker = this.head;
  if (arguments.length > 1) {
    acc = initial;
  } else if (this.head) {
    walker = this.head.next;
    acc = this.head.value;
  } else {
    throw new TypeError("Reduce of empty list with no initial value");
  }
  for (var i = 0; walker !== null; i++) {
    acc = fn(acc, walker.value, i);
    walker = walker.next;
  }
  return acc;
};
Yallist$1.prototype.reduceReverse = function(fn, initial) {
  var acc;
  var walker = this.tail;
  if (arguments.length > 1) {
    acc = initial;
  } else if (this.tail) {
    walker = this.tail.prev;
    acc = this.tail.value;
  } else {
    throw new TypeError("Reduce of empty list with no initial value");
  }
  for (var i = this.length - 1; walker !== null; i--) {
    acc = fn(acc, walker.value, i);
    walker = walker.prev;
  }
  return acc;
};
Yallist$1.prototype.toArray = function() {
  var arr = new Array(this.length);
  for (var i = 0, walker = this.head; walker !== null; i++) {
    arr[i] = walker.value;
    walker = walker.next;
  }
  return arr;
};
Yallist$1.prototype.toArrayReverse = function() {
  var arr = new Array(this.length);
  for (var i = 0, walker = this.tail; walker !== null; i++) {
    arr[i] = walker.value;
    walker = walker.prev;
  }
  return arr;
};
Yallist$1.prototype.slice = function(from, to) {
  to = to || this.length;
  if (to < 0) {
    to += this.length;
  }
  from = from || 0;
  if (from < 0) {
    from += this.length;
  }
  var ret = new Yallist$1();
  if (to < from || to < 0) {
    return ret;
  }
  if (from < 0) {
    from = 0;
  }
  if (to > this.length) {
    to = this.length;
  }
  for (var i = 0, walker = this.head; walker !== null && i < from; i++) {
    walker = walker.next;
  }
  for (; walker !== null && i < to; i++, walker = walker.next) {
    ret.push(walker.value);
  }
  return ret;
};
Yallist$1.prototype.sliceReverse = function(from, to) {
  to = to || this.length;
  if (to < 0) {
    to += this.length;
  }
  from = from || 0;
  if (from < 0) {
    from += this.length;
  }
  var ret = new Yallist$1();
  if (to < from || to < 0) {
    return ret;
  }
  if (from < 0) {
    from = 0;
  }
  if (to > this.length) {
    to = this.length;
  }
  for (var i = this.length, walker = this.tail; walker !== null && i > to; i--) {
    walker = walker.prev;
  }
  for (; walker !== null && i > from; i--, walker = walker.prev) {
    ret.push(walker.value);
  }
  return ret;
};
Yallist$1.prototype.splice = function(start, deleteCount, ...nodes) {
  if (start > this.length) {
    start = this.length - 1;
  }
  if (start < 0) {
    start = this.length + start;
  }
  for (var i = 0, walker = this.head; walker !== null && i < start; i++) {
    walker = walker.next;
  }
  var ret = [];
  for (var i = 0; walker && i < deleteCount; i++) {
    ret.push(walker.value);
    walker = this.removeNode(walker);
  }
  if (walker === null) {
    walker = this.tail;
  }
  if (walker !== this.head && walker !== this.tail) {
    walker = walker.prev;
  }
  for (var i = 0; i < nodes.length; i++) {
    walker = insert(this, walker, nodes[i]);
  }
  return ret;
};
Yallist$1.prototype.reverse = function() {
  var head = this.head;
  var tail = this.tail;
  for (var walker = head; walker !== null; walker = walker.prev) {
    var p = walker.prev;
    walker.prev = walker.next;
    walker.next = p;
  }
  this.head = tail;
  this.tail = head;
  return this;
};
function insert(self2, node, value) {
  var inserted = node === self2.head ? new Node(value, null, node, self2) : new Node(value, node, node.next, self2);
  if (inserted.next === null) {
    self2.tail = inserted;
  }
  if (inserted.prev === null) {
    self2.head = inserted;
  }
  self2.length++;
  return inserted;
}
function push(self2, item) {
  self2.tail = new Node(item, self2.tail, null, self2);
  if (!self2.head) {
    self2.head = self2.tail;
  }
  self2.length++;
}
function unshift(self2, item) {
  self2.head = new Node(item, null, self2.head, self2);
  if (!self2.tail) {
    self2.tail = self2.head;
  }
  self2.length++;
}
function Node(value, prev, next, list) {
  if (!(this instanceof Node)) {
    return new Node(value, prev, next, list);
  }
  this.list = list;
  this.value = value;
  if (prev) {
    prev.next = this;
    this.prev = prev;
  } else {
    this.prev = null;
  }
  if (next) {
    next.prev = this;
    this.next = next;
  } else {
    this.next = null;
  }
}
try {
  require("./iterator.js")(Yallist$1);
} catch (er) {
}
const Yallist = yallist;
const MAX = Symbol("max");
const LENGTH = Symbol("length");
const LENGTH_CALCULATOR = Symbol("lengthCalculator");
const ALLOW_STALE = Symbol("allowStale");
const MAX_AGE = Symbol("maxAge");
const DISPOSE = Symbol("dispose");
const NO_DISPOSE_ON_SET = Symbol("noDisposeOnSet");
const LRU_LIST = Symbol("lruList");
const CACHE = Symbol("cache");
const UPDATE_AGE_ON_GET = Symbol("updateAgeOnGet");
const naiveLength = () => 1;
class LRUCache {
  constructor(options) {
    if (typeof options === "number")
      options = { max: options };
    if (!options)
      options = {};
    if (options.max && (typeof options.max !== "number" || options.max < 0))
      throw new TypeError("max must be a non-negative number");
    this[MAX] = options.max || Infinity;
    const lc = options.length || naiveLength;
    this[LENGTH_CALCULATOR] = typeof lc !== "function" ? naiveLength : lc;
    this[ALLOW_STALE] = options.stale || false;
    if (options.maxAge && typeof options.maxAge !== "number")
      throw new TypeError("maxAge must be a number");
    this[MAX_AGE] = options.maxAge || 0;
    this[DISPOSE] = options.dispose;
    this[NO_DISPOSE_ON_SET] = options.noDisposeOnSet || false;
    this[UPDATE_AGE_ON_GET] = options.updateAgeOnGet || false;
    this.reset();
  }
  set max(mL) {
    if (typeof mL !== "number" || mL < 0)
      throw new TypeError("max must be a non-negative number");
    this[MAX] = mL || Infinity;
    trim(this);
  }
  get max() {
    return this[MAX];
  }
  set allowStale(allowStale) {
    this[ALLOW_STALE] = !!allowStale;
  }
  get allowStale() {
    return this[ALLOW_STALE];
  }
  set maxAge(mA) {
    if (typeof mA !== "number")
      throw new TypeError("maxAge must be a non-negative number");
    this[MAX_AGE] = mA;
    trim(this);
  }
  get maxAge() {
    return this[MAX_AGE];
  }
  set lengthCalculator(lC) {
    if (typeof lC !== "function")
      lC = naiveLength;
    if (lC !== this[LENGTH_CALCULATOR]) {
      this[LENGTH_CALCULATOR] = lC;
      this[LENGTH] = 0;
      this[LRU_LIST].forEach((hit) => {
        hit.length = this[LENGTH_CALCULATOR](hit.value, hit.key);
        this[LENGTH] += hit.length;
      });
    }
    trim(this);
  }
  get lengthCalculator() {
    return this[LENGTH_CALCULATOR];
  }
  get length() {
    return this[LENGTH];
  }
  get itemCount() {
    return this[LRU_LIST].length;
  }
  rforEach(fn, thisp) {
    thisp = thisp || this;
    for (let walker = this[LRU_LIST].tail; walker !== null; ) {
      const prev = walker.prev;
      forEachStep(this, fn, walker, thisp);
      walker = prev;
    }
  }
  forEach(fn, thisp) {
    thisp = thisp || this;
    for (let walker = this[LRU_LIST].head; walker !== null; ) {
      const next = walker.next;
      forEachStep(this, fn, walker, thisp);
      walker = next;
    }
  }
  keys() {
    return this[LRU_LIST].toArray().map((k) => k.key);
  }
  values() {
    return this[LRU_LIST].toArray().map((k) => k.value);
  }
  reset() {
    if (this[DISPOSE] && this[LRU_LIST] && this[LRU_LIST].length) {
      this[LRU_LIST].forEach((hit) => this[DISPOSE](hit.key, hit.value));
    }
    this[CACHE] = /* @__PURE__ */ new Map();
    this[LRU_LIST] = new Yallist();
    this[LENGTH] = 0;
  }
  dump() {
    return this[LRU_LIST].map((hit) => isStale(this, hit) ? false : {
      k: hit.key,
      v: hit.value,
      e: hit.now + (hit.maxAge || 0)
    }).toArray().filter((h) => h);
  }
  dumpLru() {
    return this[LRU_LIST];
  }
  set(key, value, maxAge) {
    maxAge = maxAge || this[MAX_AGE];
    if (maxAge && typeof maxAge !== "number")
      throw new TypeError("maxAge must be a number");
    const now = maxAge ? Date.now() : 0;
    const len = this[LENGTH_CALCULATOR](value, key);
    if (this[CACHE].has(key)) {
      if (len > this[MAX]) {
        del(this, this[CACHE].get(key));
        return false;
      }
      const node = this[CACHE].get(key);
      const item = node.value;
      if (this[DISPOSE]) {
        if (!this[NO_DISPOSE_ON_SET])
          this[DISPOSE](key, item.value);
      }
      item.now = now;
      item.maxAge = maxAge;
      item.value = value;
      this[LENGTH] += len - item.length;
      item.length = len;
      this.get(key);
      trim(this);
      return true;
    }
    const hit = new Entry(key, value, len, now, maxAge);
    if (hit.length > this[MAX]) {
      if (this[DISPOSE])
        this[DISPOSE](key, value);
      return false;
    }
    this[LENGTH] += hit.length;
    this[LRU_LIST].unshift(hit);
    this[CACHE].set(key, this[LRU_LIST].head);
    trim(this);
    return true;
  }
  has(key) {
    if (!this[CACHE].has(key))
      return false;
    const hit = this[CACHE].get(key).value;
    return !isStale(this, hit);
  }
  get(key) {
    return get(this, key, true);
  }
  peek(key) {
    return get(this, key, false);
  }
  pop() {
    const node = this[LRU_LIST].tail;
    if (!node)
      return null;
    del(this, node);
    return node.value;
  }
  del(key) {
    del(this, this[CACHE].get(key));
  }
  load(arr) {
    this.reset();
    const now = Date.now();
    for (let l = arr.length - 1; l >= 0; l--) {
      const hit = arr[l];
      const expiresAt = hit.e || 0;
      if (expiresAt === 0)
        this.set(hit.k, hit.v);
      else {
        const maxAge = expiresAt - now;
        if (maxAge > 0) {
          this.set(hit.k, hit.v, maxAge);
        }
      }
    }
  }
  prune() {
    this[CACHE].forEach((value, key) => get(this, key, false));
  }
}
const get = (self2, key, doUse) => {
  const node = self2[CACHE].get(key);
  if (node) {
    const hit = node.value;
    if (isStale(self2, hit)) {
      del(self2, node);
      if (!self2[ALLOW_STALE])
        return void 0;
    } else {
      if (doUse) {
        if (self2[UPDATE_AGE_ON_GET])
          node.value.now = Date.now();
        self2[LRU_LIST].unshiftNode(node);
      }
    }
    return hit.value;
  }
};
const isStale = (self2, hit) => {
  if (!hit || !hit.maxAge && !self2[MAX_AGE])
    return false;
  const diff2 = Date.now() - hit.now;
  return hit.maxAge ? diff2 > hit.maxAge : self2[MAX_AGE] && diff2 > self2[MAX_AGE];
};
const trim = (self2) => {
  if (self2[LENGTH] > self2[MAX]) {
    for (let walker = self2[LRU_LIST].tail; self2[LENGTH] > self2[MAX] && walker !== null; ) {
      const prev = walker.prev;
      del(self2, walker);
      walker = prev;
    }
  }
};
const del = (self2, node) => {
  if (node) {
    const hit = node.value;
    if (self2[DISPOSE])
      self2[DISPOSE](hit.key, hit.value);
    self2[LENGTH] -= hit.length;
    self2[CACHE].delete(hit.key);
    self2[LRU_LIST].removeNode(node);
  }
};
class Entry {
  constructor(key, value, length, now, maxAge) {
    this.key = key;
    this.value = value;
    this.length = length;
    this.now = now;
    this.maxAge = maxAge || 0;
  }
}
const forEachStep = (self2, fn, node, thisp) => {
  let hit = node.value;
  if (isStale(self2, hit)) {
    del(self2, node);
    if (!self2[ALLOW_STALE])
      hit = void 0;
  }
  if (hit)
    fn.call(thisp, hit.value, hit.key, self2);
};
var lruCache = LRUCache;
class Range$a {
  constructor(range2, options) {
    options = parseOptions$1(options);
    if (range2 instanceof Range$a) {
      if (range2.loose === !!options.loose && range2.includePrerelease === !!options.includePrerelease) {
        return range2;
      } else {
        return new Range$a(range2.raw, options);
      }
    }
    if (range2 instanceof Comparator$3) {
      this.raw = range2.value;
      this.set = [[range2]];
      this.format();
      return this;
    }
    this.options = options;
    this.loose = !!options.loose;
    this.includePrerelease = !!options.includePrerelease;
    this.raw = range2;
    this.set = range2.split("||").map((r) => this.parseRange(r.trim())).filter((c) => c.length);
    if (!this.set.length) {
      throw new TypeError(`Invalid SemVer Range: ${range2}`);
    }
    if (this.set.length > 1) {
      const first = this.set[0];
      this.set = this.set.filter((c) => !isNullSet(c[0]));
      if (this.set.length === 0) {
        this.set = [first];
      } else if (this.set.length > 1) {
        for (const c of this.set) {
          if (c.length === 1 && isAny(c[0])) {
            this.set = [c];
            break;
          }
        }
      }
    }
    this.format();
  }
  format() {
    this.range = this.set.map((comps) => {
      return comps.join(" ").trim();
    }).join("||").trim();
    return this.range;
  }
  toString() {
    return this.range;
  }
  parseRange(range2) {
    range2 = range2.trim();
    const memoOpts = Object.keys(this.options).join(",");
    const memoKey = `parseRange:${memoOpts}:${range2}`;
    const cached = cache.get(memoKey);
    if (cached) {
      return cached;
    }
    const loose = this.options.loose;
    const hr = loose ? re$1[t$1.HYPHENRANGELOOSE] : re$1[t$1.HYPHENRANGE];
    range2 = range2.replace(hr, hyphenReplace(this.options.includePrerelease));
    debug$1("hyphen replace", range2);
    range2 = range2.replace(re$1[t$1.COMPARATORTRIM], comparatorTrimReplace);
    debug$1("comparator trim", range2);
    range2 = range2.replace(re$1[t$1.TILDETRIM], tildeTrimReplace);
    range2 = range2.replace(re$1[t$1.CARETTRIM], caretTrimReplace);
    range2 = range2.split(/\s+/).join(" ");
    let rangeList = range2.split(" ").map((comp) => parseComparator(comp, this.options)).join(" ").split(/\s+/).map((comp) => replaceGTE0(comp, this.options));
    if (loose) {
      rangeList = rangeList.filter((comp) => {
        debug$1("loose invalid filter", comp, this.options);
        return !!comp.match(re$1[t$1.COMPARATORLOOSE]);
      });
    }
    debug$1("range list", rangeList);
    const rangeMap = /* @__PURE__ */ new Map();
    const comparators = rangeList.map((comp) => new Comparator$3(comp, this.options));
    for (const comp of comparators) {
      if (isNullSet(comp)) {
        return [comp];
      }
      rangeMap.set(comp.value, comp);
    }
    if (rangeMap.size > 1 && rangeMap.has("")) {
      rangeMap.delete("");
    }
    const result = [...rangeMap.values()];
    cache.set(memoKey, result);
    return result;
  }
  intersects(range2, options) {
    if (!(range2 instanceof Range$a)) {
      throw new TypeError("a Range is required");
    }
    return this.set.some((thisComparators) => {
      return isSatisfiable(thisComparators, options) && range2.set.some((rangeComparators) => {
        return isSatisfiable(rangeComparators, options) && thisComparators.every((thisComparator) => {
          return rangeComparators.every((rangeComparator) => {
            return thisComparator.intersects(rangeComparator, options);
          });
        });
      });
    });
  }
  test(version) {
    if (!version) {
      return false;
    }
    if (typeof version === "string") {
      try {
        version = new SemVer$5(version, this.options);
      } catch (er) {
        return false;
      }
    }
    for (let i = 0; i < this.set.length; i++) {
      if (testSet(this.set[i], version, this.options)) {
        return true;
      }
    }
    return false;
  }
}
var range = Range$a;
const LRU = lruCache;
const cache = new LRU({ max: 1e3 });
const parseOptions$1 = parseOptions_1;
const Comparator$3 = comparator;
const debug$1 = debug_1;
const SemVer$5 = semver$2;
const {
  re: re$1,
  t: t$1,
  comparatorTrimReplace,
  tildeTrimReplace,
  caretTrimReplace
} = re$5.exports;
const isNullSet = (c) => c.value === "<0.0.0-0";
const isAny = (c) => c.value === "";
const isSatisfiable = (comparators, options) => {
  let result = true;
  const remainingComparators = comparators.slice();
  let testComparator = remainingComparators.pop();
  while (result && remainingComparators.length) {
    result = remainingComparators.every((otherComparator) => {
      return testComparator.intersects(otherComparator, options);
    });
    testComparator = remainingComparators.pop();
  }
  return result;
};
const parseComparator = (comp, options) => {
  debug$1("comp", comp, options);
  comp = replaceCarets(comp, options);
  debug$1("caret", comp);
  comp = replaceTildes(comp, options);
  debug$1("tildes", comp);
  comp = replaceXRanges(comp, options);
  debug$1("xrange", comp);
  comp = replaceStars(comp, options);
  debug$1("stars", comp);
  return comp;
};
const isX = (id) => !id || id.toLowerCase() === "x" || id === "*";
const replaceTildes = (comp, options) => comp.trim().split(/\s+/).map((c) => {
  return replaceTilde(c, options);
}).join(" ");
const replaceTilde = (comp, options) => {
  const r = options.loose ? re$1[t$1.TILDELOOSE] : re$1[t$1.TILDE];
  return comp.replace(r, (_2, M, m, p, pr) => {
    debug$1("tilde", comp, _2, M, m, p, pr);
    let ret;
    if (isX(M)) {
      ret = "";
    } else if (isX(m)) {
      ret = `>=${M}.0.0 <${+M + 1}.0.0-0`;
    } else if (isX(p)) {
      ret = `>=${M}.${m}.0 <${M}.${+m + 1}.0-0`;
    } else if (pr) {
      debug$1("replaceTilde pr", pr);
      ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
    } else {
      ret = `>=${M}.${m}.${p} <${M}.${+m + 1}.0-0`;
    }
    debug$1("tilde return", ret);
    return ret;
  });
};
const replaceCarets = (comp, options) => comp.trim().split(/\s+/).map((c) => {
  return replaceCaret(c, options);
}).join(" ");
const replaceCaret = (comp, options) => {
  debug$1("caret", comp, options);
  const r = options.loose ? re$1[t$1.CARETLOOSE] : re$1[t$1.CARET];
  const z = options.includePrerelease ? "-0" : "";
  return comp.replace(r, (_2, M, m, p, pr) => {
    debug$1("caret", comp, _2, M, m, p, pr);
    let ret;
    if (isX(M)) {
      ret = "";
    } else if (isX(m)) {
      ret = `>=${M}.0.0${z} <${+M + 1}.0.0-0`;
    } else if (isX(p)) {
      if (M === "0") {
        ret = `>=${M}.${m}.0${z} <${M}.${+m + 1}.0-0`;
      } else {
        ret = `>=${M}.${m}.0${z} <${+M + 1}.0.0-0`;
      }
    } else if (pr) {
      debug$1("replaceCaret pr", pr);
      if (M === "0") {
        if (m === "0") {
          ret = `>=${M}.${m}.${p}-${pr} <${M}.${m}.${+p + 1}-0`;
        } else {
          ret = `>=${M}.${m}.${p}-${pr} <${M}.${+m + 1}.0-0`;
        }
      } else {
        ret = `>=${M}.${m}.${p}-${pr} <${+M + 1}.0.0-0`;
      }
    } else {
      debug$1("no pr");
      if (M === "0") {
        if (m === "0") {
          ret = `>=${M}.${m}.${p}${z} <${M}.${m}.${+p + 1}-0`;
        } else {
          ret = `>=${M}.${m}.${p}${z} <${M}.${+m + 1}.0-0`;
        }
      } else {
        ret = `>=${M}.${m}.${p} <${+M + 1}.0.0-0`;
      }
    }
    debug$1("caret return", ret);
    return ret;
  });
};
const replaceXRanges = (comp, options) => {
  debug$1("replaceXRanges", comp, options);
  return comp.split(/\s+/).map((c) => {
    return replaceXRange(c, options);
  }).join(" ");
};
const replaceXRange = (comp, options) => {
  comp = comp.trim();
  const r = options.loose ? re$1[t$1.XRANGELOOSE] : re$1[t$1.XRANGE];
  return comp.replace(r, (ret, gtlt, M, m, p, pr) => {
    debug$1("xRange", comp, ret, gtlt, M, m, p, pr);
    const xM = isX(M);
    const xm = xM || isX(m);
    const xp = xm || isX(p);
    const anyX = xp;
    if (gtlt === "=" && anyX) {
      gtlt = "";
    }
    pr = options.includePrerelease ? "-0" : "";
    if (xM) {
      if (gtlt === ">" || gtlt === "<") {
        ret = "<0.0.0-0";
      } else {
        ret = "*";
      }
    } else if (gtlt && anyX) {
      if (xm) {
        m = 0;
      }
      p = 0;
      if (gtlt === ">") {
        gtlt = ">=";
        if (xm) {
          M = +M + 1;
          m = 0;
          p = 0;
        } else {
          m = +m + 1;
          p = 0;
        }
      } else if (gtlt === "<=") {
        gtlt = "<";
        if (xm) {
          M = +M + 1;
        } else {
          m = +m + 1;
        }
      }
      if (gtlt === "<") {
        pr = "-0";
      }
      ret = `${gtlt + M}.${m}.${p}${pr}`;
    } else if (xm) {
      ret = `>=${M}.0.0${pr} <${+M + 1}.0.0-0`;
    } else if (xp) {
      ret = `>=${M}.${m}.0${pr} <${M}.${+m + 1}.0-0`;
    }
    debug$1("xRange return", ret);
    return ret;
  });
};
const replaceStars = (comp, options) => {
  debug$1("replaceStars", comp, options);
  return comp.trim().replace(re$1[t$1.STAR], "");
};
const replaceGTE0 = (comp, options) => {
  debug$1("replaceGTE0", comp, options);
  return comp.trim().replace(re$1[options.includePrerelease ? t$1.GTE0PRE : t$1.GTE0], "");
};
const hyphenReplace = (incPr) => ($0, from, fM, fm, fp, fpr, fb, to, tM, tm, tp, tpr, tb) => {
  if (isX(fM)) {
    from = "";
  } else if (isX(fm)) {
    from = `>=${fM}.0.0${incPr ? "-0" : ""}`;
  } else if (isX(fp)) {
    from = `>=${fM}.${fm}.0${incPr ? "-0" : ""}`;
  } else if (fpr) {
    from = `>=${from}`;
  } else {
    from = `>=${from}${incPr ? "-0" : ""}`;
  }
  if (isX(tM)) {
    to = "";
  } else if (isX(tm)) {
    to = `<${+tM + 1}.0.0-0`;
  } else if (isX(tp)) {
    to = `<${tM}.${+tm + 1}.0-0`;
  } else if (tpr) {
    to = `<=${tM}.${tm}.${tp}-${tpr}`;
  } else if (incPr) {
    to = `<${tM}.${tm}.${+tp + 1}-0`;
  } else {
    to = `<=${to}`;
  }
  return `${from} ${to}`.trim();
};
const testSet = (set, version, options) => {
  for (let i = 0; i < set.length; i++) {
    if (!set[i].test(version)) {
      return false;
    }
  }
  if (version.prerelease.length && !options.includePrerelease) {
    for (let i = 0; i < set.length; i++) {
      debug$1(set[i].semver);
      if (set[i].semver === Comparator$3.ANY) {
        continue;
      }
      if (set[i].semver.prerelease.length > 0) {
        const allowed = set[i].semver;
        if (allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch) {
          return true;
        }
      }
    }
    return false;
  }
  return true;
};
const ANY$2 = Symbol("SemVer ANY");
class Comparator$2 {
  static get ANY() {
    return ANY$2;
  }
  constructor(comp, options) {
    options = parseOptions(options);
    if (comp instanceof Comparator$2) {
      if (comp.loose === !!options.loose) {
        return comp;
      } else {
        comp = comp.value;
      }
    }
    debug("comparator", comp, options);
    this.options = options;
    this.loose = !!options.loose;
    this.parse(comp);
    if (this.semver === ANY$2) {
      this.value = "";
    } else {
      this.value = this.operator + this.semver.version;
    }
    debug("comp", this);
  }
  parse(comp) {
    const r = this.options.loose ? re[t.COMPARATORLOOSE] : re[t.COMPARATOR];
    const m = comp.match(r);
    if (!m) {
      throw new TypeError(`Invalid comparator: ${comp}`);
    }
    this.operator = m[1] !== void 0 ? m[1] : "";
    if (this.operator === "=") {
      this.operator = "";
    }
    if (!m[2]) {
      this.semver = ANY$2;
    } else {
      this.semver = new SemVer$4(m[2], this.options.loose);
    }
  }
  toString() {
    return this.value;
  }
  test(version) {
    debug("Comparator.test", version, this.options.loose);
    if (this.semver === ANY$2 || version === ANY$2) {
      return true;
    }
    if (typeof version === "string") {
      try {
        version = new SemVer$4(version, this.options);
      } catch (er) {
        return false;
      }
    }
    return cmp(version, this.operator, this.semver, this.options);
  }
  intersects(comp, options) {
    if (!(comp instanceof Comparator$2)) {
      throw new TypeError("a Comparator is required");
    }
    if (!options || typeof options !== "object") {
      options = {
        loose: !!options,
        includePrerelease: false
      };
    }
    if (this.operator === "") {
      if (this.value === "") {
        return true;
      }
      return new Range$9(comp.value, options).test(this.value);
    } else if (comp.operator === "") {
      if (comp.value === "") {
        return true;
      }
      return new Range$9(this.value, options).test(comp.semver);
    }
    const sameDirectionIncreasing = (this.operator === ">=" || this.operator === ">") && (comp.operator === ">=" || comp.operator === ">");
    const sameDirectionDecreasing = (this.operator === "<=" || this.operator === "<") && (comp.operator === "<=" || comp.operator === "<");
    const sameSemVer = this.semver.version === comp.semver.version;
    const differentDirectionsInclusive = (this.operator === ">=" || this.operator === "<=") && (comp.operator === ">=" || comp.operator === "<=");
    const oppositeDirectionsLessThan = cmp(this.semver, "<", comp.semver, options) && (this.operator === ">=" || this.operator === ">") && (comp.operator === "<=" || comp.operator === "<");
    const oppositeDirectionsGreaterThan = cmp(this.semver, ">", comp.semver, options) && (this.operator === "<=" || this.operator === "<") && (comp.operator === ">=" || comp.operator === ">");
    return sameDirectionIncreasing || sameDirectionDecreasing || sameSemVer && differentDirectionsInclusive || oppositeDirectionsLessThan || oppositeDirectionsGreaterThan;
  }
}
var comparator = Comparator$2;
const parseOptions = parseOptions_1;
const { re, t } = re$5.exports;
const cmp = cmp_1;
const debug = debug_1;
const SemVer$4 = semver$2;
const Range$9 = range;
const Range$8 = range;
const satisfies$3 = (version, range2, options) => {
  try {
    range2 = new Range$8(range2, options);
  } catch (er) {
    return false;
  }
  return range2.test(version);
};
var satisfies_1 = satisfies$3;
const Range$7 = range;
const toComparators = (range2, options) => new Range$7(range2, options).set.map((comp) => comp.map((c) => c.value).join(" ").trim().split(" "));
var toComparators_1 = toComparators;
const SemVer$3 = semver$2;
const Range$6 = range;
const maxSatisfying = (versions, range2, options) => {
  let max = null;
  let maxSV = null;
  let rangeObj = null;
  try {
    rangeObj = new Range$6(range2, options);
  } catch (er) {
    return null;
  }
  versions.forEach((v) => {
    if (rangeObj.test(v)) {
      if (!max || maxSV.compare(v) === -1) {
        max = v;
        maxSV = new SemVer$3(max, options);
      }
    }
  });
  return max;
};
var maxSatisfying_1 = maxSatisfying;
const SemVer$2 = semver$2;
const Range$5 = range;
const minSatisfying = (versions, range2, options) => {
  let min = null;
  let minSV = null;
  let rangeObj = null;
  try {
    rangeObj = new Range$5(range2, options);
  } catch (er) {
    return null;
  }
  versions.forEach((v) => {
    if (rangeObj.test(v)) {
      if (!min || minSV.compare(v) === 1) {
        min = v;
        minSV = new SemVer$2(min, options);
      }
    }
  });
  return min;
};
var minSatisfying_1 = minSatisfying;
const SemVer$1 = semver$2;
const Range$4 = range;
const gt$1 = gt_1;
const minVersion = (range2, loose) => {
  range2 = new Range$4(range2, loose);
  let minver = new SemVer$1("0.0.0");
  if (range2.test(minver)) {
    return minver;
  }
  minver = new SemVer$1("0.0.0-0");
  if (range2.test(minver)) {
    return minver;
  }
  minver = null;
  for (let i = 0; i < range2.set.length; ++i) {
    const comparators = range2.set[i];
    let setMin = null;
    comparators.forEach((comparator2) => {
      const compver = new SemVer$1(comparator2.semver.version);
      switch (comparator2.operator) {
        case ">":
          if (compver.prerelease.length === 0) {
            compver.patch++;
          } else {
            compver.prerelease.push(0);
          }
          compver.raw = compver.format();
        case "":
        case ">=":
          if (!setMin || gt$1(compver, setMin)) {
            setMin = compver;
          }
          break;
        case "<":
        case "<=":
          break;
        default:
          throw new Error(`Unexpected operation: ${comparator2.operator}`);
      }
    });
    if (setMin && (!minver || gt$1(minver, setMin))) {
      minver = setMin;
    }
  }
  if (minver && range2.test(minver)) {
    return minver;
  }
  return null;
};
var minVersion_1 = minVersion;
const Range$3 = range;
const validRange = (range2, options) => {
  try {
    return new Range$3(range2, options).range || "*";
  } catch (er) {
    return null;
  }
};
var valid = validRange;
const SemVer = semver$2;
const Comparator$1 = comparator;
const { ANY: ANY$1 } = Comparator$1;
const Range$2 = range;
const satisfies$2 = satisfies_1;
const gt = gt_1;
const lt = lt_1;
const lte = lte_1;
const gte = gte_1;
const outside$2 = (version, range2, hilo, options) => {
  version = new SemVer(version, options);
  range2 = new Range$2(range2, options);
  let gtfn, ltefn, ltfn, comp, ecomp;
  switch (hilo) {
    case ">":
      gtfn = gt;
      ltefn = lte;
      ltfn = lt;
      comp = ">";
      ecomp = ">=";
      break;
    case "<":
      gtfn = lt;
      ltefn = gte;
      ltfn = gt;
      comp = "<";
      ecomp = "<=";
      break;
    default:
      throw new TypeError('Must provide a hilo val of "<" or ">"');
  }
  if (satisfies$2(version, range2, options)) {
    return false;
  }
  for (let i = 0; i < range2.set.length; ++i) {
    const comparators = range2.set[i];
    let high = null;
    let low = null;
    comparators.forEach((comparator2) => {
      if (comparator2.semver === ANY$1) {
        comparator2 = new Comparator$1(">=0.0.0");
      }
      high = high || comparator2;
      low = low || comparator2;
      if (gtfn(comparator2.semver, high.semver, options)) {
        high = comparator2;
      } else if (ltfn(comparator2.semver, low.semver, options)) {
        low = comparator2;
      }
    });
    if (high.operator === comp || high.operator === ecomp) {
      return false;
    }
    if ((!low.operator || low.operator === comp) && ltefn(version, low.semver)) {
      return false;
    } else if (low.operator === ecomp && ltfn(version, low.semver)) {
      return false;
    }
  }
  return true;
};
var outside_1 = outside$2;
const outside$1 = outside_1;
const gtr = (version, range2, options) => outside$1(version, range2, ">", options);
var gtr_1 = gtr;
const outside = outside_1;
const ltr = (version, range2, options) => outside(version, range2, "<", options);
var ltr_1 = ltr;
const Range$1 = range;
const intersects = (r1, r2, options) => {
  r1 = new Range$1(r1, options);
  r2 = new Range$1(r2, options);
  return r1.intersects(r2);
};
var intersects_1 = intersects;
const satisfies$1 = satisfies_1;
const compare$1 = compare_1;
var simplify = (versions, range2, options) => {
  const set = [];
  let first = null;
  let prev = null;
  const v = versions.sort((a, b) => compare$1(a, b, options));
  for (const version of v) {
    const included = satisfies$1(version, range2, options);
    if (included) {
      prev = version;
      if (!first) {
        first = version;
      }
    } else {
      if (prev) {
        set.push([first, prev]);
      }
      prev = null;
      first = null;
    }
  }
  if (first) {
    set.push([first, null]);
  }
  const ranges = [];
  for (const [min, max] of set) {
    if (min === max) {
      ranges.push(min);
    } else if (!max && min === v[0]) {
      ranges.push("*");
    } else if (!max) {
      ranges.push(`>=${min}`);
    } else if (min === v[0]) {
      ranges.push(`<=${max}`);
    } else {
      ranges.push(`${min} - ${max}`);
    }
  }
  const simplified = ranges.join(" || ");
  const original = typeof range2.raw === "string" ? range2.raw : String(range2);
  return simplified.length < original.length ? simplified : range2;
};
const Range = range;
const Comparator = comparator;
const { ANY } = Comparator;
const satisfies = satisfies_1;
const compare = compare_1;
const subset = (sub, dom, options = {}) => {
  if (sub === dom) {
    return true;
  }
  sub = new Range(sub, options);
  dom = new Range(dom, options);
  let sawNonNull = false;
  OUTER:
    for (const simpleSub of sub.set) {
      for (const simpleDom of dom.set) {
        const isSub = simpleSubset(simpleSub, simpleDom, options);
        sawNonNull = sawNonNull || isSub !== null;
        if (isSub) {
          continue OUTER;
        }
      }
      if (sawNonNull) {
        return false;
      }
    }
  return true;
};
const simpleSubset = (sub, dom, options) => {
  if (sub === dom) {
    return true;
  }
  if (sub.length === 1 && sub[0].semver === ANY) {
    if (dom.length === 1 && dom[0].semver === ANY) {
      return true;
    } else if (options.includePrerelease) {
      sub = [new Comparator(">=0.0.0-0")];
    } else {
      sub = [new Comparator(">=0.0.0")];
    }
  }
  if (dom.length === 1 && dom[0].semver === ANY) {
    if (options.includePrerelease) {
      return true;
    } else {
      dom = [new Comparator(">=0.0.0")];
    }
  }
  const eqSet = /* @__PURE__ */ new Set();
  let gt2, lt2;
  for (const c of sub) {
    if (c.operator === ">" || c.operator === ">=") {
      gt2 = higherGT(gt2, c, options);
    } else if (c.operator === "<" || c.operator === "<=") {
      lt2 = lowerLT(lt2, c, options);
    } else {
      eqSet.add(c.semver);
    }
  }
  if (eqSet.size > 1) {
    return null;
  }
  let gtltComp;
  if (gt2 && lt2) {
    gtltComp = compare(gt2.semver, lt2.semver, options);
    if (gtltComp > 0) {
      return null;
    } else if (gtltComp === 0 && (gt2.operator !== ">=" || lt2.operator !== "<=")) {
      return null;
    }
  }
  for (const eq2 of eqSet) {
    if (gt2 && !satisfies(eq2, String(gt2), options)) {
      return null;
    }
    if (lt2 && !satisfies(eq2, String(lt2), options)) {
      return null;
    }
    for (const c of dom) {
      if (!satisfies(eq2, String(c), options)) {
        return false;
      }
    }
    return true;
  }
  let higher, lower;
  let hasDomLT, hasDomGT;
  let needDomLTPre = lt2 && !options.includePrerelease && lt2.semver.prerelease.length ? lt2.semver : false;
  let needDomGTPre = gt2 && !options.includePrerelease && gt2.semver.prerelease.length ? gt2.semver : false;
  if (needDomLTPre && needDomLTPre.prerelease.length === 1 && lt2.operator === "<" && needDomLTPre.prerelease[0] === 0) {
    needDomLTPre = false;
  }
  for (const c of dom) {
    hasDomGT = hasDomGT || c.operator === ">" || c.operator === ">=";
    hasDomLT = hasDomLT || c.operator === "<" || c.operator === "<=";
    if (gt2) {
      if (needDomGTPre) {
        if (c.semver.prerelease && c.semver.prerelease.length && c.semver.major === needDomGTPre.major && c.semver.minor === needDomGTPre.minor && c.semver.patch === needDomGTPre.patch) {
          needDomGTPre = false;
        }
      }
      if (c.operator === ">" || c.operator === ">=") {
        higher = higherGT(gt2, c, options);
        if (higher === c && higher !== gt2) {
          return false;
        }
      } else if (gt2.operator === ">=" && !satisfies(gt2.semver, String(c), options)) {
        return false;
      }
    }
    if (lt2) {
      if (needDomLTPre) {
        if (c.semver.prerelease && c.semver.prerelease.length && c.semver.major === needDomLTPre.major && c.semver.minor === needDomLTPre.minor && c.semver.patch === needDomLTPre.patch) {
          needDomLTPre = false;
        }
      }
      if (c.operator === "<" || c.operator === "<=") {
        lower = lowerLT(lt2, c, options);
        if (lower === c && lower !== lt2) {
          return false;
        }
      } else if (lt2.operator === "<=" && !satisfies(lt2.semver, String(c), options)) {
        return false;
      }
    }
    if (!c.operator && (lt2 || gt2) && gtltComp !== 0) {
      return false;
    }
  }
  if (gt2 && hasDomLT && !lt2 && gtltComp !== 0) {
    return false;
  }
  if (lt2 && hasDomGT && !gt2 && gtltComp !== 0) {
    return false;
  }
  if (needDomGTPre || needDomLTPre) {
    return false;
  }
  return true;
};
const higherGT = (a, b, options) => {
  if (!a) {
    return b;
  }
  const comp = compare(a.semver, b.semver, options);
  return comp > 0 ? a : comp < 0 ? b : b.operator === ">" && a.operator === ">=" ? b : a;
};
const lowerLT = (a, b, options) => {
  if (!a) {
    return b;
  }
  const comp = compare(a.semver, b.semver, options);
  return comp < 0 ? a : comp > 0 ? b : b.operator === "<" && a.operator === "<=" ? b : a;
};
var subset_1 = subset;
const internalRe = re$5.exports;
var semver$1 = {
  re: internalRe.re,
  src: internalRe.src,
  tokens: internalRe.t,
  SEMVER_SPEC_VERSION: constants.SEMVER_SPEC_VERSION,
  SemVer: semver$2,
  compareIdentifiers: identifiers.compareIdentifiers,
  rcompareIdentifiers: identifiers.rcompareIdentifiers,
  parse: parse_1,
  valid: valid_1,
  clean: clean_1,
  inc: inc_1,
  diff: diff_1,
  major: major_1,
  minor: minor_1,
  patch: patch_1,
  prerelease: prerelease_1,
  compare: compare_1,
  rcompare: rcompare_1,
  compareLoose: compareLoose_1,
  compareBuild: compareBuild_1,
  sort: sort_1,
  rsort: rsort_1,
  gt: gt_1,
  lt: lt_1,
  eq: eq_1,
  neq: neq_1,
  gte: gte_1,
  lte: lte_1,
  cmp: cmp_1,
  coerce: coerce_1,
  Comparator: comparator,
  Range: range,
  satisfies: satisfies_1,
  toComparators: toComparators_1,
  maxSatisfying: maxSatisfying_1,
  minSatisfying: minSatisfying_1,
  minVersion: minVersion_1,
  validRange: valid,
  outside: outside_1,
  gtr: gtr_1,
  ltr: ltr_1,
  intersects: intersects_1,
  simplifyRange: simplify,
  subset: subset_1
};
var downloadChromeExtension$1 = {};
const assert = require$$0__default["default"];
const path$4 = require$$1__default["default"];
const fs$4 = require$$1__default$1["default"];
let glob = void 0;
try {
  glob = require("glob");
} catch (_err) {
}
const defaultGlobOpts = {
  nosort: true,
  silent: true
};
let timeout = 0;
const isWindows = process.platform === "win32";
const defaults = (options) => {
  const methods = [
    "unlink",
    "chmod",
    "stat",
    "lstat",
    "rmdir",
    "readdir"
  ];
  methods.forEach((m) => {
    options[m] = options[m] || fs$4[m];
    m = m + "Sync";
    options[m] = options[m] || fs$4[m];
  });
  options.maxBusyTries = options.maxBusyTries || 3;
  options.emfileWait = options.emfileWait || 1e3;
  if (options.glob === false) {
    options.disableGlob = true;
  }
  if (options.disableGlob !== true && glob === void 0) {
    throw Error("glob dependency not found, set `options.disableGlob = true` if intentional");
  }
  options.disableGlob = options.disableGlob || false;
  options.glob = options.glob || defaultGlobOpts;
};
const rimraf$1 = (p, options, cb) => {
  if (typeof options === "function") {
    cb = options;
    options = {};
  }
  assert(p, "rimraf: missing path");
  assert.equal(typeof p, "string", "rimraf: path should be a string");
  assert.equal(typeof cb, "function", "rimraf: callback function required");
  assert(options, "rimraf: invalid options argument provided");
  assert.equal(typeof options, "object", "rimraf: options should be object");
  defaults(options);
  let busyTries = 0;
  let errState = null;
  let n = 0;
  const next = (er) => {
    errState = errState || er;
    if (--n === 0)
      cb(errState);
  };
  const afterGlob = (er, results) => {
    if (er)
      return cb(er);
    n = results.length;
    if (n === 0)
      return cb();
    results.forEach((p2) => {
      const CB = (er2) => {
        if (er2) {
          if ((er2.code === "EBUSY" || er2.code === "ENOTEMPTY" || er2.code === "EPERM") && busyTries < options.maxBusyTries) {
            busyTries++;
            return setTimeout(() => rimraf_(p2, options, CB), busyTries * 100);
          }
          if (er2.code === "EMFILE" && timeout < options.emfileWait) {
            return setTimeout(() => rimraf_(p2, options, CB), timeout++);
          }
          if (er2.code === "ENOENT")
            er2 = null;
        }
        timeout = 0;
        next(er2);
      };
      rimraf_(p2, options, CB);
    });
  };
  if (options.disableGlob || !glob.hasMagic(p))
    return afterGlob(null, [p]);
  options.lstat(p, (er, stat) => {
    if (!er)
      return afterGlob(null, [p]);
    glob(p, options.glob, afterGlob);
  });
};
const rimraf_ = (p, options, cb) => {
  assert(p);
  assert(options);
  assert(typeof cb === "function");
  options.lstat(p, (er, st) => {
    if (er && er.code === "ENOENT")
      return cb(null);
    if (er && er.code === "EPERM" && isWindows)
      fixWinEPERM(p, options, er, cb);
    if (st && st.isDirectory())
      return rmdir(p, options, er, cb);
    options.unlink(p, (er2) => {
      if (er2) {
        if (er2.code === "ENOENT")
          return cb(null);
        if (er2.code === "EPERM")
          return isWindows ? fixWinEPERM(p, options, er2, cb) : rmdir(p, options, er2, cb);
        if (er2.code === "EISDIR")
          return rmdir(p, options, er2, cb);
      }
      return cb(er2);
    });
  });
};
const fixWinEPERM = (p, options, er, cb) => {
  assert(p);
  assert(options);
  assert(typeof cb === "function");
  options.chmod(p, 438, (er2) => {
    if (er2)
      cb(er2.code === "ENOENT" ? null : er);
    else
      options.stat(p, (er3, stats) => {
        if (er3)
          cb(er3.code === "ENOENT" ? null : er);
        else if (stats.isDirectory())
          rmdir(p, options, er, cb);
        else
          options.unlink(p, cb);
      });
  });
};
const fixWinEPERMSync = (p, options, er) => {
  assert(p);
  assert(options);
  try {
    options.chmodSync(p, 438);
  } catch (er2) {
    if (er2.code === "ENOENT")
      return;
    else
      throw er;
  }
  let stats;
  try {
    stats = options.statSync(p);
  } catch (er3) {
    if (er3.code === "ENOENT")
      return;
    else
      throw er;
  }
  if (stats.isDirectory())
    rmdirSync(p, options, er);
  else
    options.unlinkSync(p);
};
const rmdir = (p, options, originalEr, cb) => {
  assert(p);
  assert(options);
  assert(typeof cb === "function");
  options.rmdir(p, (er) => {
    if (er && (er.code === "ENOTEMPTY" || er.code === "EEXIST" || er.code === "EPERM"))
      rmkids(p, options, cb);
    else if (er && er.code === "ENOTDIR")
      cb(originalEr);
    else
      cb(er);
  });
};
const rmkids = (p, options, cb) => {
  assert(p);
  assert(options);
  assert(typeof cb === "function");
  options.readdir(p, (er, files) => {
    if (er)
      return cb(er);
    let n = files.length;
    if (n === 0)
      return options.rmdir(p, cb);
    let errState;
    files.forEach((f) => {
      rimraf$1(path$4.join(p, f), options, (er2) => {
        if (errState)
          return;
        if (er2)
          return cb(errState = er2);
        if (--n === 0)
          options.rmdir(p, cb);
      });
    });
  });
};
const rimrafSync = (p, options) => {
  options = options || {};
  defaults(options);
  assert(p, "rimraf: missing path");
  assert.equal(typeof p, "string", "rimraf: path should be a string");
  assert(options, "rimraf: missing options");
  assert.equal(typeof options, "object", "rimraf: options should be object");
  let results;
  if (options.disableGlob || !glob.hasMagic(p)) {
    results = [p];
  } else {
    try {
      options.lstatSync(p);
      results = [p];
    } catch (er) {
      results = glob.sync(p, options.glob);
    }
  }
  if (!results.length)
    return;
  for (let i = 0; i < results.length; i++) {
    const p2 = results[i];
    let st;
    try {
      st = options.lstatSync(p2);
    } catch (er) {
      if (er.code === "ENOENT")
        return;
      if (er.code === "EPERM" && isWindows)
        fixWinEPERMSync(p2, options, er);
    }
    try {
      if (st && st.isDirectory())
        rmdirSync(p2, options, null);
      else
        options.unlinkSync(p2);
    } catch (er) {
      if (er.code === "ENOENT")
        return;
      if (er.code === "EPERM")
        return isWindows ? fixWinEPERMSync(p2, options, er) : rmdirSync(p2, options, er);
      if (er.code !== "EISDIR")
        throw er;
      rmdirSync(p2, options, er);
    }
  }
};
const rmdirSync = (p, options, originalEr) => {
  assert(p);
  assert(options);
  try {
    options.rmdirSync(p);
  } catch (er) {
    if (er.code === "ENOENT")
      return;
    if (er.code === "ENOTDIR")
      throw originalEr;
    if (er.code === "ENOTEMPTY" || er.code === "EEXIST" || er.code === "EPERM")
      rmkidsSync(p, options);
  }
};
const rmkidsSync = (p, options) => {
  assert(p);
  assert(options);
  options.readdirSync(p).forEach((f) => rimrafSync(path$4.join(p, f), options));
  const retries = isWindows ? 100 : 1;
  let i = 0;
  do {
    let threw = true;
    try {
      const ret = options.rmdirSync(p, options);
      threw = false;
      return ret;
    } finally {
      if (++i < retries && threw)
        continue;
    }
  } while (true);
};
var rimraf_1 = rimraf$1;
rimraf$1.sync = rimrafSync;
var utils = {};
(function(exports2) {
  Object.defineProperty(exports2, "__esModule", { value: true });
  exports2.changePermissions = exports2.downloadFile = exports2.getPath = void 0;
  const electron_12 = require$$0__default$1["default"];
  const fs2 = require$$1__default$1["default"];
  const path2 = require$$1__default["default"];
  const https = require$$3__default["default"];
  const getPath = () => {
    const savePath = electron_12.app.getPath("userData");
    return path2.resolve(`${savePath}/extensions`);
  };
  exports2.getPath = getPath;
  const request = electron_12.net ? electron_12.net.request : https.get;
  const downloadFile = (from, to) => {
    return new Promise((resolve, reject) => {
      const req = request(from);
      req.on("response", (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return exports2.downloadFile(res.headers.location, to).then(resolve).catch(reject);
        }
        res.pipe(fs2.createWriteStream(to)).on("close", resolve);
        res.on("error", reject);
      });
      req.on("error", reject);
      req.end();
    });
  };
  exports2.downloadFile = downloadFile;
  const changePermissions = (dir, mode) => {
    const files = fs2.readdirSync(dir);
    files.forEach((file) => {
      const filePath = path2.join(dir, file);
      fs2.chmodSync(filePath, parseInt(`${mode}`, 8));
      if (fs2.statSync(filePath).isDirectory()) {
        exports2.changePermissions(filePath, mode);
      }
    });
  };
  exports2.changePermissions = changePermissions;
})(utils);
var jszip_min = { exports: {} };
/*!

JSZip v3.9.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/master/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/master/LICENSE
*/
(function(module, exports2) {
  !function(t2) {
    module.exports = t2();
  }(function() {
    return function s(a, o, h) {
      function u(r, t3) {
        if (!o[r]) {
          if (!a[r]) {
            var e = typeof commonjsRequire == "function" && commonjsRequire;
            if (!t3 && e)
              return e(r, true);
            if (l)
              return l(r, true);
            var i = new Error("Cannot find module '" + r + "'");
            throw i.code = "MODULE_NOT_FOUND", i;
          }
          var n = o[r] = { exports: {} };
          a[r][0].call(n.exports, function(t4) {
            var e2 = a[r][1][t4];
            return u(e2 || t4);
          }, n, n.exports, s, a, o, h);
        }
        return o[r].exports;
      }
      for (var l = typeof commonjsRequire == "function" && commonjsRequire, t2 = 0; t2 < h.length; t2++)
        u(h[t2]);
      return u;
    }({ 1: [function(t2, e, r) {
      var c = t2("./utils"), d = t2("./support"), p = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
      r.encode = function(t3) {
        for (var e2, r2, i, n, s, a, o, h = [], u = 0, l = t3.length, f = l, d2 = c.getTypeOf(t3) !== "string"; u < t3.length; )
          f = l - u, i = d2 ? (e2 = t3[u++], r2 = u < l ? t3[u++] : 0, u < l ? t3[u++] : 0) : (e2 = t3.charCodeAt(u++), r2 = u < l ? t3.charCodeAt(u++) : 0, u < l ? t3.charCodeAt(u++) : 0), n = e2 >> 2, s = (3 & e2) << 4 | r2 >> 4, a = 1 < f ? (15 & r2) << 2 | i >> 6 : 64, o = 2 < f ? 63 & i : 64, h.push(p.charAt(n) + p.charAt(s) + p.charAt(a) + p.charAt(o));
        return h.join("");
      }, r.decode = function(t3) {
        var e2, r2, i, n, s, a, o = 0, h = 0, u = "data:";
        if (t3.substr(0, u.length) === u)
          throw new Error("Invalid base64 input, it looks like a data url.");
        var l, f = 3 * (t3 = t3.replace(/[^A-Za-z0-9\+\/\=]/g, "")).length / 4;
        if (t3.charAt(t3.length - 1) === p.charAt(64) && f--, t3.charAt(t3.length - 2) === p.charAt(64) && f--, f % 1 != 0)
          throw new Error("Invalid base64 input, bad content length.");
        for (l = d.uint8array ? new Uint8Array(0 | f) : new Array(0 | f); o < t3.length; )
          e2 = p.indexOf(t3.charAt(o++)) << 2 | (n = p.indexOf(t3.charAt(o++))) >> 4, r2 = (15 & n) << 4 | (s = p.indexOf(t3.charAt(o++))) >> 2, i = (3 & s) << 6 | (a = p.indexOf(t3.charAt(o++))), l[h++] = e2, s !== 64 && (l[h++] = r2), a !== 64 && (l[h++] = i);
        return l;
      };
    }, { "./support": 30, "./utils": 32 }], 2: [function(t2, e, r) {
      var i = t2("./external"), n = t2("./stream/DataWorker"), s = t2("./stream/Crc32Probe"), a = t2("./stream/DataLengthProbe");
      function o(t3, e2, r2, i2, n2) {
        this.compressedSize = t3, this.uncompressedSize = e2, this.crc32 = r2, this.compression = i2, this.compressedContent = n2;
      }
      o.prototype = { getContentWorker: function() {
        var t3 = new n(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")), e2 = this;
        return t3.on("end", function() {
          if (this.streamInfo.data_length !== e2.uncompressedSize)
            throw new Error("Bug : uncompressed data size mismatch");
        }), t3;
      }, getCompressedWorker: function() {
        return new n(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
      } }, o.createWorkerFrom = function(t3, e2, r2) {
        return t3.pipe(new s()).pipe(new a("uncompressedSize")).pipe(e2.compressWorker(r2)).pipe(new a("compressedSize")).withStreamInfo("compression", e2);
      }, e.exports = o;
    }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function(t2, e, r) {
      var i = t2("./stream/GenericWorker");
      r.STORE = { magic: "\0\0", compressWorker: function(t3) {
        return new i("STORE compression");
      }, uncompressWorker: function() {
        return new i("STORE decompression");
      } }, r.DEFLATE = t2("./flate");
    }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function(t2, e, r) {
      var i = t2("./utils");
      var o = function() {
        for (var t3, e2 = [], r2 = 0; r2 < 256; r2++) {
          t3 = r2;
          for (var i2 = 0; i2 < 8; i2++)
            t3 = 1 & t3 ? 3988292384 ^ t3 >>> 1 : t3 >>> 1;
          e2[r2] = t3;
        }
        return e2;
      }();
      e.exports = function(t3, e2) {
        return t3 !== void 0 && t3.length ? i.getTypeOf(t3) !== "string" ? function(t4, e3, r2, i2) {
          var n = o, s = i2 + r2;
          t4 ^= -1;
          for (var a = i2; a < s; a++)
            t4 = t4 >>> 8 ^ n[255 & (t4 ^ e3[a])];
          return -1 ^ t4;
        }(0 | e2, t3, t3.length, 0) : function(t4, e3, r2, i2) {
          var n = o, s = i2 + r2;
          t4 ^= -1;
          for (var a = i2; a < s; a++)
            t4 = t4 >>> 8 ^ n[255 & (t4 ^ e3.charCodeAt(a))];
          return -1 ^ t4;
        }(0 | e2, t3, t3.length, 0) : 0;
      };
    }, { "./utils": 32 }], 5: [function(t2, e, r) {
      r.base64 = false, r.binary = false, r.dir = false, r.createFolders = true, r.date = null, r.compression = null, r.compressionOptions = null, r.comment = null, r.unixPermissions = null, r.dosPermissions = null;
    }, {}], 6: [function(t2, e, r) {
      var i = null;
      i = typeof Promise != "undefined" ? Promise : t2("lie"), e.exports = { Promise: i };
    }, { lie: 37 }], 7: [function(t2, e, r) {
      var i = typeof Uint8Array != "undefined" && typeof Uint16Array != "undefined" && typeof Uint32Array != "undefined", n = t2("pako"), s = t2("./utils"), a = t2("./stream/GenericWorker"), o = i ? "uint8array" : "array";
      function h(t3, e2) {
        a.call(this, "FlateWorker/" + t3), this._pako = null, this._pakoAction = t3, this._pakoOptions = e2, this.meta = {};
      }
      r.magic = "\b\0", s.inherits(h, a), h.prototype.processChunk = function(t3) {
        this.meta = t3.meta, this._pako === null && this._createPako(), this._pako.push(s.transformTo(o, t3.data), false);
      }, h.prototype.flush = function() {
        a.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], true);
      }, h.prototype.cleanUp = function() {
        a.prototype.cleanUp.call(this), this._pako = null;
      }, h.prototype._createPako = function() {
        this._pako = new n[this._pakoAction]({ raw: true, level: this._pakoOptions.level || -1 });
        var e2 = this;
        this._pako.onData = function(t3) {
          e2.push({ data: t3, meta: e2.meta });
        };
      }, r.compressWorker = function(t3) {
        return new h("Deflate", t3);
      }, r.uncompressWorker = function() {
        return new h("Inflate", {});
      };
    }, { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 }], 8: [function(t2, e, r) {
      function A(t3, e2) {
        var r2, i2 = "";
        for (r2 = 0; r2 < e2; r2++)
          i2 += String.fromCharCode(255 & t3), t3 >>>= 8;
        return i2;
      }
      function i(t3, e2, r2, i2, n2, s2) {
        var a, o, h = t3.file, u = t3.compression, l = s2 !== O.utf8encode, f = I.transformTo("string", s2(h.name)), d = I.transformTo("string", O.utf8encode(h.name)), c = h.comment, p = I.transformTo("string", s2(c)), m = I.transformTo("string", O.utf8encode(c)), _2 = d.length !== h.name.length, g = m.length !== c.length, b = "", v = "", y = "", w = h.dir, k = h.date, x = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
        e2 && !r2 || (x.crc32 = t3.crc32, x.compressedSize = t3.compressedSize, x.uncompressedSize = t3.uncompressedSize);
        var S = 0;
        e2 && (S |= 8), l || !_2 && !g || (S |= 2048);
        var z = 0, C = 0;
        w && (z |= 16), n2 === "UNIX" ? (C = 798, z |= function(t4, e3) {
          var r3 = t4;
          return t4 || (r3 = e3 ? 16893 : 33204), (65535 & r3) << 16;
        }(h.unixPermissions, w)) : (C = 20, z |= function(t4) {
          return 63 & (t4 || 0);
        }(h.dosPermissions)), a = k.getUTCHours(), a <<= 6, a |= k.getUTCMinutes(), a <<= 5, a |= k.getUTCSeconds() / 2, o = k.getUTCFullYear() - 1980, o <<= 4, o |= k.getUTCMonth() + 1, o <<= 5, o |= k.getUTCDate(), _2 && (v = A(1, 1) + A(B(f), 4) + d, b += "up" + A(v.length, 2) + v), g && (y = A(1, 1) + A(B(p), 4) + m, b += "uc" + A(y.length, 2) + y);
        var E = "";
        return E += "\n\0", E += A(S, 2), E += u.magic, E += A(a, 2), E += A(o, 2), E += A(x.crc32, 4), E += A(x.compressedSize, 4), E += A(x.uncompressedSize, 4), E += A(f.length, 2), E += A(b.length, 2), { fileRecord: R.LOCAL_FILE_HEADER + E + f + b, dirRecord: R.CENTRAL_FILE_HEADER + A(C, 2) + E + A(p.length, 2) + "\0\0\0\0" + A(z, 4) + A(i2, 4) + f + b + p };
      }
      var I = t2("../utils"), n = t2("../stream/GenericWorker"), O = t2("../utf8"), B = t2("../crc32"), R = t2("../signature");
      function s(t3, e2, r2, i2) {
        n.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = e2, this.zipPlatform = r2, this.encodeFileName = i2, this.streamFiles = t3, this.accumulate = false, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
      }
      I.inherits(s, n), s.prototype.push = function(t3) {
        var e2 = t3.meta.percent || 0, r2 = this.entriesCount, i2 = this._sources.length;
        this.accumulate ? this.contentBuffer.push(t3) : (this.bytesWritten += t3.data.length, n.prototype.push.call(this, { data: t3.data, meta: { currentFile: this.currentFile, percent: r2 ? (e2 + 100 * (r2 - i2 - 1)) / r2 : 100 } }));
      }, s.prototype.openedSource = function(t3) {
        this.currentSourceOffset = this.bytesWritten, this.currentFile = t3.file.name;
        var e2 = this.streamFiles && !t3.file.dir;
        if (e2) {
          var r2 = i(t3, e2, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          this.push({ data: r2.fileRecord, meta: { percent: 0 } });
        } else
          this.accumulate = true;
      }, s.prototype.closedSource = function(t3) {
        this.accumulate = false;
        var e2 = this.streamFiles && !t3.file.dir, r2 = i(t3, e2, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
        if (this.dirRecords.push(r2.dirRecord), e2)
          this.push({ data: function(t4) {
            return R.DATA_DESCRIPTOR + A(t4.crc32, 4) + A(t4.compressedSize, 4) + A(t4.uncompressedSize, 4);
          }(t3), meta: { percent: 100 } });
        else
          for (this.push({ data: r2.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length; )
            this.push(this.contentBuffer.shift());
        this.currentFile = null;
      }, s.prototype.flush = function() {
        for (var t3 = this.bytesWritten, e2 = 0; e2 < this.dirRecords.length; e2++)
          this.push({ data: this.dirRecords[e2], meta: { percent: 100 } });
        var r2 = this.bytesWritten - t3, i2 = function(t4, e3, r3, i3, n2) {
          var s2 = I.transformTo("string", n2(i3));
          return R.CENTRAL_DIRECTORY_END + "\0\0\0\0" + A(t4, 2) + A(t4, 2) + A(e3, 4) + A(r3, 4) + A(s2.length, 2) + s2;
        }(this.dirRecords.length, r2, t3, this.zipComment, this.encodeFileName);
        this.push({ data: i2, meta: { percent: 100 } });
      }, s.prototype.prepareNextSource = function() {
        this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
      }, s.prototype.registerPrevious = function(t3) {
        this._sources.push(t3);
        var e2 = this;
        return t3.on("data", function(t4) {
          e2.processChunk(t4);
        }), t3.on("end", function() {
          e2.closedSource(e2.previous.streamInfo), e2._sources.length ? e2.prepareNextSource() : e2.end();
        }), t3.on("error", function(t4) {
          e2.error(t4);
        }), this;
      }, s.prototype.resume = function() {
        return !!n.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), true) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), true));
      }, s.prototype.error = function(t3) {
        var e2 = this._sources;
        if (!n.prototype.error.call(this, t3))
          return false;
        for (var r2 = 0; r2 < e2.length; r2++)
          try {
            e2[r2].error(t3);
          } catch (t4) {
          }
        return true;
      }, s.prototype.lock = function() {
        n.prototype.lock.call(this);
        for (var t3 = this._sources, e2 = 0; e2 < t3.length; e2++)
          t3[e2].lock();
      }, e.exports = s;
    }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function(t2, e, r) {
      var u = t2("../compressions"), i = t2("./ZipFileWorker");
      r.generateWorker = function(t3, a, e2) {
        var o = new i(a.streamFiles, e2, a.platform, a.encodeFileName), h = 0;
        try {
          t3.forEach(function(t4, e3) {
            h++;
            var r2 = function(t5, e4) {
              var r3 = t5 || e4, i3 = u[r3];
              if (!i3)
                throw new Error(r3 + " is not a valid compression method !");
              return i3;
            }(e3.options.compression, a.compression), i2 = e3.options.compressionOptions || a.compressionOptions || {}, n = e3.dir, s = e3.date;
            e3._compressWorker(r2, i2).withStreamInfo("file", { name: t4, dir: n, date: s, comment: e3.comment || "", unixPermissions: e3.unixPermissions, dosPermissions: e3.dosPermissions }).pipe(o);
          }), o.entriesCount = h;
        } catch (t4) {
          o.error(t4);
        }
        return o;
      };
    }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function(t2, e, r) {
      function i() {
        if (!(this instanceof i))
          return new i();
        if (arguments.length)
          throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
        this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
          var t3 = new i();
          for (var e2 in this)
            typeof this[e2] != "function" && (t3[e2] = this[e2]);
          return t3;
        };
      }
      (i.prototype = t2("./object")).loadAsync = t2("./load"), i.support = t2("./support"), i.defaults = t2("./defaults"), i.version = "3.9.1", i.loadAsync = function(t3, e2) {
        return new i().loadAsync(t3, e2);
      }, i.external = t2("./external"), e.exports = i;
    }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function(t2, e, r) {
      var u = t2("./utils"), n = t2("./external"), i = t2("./utf8"), s = t2("./zipEntries"), a = t2("./stream/Crc32Probe"), l = t2("./nodejsUtils");
      function f(i2) {
        return new n.Promise(function(t3, e2) {
          var r2 = i2.decompressed.getContentWorker().pipe(new a());
          r2.on("error", function(t4) {
            e2(t4);
          }).on("end", function() {
            r2.streamInfo.crc32 !== i2.decompressed.crc32 ? e2(new Error("Corrupted zip : CRC32 mismatch")) : t3();
          }).resume();
        });
      }
      e.exports = function(t3, o) {
        var h = this;
        return o = u.extend(o || {}, { base64: false, checkCRC32: false, optimizedBinaryString: false, createFolders: false, decodeFileName: i.utf8decode }), l.isNode && l.isStream(t3) ? n.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : u.prepareContent("the loaded zip file", t3, true, o.optimizedBinaryString, o.base64).then(function(t4) {
          var e2 = new s(o);
          return e2.load(t4), e2;
        }).then(function(t4) {
          var e2 = [n.Promise.resolve(t4)], r2 = t4.files;
          if (o.checkCRC32)
            for (var i2 = 0; i2 < r2.length; i2++)
              e2.push(f(r2[i2]));
          return n.Promise.all(e2);
        }).then(function(t4) {
          for (var e2 = t4.shift(), r2 = e2.files, i2 = 0; i2 < r2.length; i2++) {
            var n2 = r2[i2], s2 = n2.fileNameStr, a2 = u.resolve(n2.fileNameStr);
            h.file(a2, n2.decompressed, { binary: true, optimizedBinaryString: true, date: n2.date, dir: n2.dir, comment: n2.fileCommentStr.length ? n2.fileCommentStr : null, unixPermissions: n2.unixPermissions, dosPermissions: n2.dosPermissions, createFolders: o.createFolders }), n2.dir || (h.file(a2).unsafeOriginalName = s2);
          }
          return e2.zipComment.length && (h.comment = e2.zipComment), h;
        });
      };
    }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function(t2, e, r) {
      var i = t2("../utils"), n = t2("../stream/GenericWorker");
      function s(t3, e2) {
        n.call(this, "Nodejs stream input adapter for " + t3), this._upstreamEnded = false, this._bindStream(e2);
      }
      i.inherits(s, n), s.prototype._bindStream = function(t3) {
        var e2 = this;
        (this._stream = t3).pause(), t3.on("data", function(t4) {
          e2.push({ data: t4, meta: { percent: 0 } });
        }).on("error", function(t4) {
          e2.isPaused ? this.generatedError = t4 : e2.error(t4);
        }).on("end", function() {
          e2.isPaused ? e2._upstreamEnded = true : e2.end();
        });
      }, s.prototype.pause = function() {
        return !!n.prototype.pause.call(this) && (this._stream.pause(), true);
      }, s.prototype.resume = function() {
        return !!n.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), true);
      }, e.exports = s;
    }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function(t2, e, r) {
      var n = t2("readable-stream").Readable;
      function i(t3, e2, r2) {
        n.call(this, e2), this._helper = t3;
        var i2 = this;
        t3.on("data", function(t4, e3) {
          i2.push(t4) || i2._helper.pause(), r2 && r2(e3);
        }).on("error", function(t4) {
          i2.emit("error", t4);
        }).on("end", function() {
          i2.push(null);
        });
      }
      t2("../utils").inherits(i, n), i.prototype._read = function() {
        this._helper.resume();
      }, e.exports = i;
    }, { "../utils": 32, "readable-stream": 16 }], 14: [function(t2, e, r) {
      e.exports = { isNode: typeof Buffer != "undefined", newBufferFrom: function(t3, e2) {
        if (Buffer.from && Buffer.from !== Uint8Array.from)
          return Buffer.from(t3, e2);
        if (typeof t3 == "number")
          throw new Error('The "data" argument must not be a number');
        return new Buffer(t3, e2);
      }, allocBuffer: function(t3) {
        if (Buffer.alloc)
          return Buffer.alloc(t3);
        var e2 = new Buffer(t3);
        return e2.fill(0), e2;
      }, isBuffer: function(t3) {
        return Buffer.isBuffer(t3);
      }, isStream: function(t3) {
        return t3 && typeof t3.on == "function" && typeof t3.pause == "function" && typeof t3.resume == "function";
      } };
    }, {}], 15: [function(t2, e, r) {
      function s(t3, e2, r2) {
        var i2, n2 = u.getTypeOf(e2), s2 = u.extend(r2 || {}, f);
        s2.date = s2.date || new Date(), s2.compression !== null && (s2.compression = s2.compression.toUpperCase()), typeof s2.unixPermissions == "string" && (s2.unixPermissions = parseInt(s2.unixPermissions, 8)), s2.unixPermissions && 16384 & s2.unixPermissions && (s2.dir = true), s2.dosPermissions && 16 & s2.dosPermissions && (s2.dir = true), s2.dir && (t3 = g(t3)), s2.createFolders && (i2 = _2(t3)) && b.call(this, i2, true);
        var a2 = n2 === "string" && s2.binary === false && s2.base64 === false;
        r2 && r2.binary !== void 0 || (s2.binary = !a2), (e2 instanceof d && e2.uncompressedSize === 0 || s2.dir || !e2 || e2.length === 0) && (s2.base64 = false, s2.binary = true, e2 = "", s2.compression = "STORE", n2 = "string");
        var o2 = null;
        o2 = e2 instanceof d || e2 instanceof l ? e2 : p.isNode && p.isStream(e2) ? new m(t3, e2) : u.prepareContent(t3, e2, s2.binary, s2.optimizedBinaryString, s2.base64);
        var h2 = new c(t3, o2, s2);
        this.files[t3] = h2;
      }
      var n = t2("./utf8"), u = t2("./utils"), l = t2("./stream/GenericWorker"), a = t2("./stream/StreamHelper"), f = t2("./defaults"), d = t2("./compressedObject"), c = t2("./zipObject"), o = t2("./generate"), p = t2("./nodejsUtils"), m = t2("./nodejs/NodejsStreamInputAdapter"), _2 = function(t3) {
        t3.slice(-1) === "/" && (t3 = t3.substring(0, t3.length - 1));
        var e2 = t3.lastIndexOf("/");
        return 0 < e2 ? t3.substring(0, e2) : "";
      }, g = function(t3) {
        return t3.slice(-1) !== "/" && (t3 += "/"), t3;
      }, b = function(t3, e2) {
        return e2 = e2 !== void 0 ? e2 : f.createFolders, t3 = g(t3), this.files[t3] || s.call(this, t3, null, { dir: true, createFolders: e2 }), this.files[t3];
      };
      function h(t3) {
        return Object.prototype.toString.call(t3) === "[object RegExp]";
      }
      var i = { load: function() {
        throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
      }, forEach: function(t3) {
        var e2, r2, i2;
        for (e2 in this.files)
          i2 = this.files[e2], (r2 = e2.slice(this.root.length, e2.length)) && e2.slice(0, this.root.length) === this.root && t3(r2, i2);
      }, filter: function(r2) {
        var i2 = [];
        return this.forEach(function(t3, e2) {
          r2(t3, e2) && i2.push(e2);
        }), i2;
      }, file: function(t3, e2, r2) {
        if (arguments.length !== 1)
          return t3 = this.root + t3, s.call(this, t3, e2, r2), this;
        if (h(t3)) {
          var i2 = t3;
          return this.filter(function(t4, e3) {
            return !e3.dir && i2.test(t4);
          });
        }
        var n2 = this.files[this.root + t3];
        return n2 && !n2.dir ? n2 : null;
      }, folder: function(r2) {
        if (!r2)
          return this;
        if (h(r2))
          return this.filter(function(t4, e3) {
            return e3.dir && r2.test(t4);
          });
        var t3 = this.root + r2, e2 = b.call(this, t3), i2 = this.clone();
        return i2.root = e2.name, i2;
      }, remove: function(r2) {
        r2 = this.root + r2;
        var t3 = this.files[r2];
        if (t3 || (r2.slice(-1) !== "/" && (r2 += "/"), t3 = this.files[r2]), t3 && !t3.dir)
          delete this.files[r2];
        else
          for (var e2 = this.filter(function(t4, e3) {
            return e3.name.slice(0, r2.length) === r2;
          }), i2 = 0; i2 < e2.length; i2++)
            delete this.files[e2[i2].name];
        return this;
      }, generate: function(t3) {
        throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
      }, generateInternalStream: function(t3) {
        var e2, r2 = {};
        try {
          if ((r2 = u.extend(t3 || {}, { streamFiles: false, compression: "STORE", compressionOptions: null, type: "", platform: "DOS", comment: null, mimeType: "application/zip", encodeFileName: n.utf8encode })).type = r2.type.toLowerCase(), r2.compression = r2.compression.toUpperCase(), r2.type === "binarystring" && (r2.type = "string"), !r2.type)
            throw new Error("No output type specified.");
          u.checkSupport(r2.type), r2.platform !== "darwin" && r2.platform !== "freebsd" && r2.platform !== "linux" && r2.platform !== "sunos" || (r2.platform = "UNIX"), r2.platform === "win32" && (r2.platform = "DOS");
          var i2 = r2.comment || this.comment || "";
          e2 = o.generateWorker(this, r2, i2);
        } catch (t4) {
          (e2 = new l("error")).error(t4);
        }
        return new a(e2, r2.type || "string", r2.mimeType);
      }, generateAsync: function(t3, e2) {
        return this.generateInternalStream(t3).accumulate(e2);
      }, generateNodeStream: function(t3, e2) {
        return (t3 = t3 || {}).type || (t3.type = "nodebuffer"), this.generateInternalStream(t3).toNodejsStream(e2);
      } };
      e.exports = i;
    }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function(t2, e, r) {
      e.exports = t2("stream");
    }, { stream: void 0 }], 17: [function(t2, e, r) {
      var i = t2("./DataReader");
      function n(t3) {
        i.call(this, t3);
        for (var e2 = 0; e2 < this.data.length; e2++)
          t3[e2] = 255 & t3[e2];
      }
      t2("../utils").inherits(n, i), n.prototype.byteAt = function(t3) {
        return this.data[this.zero + t3];
      }, n.prototype.lastIndexOfSignature = function(t3) {
        for (var e2 = t3.charCodeAt(0), r2 = t3.charCodeAt(1), i2 = t3.charCodeAt(2), n2 = t3.charCodeAt(3), s = this.length - 4; 0 <= s; --s)
          if (this.data[s] === e2 && this.data[s + 1] === r2 && this.data[s + 2] === i2 && this.data[s + 3] === n2)
            return s - this.zero;
        return -1;
      }, n.prototype.readAndCheckSignature = function(t3) {
        var e2 = t3.charCodeAt(0), r2 = t3.charCodeAt(1), i2 = t3.charCodeAt(2), n2 = t3.charCodeAt(3), s = this.readData(4);
        return e2 === s[0] && r2 === s[1] && i2 === s[2] && n2 === s[3];
      }, n.prototype.readData = function(t3) {
        if (this.checkOffset(t3), t3 === 0)
          return [];
        var e2 = this.data.slice(this.zero + this.index, this.zero + this.index + t3);
        return this.index += t3, e2;
      }, e.exports = n;
    }, { "../utils": 32, "./DataReader": 18 }], 18: [function(t2, e, r) {
      var i = t2("../utils");
      function n(t3) {
        this.data = t3, this.length = t3.length, this.index = 0, this.zero = 0;
      }
      n.prototype = { checkOffset: function(t3) {
        this.checkIndex(this.index + t3);
      }, checkIndex: function(t3) {
        if (this.length < this.zero + t3 || t3 < 0)
          throw new Error("End of data reached (data length = " + this.length + ", asked index = " + t3 + "). Corrupted zip ?");
      }, setIndex: function(t3) {
        this.checkIndex(t3), this.index = t3;
      }, skip: function(t3) {
        this.setIndex(this.index + t3);
      }, byteAt: function(t3) {
      }, readInt: function(t3) {
        var e2, r2 = 0;
        for (this.checkOffset(t3), e2 = this.index + t3 - 1; e2 >= this.index; e2--)
          r2 = (r2 << 8) + this.byteAt(e2);
        return this.index += t3, r2;
      }, readString: function(t3) {
        return i.transformTo("string", this.readData(t3));
      }, readData: function(t3) {
      }, lastIndexOfSignature: function(t3) {
      }, readAndCheckSignature: function(t3) {
      }, readDate: function() {
        var t3 = this.readInt(4);
        return new Date(Date.UTC(1980 + (t3 >> 25 & 127), (t3 >> 21 & 15) - 1, t3 >> 16 & 31, t3 >> 11 & 31, t3 >> 5 & 63, (31 & t3) << 1));
      } }, e.exports = n;
    }, { "../utils": 32 }], 19: [function(t2, e, r) {
      var i = t2("./Uint8ArrayReader");
      function n(t3) {
        i.call(this, t3);
      }
      t2("../utils").inherits(n, i), n.prototype.readData = function(t3) {
        this.checkOffset(t3);
        var e2 = this.data.slice(this.zero + this.index, this.zero + this.index + t3);
        return this.index += t3, e2;
      }, e.exports = n;
    }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function(t2, e, r) {
      var i = t2("./DataReader");
      function n(t3) {
        i.call(this, t3);
      }
      t2("../utils").inherits(n, i), n.prototype.byteAt = function(t3) {
        return this.data.charCodeAt(this.zero + t3);
      }, n.prototype.lastIndexOfSignature = function(t3) {
        return this.data.lastIndexOf(t3) - this.zero;
      }, n.prototype.readAndCheckSignature = function(t3) {
        return t3 === this.readData(4);
      }, n.prototype.readData = function(t3) {
        this.checkOffset(t3);
        var e2 = this.data.slice(this.zero + this.index, this.zero + this.index + t3);
        return this.index += t3, e2;
      }, e.exports = n;
    }, { "../utils": 32, "./DataReader": 18 }], 21: [function(t2, e, r) {
      var i = t2("./ArrayReader");
      function n(t3) {
        i.call(this, t3);
      }
      t2("../utils").inherits(n, i), n.prototype.readData = function(t3) {
        if (this.checkOffset(t3), t3 === 0)
          return new Uint8Array(0);
        var e2 = this.data.subarray(this.zero + this.index, this.zero + this.index + t3);
        return this.index += t3, e2;
      }, e.exports = n;
    }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function(t2, e, r) {
      var i = t2("../utils"), n = t2("../support"), s = t2("./ArrayReader"), a = t2("./StringReader"), o = t2("./NodeBufferReader"), h = t2("./Uint8ArrayReader");
      e.exports = function(t3) {
        var e2 = i.getTypeOf(t3);
        return i.checkSupport(e2), e2 !== "string" || n.uint8array ? e2 === "nodebuffer" ? new o(t3) : n.uint8array ? new h(i.transformTo("uint8array", t3)) : new s(i.transformTo("array", t3)) : new a(t3);
      };
    }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function(t2, e, r) {
      r.LOCAL_FILE_HEADER = "PK", r.CENTRAL_FILE_HEADER = "PK", r.CENTRAL_DIRECTORY_END = "PK", r.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", r.ZIP64_CENTRAL_DIRECTORY_END = "PK", r.DATA_DESCRIPTOR = "PK\x07\b";
    }, {}], 24: [function(t2, e, r) {
      var i = t2("./GenericWorker"), n = t2("../utils");
      function s(t3) {
        i.call(this, "ConvertWorker to " + t3), this.destType = t3;
      }
      n.inherits(s, i), s.prototype.processChunk = function(t3) {
        this.push({ data: n.transformTo(this.destType, t3.data), meta: t3.meta });
      }, e.exports = s;
    }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function(t2, e, r) {
      var i = t2("./GenericWorker"), n = t2("../crc32");
      function s() {
        i.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
      }
      t2("../utils").inherits(s, i), s.prototype.processChunk = function(t3) {
        this.streamInfo.crc32 = n(t3.data, this.streamInfo.crc32 || 0), this.push(t3);
      }, e.exports = s;
    }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function(t2, e, r) {
      var i = t2("../utils"), n = t2("./GenericWorker");
      function s(t3) {
        n.call(this, "DataLengthProbe for " + t3), this.propName = t3, this.withStreamInfo(t3, 0);
      }
      i.inherits(s, n), s.prototype.processChunk = function(t3) {
        if (t3) {
          var e2 = this.streamInfo[this.propName] || 0;
          this.streamInfo[this.propName] = e2 + t3.data.length;
        }
        n.prototype.processChunk.call(this, t3);
      }, e.exports = s;
    }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function(t2, e, r) {
      var i = t2("../utils"), n = t2("./GenericWorker");
      function s(t3) {
        n.call(this, "DataWorker");
        var e2 = this;
        this.dataIsReady = false, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = false, t3.then(function(t4) {
          e2.dataIsReady = true, e2.data = t4, e2.max = t4 && t4.length || 0, e2.type = i.getTypeOf(t4), e2.isPaused || e2._tickAndRepeat();
        }, function(t4) {
          e2.error(t4);
        });
      }
      i.inherits(s, n), s.prototype.cleanUp = function() {
        n.prototype.cleanUp.call(this), this.data = null;
      }, s.prototype.resume = function() {
        return !!n.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = true, i.delay(this._tickAndRepeat, [], this)), true);
      }, s.prototype._tickAndRepeat = function() {
        this._tickScheduled = false, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (i.delay(this._tickAndRepeat, [], this), this._tickScheduled = true));
      }, s.prototype._tick = function() {
        if (this.isPaused || this.isFinished)
          return false;
        var t3 = null, e2 = Math.min(this.max, this.index + 16384);
        if (this.index >= this.max)
          return this.end();
        switch (this.type) {
          case "string":
            t3 = this.data.substring(this.index, e2);
            break;
          case "uint8array":
            t3 = this.data.subarray(this.index, e2);
            break;
          case "array":
          case "nodebuffer":
            t3 = this.data.slice(this.index, e2);
        }
        return this.index = e2, this.push({ data: t3, meta: { percent: this.max ? this.index / this.max * 100 : 0 } });
      }, e.exports = s;
    }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function(t2, e, r) {
      function i(t3) {
        this.name = t3 || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = true, this.isFinished = false, this.isLocked = false, this._listeners = { data: [], end: [], error: [] }, this.previous = null;
      }
      i.prototype = { push: function(t3) {
        this.emit("data", t3);
      }, end: function() {
        if (this.isFinished)
          return false;
        this.flush();
        try {
          this.emit("end"), this.cleanUp(), this.isFinished = true;
        } catch (t3) {
          this.emit("error", t3);
        }
        return true;
      }, error: function(t3) {
        return !this.isFinished && (this.isPaused ? this.generatedError = t3 : (this.isFinished = true, this.emit("error", t3), this.previous && this.previous.error(t3), this.cleanUp()), true);
      }, on: function(t3, e2) {
        return this._listeners[t3].push(e2), this;
      }, cleanUp: function() {
        this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
      }, emit: function(t3, e2) {
        if (this._listeners[t3])
          for (var r2 = 0; r2 < this._listeners[t3].length; r2++)
            this._listeners[t3][r2].call(this, e2);
      }, pipe: function(t3) {
        return t3.registerPrevious(this);
      }, registerPrevious: function(t3) {
        if (this.isLocked)
          throw new Error("The stream '" + this + "' has already been used.");
        this.streamInfo = t3.streamInfo, this.mergeStreamInfo(), this.previous = t3;
        var e2 = this;
        return t3.on("data", function(t4) {
          e2.processChunk(t4);
        }), t3.on("end", function() {
          e2.end();
        }), t3.on("error", function(t4) {
          e2.error(t4);
        }), this;
      }, pause: function() {
        return !this.isPaused && !this.isFinished && (this.isPaused = true, this.previous && this.previous.pause(), true);
      }, resume: function() {
        if (!this.isPaused || this.isFinished)
          return false;
        var t3 = this.isPaused = false;
        return this.generatedError && (this.error(this.generatedError), t3 = true), this.previous && this.previous.resume(), !t3;
      }, flush: function() {
      }, processChunk: function(t3) {
        this.push(t3);
      }, withStreamInfo: function(t3, e2) {
        return this.extraStreamInfo[t3] = e2, this.mergeStreamInfo(), this;
      }, mergeStreamInfo: function() {
        for (var t3 in this.extraStreamInfo)
          this.extraStreamInfo.hasOwnProperty(t3) && (this.streamInfo[t3] = this.extraStreamInfo[t3]);
      }, lock: function() {
        if (this.isLocked)
          throw new Error("The stream '" + this + "' has already been used.");
        this.isLocked = true, this.previous && this.previous.lock();
      }, toString: function() {
        var t3 = "Worker " + this.name;
        return this.previous ? this.previous + " -> " + t3 : t3;
      } }, e.exports = i;
    }, {}], 29: [function(t2, e, r) {
      var h = t2("../utils"), n = t2("./ConvertWorker"), s = t2("./GenericWorker"), u = t2("../base64"), i = t2("../support"), a = t2("../external"), o = null;
      if (i.nodestream)
        try {
          o = t2("../nodejs/NodejsStreamOutputAdapter");
        } catch (t3) {
        }
      function l(t3, o2) {
        return new a.Promise(function(e2, r2) {
          var i2 = [], n2 = t3._internalType, s2 = t3._outputType, a2 = t3._mimeType;
          t3.on("data", function(t4, e3) {
            i2.push(t4), o2 && o2(e3);
          }).on("error", function(t4) {
            i2 = [], r2(t4);
          }).on("end", function() {
            try {
              var t4 = function(t5, e3, r3) {
                switch (t5) {
                  case "blob":
                    return h.newBlob(h.transformTo("arraybuffer", e3), r3);
                  case "base64":
                    return u.encode(e3);
                  default:
                    return h.transformTo(t5, e3);
                }
              }(s2, function(t5, e3) {
                var r3, i3 = 0, n3 = null, s3 = 0;
                for (r3 = 0; r3 < e3.length; r3++)
                  s3 += e3[r3].length;
                switch (t5) {
                  case "string":
                    return e3.join("");
                  case "array":
                    return Array.prototype.concat.apply([], e3);
                  case "uint8array":
                    for (n3 = new Uint8Array(s3), r3 = 0; r3 < e3.length; r3++)
                      n3.set(e3[r3], i3), i3 += e3[r3].length;
                    return n3;
                  case "nodebuffer":
                    return Buffer.concat(e3);
                  default:
                    throw new Error("concat : unsupported type '" + t5 + "'");
                }
              }(n2, i2), a2);
              e2(t4);
            } catch (t5) {
              r2(t5);
            }
            i2 = [];
          }).resume();
        });
      }
      function f(t3, e2, r2) {
        var i2 = e2;
        switch (e2) {
          case "blob":
          case "arraybuffer":
            i2 = "uint8array";
            break;
          case "base64":
            i2 = "string";
        }
        try {
          this._internalType = i2, this._outputType = e2, this._mimeType = r2, h.checkSupport(i2), this._worker = t3.pipe(new n(i2)), t3.lock();
        } catch (t4) {
          this._worker = new s("error"), this._worker.error(t4);
        }
      }
      f.prototype = { accumulate: function(t3) {
        return l(this, t3);
      }, on: function(t3, e2) {
        var r2 = this;
        return t3 === "data" ? this._worker.on(t3, function(t4) {
          e2.call(r2, t4.data, t4.meta);
        }) : this._worker.on(t3, function() {
          h.delay(e2, arguments, r2);
        }), this;
      }, resume: function() {
        return h.delay(this._worker.resume, [], this._worker), this;
      }, pause: function() {
        return this._worker.pause(), this;
      }, toNodejsStream: function(t3) {
        if (h.checkSupport("nodestream"), this._outputType !== "nodebuffer")
          throw new Error(this._outputType + " is not supported by this method");
        return new o(this, { objectMode: this._outputType !== "nodebuffer" }, t3);
      } }, e.exports = f;
    }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function(t2, e, r) {
      if (r.base64 = true, r.array = true, r.string = true, r.arraybuffer = typeof ArrayBuffer != "undefined" && typeof Uint8Array != "undefined", r.nodebuffer = typeof Buffer != "undefined", r.uint8array = typeof Uint8Array != "undefined", typeof ArrayBuffer == "undefined")
        r.blob = false;
      else {
        var i = new ArrayBuffer(0);
        try {
          r.blob = new Blob([i], { type: "application/zip" }).size === 0;
        } catch (t3) {
          try {
            var n = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
            n.append(i), r.blob = n.getBlob("application/zip").size === 0;
          } catch (t4) {
            r.blob = false;
          }
        }
      }
      try {
        r.nodestream = !!t2("readable-stream").Readable;
      } catch (t3) {
        r.nodestream = false;
      }
    }, { "readable-stream": 16 }], 31: [function(t2, e, s) {
      for (var o = t2("./utils"), h = t2("./support"), r = t2("./nodejsUtils"), i = t2("./stream/GenericWorker"), u = new Array(256), n = 0; n < 256; n++)
        u[n] = 252 <= n ? 6 : 248 <= n ? 5 : 240 <= n ? 4 : 224 <= n ? 3 : 192 <= n ? 2 : 1;
      u[254] = u[254] = 1;
      function a() {
        i.call(this, "utf-8 decode"), this.leftOver = null;
      }
      function l() {
        i.call(this, "utf-8 encode");
      }
      s.utf8encode = function(t3) {
        return h.nodebuffer ? r.newBufferFrom(t3, "utf-8") : function(t4) {
          var e2, r2, i2, n2, s2, a2 = t4.length, o2 = 0;
          for (n2 = 0; n2 < a2; n2++)
            (64512 & (r2 = t4.charCodeAt(n2))) == 55296 && n2 + 1 < a2 && (64512 & (i2 = t4.charCodeAt(n2 + 1))) == 56320 && (r2 = 65536 + (r2 - 55296 << 10) + (i2 - 56320), n2++), o2 += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
          for (e2 = h.uint8array ? new Uint8Array(o2) : new Array(o2), n2 = s2 = 0; s2 < o2; n2++)
            (64512 & (r2 = t4.charCodeAt(n2))) == 55296 && n2 + 1 < a2 && (64512 & (i2 = t4.charCodeAt(n2 + 1))) == 56320 && (r2 = 65536 + (r2 - 55296 << 10) + (i2 - 56320), n2++), r2 < 128 ? e2[s2++] = r2 : (r2 < 2048 ? e2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? e2[s2++] = 224 | r2 >>> 12 : (e2[s2++] = 240 | r2 >>> 18, e2[s2++] = 128 | r2 >>> 12 & 63), e2[s2++] = 128 | r2 >>> 6 & 63), e2[s2++] = 128 | 63 & r2);
          return e2;
        }(t3);
      }, s.utf8decode = function(t3) {
        return h.nodebuffer ? o.transformTo("nodebuffer", t3).toString("utf-8") : function(t4) {
          var e2, r2, i2, n2, s2 = t4.length, a2 = new Array(2 * s2);
          for (e2 = r2 = 0; e2 < s2; )
            if ((i2 = t4[e2++]) < 128)
              a2[r2++] = i2;
            else if (4 < (n2 = u[i2]))
              a2[r2++] = 65533, e2 += n2 - 1;
            else {
              for (i2 &= n2 === 2 ? 31 : n2 === 3 ? 15 : 7; 1 < n2 && e2 < s2; )
                i2 = i2 << 6 | 63 & t4[e2++], n2--;
              1 < n2 ? a2[r2++] = 65533 : i2 < 65536 ? a2[r2++] = i2 : (i2 -= 65536, a2[r2++] = 55296 | i2 >> 10 & 1023, a2[r2++] = 56320 | 1023 & i2);
            }
          return a2.length !== r2 && (a2.subarray ? a2 = a2.subarray(0, r2) : a2.length = r2), o.applyFromCharCode(a2);
        }(t3 = o.transformTo(h.uint8array ? "uint8array" : "array", t3));
      }, o.inherits(a, i), a.prototype.processChunk = function(t3) {
        var e2 = o.transformTo(h.uint8array ? "uint8array" : "array", t3.data);
        if (this.leftOver && this.leftOver.length) {
          if (h.uint8array) {
            var r2 = e2;
            (e2 = new Uint8Array(r2.length + this.leftOver.length)).set(this.leftOver, 0), e2.set(r2, this.leftOver.length);
          } else
            e2 = this.leftOver.concat(e2);
          this.leftOver = null;
        }
        var i2 = function(t4, e3) {
          var r3;
          for ((e3 = e3 || t4.length) > t4.length && (e3 = t4.length), r3 = e3 - 1; 0 <= r3 && (192 & t4[r3]) == 128; )
            r3--;
          return r3 < 0 ? e3 : r3 === 0 ? e3 : r3 + u[t4[r3]] > e3 ? r3 : e3;
        }(e2), n2 = e2;
        i2 !== e2.length && (h.uint8array ? (n2 = e2.subarray(0, i2), this.leftOver = e2.subarray(i2, e2.length)) : (n2 = e2.slice(0, i2), this.leftOver = e2.slice(i2, e2.length))), this.push({ data: s.utf8decode(n2), meta: t3.meta });
      }, a.prototype.flush = function() {
        this.leftOver && this.leftOver.length && (this.push({ data: s.utf8decode(this.leftOver), meta: {} }), this.leftOver = null);
      }, s.Utf8DecodeWorker = a, o.inherits(l, i), l.prototype.processChunk = function(t3) {
        this.push({ data: s.utf8encode(t3.data), meta: t3.meta });
      }, s.Utf8EncodeWorker = l;
    }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function(t2, e, a) {
      var o = t2("./support"), h = t2("./base64"), r = t2("./nodejsUtils"), i = t2("set-immediate-shim"), u = t2("./external");
      function n(t3) {
        return t3;
      }
      function l(t3, e2) {
        for (var r2 = 0; r2 < t3.length; ++r2)
          e2[r2] = 255 & t3.charCodeAt(r2);
        return e2;
      }
      a.newBlob = function(e2, r2) {
        a.checkSupport("blob");
        try {
          return new Blob([e2], { type: r2 });
        } catch (t3) {
          try {
            var i2 = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
            return i2.append(e2), i2.getBlob(r2);
          } catch (t4) {
            throw new Error("Bug : can't construct the Blob.");
          }
        }
      };
      var s = { stringifyByChunk: function(t3, e2, r2) {
        var i2 = [], n2 = 0, s2 = t3.length;
        if (s2 <= r2)
          return String.fromCharCode.apply(null, t3);
        for (; n2 < s2; )
          e2 === "array" || e2 === "nodebuffer" ? i2.push(String.fromCharCode.apply(null, t3.slice(n2, Math.min(n2 + r2, s2)))) : i2.push(String.fromCharCode.apply(null, t3.subarray(n2, Math.min(n2 + r2, s2)))), n2 += r2;
        return i2.join("");
      }, stringifyByChar: function(t3) {
        for (var e2 = "", r2 = 0; r2 < t3.length; r2++)
          e2 += String.fromCharCode(t3[r2]);
        return e2;
      }, applyCanBeUsed: { uint8array: function() {
        try {
          return o.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
        } catch (t3) {
          return false;
        }
      }(), nodebuffer: function() {
        try {
          return o.nodebuffer && String.fromCharCode.apply(null, r.allocBuffer(1)).length === 1;
        } catch (t3) {
          return false;
        }
      }() } };
      function f(t3) {
        var e2 = 65536, r2 = a.getTypeOf(t3), i2 = true;
        if (r2 === "uint8array" ? i2 = s.applyCanBeUsed.uint8array : r2 === "nodebuffer" && (i2 = s.applyCanBeUsed.nodebuffer), i2)
          for (; 1 < e2; )
            try {
              return s.stringifyByChunk(t3, r2, e2);
            } catch (t4) {
              e2 = Math.floor(e2 / 2);
            }
        return s.stringifyByChar(t3);
      }
      function d(t3, e2) {
        for (var r2 = 0; r2 < t3.length; r2++)
          e2[r2] = t3[r2];
        return e2;
      }
      a.applyFromCharCode = f;
      var c = {};
      c.string = { string: n, array: function(t3) {
        return l(t3, new Array(t3.length));
      }, arraybuffer: function(t3) {
        return c.string.uint8array(t3).buffer;
      }, uint8array: function(t3) {
        return l(t3, new Uint8Array(t3.length));
      }, nodebuffer: function(t3) {
        return l(t3, r.allocBuffer(t3.length));
      } }, c.array = { string: f, array: n, arraybuffer: function(t3) {
        return new Uint8Array(t3).buffer;
      }, uint8array: function(t3) {
        return new Uint8Array(t3);
      }, nodebuffer: function(t3) {
        return r.newBufferFrom(t3);
      } }, c.arraybuffer = { string: function(t3) {
        return f(new Uint8Array(t3));
      }, array: function(t3) {
        return d(new Uint8Array(t3), new Array(t3.byteLength));
      }, arraybuffer: n, uint8array: function(t3) {
        return new Uint8Array(t3);
      }, nodebuffer: function(t3) {
        return r.newBufferFrom(new Uint8Array(t3));
      } }, c.uint8array = { string: f, array: function(t3) {
        return d(t3, new Array(t3.length));
      }, arraybuffer: function(t3) {
        return t3.buffer;
      }, uint8array: n, nodebuffer: function(t3) {
        return r.newBufferFrom(t3);
      } }, c.nodebuffer = { string: f, array: function(t3) {
        return d(t3, new Array(t3.length));
      }, arraybuffer: function(t3) {
        return c.nodebuffer.uint8array(t3).buffer;
      }, uint8array: function(t3) {
        return d(t3, new Uint8Array(t3.length));
      }, nodebuffer: n }, a.transformTo = function(t3, e2) {
        if (e2 = e2 || "", !t3)
          return e2;
        a.checkSupport(t3);
        var r2 = a.getTypeOf(e2);
        return c[r2][t3](e2);
      }, a.resolve = function(t3) {
        for (var e2 = t3.split("/"), r2 = [], i2 = 0; i2 < e2.length; i2++) {
          var n2 = e2[i2];
          n2 === "." || n2 === "" && i2 !== 0 && i2 !== e2.length - 1 || (n2 === ".." ? r2.pop() : r2.push(n2));
        }
        return r2.join("/");
      }, a.getTypeOf = function(t3) {
        return typeof t3 == "string" ? "string" : Object.prototype.toString.call(t3) === "[object Array]" ? "array" : o.nodebuffer && r.isBuffer(t3) ? "nodebuffer" : o.uint8array && t3 instanceof Uint8Array ? "uint8array" : o.arraybuffer && t3 instanceof ArrayBuffer ? "arraybuffer" : void 0;
      }, a.checkSupport = function(t3) {
        if (!o[t3.toLowerCase()])
          throw new Error(t3 + " is not supported by this platform");
      }, a.MAX_VALUE_16BITS = 65535, a.MAX_VALUE_32BITS = -1, a.pretty = function(t3) {
        var e2, r2, i2 = "";
        for (r2 = 0; r2 < (t3 || "").length; r2++)
          i2 += "\\x" + ((e2 = t3.charCodeAt(r2)) < 16 ? "0" : "") + e2.toString(16).toUpperCase();
        return i2;
      }, a.delay = function(t3, e2, r2) {
        i(function() {
          t3.apply(r2 || null, e2 || []);
        });
      }, a.inherits = function(t3, e2) {
        function r2() {
        }
        r2.prototype = e2.prototype, t3.prototype = new r2();
      }, a.extend = function() {
        var t3, e2, r2 = {};
        for (t3 = 0; t3 < arguments.length; t3++)
          for (e2 in arguments[t3])
            arguments[t3].hasOwnProperty(e2) && r2[e2] === void 0 && (r2[e2] = arguments[t3][e2]);
        return r2;
      }, a.prepareContent = function(r2, t3, i2, n2, s2) {
        return u.Promise.resolve(t3).then(function(i3) {
          return o.blob && (i3 instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(i3)) !== -1) && typeof FileReader != "undefined" ? new u.Promise(function(e2, r3) {
            var t4 = new FileReader();
            t4.onload = function(t5) {
              e2(t5.target.result);
            }, t4.onerror = function(t5) {
              r3(t5.target.error);
            }, t4.readAsArrayBuffer(i3);
          }) : i3;
        }).then(function(t4) {
          var e2 = a.getTypeOf(t4);
          return e2 ? (e2 === "arraybuffer" ? t4 = a.transformTo("uint8array", t4) : e2 === "string" && (s2 ? t4 = h.decode(t4) : i2 && n2 !== true && (t4 = function(t5) {
            return l(t5, o.uint8array ? new Uint8Array(t5.length) : new Array(t5.length));
          }(t4))), t4) : u.Promise.reject(new Error("Can't read the data of '" + r2 + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
        });
      };
    }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, "set-immediate-shim": 54 }], 33: [function(t2, e, r) {
      var i = t2("./reader/readerFor"), n = t2("./utils"), s = t2("./signature"), a = t2("./zipEntry"), o = (t2("./utf8"), t2("./support"));
      function h(t3) {
        this.files = [], this.loadOptions = t3;
      }
      h.prototype = { checkSignature: function(t3) {
        if (!this.reader.readAndCheckSignature(t3)) {
          this.reader.index -= 4;
          var e2 = this.reader.readString(4);
          throw new Error("Corrupted zip or bug: unexpected signature (" + n.pretty(e2) + ", expected " + n.pretty(t3) + ")");
        }
      }, isSignature: function(t3, e2) {
        var r2 = this.reader.index;
        this.reader.setIndex(t3);
        var i2 = this.reader.readString(4) === e2;
        return this.reader.setIndex(r2), i2;
      }, readBlockEndOfCentral: function() {
        this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
        var t3 = this.reader.readData(this.zipCommentLength), e2 = o.uint8array ? "uint8array" : "array", r2 = n.transformTo(e2, t3);
        this.zipComment = this.loadOptions.decodeFileName(r2);
      }, readBlockZip64EndOfCentral: function() {
        this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
        for (var t3, e2, r2, i2 = this.zip64EndOfCentralSize - 44; 0 < i2; )
          t3 = this.reader.readInt(2), e2 = this.reader.readInt(4), r2 = this.reader.readData(e2), this.zip64ExtensibleData[t3] = { id: t3, length: e2, value: r2 };
      }, readBlockZip64EndOfCentralLocator: function() {
        if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount)
          throw new Error("Multi-volumes zip are not supported");
      }, readLocalFiles: function() {
        var t3, e2;
        for (t3 = 0; t3 < this.files.length; t3++)
          e2 = this.files[t3], this.reader.setIndex(e2.localHeaderOffset), this.checkSignature(s.LOCAL_FILE_HEADER), e2.readLocalPart(this.reader), e2.handleUTF8(), e2.processAttributes();
      }, readCentralDir: function() {
        var t3;
        for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER); )
          (t3 = new a({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(t3);
        if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0)
          throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
      }, readEndOfCentral: function() {
        var t3 = this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);
        if (t3 < 0)
          throw !this.isSignature(0, s.LOCAL_FILE_HEADER) ? new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html") : new Error("Corrupted zip: can't find end of central directory");
        this.reader.setIndex(t3);
        var e2 = t3;
        if (this.checkSignature(s.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === n.MAX_VALUE_16BITS || this.diskWithCentralDirStart === n.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === n.MAX_VALUE_16BITS || this.centralDirRecords === n.MAX_VALUE_16BITS || this.centralDirSize === n.MAX_VALUE_32BITS || this.centralDirOffset === n.MAX_VALUE_32BITS) {
          if (this.zip64 = true, (t3 = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0)
            throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
          if (this.reader.setIndex(t3), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, s.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0))
            throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
          this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
        }
        var r2 = this.centralDirOffset + this.centralDirSize;
        this.zip64 && (r2 += 20, r2 += 12 + this.zip64EndOfCentralSize);
        var i2 = e2 - r2;
        if (0 < i2)
          this.isSignature(e2, s.CENTRAL_FILE_HEADER) || (this.reader.zero = i2);
        else if (i2 < 0)
          throw new Error("Corrupted zip: missing " + Math.abs(i2) + " bytes.");
      }, prepareReader: function(t3) {
        this.reader = i(t3);
      }, load: function(t3) {
        this.prepareReader(t3), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
      } }, e.exports = h;
    }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utf8": 31, "./utils": 32, "./zipEntry": 34 }], 34: [function(t2, e, r) {
      var i = t2("./reader/readerFor"), s = t2("./utils"), n = t2("./compressedObject"), a = t2("./crc32"), o = t2("./utf8"), h = t2("./compressions"), u = t2("./support");
      function l(t3, e2) {
        this.options = t3, this.loadOptions = e2;
      }
      l.prototype = { isEncrypted: function() {
        return (1 & this.bitFlag) == 1;
      }, useUTF8: function() {
        return (2048 & this.bitFlag) == 2048;
      }, readLocalPart: function(t3) {
        var e2, r2;
        if (t3.skip(22), this.fileNameLength = t3.readInt(2), r2 = t3.readInt(2), this.fileName = t3.readData(this.fileNameLength), t3.skip(r2), this.compressedSize === -1 || this.uncompressedSize === -1)
          throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
        if ((e2 = function(t4) {
          for (var e3 in h)
            if (h.hasOwnProperty(e3) && h[e3].magic === t4)
              return h[e3];
          return null;
        }(this.compressionMethod)) === null)
          throw new Error("Corrupted zip : compression " + s.pretty(this.compressionMethod) + " unknown (inner file : " + s.transformTo("string", this.fileName) + ")");
        this.decompressed = new n(this.compressedSize, this.uncompressedSize, this.crc32, e2, t3.readData(this.compressedSize));
      }, readCentralPart: function(t3) {
        this.versionMadeBy = t3.readInt(2), t3.skip(2), this.bitFlag = t3.readInt(2), this.compressionMethod = t3.readString(2), this.date = t3.readDate(), this.crc32 = t3.readInt(4), this.compressedSize = t3.readInt(4), this.uncompressedSize = t3.readInt(4);
        var e2 = t3.readInt(2);
        if (this.extraFieldsLength = t3.readInt(2), this.fileCommentLength = t3.readInt(2), this.diskNumberStart = t3.readInt(2), this.internalFileAttributes = t3.readInt(2), this.externalFileAttributes = t3.readInt(4), this.localHeaderOffset = t3.readInt(4), this.isEncrypted())
          throw new Error("Encrypted zip are not supported");
        t3.skip(e2), this.readExtraFields(t3), this.parseZIP64ExtraField(t3), this.fileComment = t3.readData(this.fileCommentLength);
      }, processAttributes: function() {
        this.unixPermissions = null, this.dosPermissions = null;
        var t3 = this.versionMadeBy >> 8;
        this.dir = !!(16 & this.externalFileAttributes), t3 == 0 && (this.dosPermissions = 63 & this.externalFileAttributes), t3 == 3 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = true);
      }, parseZIP64ExtraField: function(t3) {
        if (this.extraFields[1]) {
          var e2 = i(this.extraFields[1].value);
          this.uncompressedSize === s.MAX_VALUE_32BITS && (this.uncompressedSize = e2.readInt(8)), this.compressedSize === s.MAX_VALUE_32BITS && (this.compressedSize = e2.readInt(8)), this.localHeaderOffset === s.MAX_VALUE_32BITS && (this.localHeaderOffset = e2.readInt(8)), this.diskNumberStart === s.MAX_VALUE_32BITS && (this.diskNumberStart = e2.readInt(4));
        }
      }, readExtraFields: function(t3) {
        var e2, r2, i2, n2 = t3.index + this.extraFieldsLength;
        for (this.extraFields || (this.extraFields = {}); t3.index + 4 < n2; )
          e2 = t3.readInt(2), r2 = t3.readInt(2), i2 = t3.readData(r2), this.extraFields[e2] = { id: e2, length: r2, value: i2 };
        t3.setIndex(n2);
      }, handleUTF8: function() {
        var t3 = u.uint8array ? "uint8array" : "array";
        if (this.useUTF8())
          this.fileNameStr = o.utf8decode(this.fileName), this.fileCommentStr = o.utf8decode(this.fileComment);
        else {
          var e2 = this.findExtraFieldUnicodePath();
          if (e2 !== null)
            this.fileNameStr = e2;
          else {
            var r2 = s.transformTo(t3, this.fileName);
            this.fileNameStr = this.loadOptions.decodeFileName(r2);
          }
          var i2 = this.findExtraFieldUnicodeComment();
          if (i2 !== null)
            this.fileCommentStr = i2;
          else {
            var n2 = s.transformTo(t3, this.fileComment);
            this.fileCommentStr = this.loadOptions.decodeFileName(n2);
          }
        }
      }, findExtraFieldUnicodePath: function() {
        var t3 = this.extraFields[28789];
        if (t3) {
          var e2 = i(t3.value);
          return e2.readInt(1) !== 1 ? null : a(this.fileName) !== e2.readInt(4) ? null : o.utf8decode(e2.readData(t3.length - 5));
        }
        return null;
      }, findExtraFieldUnicodeComment: function() {
        var t3 = this.extraFields[25461];
        if (t3) {
          var e2 = i(t3.value);
          return e2.readInt(1) !== 1 ? null : a(this.fileComment) !== e2.readInt(4) ? null : o.utf8decode(e2.readData(t3.length - 5));
        }
        return null;
      } }, e.exports = l;
    }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function(t2, e, r) {
      function i(t3, e2, r2) {
        this.name = t3, this.dir = r2.dir, this.date = r2.date, this.comment = r2.comment, this.unixPermissions = r2.unixPermissions, this.dosPermissions = r2.dosPermissions, this._data = e2, this._dataBinary = r2.binary, this.options = { compression: r2.compression, compressionOptions: r2.compressionOptions };
      }
      var s = t2("./stream/StreamHelper"), n = t2("./stream/DataWorker"), a = t2("./utf8"), o = t2("./compressedObject"), h = t2("./stream/GenericWorker");
      i.prototype = { internalStream: function(t3) {
        var e2 = null, r2 = "string";
        try {
          if (!t3)
            throw new Error("No output type specified.");
          var i2 = (r2 = t3.toLowerCase()) === "string" || r2 === "text";
          r2 !== "binarystring" && r2 !== "text" || (r2 = "string"), e2 = this._decompressWorker();
          var n2 = !this._dataBinary;
          n2 && !i2 && (e2 = e2.pipe(new a.Utf8EncodeWorker())), !n2 && i2 && (e2 = e2.pipe(new a.Utf8DecodeWorker()));
        } catch (t4) {
          (e2 = new h("error")).error(t4);
        }
        return new s(e2, r2, "");
      }, async: function(t3, e2) {
        return this.internalStream(t3).accumulate(e2);
      }, nodeStream: function(t3, e2) {
        return this.internalStream(t3 || "nodebuffer").toNodejsStream(e2);
      }, _compressWorker: function(t3, e2) {
        if (this._data instanceof o && this._data.compression.magic === t3.magic)
          return this._data.getCompressedWorker();
        var r2 = this._decompressWorker();
        return this._dataBinary || (r2 = r2.pipe(new a.Utf8EncodeWorker())), o.createWorkerFrom(r2, t3, e2);
      }, _decompressWorker: function() {
        return this._data instanceof o ? this._data.getContentWorker() : this._data instanceof h ? this._data : new n(this._data);
      } };
      for (var u = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], l = function() {
        throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
      }, f = 0; f < u.length; f++)
        i.prototype[u[f]] = l;
      e.exports = i;
    }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function(t2, l, e) {
      (function(e2) {
        var r, i, t3 = e2.MutationObserver || e2.WebKitMutationObserver;
        if (t3) {
          var n = 0, s = new t3(u), a = e2.document.createTextNode("");
          s.observe(a, { characterData: true }), r = function() {
            a.data = n = ++n % 2;
          };
        } else if (e2.setImmediate || e2.MessageChannel === void 0)
          r = "document" in e2 && "onreadystatechange" in e2.document.createElement("script") ? function() {
            var t4 = e2.document.createElement("script");
            t4.onreadystatechange = function() {
              u(), t4.onreadystatechange = null, t4.parentNode.removeChild(t4), t4 = null;
            }, e2.document.documentElement.appendChild(t4);
          } : function() {
            setTimeout(u, 0);
          };
        else {
          var o = new e2.MessageChannel();
          o.port1.onmessage = u, r = function() {
            o.port2.postMessage(0);
          };
        }
        var h = [];
        function u() {
          var t4, e3;
          i = true;
          for (var r2 = h.length; r2; ) {
            for (e3 = h, h = [], t4 = -1; ++t4 < r2; )
              e3[t4]();
            r2 = h.length;
          }
          i = false;
        }
        l.exports = function(t4) {
          h.push(t4) !== 1 || i || r();
        };
      }).call(this, typeof commonjsGlobal != "undefined" ? commonjsGlobal : typeof self != "undefined" ? self : typeof window != "undefined" ? window : {});
    }, {}], 37: [function(t2, e, r) {
      var n = t2("immediate");
      function u() {
      }
      var l = {}, s = ["REJECTED"], a = ["FULFILLED"], i = ["PENDING"];
      function o(t3) {
        if (typeof t3 != "function")
          throw new TypeError("resolver must be a function");
        this.state = i, this.queue = [], this.outcome = void 0, t3 !== u && c(this, t3);
      }
      function h(t3, e2, r2) {
        this.promise = t3, typeof e2 == "function" && (this.onFulfilled = e2, this.callFulfilled = this.otherCallFulfilled), typeof r2 == "function" && (this.onRejected = r2, this.callRejected = this.otherCallRejected);
      }
      function f(e2, r2, i2) {
        n(function() {
          var t3;
          try {
            t3 = r2(i2);
          } catch (t4) {
            return l.reject(e2, t4);
          }
          t3 === e2 ? l.reject(e2, new TypeError("Cannot resolve promise with itself")) : l.resolve(e2, t3);
        });
      }
      function d(t3) {
        var e2 = t3 && t3.then;
        if (t3 && (typeof t3 == "object" || typeof t3 == "function") && typeof e2 == "function")
          return function() {
            e2.apply(t3, arguments);
          };
      }
      function c(e2, t3) {
        var r2 = false;
        function i2(t4) {
          r2 || (r2 = true, l.reject(e2, t4));
        }
        function n2(t4) {
          r2 || (r2 = true, l.resolve(e2, t4));
        }
        var s2 = p(function() {
          t3(n2, i2);
        });
        s2.status === "error" && i2(s2.value);
      }
      function p(t3, e2) {
        var r2 = {};
        try {
          r2.value = t3(e2), r2.status = "success";
        } catch (t4) {
          r2.status = "error", r2.value = t4;
        }
        return r2;
      }
      (e.exports = o).prototype.finally = function(e2) {
        if (typeof e2 != "function")
          return this;
        var r2 = this.constructor;
        return this.then(function(t3) {
          return r2.resolve(e2()).then(function() {
            return t3;
          });
        }, function(t3) {
          return r2.resolve(e2()).then(function() {
            throw t3;
          });
        });
      }, o.prototype.catch = function(t3) {
        return this.then(null, t3);
      }, o.prototype.then = function(t3, e2) {
        if (typeof t3 != "function" && this.state === a || typeof e2 != "function" && this.state === s)
          return this;
        var r2 = new this.constructor(u);
        this.state !== i ? f(r2, this.state === a ? t3 : e2, this.outcome) : this.queue.push(new h(r2, t3, e2));
        return r2;
      }, h.prototype.callFulfilled = function(t3) {
        l.resolve(this.promise, t3);
      }, h.prototype.otherCallFulfilled = function(t3) {
        f(this.promise, this.onFulfilled, t3);
      }, h.prototype.callRejected = function(t3) {
        l.reject(this.promise, t3);
      }, h.prototype.otherCallRejected = function(t3) {
        f(this.promise, this.onRejected, t3);
      }, l.resolve = function(t3, e2) {
        var r2 = p(d, e2);
        if (r2.status === "error")
          return l.reject(t3, r2.value);
        var i2 = r2.value;
        if (i2)
          c(t3, i2);
        else {
          t3.state = a, t3.outcome = e2;
          for (var n2 = -1, s2 = t3.queue.length; ++n2 < s2; )
            t3.queue[n2].callFulfilled(e2);
        }
        return t3;
      }, l.reject = function(t3, e2) {
        t3.state = s, t3.outcome = e2;
        for (var r2 = -1, i2 = t3.queue.length; ++r2 < i2; )
          t3.queue[r2].callRejected(e2);
        return t3;
      }, o.resolve = function(t3) {
        if (t3 instanceof this)
          return t3;
        return l.resolve(new this(u), t3);
      }, o.reject = function(t3) {
        var e2 = new this(u);
        return l.reject(e2, t3);
      }, o.all = function(t3) {
        var r2 = this;
        if (Object.prototype.toString.call(t3) !== "[object Array]")
          return this.reject(new TypeError("must be an array"));
        var i2 = t3.length, n2 = false;
        if (!i2)
          return this.resolve([]);
        var s2 = new Array(i2), a2 = 0, e2 = -1, o2 = new this(u);
        for (; ++e2 < i2; )
          h2(t3[e2], e2);
        return o2;
        function h2(t4, e3) {
          r2.resolve(t4).then(function(t5) {
            s2[e3] = t5, ++a2 !== i2 || n2 || (n2 = true, l.resolve(o2, s2));
          }, function(t5) {
            n2 || (n2 = true, l.reject(o2, t5));
          });
        }
      }, o.race = function(t3) {
        var e2 = this;
        if (Object.prototype.toString.call(t3) !== "[object Array]")
          return this.reject(new TypeError("must be an array"));
        var r2 = t3.length, i2 = false;
        if (!r2)
          return this.resolve([]);
        var n2 = -1, s2 = new this(u);
        for (; ++n2 < r2; )
          a2 = t3[n2], e2.resolve(a2).then(function(t4) {
            i2 || (i2 = true, l.resolve(s2, t4));
          }, function(t4) {
            i2 || (i2 = true, l.reject(s2, t4));
          });
        var a2;
        return s2;
      };
    }, { immediate: 36 }], 38: [function(t2, e, r) {
      var i = {};
      (0, t2("./lib/utils/common").assign)(i, t2("./lib/deflate"), t2("./lib/inflate"), t2("./lib/zlib/constants")), e.exports = i;
    }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function(t2, e, r) {
      var a = t2("./zlib/deflate"), o = t2("./utils/common"), h = t2("./utils/strings"), n = t2("./zlib/messages"), s = t2("./zlib/zstream"), u = Object.prototype.toString, l = 0, f = -1, d = 0, c = 8;
      function p(t3) {
        if (!(this instanceof p))
          return new p(t3);
        this.options = o.assign({ level: f, method: c, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: d, to: "" }, t3 || {});
        var e2 = this.options;
        e2.raw && 0 < e2.windowBits ? e2.windowBits = -e2.windowBits : e2.gzip && 0 < e2.windowBits && e2.windowBits < 16 && (e2.windowBits += 16), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new s(), this.strm.avail_out = 0;
        var r2 = a.deflateInit2(this.strm, e2.level, e2.method, e2.windowBits, e2.memLevel, e2.strategy);
        if (r2 !== l)
          throw new Error(n[r2]);
        if (e2.header && a.deflateSetHeader(this.strm, e2.header), e2.dictionary) {
          var i2;
          if (i2 = typeof e2.dictionary == "string" ? h.string2buf(e2.dictionary) : u.call(e2.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(e2.dictionary) : e2.dictionary, (r2 = a.deflateSetDictionary(this.strm, i2)) !== l)
            throw new Error(n[r2]);
          this._dict_set = true;
        }
      }
      function i(t3, e2) {
        var r2 = new p(e2);
        if (r2.push(t3, true), r2.err)
          throw r2.msg || n[r2.err];
        return r2.result;
      }
      p.prototype.push = function(t3, e2) {
        var r2, i2, n2 = this.strm, s2 = this.options.chunkSize;
        if (this.ended)
          return false;
        i2 = e2 === ~~e2 ? e2 : e2 === true ? 4 : 0, typeof t3 == "string" ? n2.input = h.string2buf(t3) : u.call(t3) === "[object ArrayBuffer]" ? n2.input = new Uint8Array(t3) : n2.input = t3, n2.next_in = 0, n2.avail_in = n2.input.length;
        do {
          if (n2.avail_out === 0 && (n2.output = new o.Buf8(s2), n2.next_out = 0, n2.avail_out = s2), (r2 = a.deflate(n2, i2)) !== 1 && r2 !== l)
            return this.onEnd(r2), !(this.ended = true);
          n2.avail_out !== 0 && (n2.avail_in !== 0 || i2 !== 4 && i2 !== 2) || (this.options.to === "string" ? this.onData(h.buf2binstring(o.shrinkBuf(n2.output, n2.next_out))) : this.onData(o.shrinkBuf(n2.output, n2.next_out)));
        } while ((0 < n2.avail_in || n2.avail_out === 0) && r2 !== 1);
        return i2 === 4 ? (r2 = a.deflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === l) : i2 !== 2 || (this.onEnd(l), !(n2.avail_out = 0));
      }, p.prototype.onData = function(t3) {
        this.chunks.push(t3);
      }, p.prototype.onEnd = function(t3) {
        t3 === l && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = t3, this.msg = this.strm.msg;
      }, r.Deflate = p, r.deflate = i, r.deflateRaw = function(t3, e2) {
        return (e2 = e2 || {}).raw = true, i(t3, e2);
      }, r.gzip = function(t3, e2) {
        return (e2 = e2 || {}).gzip = true, i(t3, e2);
      };
    }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function(t2, e, r) {
      var d = t2("./zlib/inflate"), c = t2("./utils/common"), p = t2("./utils/strings"), m = t2("./zlib/constants"), i = t2("./zlib/messages"), n = t2("./zlib/zstream"), s = t2("./zlib/gzheader"), _2 = Object.prototype.toString;
      function a(t3) {
        if (!(this instanceof a))
          return new a(t3);
        this.options = c.assign({ chunkSize: 16384, windowBits: 0, to: "" }, t3 || {});
        var e2 = this.options;
        e2.raw && 0 <= e2.windowBits && e2.windowBits < 16 && (e2.windowBits = -e2.windowBits, e2.windowBits === 0 && (e2.windowBits = -15)), !(0 <= e2.windowBits && e2.windowBits < 16) || t3 && t3.windowBits || (e2.windowBits += 32), 15 < e2.windowBits && e2.windowBits < 48 && (15 & e2.windowBits) == 0 && (e2.windowBits |= 15), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new n(), this.strm.avail_out = 0;
        var r2 = d.inflateInit2(this.strm, e2.windowBits);
        if (r2 !== m.Z_OK)
          throw new Error(i[r2]);
        this.header = new s(), d.inflateGetHeader(this.strm, this.header);
      }
      function o(t3, e2) {
        var r2 = new a(e2);
        if (r2.push(t3, true), r2.err)
          throw r2.msg || i[r2.err];
        return r2.result;
      }
      a.prototype.push = function(t3, e2) {
        var r2, i2, n2, s2, a2, o2, h = this.strm, u = this.options.chunkSize, l = this.options.dictionary, f = false;
        if (this.ended)
          return false;
        i2 = e2 === ~~e2 ? e2 : e2 === true ? m.Z_FINISH : m.Z_NO_FLUSH, typeof t3 == "string" ? h.input = p.binstring2buf(t3) : _2.call(t3) === "[object ArrayBuffer]" ? h.input = new Uint8Array(t3) : h.input = t3, h.next_in = 0, h.avail_in = h.input.length;
        do {
          if (h.avail_out === 0 && (h.output = new c.Buf8(u), h.next_out = 0, h.avail_out = u), (r2 = d.inflate(h, m.Z_NO_FLUSH)) === m.Z_NEED_DICT && l && (o2 = typeof l == "string" ? p.string2buf(l) : _2.call(l) === "[object ArrayBuffer]" ? new Uint8Array(l) : l, r2 = d.inflateSetDictionary(this.strm, o2)), r2 === m.Z_BUF_ERROR && f === true && (r2 = m.Z_OK, f = false), r2 !== m.Z_STREAM_END && r2 !== m.Z_OK)
            return this.onEnd(r2), !(this.ended = true);
          h.next_out && (h.avail_out !== 0 && r2 !== m.Z_STREAM_END && (h.avail_in !== 0 || i2 !== m.Z_FINISH && i2 !== m.Z_SYNC_FLUSH) || (this.options.to === "string" ? (n2 = p.utf8border(h.output, h.next_out), s2 = h.next_out - n2, a2 = p.buf2string(h.output, n2), h.next_out = s2, h.avail_out = u - s2, s2 && c.arraySet(h.output, h.output, n2, s2, 0), this.onData(a2)) : this.onData(c.shrinkBuf(h.output, h.next_out)))), h.avail_in === 0 && h.avail_out === 0 && (f = true);
        } while ((0 < h.avail_in || h.avail_out === 0) && r2 !== m.Z_STREAM_END);
        return r2 === m.Z_STREAM_END && (i2 = m.Z_FINISH), i2 === m.Z_FINISH ? (r2 = d.inflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === m.Z_OK) : i2 !== m.Z_SYNC_FLUSH || (this.onEnd(m.Z_OK), !(h.avail_out = 0));
      }, a.prototype.onData = function(t3) {
        this.chunks.push(t3);
      }, a.prototype.onEnd = function(t3) {
        t3 === m.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = c.flattenChunks(this.chunks)), this.chunks = [], this.err = t3, this.msg = this.strm.msg;
      }, r.Inflate = a, r.inflate = o, r.inflateRaw = function(t3, e2) {
        return (e2 = e2 || {}).raw = true, o(t3, e2);
      }, r.ungzip = o;
    }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function(t2, e, r) {
      var i = typeof Uint8Array != "undefined" && typeof Uint16Array != "undefined" && typeof Int32Array != "undefined";
      r.assign = function(t3) {
        for (var e2 = Array.prototype.slice.call(arguments, 1); e2.length; ) {
          var r2 = e2.shift();
          if (r2) {
            if (typeof r2 != "object")
              throw new TypeError(r2 + "must be non-object");
            for (var i2 in r2)
              r2.hasOwnProperty(i2) && (t3[i2] = r2[i2]);
          }
        }
        return t3;
      }, r.shrinkBuf = function(t3, e2) {
        return t3.length === e2 ? t3 : t3.subarray ? t3.subarray(0, e2) : (t3.length = e2, t3);
      };
      var n = { arraySet: function(t3, e2, r2, i2, n2) {
        if (e2.subarray && t3.subarray)
          t3.set(e2.subarray(r2, r2 + i2), n2);
        else
          for (var s2 = 0; s2 < i2; s2++)
            t3[n2 + s2] = e2[r2 + s2];
      }, flattenChunks: function(t3) {
        var e2, r2, i2, n2, s2, a;
        for (e2 = i2 = 0, r2 = t3.length; e2 < r2; e2++)
          i2 += t3[e2].length;
        for (a = new Uint8Array(i2), e2 = n2 = 0, r2 = t3.length; e2 < r2; e2++)
          s2 = t3[e2], a.set(s2, n2), n2 += s2.length;
        return a;
      } }, s = { arraySet: function(t3, e2, r2, i2, n2) {
        for (var s2 = 0; s2 < i2; s2++)
          t3[n2 + s2] = e2[r2 + s2];
      }, flattenChunks: function(t3) {
        return [].concat.apply([], t3);
      } };
      r.setTyped = function(t3) {
        t3 ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, n)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, s));
      }, r.setTyped(i);
    }, {}], 42: [function(t2, e, r) {
      var h = t2("./common"), n = true, s = true;
      try {
        String.fromCharCode.apply(null, [0]);
      } catch (t3) {
        n = false;
      }
      try {
        String.fromCharCode.apply(null, new Uint8Array(1));
      } catch (t3) {
        s = false;
      }
      for (var u = new h.Buf8(256), i = 0; i < 256; i++)
        u[i] = 252 <= i ? 6 : 248 <= i ? 5 : 240 <= i ? 4 : 224 <= i ? 3 : 192 <= i ? 2 : 1;
      function l(t3, e2) {
        if (e2 < 65537 && (t3.subarray && s || !t3.subarray && n))
          return String.fromCharCode.apply(null, h.shrinkBuf(t3, e2));
        for (var r2 = "", i2 = 0; i2 < e2; i2++)
          r2 += String.fromCharCode(t3[i2]);
        return r2;
      }
      u[254] = u[254] = 1, r.string2buf = function(t3) {
        var e2, r2, i2, n2, s2, a = t3.length, o = 0;
        for (n2 = 0; n2 < a; n2++)
          (64512 & (r2 = t3.charCodeAt(n2))) == 55296 && n2 + 1 < a && (64512 & (i2 = t3.charCodeAt(n2 + 1))) == 56320 && (r2 = 65536 + (r2 - 55296 << 10) + (i2 - 56320), n2++), o += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
        for (e2 = new h.Buf8(o), n2 = s2 = 0; s2 < o; n2++)
          (64512 & (r2 = t3.charCodeAt(n2))) == 55296 && n2 + 1 < a && (64512 & (i2 = t3.charCodeAt(n2 + 1))) == 56320 && (r2 = 65536 + (r2 - 55296 << 10) + (i2 - 56320), n2++), r2 < 128 ? e2[s2++] = r2 : (r2 < 2048 ? e2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? e2[s2++] = 224 | r2 >>> 12 : (e2[s2++] = 240 | r2 >>> 18, e2[s2++] = 128 | r2 >>> 12 & 63), e2[s2++] = 128 | r2 >>> 6 & 63), e2[s2++] = 128 | 63 & r2);
        return e2;
      }, r.buf2binstring = function(t3) {
        return l(t3, t3.length);
      }, r.binstring2buf = function(t3) {
        for (var e2 = new h.Buf8(t3.length), r2 = 0, i2 = e2.length; r2 < i2; r2++)
          e2[r2] = t3.charCodeAt(r2);
        return e2;
      }, r.buf2string = function(t3, e2) {
        var r2, i2, n2, s2, a = e2 || t3.length, o = new Array(2 * a);
        for (r2 = i2 = 0; r2 < a; )
          if ((n2 = t3[r2++]) < 128)
            o[i2++] = n2;
          else if (4 < (s2 = u[n2]))
            o[i2++] = 65533, r2 += s2 - 1;
          else {
            for (n2 &= s2 === 2 ? 31 : s2 === 3 ? 15 : 7; 1 < s2 && r2 < a; )
              n2 = n2 << 6 | 63 & t3[r2++], s2--;
            1 < s2 ? o[i2++] = 65533 : n2 < 65536 ? o[i2++] = n2 : (n2 -= 65536, o[i2++] = 55296 | n2 >> 10 & 1023, o[i2++] = 56320 | 1023 & n2);
          }
        return l(o, i2);
      }, r.utf8border = function(t3, e2) {
        var r2;
        for ((e2 = e2 || t3.length) > t3.length && (e2 = t3.length), r2 = e2 - 1; 0 <= r2 && (192 & t3[r2]) == 128; )
          r2--;
        return r2 < 0 ? e2 : r2 === 0 ? e2 : r2 + u[t3[r2]] > e2 ? r2 : e2;
      };
    }, { "./common": 41 }], 43: [function(t2, e, r) {
      e.exports = function(t3, e2, r2, i) {
        for (var n = 65535 & t3 | 0, s = t3 >>> 16 & 65535 | 0, a = 0; r2 !== 0; ) {
          for (r2 -= a = 2e3 < r2 ? 2e3 : r2; s = s + (n = n + e2[i++] | 0) | 0, --a; )
            ;
          n %= 65521, s %= 65521;
        }
        return n | s << 16 | 0;
      };
    }, {}], 44: [function(t2, e, r) {
      e.exports = { Z_NO_FLUSH: 0, Z_PARTIAL_FLUSH: 1, Z_SYNC_FLUSH: 2, Z_FULL_FLUSH: 3, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_ERRNO: -1, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_BUF_ERROR: -5, Z_NO_COMPRESSION: 0, Z_BEST_SPEED: 1, Z_BEST_COMPRESSION: 9, Z_DEFAULT_COMPRESSION: -1, Z_FILTERED: 1, Z_HUFFMAN_ONLY: 2, Z_RLE: 3, Z_FIXED: 4, Z_DEFAULT_STRATEGY: 0, Z_BINARY: 0, Z_TEXT: 1, Z_UNKNOWN: 2, Z_DEFLATED: 8 };
    }, {}], 45: [function(t2, e, r) {
      var o = function() {
        for (var t3, e2 = [], r2 = 0; r2 < 256; r2++) {
          t3 = r2;
          for (var i = 0; i < 8; i++)
            t3 = 1 & t3 ? 3988292384 ^ t3 >>> 1 : t3 >>> 1;
          e2[r2] = t3;
        }
        return e2;
      }();
      e.exports = function(t3, e2, r2, i) {
        var n = o, s = i + r2;
        t3 ^= -1;
        for (var a = i; a < s; a++)
          t3 = t3 >>> 8 ^ n[255 & (t3 ^ e2[a])];
        return -1 ^ t3;
      };
    }, {}], 46: [function(t2, e, r) {
      var h, d = t2("../utils/common"), u = t2("./trees"), c = t2("./adler32"), p = t2("./crc32"), i = t2("./messages"), l = 0, f = 4, m = 0, _2 = -2, g = -1, b = 4, n = 2, v = 8, y = 9, s = 286, a = 30, o = 19, w = 2 * s + 1, k = 15, x = 3, S = 258, z = S + x + 1, C = 42, E = 113, A = 1, I = 2, O = 3, B = 4;
      function R(t3, e2) {
        return t3.msg = i[e2], e2;
      }
      function T(t3) {
        return (t3 << 1) - (4 < t3 ? 9 : 0);
      }
      function D(t3) {
        for (var e2 = t3.length; 0 <= --e2; )
          t3[e2] = 0;
      }
      function F(t3) {
        var e2 = t3.state, r2 = e2.pending;
        r2 > t3.avail_out && (r2 = t3.avail_out), r2 !== 0 && (d.arraySet(t3.output, e2.pending_buf, e2.pending_out, r2, t3.next_out), t3.next_out += r2, e2.pending_out += r2, t3.total_out += r2, t3.avail_out -= r2, e2.pending -= r2, e2.pending === 0 && (e2.pending_out = 0));
      }
      function N(t3, e2) {
        u._tr_flush_block(t3, 0 <= t3.block_start ? t3.block_start : -1, t3.strstart - t3.block_start, e2), t3.block_start = t3.strstart, F(t3.strm);
      }
      function U(t3, e2) {
        t3.pending_buf[t3.pending++] = e2;
      }
      function P(t3, e2) {
        t3.pending_buf[t3.pending++] = e2 >>> 8 & 255, t3.pending_buf[t3.pending++] = 255 & e2;
      }
      function L(t3, e2) {
        var r2, i2, n2 = t3.max_chain_length, s2 = t3.strstart, a2 = t3.prev_length, o2 = t3.nice_match, h2 = t3.strstart > t3.w_size - z ? t3.strstart - (t3.w_size - z) : 0, u2 = t3.window, l2 = t3.w_mask, f2 = t3.prev, d2 = t3.strstart + S, c2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
        t3.prev_length >= t3.good_match && (n2 >>= 2), o2 > t3.lookahead && (o2 = t3.lookahead);
        do {
          if (u2[(r2 = e2) + a2] === p2 && u2[r2 + a2 - 1] === c2 && u2[r2] === u2[s2] && u2[++r2] === u2[s2 + 1]) {
            s2 += 2, r2++;
            do {
            } while (u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && s2 < d2);
            if (i2 = S - (d2 - s2), s2 = d2 - S, a2 < i2) {
              if (t3.match_start = e2, o2 <= (a2 = i2))
                break;
              c2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
            }
          }
        } while ((e2 = f2[e2 & l2]) > h2 && --n2 != 0);
        return a2 <= t3.lookahead ? a2 : t3.lookahead;
      }
      function j(t3) {
        var e2, r2, i2, n2, s2, a2, o2, h2, u2, l2, f2 = t3.w_size;
        do {
          if (n2 = t3.window_size - t3.lookahead - t3.strstart, t3.strstart >= f2 + (f2 - z)) {
            for (d.arraySet(t3.window, t3.window, f2, f2, 0), t3.match_start -= f2, t3.strstart -= f2, t3.block_start -= f2, e2 = r2 = t3.hash_size; i2 = t3.head[--e2], t3.head[e2] = f2 <= i2 ? i2 - f2 : 0, --r2; )
              ;
            for (e2 = r2 = f2; i2 = t3.prev[--e2], t3.prev[e2] = f2 <= i2 ? i2 - f2 : 0, --r2; )
              ;
            n2 += f2;
          }
          if (t3.strm.avail_in === 0)
            break;
          if (a2 = t3.strm, o2 = t3.window, h2 = t3.strstart + t3.lookahead, u2 = n2, l2 = void 0, l2 = a2.avail_in, u2 < l2 && (l2 = u2), r2 = l2 === 0 ? 0 : (a2.avail_in -= l2, d.arraySet(o2, a2.input, a2.next_in, l2, h2), a2.state.wrap === 1 ? a2.adler = c(a2.adler, o2, l2, h2) : a2.state.wrap === 2 && (a2.adler = p(a2.adler, o2, l2, h2)), a2.next_in += l2, a2.total_in += l2, l2), t3.lookahead += r2, t3.lookahead + t3.insert >= x)
            for (s2 = t3.strstart - t3.insert, t3.ins_h = t3.window[s2], t3.ins_h = (t3.ins_h << t3.hash_shift ^ t3.window[s2 + 1]) & t3.hash_mask; t3.insert && (t3.ins_h = (t3.ins_h << t3.hash_shift ^ t3.window[s2 + x - 1]) & t3.hash_mask, t3.prev[s2 & t3.w_mask] = t3.head[t3.ins_h], t3.head[t3.ins_h] = s2, s2++, t3.insert--, !(t3.lookahead + t3.insert < x)); )
              ;
        } while (t3.lookahead < z && t3.strm.avail_in !== 0);
      }
      function Z(t3, e2) {
        for (var r2, i2; ; ) {
          if (t3.lookahead < z) {
            if (j(t3), t3.lookahead < z && e2 === l)
              return A;
            if (t3.lookahead === 0)
              break;
          }
          if (r2 = 0, t3.lookahead >= x && (t3.ins_h = (t3.ins_h << t3.hash_shift ^ t3.window[t3.strstart + x - 1]) & t3.hash_mask, r2 = t3.prev[t3.strstart & t3.w_mask] = t3.head[t3.ins_h], t3.head[t3.ins_h] = t3.strstart), r2 !== 0 && t3.strstart - r2 <= t3.w_size - z && (t3.match_length = L(t3, r2)), t3.match_length >= x)
            if (i2 = u._tr_tally(t3, t3.strstart - t3.match_start, t3.match_length - x), t3.lookahead -= t3.match_length, t3.match_length <= t3.max_lazy_match && t3.lookahead >= x) {
              for (t3.match_length--; t3.strstart++, t3.ins_h = (t3.ins_h << t3.hash_shift ^ t3.window[t3.strstart + x - 1]) & t3.hash_mask, r2 = t3.prev[t3.strstart & t3.w_mask] = t3.head[t3.ins_h], t3.head[t3.ins_h] = t3.strstart, --t3.match_length != 0; )
                ;
              t3.strstart++;
            } else
              t3.strstart += t3.match_length, t3.match_length = 0, t3.ins_h = t3.window[t3.strstart], t3.ins_h = (t3.ins_h << t3.hash_shift ^ t3.window[t3.strstart + 1]) & t3.hash_mask;
          else
            i2 = u._tr_tally(t3, 0, t3.window[t3.strstart]), t3.lookahead--, t3.strstart++;
          if (i2 && (N(t3, false), t3.strm.avail_out === 0))
            return A;
        }
        return t3.insert = t3.strstart < x - 1 ? t3.strstart : x - 1, e2 === f ? (N(t3, true), t3.strm.avail_out === 0 ? O : B) : t3.last_lit && (N(t3, false), t3.strm.avail_out === 0) ? A : I;
      }
      function W(t3, e2) {
        for (var r2, i2, n2; ; ) {
          if (t3.lookahead < z) {
            if (j(t3), t3.lookahead < z && e2 === l)
              return A;
            if (t3.lookahead === 0)
              break;
          }
          if (r2 = 0, t3.lookahead >= x && (t3.ins_h = (t3.ins_h << t3.hash_shift ^ t3.window[t3.strstart + x - 1]) & t3.hash_mask, r2 = t3.prev[t3.strstart & t3.w_mask] = t3.head[t3.ins_h], t3.head[t3.ins_h] = t3.strstart), t3.prev_length = t3.match_length, t3.prev_match = t3.match_start, t3.match_length = x - 1, r2 !== 0 && t3.prev_length < t3.max_lazy_match && t3.strstart - r2 <= t3.w_size - z && (t3.match_length = L(t3, r2), t3.match_length <= 5 && (t3.strategy === 1 || t3.match_length === x && 4096 < t3.strstart - t3.match_start) && (t3.match_length = x - 1)), t3.prev_length >= x && t3.match_length <= t3.prev_length) {
            for (n2 = t3.strstart + t3.lookahead - x, i2 = u._tr_tally(t3, t3.strstart - 1 - t3.prev_match, t3.prev_length - x), t3.lookahead -= t3.prev_length - 1, t3.prev_length -= 2; ++t3.strstart <= n2 && (t3.ins_h = (t3.ins_h << t3.hash_shift ^ t3.window[t3.strstart + x - 1]) & t3.hash_mask, r2 = t3.prev[t3.strstart & t3.w_mask] = t3.head[t3.ins_h], t3.head[t3.ins_h] = t3.strstart), --t3.prev_length != 0; )
              ;
            if (t3.match_available = 0, t3.match_length = x - 1, t3.strstart++, i2 && (N(t3, false), t3.strm.avail_out === 0))
              return A;
          } else if (t3.match_available) {
            if ((i2 = u._tr_tally(t3, 0, t3.window[t3.strstart - 1])) && N(t3, false), t3.strstart++, t3.lookahead--, t3.strm.avail_out === 0)
              return A;
          } else
            t3.match_available = 1, t3.strstart++, t3.lookahead--;
        }
        return t3.match_available && (i2 = u._tr_tally(t3, 0, t3.window[t3.strstart - 1]), t3.match_available = 0), t3.insert = t3.strstart < x - 1 ? t3.strstart : x - 1, e2 === f ? (N(t3, true), t3.strm.avail_out === 0 ? O : B) : t3.last_lit && (N(t3, false), t3.strm.avail_out === 0) ? A : I;
      }
      function M(t3, e2, r2, i2, n2) {
        this.good_length = t3, this.max_lazy = e2, this.nice_length = r2, this.max_chain = i2, this.func = n2;
      }
      function H() {
        this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = v, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new d.Buf16(2 * w), this.dyn_dtree = new d.Buf16(2 * (2 * a + 1)), this.bl_tree = new d.Buf16(2 * (2 * o + 1)), D(this.dyn_ltree), D(this.dyn_dtree), D(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new d.Buf16(k + 1), this.heap = new d.Buf16(2 * s + 1), D(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new d.Buf16(2 * s + 1), D(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
      }
      function G(t3) {
        var e2;
        return t3 && t3.state ? (t3.total_in = t3.total_out = 0, t3.data_type = n, (e2 = t3.state).pending = 0, e2.pending_out = 0, e2.wrap < 0 && (e2.wrap = -e2.wrap), e2.status = e2.wrap ? C : E, t3.adler = e2.wrap === 2 ? 0 : 1, e2.last_flush = l, u._tr_init(e2), m) : R(t3, _2);
      }
      function K(t3) {
        var e2 = G(t3);
        return e2 === m && function(t4) {
          t4.window_size = 2 * t4.w_size, D(t4.head), t4.max_lazy_match = h[t4.level].max_lazy, t4.good_match = h[t4.level].good_length, t4.nice_match = h[t4.level].nice_length, t4.max_chain_length = h[t4.level].max_chain, t4.strstart = 0, t4.block_start = 0, t4.lookahead = 0, t4.insert = 0, t4.match_length = t4.prev_length = x - 1, t4.match_available = 0, t4.ins_h = 0;
        }(t3.state), e2;
      }
      function Y(t3, e2, r2, i2, n2, s2) {
        if (!t3)
          return _2;
        var a2 = 1;
        if (e2 === g && (e2 = 6), i2 < 0 ? (a2 = 0, i2 = -i2) : 15 < i2 && (a2 = 2, i2 -= 16), n2 < 1 || y < n2 || r2 !== v || i2 < 8 || 15 < i2 || e2 < 0 || 9 < e2 || s2 < 0 || b < s2)
          return R(t3, _2);
        i2 === 8 && (i2 = 9);
        var o2 = new H();
        return (t3.state = o2).strm = t3, o2.wrap = a2, o2.gzhead = null, o2.w_bits = i2, o2.w_size = 1 << o2.w_bits, o2.w_mask = o2.w_size - 1, o2.hash_bits = n2 + 7, o2.hash_size = 1 << o2.hash_bits, o2.hash_mask = o2.hash_size - 1, o2.hash_shift = ~~((o2.hash_bits + x - 1) / x), o2.window = new d.Buf8(2 * o2.w_size), o2.head = new d.Buf16(o2.hash_size), o2.prev = new d.Buf16(o2.w_size), o2.lit_bufsize = 1 << n2 + 6, o2.pending_buf_size = 4 * o2.lit_bufsize, o2.pending_buf = new d.Buf8(o2.pending_buf_size), o2.d_buf = 1 * o2.lit_bufsize, o2.l_buf = 3 * o2.lit_bufsize, o2.level = e2, o2.strategy = s2, o2.method = r2, K(t3);
      }
      h = [new M(0, 0, 0, 0, function(t3, e2) {
        var r2 = 65535;
        for (r2 > t3.pending_buf_size - 5 && (r2 = t3.pending_buf_size - 5); ; ) {
          if (t3.lookahead <= 1) {
            if (j(t3), t3.lookahead === 0 && e2 === l)
              return A;
            if (t3.lookahead === 0)
              break;
          }
          t3.strstart += t3.lookahead, t3.lookahead = 0;
          var i2 = t3.block_start + r2;
          if ((t3.strstart === 0 || t3.strstart >= i2) && (t3.lookahead = t3.strstart - i2, t3.strstart = i2, N(t3, false), t3.strm.avail_out === 0))
            return A;
          if (t3.strstart - t3.block_start >= t3.w_size - z && (N(t3, false), t3.strm.avail_out === 0))
            return A;
        }
        return t3.insert = 0, e2 === f ? (N(t3, true), t3.strm.avail_out === 0 ? O : B) : (t3.strstart > t3.block_start && (N(t3, false), t3.strm.avail_out), A);
      }), new M(4, 4, 8, 4, Z), new M(4, 5, 16, 8, Z), new M(4, 6, 32, 32, Z), new M(4, 4, 16, 16, W), new M(8, 16, 32, 32, W), new M(8, 16, 128, 128, W), new M(8, 32, 128, 256, W), new M(32, 128, 258, 1024, W), new M(32, 258, 258, 4096, W)], r.deflateInit = function(t3, e2) {
        return Y(t3, e2, v, 15, 8, 0);
      }, r.deflateInit2 = Y, r.deflateReset = K, r.deflateResetKeep = G, r.deflateSetHeader = function(t3, e2) {
        return t3 && t3.state ? t3.state.wrap !== 2 ? _2 : (t3.state.gzhead = e2, m) : _2;
      }, r.deflate = function(t3, e2) {
        var r2, i2, n2, s2;
        if (!t3 || !t3.state || 5 < e2 || e2 < 0)
          return t3 ? R(t3, _2) : _2;
        if (i2 = t3.state, !t3.output || !t3.input && t3.avail_in !== 0 || i2.status === 666 && e2 !== f)
          return R(t3, t3.avail_out === 0 ? -5 : _2);
        if (i2.strm = t3, r2 = i2.last_flush, i2.last_flush = e2, i2.status === C)
          if (i2.wrap === 2)
            t3.adler = 0, U(i2, 31), U(i2, 139), U(i2, 8), i2.gzhead ? (U(i2, (i2.gzhead.text ? 1 : 0) + (i2.gzhead.hcrc ? 2 : 0) + (i2.gzhead.extra ? 4 : 0) + (i2.gzhead.name ? 8 : 0) + (i2.gzhead.comment ? 16 : 0)), U(i2, 255 & i2.gzhead.time), U(i2, i2.gzhead.time >> 8 & 255), U(i2, i2.gzhead.time >> 16 & 255), U(i2, i2.gzhead.time >> 24 & 255), U(i2, i2.level === 9 ? 2 : 2 <= i2.strategy || i2.level < 2 ? 4 : 0), U(i2, 255 & i2.gzhead.os), i2.gzhead.extra && i2.gzhead.extra.length && (U(i2, 255 & i2.gzhead.extra.length), U(i2, i2.gzhead.extra.length >> 8 & 255)), i2.gzhead.hcrc && (t3.adler = p(t3.adler, i2.pending_buf, i2.pending, 0)), i2.gzindex = 0, i2.status = 69) : (U(i2, 0), U(i2, 0), U(i2, 0), U(i2, 0), U(i2, 0), U(i2, i2.level === 9 ? 2 : 2 <= i2.strategy || i2.level < 2 ? 4 : 0), U(i2, 3), i2.status = E);
          else {
            var a2 = v + (i2.w_bits - 8 << 4) << 8;
            a2 |= (2 <= i2.strategy || i2.level < 2 ? 0 : i2.level < 6 ? 1 : i2.level === 6 ? 2 : 3) << 6, i2.strstart !== 0 && (a2 |= 32), a2 += 31 - a2 % 31, i2.status = E, P(i2, a2), i2.strstart !== 0 && (P(i2, t3.adler >>> 16), P(i2, 65535 & t3.adler)), t3.adler = 1;
          }
        if (i2.status === 69)
          if (i2.gzhead.extra) {
            for (n2 = i2.pending; i2.gzindex < (65535 & i2.gzhead.extra.length) && (i2.pending !== i2.pending_buf_size || (i2.gzhead.hcrc && i2.pending > n2 && (t3.adler = p(t3.adler, i2.pending_buf, i2.pending - n2, n2)), F(t3), n2 = i2.pending, i2.pending !== i2.pending_buf_size)); )
              U(i2, 255 & i2.gzhead.extra[i2.gzindex]), i2.gzindex++;
            i2.gzhead.hcrc && i2.pending > n2 && (t3.adler = p(t3.adler, i2.pending_buf, i2.pending - n2, n2)), i2.gzindex === i2.gzhead.extra.length && (i2.gzindex = 0, i2.status = 73);
          } else
            i2.status = 73;
        if (i2.status === 73)
          if (i2.gzhead.name) {
            n2 = i2.pending;
            do {
              if (i2.pending === i2.pending_buf_size && (i2.gzhead.hcrc && i2.pending > n2 && (t3.adler = p(t3.adler, i2.pending_buf, i2.pending - n2, n2)), F(t3), n2 = i2.pending, i2.pending === i2.pending_buf_size)) {
                s2 = 1;
                break;
              }
              s2 = i2.gzindex < i2.gzhead.name.length ? 255 & i2.gzhead.name.charCodeAt(i2.gzindex++) : 0, U(i2, s2);
            } while (s2 !== 0);
            i2.gzhead.hcrc && i2.pending > n2 && (t3.adler = p(t3.adler, i2.pending_buf, i2.pending - n2, n2)), s2 === 0 && (i2.gzindex = 0, i2.status = 91);
          } else
            i2.status = 91;
        if (i2.status === 91)
          if (i2.gzhead.comment) {
            n2 = i2.pending;
            do {
              if (i2.pending === i2.pending_buf_size && (i2.gzhead.hcrc && i2.pending > n2 && (t3.adler = p(t3.adler, i2.pending_buf, i2.pending - n2, n2)), F(t3), n2 = i2.pending, i2.pending === i2.pending_buf_size)) {
                s2 = 1;
                break;
              }
              s2 = i2.gzindex < i2.gzhead.comment.length ? 255 & i2.gzhead.comment.charCodeAt(i2.gzindex++) : 0, U(i2, s2);
            } while (s2 !== 0);
            i2.gzhead.hcrc && i2.pending > n2 && (t3.adler = p(t3.adler, i2.pending_buf, i2.pending - n2, n2)), s2 === 0 && (i2.status = 103);
          } else
            i2.status = 103;
        if (i2.status === 103 && (i2.gzhead.hcrc ? (i2.pending + 2 > i2.pending_buf_size && F(t3), i2.pending + 2 <= i2.pending_buf_size && (U(i2, 255 & t3.adler), U(i2, t3.adler >> 8 & 255), t3.adler = 0, i2.status = E)) : i2.status = E), i2.pending !== 0) {
          if (F(t3), t3.avail_out === 0)
            return i2.last_flush = -1, m;
        } else if (t3.avail_in === 0 && T(e2) <= T(r2) && e2 !== f)
          return R(t3, -5);
        if (i2.status === 666 && t3.avail_in !== 0)
          return R(t3, -5);
        if (t3.avail_in !== 0 || i2.lookahead !== 0 || e2 !== l && i2.status !== 666) {
          var o2 = i2.strategy === 2 ? function(t4, e3) {
            for (var r3; ; ) {
              if (t4.lookahead === 0 && (j(t4), t4.lookahead === 0)) {
                if (e3 === l)
                  return A;
                break;
              }
              if (t4.match_length = 0, r3 = u._tr_tally(t4, 0, t4.window[t4.strstart]), t4.lookahead--, t4.strstart++, r3 && (N(t4, false), t4.strm.avail_out === 0))
                return A;
            }
            return t4.insert = 0, e3 === f ? (N(t4, true), t4.strm.avail_out === 0 ? O : B) : t4.last_lit && (N(t4, false), t4.strm.avail_out === 0) ? A : I;
          }(i2, e2) : i2.strategy === 3 ? function(t4, e3) {
            for (var r3, i3, n3, s3, a3 = t4.window; ; ) {
              if (t4.lookahead <= S) {
                if (j(t4), t4.lookahead <= S && e3 === l)
                  return A;
                if (t4.lookahead === 0)
                  break;
              }
              if (t4.match_length = 0, t4.lookahead >= x && 0 < t4.strstart && (i3 = a3[n3 = t4.strstart - 1]) === a3[++n3] && i3 === a3[++n3] && i3 === a3[++n3]) {
                s3 = t4.strstart + S;
                do {
                } while (i3 === a3[++n3] && i3 === a3[++n3] && i3 === a3[++n3] && i3 === a3[++n3] && i3 === a3[++n3] && i3 === a3[++n3] && i3 === a3[++n3] && i3 === a3[++n3] && n3 < s3);
                t4.match_length = S - (s3 - n3), t4.match_length > t4.lookahead && (t4.match_length = t4.lookahead);
              }
              if (t4.match_length >= x ? (r3 = u._tr_tally(t4, 1, t4.match_length - x), t4.lookahead -= t4.match_length, t4.strstart += t4.match_length, t4.match_length = 0) : (r3 = u._tr_tally(t4, 0, t4.window[t4.strstart]), t4.lookahead--, t4.strstart++), r3 && (N(t4, false), t4.strm.avail_out === 0))
                return A;
            }
            return t4.insert = 0, e3 === f ? (N(t4, true), t4.strm.avail_out === 0 ? O : B) : t4.last_lit && (N(t4, false), t4.strm.avail_out === 0) ? A : I;
          }(i2, e2) : h[i2.level].func(i2, e2);
          if (o2 !== O && o2 !== B || (i2.status = 666), o2 === A || o2 === O)
            return t3.avail_out === 0 && (i2.last_flush = -1), m;
          if (o2 === I && (e2 === 1 ? u._tr_align(i2) : e2 !== 5 && (u._tr_stored_block(i2, 0, 0, false), e2 === 3 && (D(i2.head), i2.lookahead === 0 && (i2.strstart = 0, i2.block_start = 0, i2.insert = 0))), F(t3), t3.avail_out === 0))
            return i2.last_flush = -1, m;
        }
        return e2 !== f ? m : i2.wrap <= 0 ? 1 : (i2.wrap === 2 ? (U(i2, 255 & t3.adler), U(i2, t3.adler >> 8 & 255), U(i2, t3.adler >> 16 & 255), U(i2, t3.adler >> 24 & 255), U(i2, 255 & t3.total_in), U(i2, t3.total_in >> 8 & 255), U(i2, t3.total_in >> 16 & 255), U(i2, t3.total_in >> 24 & 255)) : (P(i2, t3.adler >>> 16), P(i2, 65535 & t3.adler)), F(t3), 0 < i2.wrap && (i2.wrap = -i2.wrap), i2.pending !== 0 ? m : 1);
      }, r.deflateEnd = function(t3) {
        var e2;
        return t3 && t3.state ? (e2 = t3.state.status) !== C && e2 !== 69 && e2 !== 73 && e2 !== 91 && e2 !== 103 && e2 !== E && e2 !== 666 ? R(t3, _2) : (t3.state = null, e2 === E ? R(t3, -3) : m) : _2;
      }, r.deflateSetDictionary = function(t3, e2) {
        var r2, i2, n2, s2, a2, o2, h2, u2, l2 = e2.length;
        if (!t3 || !t3.state)
          return _2;
        if ((s2 = (r2 = t3.state).wrap) === 2 || s2 === 1 && r2.status !== C || r2.lookahead)
          return _2;
        for (s2 === 1 && (t3.adler = c(t3.adler, e2, l2, 0)), r2.wrap = 0, l2 >= r2.w_size && (s2 === 0 && (D(r2.head), r2.strstart = 0, r2.block_start = 0, r2.insert = 0), u2 = new d.Buf8(r2.w_size), d.arraySet(u2, e2, l2 - r2.w_size, r2.w_size, 0), e2 = u2, l2 = r2.w_size), a2 = t3.avail_in, o2 = t3.next_in, h2 = t3.input, t3.avail_in = l2, t3.next_in = 0, t3.input = e2, j(r2); r2.lookahead >= x; ) {
          for (i2 = r2.strstart, n2 = r2.lookahead - (x - 1); r2.ins_h = (r2.ins_h << r2.hash_shift ^ r2.window[i2 + x - 1]) & r2.hash_mask, r2.prev[i2 & r2.w_mask] = r2.head[r2.ins_h], r2.head[r2.ins_h] = i2, i2++, --n2; )
            ;
          r2.strstart = i2, r2.lookahead = x - 1, j(r2);
        }
        return r2.strstart += r2.lookahead, r2.block_start = r2.strstart, r2.insert = r2.lookahead, r2.lookahead = 0, r2.match_length = r2.prev_length = x - 1, r2.match_available = 0, t3.next_in = o2, t3.input = h2, t3.avail_in = a2, r2.wrap = s2, m;
      }, r.deflateInfo = "pako deflate (from Nodeca project)";
    }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function(t2, e, r) {
      e.exports = function() {
        this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = false;
      };
    }, {}], 48: [function(t2, e, r) {
      e.exports = function(t3, e2) {
        var r2, i, n, s, a, o, h, u, l, f, d, c, p, m, _2, g, b, v, y, w, k, x, S, z, C;
        r2 = t3.state, i = t3.next_in, z = t3.input, n = i + (t3.avail_in - 5), s = t3.next_out, C = t3.output, a = s - (e2 - t3.avail_out), o = s + (t3.avail_out - 257), h = r2.dmax, u = r2.wsize, l = r2.whave, f = r2.wnext, d = r2.window, c = r2.hold, p = r2.bits, m = r2.lencode, _2 = r2.distcode, g = (1 << r2.lenbits) - 1, b = (1 << r2.distbits) - 1;
        t:
          do {
            p < 15 && (c += z[i++] << p, p += 8, c += z[i++] << p, p += 8), v = m[c & g];
            e:
              for (; ; ) {
                if (c >>>= y = v >>> 24, p -= y, (y = v >>> 16 & 255) === 0)
                  C[s++] = 65535 & v;
                else {
                  if (!(16 & y)) {
                    if ((64 & y) == 0) {
                      v = m[(65535 & v) + (c & (1 << y) - 1)];
                      continue e;
                    }
                    if (32 & y) {
                      r2.mode = 12;
                      break t;
                    }
                    t3.msg = "invalid literal/length code", r2.mode = 30;
                    break t;
                  }
                  w = 65535 & v, (y &= 15) && (p < y && (c += z[i++] << p, p += 8), w += c & (1 << y) - 1, c >>>= y, p -= y), p < 15 && (c += z[i++] << p, p += 8, c += z[i++] << p, p += 8), v = _2[c & b];
                  r:
                    for (; ; ) {
                      if (c >>>= y = v >>> 24, p -= y, !(16 & (y = v >>> 16 & 255))) {
                        if ((64 & y) == 0) {
                          v = _2[(65535 & v) + (c & (1 << y) - 1)];
                          continue r;
                        }
                        t3.msg = "invalid distance code", r2.mode = 30;
                        break t;
                      }
                      if (k = 65535 & v, p < (y &= 15) && (c += z[i++] << p, (p += 8) < y && (c += z[i++] << p, p += 8)), h < (k += c & (1 << y) - 1)) {
                        t3.msg = "invalid distance too far back", r2.mode = 30;
                        break t;
                      }
                      if (c >>>= y, p -= y, (y = s - a) < k) {
                        if (l < (y = k - y) && r2.sane) {
                          t3.msg = "invalid distance too far back", r2.mode = 30;
                          break t;
                        }
                        if (S = d, (x = 0) === f) {
                          if (x += u - y, y < w) {
                            for (w -= y; C[s++] = d[x++], --y; )
                              ;
                            x = s - k, S = C;
                          }
                        } else if (f < y) {
                          if (x += u + f - y, (y -= f) < w) {
                            for (w -= y; C[s++] = d[x++], --y; )
                              ;
                            if (x = 0, f < w) {
                              for (w -= y = f; C[s++] = d[x++], --y; )
                                ;
                              x = s - k, S = C;
                            }
                          }
                        } else if (x += f - y, y < w) {
                          for (w -= y; C[s++] = d[x++], --y; )
                            ;
                          x = s - k, S = C;
                        }
                        for (; 2 < w; )
                          C[s++] = S[x++], C[s++] = S[x++], C[s++] = S[x++], w -= 3;
                        w && (C[s++] = S[x++], 1 < w && (C[s++] = S[x++]));
                      } else {
                        for (x = s - k; C[s++] = C[x++], C[s++] = C[x++], C[s++] = C[x++], 2 < (w -= 3); )
                          ;
                        w && (C[s++] = C[x++], 1 < w && (C[s++] = C[x++]));
                      }
                      break;
                    }
                }
                break;
              }
          } while (i < n && s < o);
        i -= w = p >> 3, c &= (1 << (p -= w << 3)) - 1, t3.next_in = i, t3.next_out = s, t3.avail_in = i < n ? n - i + 5 : 5 - (i - n), t3.avail_out = s < o ? o - s + 257 : 257 - (s - o), r2.hold = c, r2.bits = p;
      };
    }, {}], 49: [function(t2, e, r) {
      var I = t2("../utils/common"), O = t2("./adler32"), B = t2("./crc32"), R = t2("./inffast"), T = t2("./inftrees"), D = 1, F = 2, N = 0, U = -2, P = 1, i = 852, n = 592;
      function L(t3) {
        return (t3 >>> 24 & 255) + (t3 >>> 8 & 65280) + ((65280 & t3) << 8) + ((255 & t3) << 24);
      }
      function s() {
        this.mode = 0, this.last = false, this.wrap = 0, this.havedict = false, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new I.Buf16(320), this.work = new I.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
      }
      function a(t3) {
        var e2;
        return t3 && t3.state ? (e2 = t3.state, t3.total_in = t3.total_out = e2.total = 0, t3.msg = "", e2.wrap && (t3.adler = 1 & e2.wrap), e2.mode = P, e2.last = 0, e2.havedict = 0, e2.dmax = 32768, e2.head = null, e2.hold = 0, e2.bits = 0, e2.lencode = e2.lendyn = new I.Buf32(i), e2.distcode = e2.distdyn = new I.Buf32(n), e2.sane = 1, e2.back = -1, N) : U;
      }
      function o(t3) {
        var e2;
        return t3 && t3.state ? ((e2 = t3.state).wsize = 0, e2.whave = 0, e2.wnext = 0, a(t3)) : U;
      }
      function h(t3, e2) {
        var r2, i2;
        return t3 && t3.state ? (i2 = t3.state, e2 < 0 ? (r2 = 0, e2 = -e2) : (r2 = 1 + (e2 >> 4), e2 < 48 && (e2 &= 15)), e2 && (e2 < 8 || 15 < e2) ? U : (i2.window !== null && i2.wbits !== e2 && (i2.window = null), i2.wrap = r2, i2.wbits = e2, o(t3))) : U;
      }
      function u(t3, e2) {
        var r2, i2;
        return t3 ? (i2 = new s(), (t3.state = i2).window = null, (r2 = h(t3, e2)) !== N && (t3.state = null), r2) : U;
      }
      var l, f, d = true;
      function j(t3) {
        if (d) {
          var e2;
          for (l = new I.Buf32(512), f = new I.Buf32(32), e2 = 0; e2 < 144; )
            t3.lens[e2++] = 8;
          for (; e2 < 256; )
            t3.lens[e2++] = 9;
          for (; e2 < 280; )
            t3.lens[e2++] = 7;
          for (; e2 < 288; )
            t3.lens[e2++] = 8;
          for (T(D, t3.lens, 0, 288, l, 0, t3.work, { bits: 9 }), e2 = 0; e2 < 32; )
            t3.lens[e2++] = 5;
          T(F, t3.lens, 0, 32, f, 0, t3.work, { bits: 5 }), d = false;
        }
        t3.lencode = l, t3.lenbits = 9, t3.distcode = f, t3.distbits = 5;
      }
      function Z(t3, e2, r2, i2) {
        var n2, s2 = t3.state;
        return s2.window === null && (s2.wsize = 1 << s2.wbits, s2.wnext = 0, s2.whave = 0, s2.window = new I.Buf8(s2.wsize)), i2 >= s2.wsize ? (I.arraySet(s2.window, e2, r2 - s2.wsize, s2.wsize, 0), s2.wnext = 0, s2.whave = s2.wsize) : (i2 < (n2 = s2.wsize - s2.wnext) && (n2 = i2), I.arraySet(s2.window, e2, r2 - i2, n2, s2.wnext), (i2 -= n2) ? (I.arraySet(s2.window, e2, r2 - i2, i2, 0), s2.wnext = i2, s2.whave = s2.wsize) : (s2.wnext += n2, s2.wnext === s2.wsize && (s2.wnext = 0), s2.whave < s2.wsize && (s2.whave += n2))), 0;
      }
      r.inflateReset = o, r.inflateReset2 = h, r.inflateResetKeep = a, r.inflateInit = function(t3) {
        return u(t3, 15);
      }, r.inflateInit2 = u, r.inflate = function(t3, e2) {
        var r2, i2, n2, s2, a2, o2, h2, u2, l2, f2, d2, c, p, m, _2, g, b, v, y, w, k, x, S, z, C = 0, E = new I.Buf8(4), A = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
        if (!t3 || !t3.state || !t3.output || !t3.input && t3.avail_in !== 0)
          return U;
        (r2 = t3.state).mode === 12 && (r2.mode = 13), a2 = t3.next_out, n2 = t3.output, h2 = t3.avail_out, s2 = t3.next_in, i2 = t3.input, o2 = t3.avail_in, u2 = r2.hold, l2 = r2.bits, f2 = o2, d2 = h2, x = N;
        t:
          for (; ; )
            switch (r2.mode) {
              case P:
                if (r2.wrap === 0) {
                  r2.mode = 13;
                  break;
                }
                for (; l2 < 16; ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                if (2 & r2.wrap && u2 === 35615) {
                  E[r2.check = 0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0), l2 = u2 = 0, r2.mode = 2;
                  break;
                }
                if (r2.flags = 0, r2.head && (r2.head.done = false), !(1 & r2.wrap) || (((255 & u2) << 8) + (u2 >> 8)) % 31) {
                  t3.msg = "incorrect header check", r2.mode = 30;
                  break;
                }
                if ((15 & u2) != 8) {
                  t3.msg = "unknown compression method", r2.mode = 30;
                  break;
                }
                if (l2 -= 4, k = 8 + (15 & (u2 >>>= 4)), r2.wbits === 0)
                  r2.wbits = k;
                else if (k > r2.wbits) {
                  t3.msg = "invalid window size", r2.mode = 30;
                  break;
                }
                r2.dmax = 1 << k, t3.adler = r2.check = 1, r2.mode = 512 & u2 ? 10 : 12, l2 = u2 = 0;
                break;
              case 2:
                for (; l2 < 16; ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                if (r2.flags = u2, (255 & r2.flags) != 8) {
                  t3.msg = "unknown compression method", r2.mode = 30;
                  break;
                }
                if (57344 & r2.flags) {
                  t3.msg = "unknown header flags set", r2.mode = 30;
                  break;
                }
                r2.head && (r2.head.text = u2 >> 8 & 1), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 3;
              case 3:
                for (; l2 < 32; ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                r2.head && (r2.head.time = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, E[2] = u2 >>> 16 & 255, E[3] = u2 >>> 24 & 255, r2.check = B(r2.check, E, 4, 0)), l2 = u2 = 0, r2.mode = 4;
              case 4:
                for (; l2 < 16; ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                r2.head && (r2.head.xflags = 255 & u2, r2.head.os = u2 >> 8), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 5;
              case 5:
                if (1024 & r2.flags) {
                  for (; l2 < 16; ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 += i2[s2++] << l2, l2 += 8;
                  }
                  r2.length = u2, r2.head && (r2.head.extra_len = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0;
                } else
                  r2.head && (r2.head.extra = null);
                r2.mode = 6;
              case 6:
                if (1024 & r2.flags && (o2 < (c = r2.length) && (c = o2), c && (r2.head && (k = r2.head.extra_len - r2.length, r2.head.extra || (r2.head.extra = new Array(r2.head.extra_len)), I.arraySet(r2.head.extra, i2, s2, c, k)), 512 & r2.flags && (r2.check = B(r2.check, i2, c, s2)), o2 -= c, s2 += c, r2.length -= c), r2.length))
                  break t;
                r2.length = 0, r2.mode = 7;
              case 7:
                if (2048 & r2.flags) {
                  if (o2 === 0)
                    break t;
                  for (c = 0; k = i2[s2 + c++], r2.head && k && r2.length < 65536 && (r2.head.name += String.fromCharCode(k)), k && c < o2; )
                    ;
                  if (512 & r2.flags && (r2.check = B(r2.check, i2, c, s2)), o2 -= c, s2 += c, k)
                    break t;
                } else
                  r2.head && (r2.head.name = null);
                r2.length = 0, r2.mode = 8;
              case 8:
                if (4096 & r2.flags) {
                  if (o2 === 0)
                    break t;
                  for (c = 0; k = i2[s2 + c++], r2.head && k && r2.length < 65536 && (r2.head.comment += String.fromCharCode(k)), k && c < o2; )
                    ;
                  if (512 & r2.flags && (r2.check = B(r2.check, i2, c, s2)), o2 -= c, s2 += c, k)
                    break t;
                } else
                  r2.head && (r2.head.comment = null);
                r2.mode = 9;
              case 9:
                if (512 & r2.flags) {
                  for (; l2 < 16; ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 += i2[s2++] << l2, l2 += 8;
                  }
                  if (u2 !== (65535 & r2.check)) {
                    t3.msg = "header crc mismatch", r2.mode = 30;
                    break;
                  }
                  l2 = u2 = 0;
                }
                r2.head && (r2.head.hcrc = r2.flags >> 9 & 1, r2.head.done = true), t3.adler = r2.check = 0, r2.mode = 12;
                break;
              case 10:
                for (; l2 < 32; ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                t3.adler = r2.check = L(u2), l2 = u2 = 0, r2.mode = 11;
              case 11:
                if (r2.havedict === 0)
                  return t3.next_out = a2, t3.avail_out = h2, t3.next_in = s2, t3.avail_in = o2, r2.hold = u2, r2.bits = l2, 2;
                t3.adler = r2.check = 1, r2.mode = 12;
              case 12:
                if (e2 === 5 || e2 === 6)
                  break t;
              case 13:
                if (r2.last) {
                  u2 >>>= 7 & l2, l2 -= 7 & l2, r2.mode = 27;
                  break;
                }
                for (; l2 < 3; ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                switch (r2.last = 1 & u2, l2 -= 1, 3 & (u2 >>>= 1)) {
                  case 0:
                    r2.mode = 14;
                    break;
                  case 1:
                    if (j(r2), r2.mode = 20, e2 !== 6)
                      break;
                    u2 >>>= 2, l2 -= 2;
                    break t;
                  case 2:
                    r2.mode = 17;
                    break;
                  case 3:
                    t3.msg = "invalid block type", r2.mode = 30;
                }
                u2 >>>= 2, l2 -= 2;
                break;
              case 14:
                for (u2 >>>= 7 & l2, l2 -= 7 & l2; l2 < 32; ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                if ((65535 & u2) != (u2 >>> 16 ^ 65535)) {
                  t3.msg = "invalid stored block lengths", r2.mode = 30;
                  break;
                }
                if (r2.length = 65535 & u2, l2 = u2 = 0, r2.mode = 15, e2 === 6)
                  break t;
              case 15:
                r2.mode = 16;
              case 16:
                if (c = r2.length) {
                  if (o2 < c && (c = o2), h2 < c && (c = h2), c === 0)
                    break t;
                  I.arraySet(n2, i2, s2, c, a2), o2 -= c, s2 += c, h2 -= c, a2 += c, r2.length -= c;
                  break;
                }
                r2.mode = 12;
                break;
              case 17:
                for (; l2 < 14; ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                if (r2.nlen = 257 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ndist = 1 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ncode = 4 + (15 & u2), u2 >>>= 4, l2 -= 4, 286 < r2.nlen || 30 < r2.ndist) {
                  t3.msg = "too many length or distance symbols", r2.mode = 30;
                  break;
                }
                r2.have = 0, r2.mode = 18;
              case 18:
                for (; r2.have < r2.ncode; ) {
                  for (; l2 < 3; ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 += i2[s2++] << l2, l2 += 8;
                  }
                  r2.lens[A[r2.have++]] = 7 & u2, u2 >>>= 3, l2 -= 3;
                }
                for (; r2.have < 19; )
                  r2.lens[A[r2.have++]] = 0;
                if (r2.lencode = r2.lendyn, r2.lenbits = 7, S = { bits: r2.lenbits }, x = T(0, r2.lens, 0, 19, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                  t3.msg = "invalid code lengths set", r2.mode = 30;
                  break;
                }
                r2.have = 0, r2.mode = 19;
              case 19:
                for (; r2.have < r2.nlen + r2.ndist; ) {
                  for (; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_2 = C >>> 24) <= l2); ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 += i2[s2++] << l2, l2 += 8;
                  }
                  if (b < 16)
                    u2 >>>= _2, l2 -= _2, r2.lens[r2.have++] = b;
                  else {
                    if (b === 16) {
                      for (z = _2 + 2; l2 < z; ) {
                        if (o2 === 0)
                          break t;
                        o2--, u2 += i2[s2++] << l2, l2 += 8;
                      }
                      if (u2 >>>= _2, l2 -= _2, r2.have === 0) {
                        t3.msg = "invalid bit length repeat", r2.mode = 30;
                        break;
                      }
                      k = r2.lens[r2.have - 1], c = 3 + (3 & u2), u2 >>>= 2, l2 -= 2;
                    } else if (b === 17) {
                      for (z = _2 + 3; l2 < z; ) {
                        if (o2 === 0)
                          break t;
                        o2--, u2 += i2[s2++] << l2, l2 += 8;
                      }
                      l2 -= _2, k = 0, c = 3 + (7 & (u2 >>>= _2)), u2 >>>= 3, l2 -= 3;
                    } else {
                      for (z = _2 + 7; l2 < z; ) {
                        if (o2 === 0)
                          break t;
                        o2--, u2 += i2[s2++] << l2, l2 += 8;
                      }
                      l2 -= _2, k = 0, c = 11 + (127 & (u2 >>>= _2)), u2 >>>= 7, l2 -= 7;
                    }
                    if (r2.have + c > r2.nlen + r2.ndist) {
                      t3.msg = "invalid bit length repeat", r2.mode = 30;
                      break;
                    }
                    for (; c--; )
                      r2.lens[r2.have++] = k;
                  }
                }
                if (r2.mode === 30)
                  break;
                if (r2.lens[256] === 0) {
                  t3.msg = "invalid code -- missing end-of-block", r2.mode = 30;
                  break;
                }
                if (r2.lenbits = 9, S = { bits: r2.lenbits }, x = T(D, r2.lens, 0, r2.nlen, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                  t3.msg = "invalid literal/lengths set", r2.mode = 30;
                  break;
                }
                if (r2.distbits = 6, r2.distcode = r2.distdyn, S = { bits: r2.distbits }, x = T(F, r2.lens, r2.nlen, r2.ndist, r2.distcode, 0, r2.work, S), r2.distbits = S.bits, x) {
                  t3.msg = "invalid distances set", r2.mode = 30;
                  break;
                }
                if (r2.mode = 20, e2 === 6)
                  break t;
              case 20:
                r2.mode = 21;
              case 21:
                if (6 <= o2 && 258 <= h2) {
                  t3.next_out = a2, t3.avail_out = h2, t3.next_in = s2, t3.avail_in = o2, r2.hold = u2, r2.bits = l2, R(t3, d2), a2 = t3.next_out, n2 = t3.output, h2 = t3.avail_out, s2 = t3.next_in, i2 = t3.input, o2 = t3.avail_in, u2 = r2.hold, l2 = r2.bits, r2.mode === 12 && (r2.back = -1);
                  break;
                }
                for (r2.back = 0; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_2 = C >>> 24) <= l2); ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                if (g && (240 & g) == 0) {
                  for (v = _2, y = g, w = b; g = (C = r2.lencode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_2 = C >>> 24) <= l2); ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 += i2[s2++] << l2, l2 += 8;
                  }
                  u2 >>>= v, l2 -= v, r2.back += v;
                }
                if (u2 >>>= _2, l2 -= _2, r2.back += _2, r2.length = b, g === 0) {
                  r2.mode = 26;
                  break;
                }
                if (32 & g) {
                  r2.back = -1, r2.mode = 12;
                  break;
                }
                if (64 & g) {
                  t3.msg = "invalid literal/length code", r2.mode = 30;
                  break;
                }
                r2.extra = 15 & g, r2.mode = 22;
              case 22:
                if (r2.extra) {
                  for (z = r2.extra; l2 < z; ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 += i2[s2++] << l2, l2 += 8;
                  }
                  r2.length += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
                }
                r2.was = r2.length, r2.mode = 23;
              case 23:
                for (; g = (C = r2.distcode[u2 & (1 << r2.distbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_2 = C >>> 24) <= l2); ) {
                  if (o2 === 0)
                    break t;
                  o2--, u2 += i2[s2++] << l2, l2 += 8;
                }
                if ((240 & g) == 0) {
                  for (v = _2, y = g, w = b; g = (C = r2.distcode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_2 = C >>> 24) <= l2); ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 += i2[s2++] << l2, l2 += 8;
                  }
                  u2 >>>= v, l2 -= v, r2.back += v;
                }
                if (u2 >>>= _2, l2 -= _2, r2.back += _2, 64 & g) {
                  t3.msg = "invalid distance code", r2.mode = 30;
                  break;
                }
                r2.offset = b, r2.extra = 15 & g, r2.mode = 24;
              case 24:
                if (r2.extra) {
                  for (z = r2.extra; l2 < z; ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 += i2[s2++] << l2, l2 += 8;
                  }
                  r2.offset += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
                }
                if (r2.offset > r2.dmax) {
                  t3.msg = "invalid distance too far back", r2.mode = 30;
                  break;
                }
                r2.mode = 25;
              case 25:
                if (h2 === 0)
                  break t;
                if (c = d2 - h2, r2.offset > c) {
                  if ((c = r2.offset - c) > r2.whave && r2.sane) {
                    t3.msg = "invalid distance too far back", r2.mode = 30;
                    break;
                  }
                  p = c > r2.wnext ? (c -= r2.wnext, r2.wsize - c) : r2.wnext - c, c > r2.length && (c = r2.length), m = r2.window;
                } else
                  m = n2, p = a2 - r2.offset, c = r2.length;
                for (h2 < c && (c = h2), h2 -= c, r2.length -= c; n2[a2++] = m[p++], --c; )
                  ;
                r2.length === 0 && (r2.mode = 21);
                break;
              case 26:
                if (h2 === 0)
                  break t;
                n2[a2++] = r2.length, h2--, r2.mode = 21;
                break;
              case 27:
                if (r2.wrap) {
                  for (; l2 < 32; ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 |= i2[s2++] << l2, l2 += 8;
                  }
                  if (d2 -= h2, t3.total_out += d2, r2.total += d2, d2 && (t3.adler = r2.check = r2.flags ? B(r2.check, n2, d2, a2 - d2) : O(r2.check, n2, d2, a2 - d2)), d2 = h2, (r2.flags ? u2 : L(u2)) !== r2.check) {
                    t3.msg = "incorrect data check", r2.mode = 30;
                    break;
                  }
                  l2 = u2 = 0;
                }
                r2.mode = 28;
              case 28:
                if (r2.wrap && r2.flags) {
                  for (; l2 < 32; ) {
                    if (o2 === 0)
                      break t;
                    o2--, u2 += i2[s2++] << l2, l2 += 8;
                  }
                  if (u2 !== (4294967295 & r2.total)) {
                    t3.msg = "incorrect length check", r2.mode = 30;
                    break;
                  }
                  l2 = u2 = 0;
                }
                r2.mode = 29;
              case 29:
                x = 1;
                break t;
              case 30:
                x = -3;
                break t;
              case 31:
                return -4;
              case 32:
              default:
                return U;
            }
        return t3.next_out = a2, t3.avail_out = h2, t3.next_in = s2, t3.avail_in = o2, r2.hold = u2, r2.bits = l2, (r2.wsize || d2 !== t3.avail_out && r2.mode < 30 && (r2.mode < 27 || e2 !== 4)) && Z(t3, t3.output, t3.next_out, d2 - t3.avail_out) ? (r2.mode = 31, -4) : (f2 -= t3.avail_in, d2 -= t3.avail_out, t3.total_in += f2, t3.total_out += d2, r2.total += d2, r2.wrap && d2 && (t3.adler = r2.check = r2.flags ? B(r2.check, n2, d2, t3.next_out - d2) : O(r2.check, n2, d2, t3.next_out - d2)), t3.data_type = r2.bits + (r2.last ? 64 : 0) + (r2.mode === 12 ? 128 : 0) + (r2.mode === 20 || r2.mode === 15 ? 256 : 0), (f2 == 0 && d2 === 0 || e2 === 4) && x === N && (x = -5), x);
      }, r.inflateEnd = function(t3) {
        if (!t3 || !t3.state)
          return U;
        var e2 = t3.state;
        return e2.window && (e2.window = null), t3.state = null, N;
      }, r.inflateGetHeader = function(t3, e2) {
        var r2;
        return t3 && t3.state ? (2 & (r2 = t3.state).wrap) == 0 ? U : ((r2.head = e2).done = false, N) : U;
      }, r.inflateSetDictionary = function(t3, e2) {
        var r2, i2 = e2.length;
        return t3 && t3.state ? (r2 = t3.state).wrap !== 0 && r2.mode !== 11 ? U : r2.mode === 11 && O(1, e2, i2, 0) !== r2.check ? -3 : Z(t3, e2, i2, i2) ? (r2.mode = 31, -4) : (r2.havedict = 1, N) : U;
      }, r.inflateInfo = "pako inflate (from Nodeca project)";
    }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function(t2, e, r) {
      var D = t2("../utils/common"), F = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0], N = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78], U = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0], P = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
      e.exports = function(t3, e2, r2, i, n, s, a, o) {
        var h, u, l, f, d, c, p, m, _2, g = o.bits, b = 0, v = 0, y = 0, w = 0, k = 0, x = 0, S = 0, z = 0, C = 0, E = 0, A = null, I = 0, O = new D.Buf16(16), B = new D.Buf16(16), R = null, T = 0;
        for (b = 0; b <= 15; b++)
          O[b] = 0;
        for (v = 0; v < i; v++)
          O[e2[r2 + v]]++;
        for (k = g, w = 15; 1 <= w && O[w] === 0; w--)
          ;
        if (w < k && (k = w), w === 0)
          return n[s++] = 20971520, n[s++] = 20971520, o.bits = 1, 0;
        for (y = 1; y < w && O[y] === 0; y++)
          ;
        for (k < y && (k = y), b = z = 1; b <= 15; b++)
          if (z <<= 1, (z -= O[b]) < 0)
            return -1;
        if (0 < z && (t3 === 0 || w !== 1))
          return -1;
        for (B[1] = 0, b = 1; b < 15; b++)
          B[b + 1] = B[b] + O[b];
        for (v = 0; v < i; v++)
          e2[r2 + v] !== 0 && (a[B[e2[r2 + v]]++] = v);
        if (c = t3 === 0 ? (A = R = a, 19) : t3 === 1 ? (A = F, I -= 257, R = N, T -= 257, 256) : (A = U, R = P, -1), b = y, d = s, S = v = E = 0, l = -1, f = (C = 1 << (x = k)) - 1, t3 === 1 && 852 < C || t3 === 2 && 592 < C)
          return 1;
        for (; ; ) {
          for (p = b - S, _2 = a[v] < c ? (m = 0, a[v]) : a[v] > c ? (m = R[T + a[v]], A[I + a[v]]) : (m = 96, 0), h = 1 << b - S, y = u = 1 << x; n[d + (E >> S) + (u -= h)] = p << 24 | m << 16 | _2 | 0, u !== 0; )
            ;
          for (h = 1 << b - 1; E & h; )
            h >>= 1;
          if (h !== 0 ? (E &= h - 1, E += h) : E = 0, v++, --O[b] == 0) {
            if (b === w)
              break;
            b = e2[r2 + a[v]];
          }
          if (k < b && (E & f) !== l) {
            for (S === 0 && (S = k), d += y, z = 1 << (x = b - S); x + S < w && !((z -= O[x + S]) <= 0); )
              x++, z <<= 1;
            if (C += 1 << x, t3 === 1 && 852 < C || t3 === 2 && 592 < C)
              return 1;
            n[l = E & f] = k << 24 | x << 16 | d - s | 0;
          }
        }
        return E !== 0 && (n[d + E] = b - S << 24 | 64 << 16 | 0), o.bits = k, 0;
      };
    }, { "../utils/common": 41 }], 51: [function(t2, e, r) {
      e.exports = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" };
    }, {}], 52: [function(t2, e, r) {
      var n = t2("../utils/common"), o = 0, h = 1;
      function i(t3) {
        for (var e2 = t3.length; 0 <= --e2; )
          t3[e2] = 0;
      }
      var s = 0, a = 29, u = 256, l = u + 1 + a, f = 30, d = 19, _2 = 2 * l + 1, g = 15, c = 16, p = 7, m = 256, b = 16, v = 17, y = 18, w = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], k = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], x = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7], S = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], z = new Array(2 * (l + 2));
      i(z);
      var C = new Array(2 * f);
      i(C);
      var E = new Array(512);
      i(E);
      var A = new Array(256);
      i(A);
      var I = new Array(a);
      i(I);
      var O, B, R, T = new Array(f);
      function D(t3, e2, r2, i2, n2) {
        this.static_tree = t3, this.extra_bits = e2, this.extra_base = r2, this.elems = i2, this.max_length = n2, this.has_stree = t3 && t3.length;
      }
      function F(t3, e2) {
        this.dyn_tree = t3, this.max_code = 0, this.stat_desc = e2;
      }
      function N(t3) {
        return t3 < 256 ? E[t3] : E[256 + (t3 >>> 7)];
      }
      function U(t3, e2) {
        t3.pending_buf[t3.pending++] = 255 & e2, t3.pending_buf[t3.pending++] = e2 >>> 8 & 255;
      }
      function P(t3, e2, r2) {
        t3.bi_valid > c - r2 ? (t3.bi_buf |= e2 << t3.bi_valid & 65535, U(t3, t3.bi_buf), t3.bi_buf = e2 >> c - t3.bi_valid, t3.bi_valid += r2 - c) : (t3.bi_buf |= e2 << t3.bi_valid & 65535, t3.bi_valid += r2);
      }
      function L(t3, e2, r2) {
        P(t3, r2[2 * e2], r2[2 * e2 + 1]);
      }
      function j(t3, e2) {
        for (var r2 = 0; r2 |= 1 & t3, t3 >>>= 1, r2 <<= 1, 0 < --e2; )
          ;
        return r2 >>> 1;
      }
      function Z(t3, e2, r2) {
        var i2, n2, s2 = new Array(g + 1), a2 = 0;
        for (i2 = 1; i2 <= g; i2++)
          s2[i2] = a2 = a2 + r2[i2 - 1] << 1;
        for (n2 = 0; n2 <= e2; n2++) {
          var o2 = t3[2 * n2 + 1];
          o2 !== 0 && (t3[2 * n2] = j(s2[o2]++, o2));
        }
      }
      function W(t3) {
        var e2;
        for (e2 = 0; e2 < l; e2++)
          t3.dyn_ltree[2 * e2] = 0;
        for (e2 = 0; e2 < f; e2++)
          t3.dyn_dtree[2 * e2] = 0;
        for (e2 = 0; e2 < d; e2++)
          t3.bl_tree[2 * e2] = 0;
        t3.dyn_ltree[2 * m] = 1, t3.opt_len = t3.static_len = 0, t3.last_lit = t3.matches = 0;
      }
      function M(t3) {
        8 < t3.bi_valid ? U(t3, t3.bi_buf) : 0 < t3.bi_valid && (t3.pending_buf[t3.pending++] = t3.bi_buf), t3.bi_buf = 0, t3.bi_valid = 0;
      }
      function H(t3, e2, r2, i2) {
        var n2 = 2 * e2, s2 = 2 * r2;
        return t3[n2] < t3[s2] || t3[n2] === t3[s2] && i2[e2] <= i2[r2];
      }
      function G(t3, e2, r2) {
        for (var i2 = t3.heap[r2], n2 = r2 << 1; n2 <= t3.heap_len && (n2 < t3.heap_len && H(e2, t3.heap[n2 + 1], t3.heap[n2], t3.depth) && n2++, !H(e2, i2, t3.heap[n2], t3.depth)); )
          t3.heap[r2] = t3.heap[n2], r2 = n2, n2 <<= 1;
        t3.heap[r2] = i2;
      }
      function K(t3, e2, r2) {
        var i2, n2, s2, a2, o2 = 0;
        if (t3.last_lit !== 0)
          for (; i2 = t3.pending_buf[t3.d_buf + 2 * o2] << 8 | t3.pending_buf[t3.d_buf + 2 * o2 + 1], n2 = t3.pending_buf[t3.l_buf + o2], o2++, i2 === 0 ? L(t3, n2, e2) : (L(t3, (s2 = A[n2]) + u + 1, e2), (a2 = w[s2]) !== 0 && P(t3, n2 -= I[s2], a2), L(t3, s2 = N(--i2), r2), (a2 = k[s2]) !== 0 && P(t3, i2 -= T[s2], a2)), o2 < t3.last_lit; )
            ;
        L(t3, m, e2);
      }
      function Y(t3, e2) {
        var r2, i2, n2, s2 = e2.dyn_tree, a2 = e2.stat_desc.static_tree, o2 = e2.stat_desc.has_stree, h2 = e2.stat_desc.elems, u2 = -1;
        for (t3.heap_len = 0, t3.heap_max = _2, r2 = 0; r2 < h2; r2++)
          s2[2 * r2] !== 0 ? (t3.heap[++t3.heap_len] = u2 = r2, t3.depth[r2] = 0) : s2[2 * r2 + 1] = 0;
        for (; t3.heap_len < 2; )
          s2[2 * (n2 = t3.heap[++t3.heap_len] = u2 < 2 ? ++u2 : 0)] = 1, t3.depth[n2] = 0, t3.opt_len--, o2 && (t3.static_len -= a2[2 * n2 + 1]);
        for (e2.max_code = u2, r2 = t3.heap_len >> 1; 1 <= r2; r2--)
          G(t3, s2, r2);
        for (n2 = h2; r2 = t3.heap[1], t3.heap[1] = t3.heap[t3.heap_len--], G(t3, s2, 1), i2 = t3.heap[1], t3.heap[--t3.heap_max] = r2, t3.heap[--t3.heap_max] = i2, s2[2 * n2] = s2[2 * r2] + s2[2 * i2], t3.depth[n2] = (t3.depth[r2] >= t3.depth[i2] ? t3.depth[r2] : t3.depth[i2]) + 1, s2[2 * r2 + 1] = s2[2 * i2 + 1] = n2, t3.heap[1] = n2++, G(t3, s2, 1), 2 <= t3.heap_len; )
          ;
        t3.heap[--t3.heap_max] = t3.heap[1], function(t4, e3) {
          var r3, i3, n3, s3, a3, o3, h3 = e3.dyn_tree, u3 = e3.max_code, l2 = e3.stat_desc.static_tree, f2 = e3.stat_desc.has_stree, d2 = e3.stat_desc.extra_bits, c2 = e3.stat_desc.extra_base, p2 = e3.stat_desc.max_length, m2 = 0;
          for (s3 = 0; s3 <= g; s3++)
            t4.bl_count[s3] = 0;
          for (h3[2 * t4.heap[t4.heap_max] + 1] = 0, r3 = t4.heap_max + 1; r3 < _2; r3++)
            p2 < (s3 = h3[2 * h3[2 * (i3 = t4.heap[r3]) + 1] + 1] + 1) && (s3 = p2, m2++), h3[2 * i3 + 1] = s3, u3 < i3 || (t4.bl_count[s3]++, a3 = 0, c2 <= i3 && (a3 = d2[i3 - c2]), o3 = h3[2 * i3], t4.opt_len += o3 * (s3 + a3), f2 && (t4.static_len += o3 * (l2[2 * i3 + 1] + a3)));
          if (m2 !== 0) {
            do {
              for (s3 = p2 - 1; t4.bl_count[s3] === 0; )
                s3--;
              t4.bl_count[s3]--, t4.bl_count[s3 + 1] += 2, t4.bl_count[p2]--, m2 -= 2;
            } while (0 < m2);
            for (s3 = p2; s3 !== 0; s3--)
              for (i3 = t4.bl_count[s3]; i3 !== 0; )
                u3 < (n3 = t4.heap[--r3]) || (h3[2 * n3 + 1] !== s3 && (t4.opt_len += (s3 - h3[2 * n3 + 1]) * h3[2 * n3], h3[2 * n3 + 1] = s3), i3--);
          }
        }(t3, e2), Z(s2, u2, t3.bl_count);
      }
      function X(t3, e2, r2) {
        var i2, n2, s2 = -1, a2 = e2[1], o2 = 0, h2 = 7, u2 = 4;
        for (a2 === 0 && (h2 = 138, u2 = 3), e2[2 * (r2 + 1) + 1] = 65535, i2 = 0; i2 <= r2; i2++)
          n2 = a2, a2 = e2[2 * (i2 + 1) + 1], ++o2 < h2 && n2 === a2 || (o2 < u2 ? t3.bl_tree[2 * n2] += o2 : n2 !== 0 ? (n2 !== s2 && t3.bl_tree[2 * n2]++, t3.bl_tree[2 * b]++) : o2 <= 10 ? t3.bl_tree[2 * v]++ : t3.bl_tree[2 * y]++, s2 = n2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : n2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4));
      }
      function V(t3, e2, r2) {
        var i2, n2, s2 = -1, a2 = e2[1], o2 = 0, h2 = 7, u2 = 4;
        for (a2 === 0 && (h2 = 138, u2 = 3), i2 = 0; i2 <= r2; i2++)
          if (n2 = a2, a2 = e2[2 * (i2 + 1) + 1], !(++o2 < h2 && n2 === a2)) {
            if (o2 < u2)
              for (; L(t3, n2, t3.bl_tree), --o2 != 0; )
                ;
            else
              n2 !== 0 ? (n2 !== s2 && (L(t3, n2, t3.bl_tree), o2--), L(t3, b, t3.bl_tree), P(t3, o2 - 3, 2)) : o2 <= 10 ? (L(t3, v, t3.bl_tree), P(t3, o2 - 3, 3)) : (L(t3, y, t3.bl_tree), P(t3, o2 - 11, 7));
            s2 = n2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : n2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4);
          }
      }
      i(T);
      var q = false;
      function J(t3, e2, r2, i2) {
        P(t3, (s << 1) + (i2 ? 1 : 0), 3), function(t4, e3, r3, i3) {
          M(t4), i3 && (U(t4, r3), U(t4, ~r3)), n.arraySet(t4.pending_buf, t4.window, e3, r3, t4.pending), t4.pending += r3;
        }(t3, e2, r2, true);
      }
      r._tr_init = function(t3) {
        q || (function() {
          var t4, e2, r2, i2, n2, s2 = new Array(g + 1);
          for (i2 = r2 = 0; i2 < a - 1; i2++)
            for (I[i2] = r2, t4 = 0; t4 < 1 << w[i2]; t4++)
              A[r2++] = i2;
          for (A[r2 - 1] = i2, i2 = n2 = 0; i2 < 16; i2++)
            for (T[i2] = n2, t4 = 0; t4 < 1 << k[i2]; t4++)
              E[n2++] = i2;
          for (n2 >>= 7; i2 < f; i2++)
            for (T[i2] = n2 << 7, t4 = 0; t4 < 1 << k[i2] - 7; t4++)
              E[256 + n2++] = i2;
          for (e2 = 0; e2 <= g; e2++)
            s2[e2] = 0;
          for (t4 = 0; t4 <= 143; )
            z[2 * t4 + 1] = 8, t4++, s2[8]++;
          for (; t4 <= 255; )
            z[2 * t4 + 1] = 9, t4++, s2[9]++;
          for (; t4 <= 279; )
            z[2 * t4 + 1] = 7, t4++, s2[7]++;
          for (; t4 <= 287; )
            z[2 * t4 + 1] = 8, t4++, s2[8]++;
          for (Z(z, l + 1, s2), t4 = 0; t4 < f; t4++)
            C[2 * t4 + 1] = 5, C[2 * t4] = j(t4, 5);
          O = new D(z, w, u + 1, l, g), B = new D(C, k, 0, f, g), R = new D(new Array(0), x, 0, d, p);
        }(), q = true), t3.l_desc = new F(t3.dyn_ltree, O), t3.d_desc = new F(t3.dyn_dtree, B), t3.bl_desc = new F(t3.bl_tree, R), t3.bi_buf = 0, t3.bi_valid = 0, W(t3);
      }, r._tr_stored_block = J, r._tr_flush_block = function(t3, e2, r2, i2) {
        var n2, s2, a2 = 0;
        0 < t3.level ? (t3.strm.data_type === 2 && (t3.strm.data_type = function(t4) {
          var e3, r3 = 4093624447;
          for (e3 = 0; e3 <= 31; e3++, r3 >>>= 1)
            if (1 & r3 && t4.dyn_ltree[2 * e3] !== 0)
              return o;
          if (t4.dyn_ltree[18] !== 0 || t4.dyn_ltree[20] !== 0 || t4.dyn_ltree[26] !== 0)
            return h;
          for (e3 = 32; e3 < u; e3++)
            if (t4.dyn_ltree[2 * e3] !== 0)
              return h;
          return o;
        }(t3)), Y(t3, t3.l_desc), Y(t3, t3.d_desc), a2 = function(t4) {
          var e3;
          for (X(t4, t4.dyn_ltree, t4.l_desc.max_code), X(t4, t4.dyn_dtree, t4.d_desc.max_code), Y(t4, t4.bl_desc), e3 = d - 1; 3 <= e3 && t4.bl_tree[2 * S[e3] + 1] === 0; e3--)
            ;
          return t4.opt_len += 3 * (e3 + 1) + 5 + 5 + 4, e3;
        }(t3), n2 = t3.opt_len + 3 + 7 >>> 3, (s2 = t3.static_len + 3 + 7 >>> 3) <= n2 && (n2 = s2)) : n2 = s2 = r2 + 5, r2 + 4 <= n2 && e2 !== -1 ? J(t3, e2, r2, i2) : t3.strategy === 4 || s2 === n2 ? (P(t3, 2 + (i2 ? 1 : 0), 3), K(t3, z, C)) : (P(t3, 4 + (i2 ? 1 : 0), 3), function(t4, e3, r3, i3) {
          var n3;
          for (P(t4, e3 - 257, 5), P(t4, r3 - 1, 5), P(t4, i3 - 4, 4), n3 = 0; n3 < i3; n3++)
            P(t4, t4.bl_tree[2 * S[n3] + 1], 3);
          V(t4, t4.dyn_ltree, e3 - 1), V(t4, t4.dyn_dtree, r3 - 1);
        }(t3, t3.l_desc.max_code + 1, t3.d_desc.max_code + 1, a2 + 1), K(t3, t3.dyn_ltree, t3.dyn_dtree)), W(t3), i2 && M(t3);
      }, r._tr_tally = function(t3, e2, r2) {
        return t3.pending_buf[t3.d_buf + 2 * t3.last_lit] = e2 >>> 8 & 255, t3.pending_buf[t3.d_buf + 2 * t3.last_lit + 1] = 255 & e2, t3.pending_buf[t3.l_buf + t3.last_lit] = 255 & r2, t3.last_lit++, e2 === 0 ? t3.dyn_ltree[2 * r2]++ : (t3.matches++, e2--, t3.dyn_ltree[2 * (A[r2] + u + 1)]++, t3.dyn_dtree[2 * N(e2)]++), t3.last_lit === t3.lit_bufsize - 1;
      }, r._tr_align = function(t3) {
        P(t3, 2, 3), L(t3, m, z), function(t4) {
          t4.bi_valid === 16 ? (U(t4, t4.bi_buf), t4.bi_buf = 0, t4.bi_valid = 0) : 8 <= t4.bi_valid && (t4.pending_buf[t4.pending++] = 255 & t4.bi_buf, t4.bi_buf >>= 8, t4.bi_valid -= 8);
        }(t3);
      };
    }, { "../utils/common": 41 }], 53: [function(t2, e, r) {
      e.exports = function() {
        this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
      };
    }, {}], 54: [function(t2, e, r) {
      e.exports = typeof setImmediate == "function" ? setImmediate : function() {
        var t3 = [].slice.apply(arguments);
        t3.splice(1, 0, 0), setTimeout.apply(null, t3);
      };
    }, {}] }, {}, [10])(10);
  });
})(jszip_min);
var path$3 = require$$1__default["default"];
var fs$3 = require$$1__default$1["default"];
var _0777 = parseInt("0777", 8);
var mkdirp$1 = mkdirP.mkdirp = mkdirP.mkdirP = mkdirP;
function mkdirP(p, opts2, f, made) {
  if (typeof opts2 === "function") {
    f = opts2;
    opts2 = {};
  } else if (!opts2 || typeof opts2 !== "object") {
    opts2 = { mode: opts2 };
  }
  var mode = opts2.mode;
  var xfs = opts2.fs || fs$3;
  if (mode === void 0) {
    mode = _0777;
  }
  if (!made)
    made = null;
  var cb = f || function() {
  };
  p = path$3.resolve(p);
  xfs.mkdir(p, mode, function(er) {
    if (!er) {
      made = made || p;
      return cb(null, made);
    }
    switch (er.code) {
      case "ENOENT":
        if (path$3.dirname(p) === p)
          return cb(er);
        mkdirP(path$3.dirname(p), opts2, function(er2, made2) {
          if (er2)
            cb(er2, made2);
          else
            mkdirP(p, opts2, cb, made2);
        });
        break;
      default:
        xfs.stat(p, function(er2, stat) {
          if (er2 || !stat.isDirectory())
            cb(er, made);
          else
            cb(null, made);
        });
        break;
    }
  });
}
mkdirP.sync = function sync(p, opts2, made) {
  if (!opts2 || typeof opts2 !== "object") {
    opts2 = { mode: opts2 };
  }
  var mode = opts2.mode;
  var xfs = opts2.fs || fs$3;
  if (mode === void 0) {
    mode = _0777;
  }
  if (!made)
    made = null;
  p = path$3.resolve(p);
  try {
    xfs.mkdirSync(p, mode);
    made = made || p;
  } catch (err0) {
    switch (err0.code) {
      case "ENOENT":
        made = sync(path$3.dirname(p), opts2, made);
        sync(p, opts2, made);
        break;
      default:
        var stat;
        try {
          stat = xfs.statSync(p);
        } catch (err1) {
          throw err0;
        }
        if (!stat.isDirectory())
          throw err0;
        break;
    }
  }
  return made;
};
var yaku = { exports: {} };
(function() {
  var $undefined, $null = null, root = typeof window === "object" ? window : commonjsGlobal, isLongStackTrace = false, process2 = root.process, Arr = Array, Err = Error, $rejected = 0, $resolved = 1, $pending = 2, $Symbol = "Symbol", $iterator = "iterator", $species = "species", $speciesKey = $Symbol + "(" + $species + ")", $return = "return", $unhandled = "_uh", $promiseTrace = "_pt", $settlerTrace = "_st", $invalidThis = "Invalid this", $invalidArgument = "Invalid argument", $fromPrevious = "\nFrom previous ", $promiseCircularChain = "Chaining cycle detected for promise", $unhandledRejectionMsg = "Uncaught (in promise)", $rejectionHandled = "rejectionHandled", $unhandledRejection = "unhandledRejection", $tryCatchFn, $tryCatchThis, $tryErr = { e: $null }, $noop = function() {
  }, $cleanStackReg = /^.+\/node_modules\/yaku\/.+\n?/mg;
  var Yaku = yaku.exports = function Promise2(executor) {
    var self2 = this, err;
    if (!isObject(self2) || self2._s !== $undefined)
      throw genTypeError($invalidThis);
    self2._s = $pending;
    if (isLongStackTrace)
      self2[$promiseTrace] = genTraceInfo();
    if (executor !== $noop) {
      if (!isFunction(executor))
        throw genTypeError($invalidArgument);
      err = genTryCatcher(executor)(genSettler(self2, $resolved), genSettler(self2, $rejected));
      if (err === $tryErr)
        settlePromise(self2, $rejected, err.e);
    }
  };
  Yaku["default"] = Yaku;
  extendPrototype(Yaku, {
    then: function then(onFulfilled, onRejected) {
      if (this._s === void 0)
        throw genTypeError();
      return addHandler(this, newCapablePromise(Yaku.speciesConstructor(this, Yaku)), onFulfilled, onRejected);
    },
    "catch": function(onRejected) {
      return this.then($undefined, onRejected);
    },
    _pCount: 0,
    _pre: $null,
    _Yaku: 1
  });
  Yaku.resolve = function resolve(val) {
    return isYaku(val) ? val : settleWithX(newCapablePromise(this), val);
  };
  Yaku.reject = function reject(reason) {
    return settlePromise(newCapablePromise(this), $rejected, reason);
  };
  Yaku.race = function race(iterable) {
    var self2 = this, p = newCapablePromise(self2), resolve = function(val) {
      settlePromise(p, $resolved, val);
    }, reject = function(val) {
      settlePromise(p, $rejected, val);
    }, ret = genTryCatcher(each)(iterable, function(v) {
      self2.resolve(v).then(resolve, reject);
    });
    if (ret === $tryErr)
      return self2.reject(ret.e);
    return p;
  };
  Yaku.all = function all(iterable) {
    var self2 = this, p1 = newCapablePromise(self2), res = [], ret;
    function reject(reason) {
      settlePromise(p1, $rejected, reason);
    }
    ret = genTryCatcher(each)(iterable, function(item, i) {
      self2.resolve(item).then(function(value) {
        res[i] = value;
        if (!--ret)
          settlePromise(p1, $resolved, res);
      }, reject);
    });
    if (ret === $tryErr)
      return self2.reject(ret.e);
    if (!ret)
      settlePromise(p1, $resolved, []);
    return p1;
  };
  Yaku.Symbol = root[$Symbol] || {};
  genTryCatcher(function() {
    Object.defineProperty(Yaku, getSpecies(), {
      get: function() {
        return this;
      }
    });
  })();
  Yaku.speciesConstructor = function(O, D) {
    var C = O.constructor;
    return C ? C[getSpecies()] || D : D;
  };
  Yaku.unhandledRejection = function(reason, p) {
    try {
      root.console.error($unhandledRejectionMsg, isLongStackTrace ? p.longStack : genStackInfo(reason, p));
    } catch (e) {
    }
  };
  Yaku.rejectionHandled = $noop;
  Yaku.enableLongStackTrace = function() {
    isLongStackTrace = true;
  };
  Yaku.nextTick = process2 ? process2.nextTick : function(fn) {
    setTimeout(fn);
  };
  Yaku._Yaku = 1;
  function getSpecies() {
    return Yaku[$Symbol][$species] || $speciesKey;
  }
  function extendPrototype(src, target) {
    for (var k in target) {
      src.prototype[k] = target[k];
    }
    return src;
  }
  function isObject(obj) {
    return obj && typeof obj === "object";
  }
  function isFunction(obj) {
    return typeof obj === "function";
  }
  function isInstanceOf(a, b) {
    return a instanceof b;
  }
  function isError(obj) {
    return isInstanceOf(obj, Err);
  }
  function ensureType(obj, fn, msg) {
    if (!fn(obj))
      throw genTypeError(msg);
  }
  function tryCatcher() {
    try {
      return $tryCatchFn.apply($tryCatchThis, arguments);
    } catch (e) {
      $tryErr.e = e;
      return $tryErr;
    }
  }
  function genTryCatcher(fn, self2) {
    $tryCatchFn = fn;
    $tryCatchThis = self2;
    return tryCatcher;
  }
  function genScheduler(initQueueSize, fn) {
    var fnQueue = Arr(initQueueSize), fnQueueLen = 0;
    function flush() {
      var i = 0;
      while (i < fnQueueLen) {
        fn(fnQueue[i], fnQueue[i + 1]);
        fnQueue[i++] = $undefined;
        fnQueue[i++] = $undefined;
      }
      fnQueueLen = 0;
      if (fnQueue.length > initQueueSize)
        fnQueue.length = initQueueSize;
    }
    return function(v, arg) {
      fnQueue[fnQueueLen++] = v;
      fnQueue[fnQueueLen++] = arg;
      if (fnQueueLen === 2)
        Yaku.nextTick(flush);
    };
  }
  function each(iterable, fn) {
    var len, i = 0, iter, item, ret;
    if (!iterable)
      throw genTypeError($invalidArgument);
    var gen = iterable[Yaku[$Symbol][$iterator]];
    if (isFunction(gen))
      iter = gen.call(iterable);
    else if (isFunction(iterable.next)) {
      iter = iterable;
    } else if (isInstanceOf(iterable, Arr)) {
      len = iterable.length;
      while (i < len) {
        fn(iterable[i], i++);
      }
      return i;
    } else
      throw genTypeError($invalidArgument);
    while (!(item = iter.next()).done) {
      ret = genTryCatcher(fn)(item.value, i++);
      if (ret === $tryErr) {
        isFunction(iter[$return]) && iter[$return]();
        throw ret.e;
      }
    }
    return i;
  }
  function genTypeError(msg) {
    return new TypeError(msg);
  }
  function genTraceInfo(noTitle) {
    return (noTitle ? "" : $fromPrevious) + new Err().stack;
  }
  var scheduleHandler = genScheduler(999, function(p1, p2) {
    var x, handler;
    handler = p1._s ? p2._onFulfilled : p2._onRejected;
    if (handler === $undefined) {
      settlePromise(p2, p1._s, p1._v);
      return;
    }
    x = genTryCatcher(callHanler)(handler, p1._v);
    if (x === $tryErr) {
      settlePromise(p2, $rejected, x.e);
      return;
    }
    settleWithX(p2, x);
  });
  var scheduleUnhandledRejection = genScheduler(9, function(p) {
    if (!hashOnRejected(p)) {
      p[$unhandled] = 1;
      emitEvent($unhandledRejection, p);
    }
  });
  function emitEvent(name, p) {
    var browserEventName = "on" + name.toLowerCase(), browserHandler = root[browserEventName];
    if (process2 && process2.listeners(name).length)
      name === $unhandledRejection ? process2.emit(name, p._v, p) : process2.emit(name, p);
    else if (browserHandler)
      browserHandler({ reason: p._v, promise: p });
    else
      Yaku[name](p._v, p);
  }
  function isYaku(val) {
    return val && val._Yaku;
  }
  function newCapablePromise(Constructor) {
    if (isYaku(Constructor))
      return new Constructor($noop);
    var p, r, j;
    p = new Constructor(function(resolve, reject) {
      if (p)
        throw genTypeError();
      r = resolve;
      j = reject;
    });
    ensureType(r, isFunction);
    ensureType(j, isFunction);
    return p;
  }
  function genSettler(self2, state) {
    return function(value) {
      if (isLongStackTrace)
        self2[$settlerTrace] = genTraceInfo(true);
      if (state === $resolved)
        settleWithX(self2, value);
      else
        settlePromise(self2, state, value);
    };
  }
  function addHandler(p1, p2, onFulfilled, onRejected) {
    if (isFunction(onFulfilled))
      p2._onFulfilled = onFulfilled;
    if (isFunction(onRejected)) {
      if (p1[$unhandled])
        emitEvent($rejectionHandled, p1);
      p2._onRejected = onRejected;
    }
    if (isLongStackTrace)
      p2._pre = p1;
    p1[p1._pCount++] = p2;
    if (p1._s !== $pending)
      scheduleHandler(p1, p2);
    return p2;
  }
  function hashOnRejected(node) {
    if (node._umark)
      return true;
    else
      node._umark = true;
    var i = 0, len = node._pCount, child;
    while (i < len) {
      child = node[i++];
      if (child._onRejected || hashOnRejected(child))
        return true;
    }
  }
  function genStackInfo(reason, p) {
    var stackInfo = [];
    function push2(trace) {
      return stackInfo.push(trace.replace(/^\s+|\s+$/g, ""));
    }
    if (isLongStackTrace) {
      if (p[$settlerTrace])
        push2(p[$settlerTrace]);
      (function iter(node) {
        if (node && $promiseTrace in node) {
          iter(node._next);
          push2(node[$promiseTrace] + "");
          iter(node._pre);
        }
      })(p);
    }
    return (reason && reason.stack ? reason.stack : reason) + ("\n" + stackInfo.join("\n")).replace($cleanStackReg, "");
  }
  function callHanler(handler, value) {
    return handler(value);
  }
  function settlePromise(p, state, value) {
    var i = 0, len = p._pCount;
    if (p._s === $pending) {
      p._s = state;
      p._v = value;
      if (state === $rejected) {
        if (isLongStackTrace && isError(value)) {
          value.longStack = genStackInfo(value, p);
        }
        scheduleUnhandledRejection(p);
      }
      while (i < len) {
        scheduleHandler(p, p[i++]);
      }
    }
    return p;
  }
  function settleWithX(p, x) {
    if (x === p && x) {
      settlePromise(p, $rejected, genTypeError($promiseCircularChain));
      return p;
    }
    if (x !== $null && (isFunction(x) || isObject(x))) {
      var xthen = genTryCatcher(getThen)(x);
      if (xthen === $tryErr) {
        settlePromise(p, $rejected, xthen.e);
        return p;
      }
      if (isFunction(xthen)) {
        if (isLongStackTrace && isYaku(x))
          p._next = x;
        if (isYaku(x))
          settleXthen(p, x, xthen);
        else
          Yaku.nextTick(function() {
            settleXthen(p, x, xthen);
          });
      } else
        settlePromise(p, $resolved, x);
    } else
      settlePromise(p, $resolved, x);
    return p;
  }
  function getThen(x) {
    return x.then;
  }
  function settleXthen(p, x, xthen) {
    var err = genTryCatcher(xthen, x)(function(y) {
      x && (x = $null, settleWithX(p, y));
    }, function(r) {
      x && (x = $null, settlePromise(p, $rejected, r));
    });
    if (err === $tryErr && x) {
      settlePromise(p, $rejected, err.e);
      x = $null;
    }
  }
})();
var Promise$1 = yaku.exports;
var _$1 = {
  extendPrototype: function(src, target) {
    for (var k in target) {
      src.prototype[k] = target[k];
    }
    return src;
  },
  isFunction: function(obj) {
    return typeof obj === "function";
  },
  isNumber: function(obj) {
    return typeof obj === "number";
  },
  Promise: Promise$1,
  slice: [].slice
};
var _ = _$1;
var isFn = _.isFunction;
var promisify$1 = function(fn, self2) {
  return function(a, b, c, d, e) {
    var len = arguments.length, args, promise, resolve, reject;
    promise = new _.Promise(function(r, rj) {
      resolve = r;
      reject = rj;
    });
    function cb(err, val) {
      err == null ? resolve(val) : reject(err);
    }
    switch (len) {
      case 0:
        fn.call(self2, cb);
        break;
      case 1:
        isFn(a) ? fn.call(self2, a) : fn.call(self2, a, cb);
        break;
      case 2:
        isFn(b) ? fn.call(self2, a, b) : fn.call(self2, a, b, cb);
        break;
      case 3:
        isFn(c) ? fn.call(self2, a, b, c) : fn.call(self2, a, b, c, cb);
        break;
      case 4:
        isFn(d) ? fn.call(self2, a, b, c, d) : fn.call(self2, a, b, c, d, cb);
        break;
      case 5:
        isFn(e) ? fn.call(self2, a, b, c, d, e) : fn.call(self2, a, b, c, d, e, cb);
        break;
      default:
        args = new Array(len);
        for (var i = 0; i < len; i++) {
          args[i] = arguments[i];
        }
        if (isFn(args[len - 1])) {
          return fn.apply(self2, args);
        }
        args[i] = cb;
        fn.apply(self2, args);
    }
    return promise;
  };
};
var fs$2 = require$$1__default$1["default"];
var path$2 = require$$1__default["default"];
var jszip = jszip_min.exports;
var mkdirp = mkdirp$1;
var promisify = promisify$1;
var writeFile = promisify(fs$2.writeFile);
var readFile = promisify(fs$2.readFile);
var mkdir = promisify(mkdirp);
function crxToZip(buf) {
  function calcLength(a, b, c, d) {
    var length = 0;
    length += a;
    length += b << 8;
    length += c << 16;
    length += d << 24;
    return length;
  }
  if (buf[0] === 80 && buf[1] === 75 && buf[2] === 3 && buf[3] === 4) {
    return buf;
  }
  if (buf[0] !== 67 || buf[1] !== 114 || buf[2] !== 50 || buf[3] !== 52) {
    throw new Error("Invalid header: Does not start with Cr24");
  }
  var isV3 = buf[4] === 3;
  var isV2 = buf[4] === 2;
  if (!isV2 && !isV3 || buf[5] || buf[6] || buf[7]) {
    throw new Error("Unexpected crx format version number.");
  }
  if (isV2) {
    var publicKeyLength = calcLength(buf[8], buf[9], buf[10], buf[11]);
    var signatureLength = calcLength(buf[12], buf[13], buf[14], buf[15]);
    var _zipStartOffset = 16 + publicKeyLength + signatureLength;
    return buf.slice(_zipStartOffset, buf.length);
  }
  var headerSize = calcLength(buf[8], buf[9], buf[10], buf[11]);
  var zipStartOffset = 12 + headerSize;
  return buf.slice(zipStartOffset, buf.length);
}
function unzip$1(crxFilePath, destination) {
  var filePath = path$2.resolve(crxFilePath);
  var extname = path$2.extname(crxFilePath);
  var basename = path$2.basename(crxFilePath, extname);
  var dirname = path$2.dirname(crxFilePath);
  destination = destination || path$2.resolve(dirname, basename);
  return readFile(filePath).then(function(buf) {
    return jszip.loadAsync(crxToZip(buf));
  }).then(function(zip) {
    var zipFileKeys = Object.keys(zip.files);
    return Promise.all(zipFileKeys.map(function(filename) {
      var isFile = !zip.files[filename].dir;
      var fullPath = path$2.join(destination, filename);
      var directory = isFile && path$2.dirname(fullPath) || fullPath;
      var content = zip.files[filename].async("nodebuffer");
      return mkdir(directory).then(function() {
        return isFile ? content : false;
      }).then(function(data) {
        return data ? writeFile(fullPath, data) : true;
      });
    }));
  });
}
var dist = unzip$1;
Object.defineProperty(downloadChromeExtension$1, "__esModule", { value: true });
const fs$1 = require$$1__default$1["default"];
const path$1 = require$$1__default["default"];
const rimraf = rimraf_1;
const utils_1$1 = utils;
const unzip = dist;
const downloadChromeExtension = (chromeStoreID, forceDownload, attempts = 5) => {
  const extensionsStore = utils_1$1.getPath();
  if (!fs$1.existsSync(extensionsStore)) {
    fs$1.mkdirSync(extensionsStore, { recursive: true });
  }
  const extensionFolder = path$1.resolve(`${extensionsStore}/${chromeStoreID}`);
  return new Promise((resolve, reject) => {
    if (!fs$1.existsSync(extensionFolder) || forceDownload) {
      if (fs$1.existsSync(extensionFolder)) {
        rimraf.sync(extensionFolder);
      }
      const fileURL = `https://clients2.google.com/service/update2/crx?response=redirect&acceptformat=crx2,crx3&x=id%3D${chromeStoreID}%26uc&prodversion=32`;
      const filePath = path$1.resolve(`${extensionFolder}.crx`);
      utils_1$1.downloadFile(fileURL, filePath).then(() => {
        unzip(filePath, extensionFolder).then(() => {
          utils_1$1.changePermissions(extensionFolder, 755);
          resolve(extensionFolder);
        }).catch((err) => {
          if (!fs$1.existsSync(path$1.resolve(extensionFolder, "manifest.json"))) {
            return reject(err);
          }
        });
      }).catch((err) => {
        console.log(`Failed to fetch extension, trying ${attempts - 1} more times`);
        if (attempts <= 1) {
          return reject(err);
        }
        setTimeout(() => {
          downloadChromeExtension(chromeStoreID, forceDownload, attempts - 1).then(resolve).catch(reject);
        }, 200);
      });
    } else {
      resolve(extensionFolder);
    }
  });
};
downloadChromeExtension$1.default = downloadChromeExtension;
Object.defineProperty(dist$1, "__esModule", { value: true });
var MOBX_DEVTOOLS = dist$1.MOBX_DEVTOOLS = APOLLO_DEVELOPER_TOOLS = dist$1.APOLLO_DEVELOPER_TOOLS = CYCLEJS_DEVTOOL = dist$1.CYCLEJS_DEVTOOL = REDUX_DEVTOOLS = dist$1.REDUX_DEVTOOLS = VUEJS3_DEVTOOLS = dist$1.VUEJS3_DEVTOOLS = VUEJS_DEVTOOLS = dist$1.VUEJS_DEVTOOLS = ANGULARJS_BATARANG = dist$1.ANGULARJS_BATARANG = JQUERY_DEBUGGER = dist$1.JQUERY_DEBUGGER = BACKBONE_DEBUGGER = dist$1.BACKBONE_DEBUGGER = REACT_DEVELOPER_TOOLS = dist$1.REACT_DEVELOPER_TOOLS = EMBER_INSPECTOR = dist$1.EMBER_INSPECTOR = void 0;
const electron_1 = require$$0__default$1["default"];
const fs = require$$1__default$1["default"];
const path = require$$1__default["default"];
const semver = semver$1;
const downloadChromeExtension_1 = downloadChromeExtension$1;
const utils_1 = utils;
let IDMap = {};
const getIDMapPath = () => path.resolve(utils_1.getPath(), "IDMap.json");
if (fs.existsSync(getIDMapPath())) {
  try {
    IDMap = JSON.parse(fs.readFileSync(getIDMapPath(), "utf8"));
  } catch (err) {
    console.error("electron-devtools-installer: Invalid JSON present in the IDMap file");
  }
}
const install = (extensionReference, options = {}) => {
  if (typeof options === "boolean") {
    options = { forceDownload: options };
  }
  const { forceDownload, loadExtensionOptions } = options;
  if (process.type !== "browser") {
    return Promise.reject(new Error("electron-devtools-installer can only be used from the main process"));
  }
  if (Array.isArray(extensionReference)) {
    return extensionReference.reduce((accum, extension) => accum.then(() => install(extension, options)), Promise.resolve(""));
  }
  let chromeStoreID;
  if (typeof extensionReference === "object" && extensionReference.id) {
    chromeStoreID = extensionReference.id;
    const electronVersion = process.versions.electron.split("-")[0];
    if (!semver.satisfies(electronVersion, extensionReference.electron)) {
      return Promise.reject(new Error(`Version of Electron: ${electronVersion} does not match required range ${extensionReference.electron} for extension ${chromeStoreID}`));
    }
  } else if (typeof extensionReference === "string") {
    chromeStoreID = extensionReference;
  } else {
    return Promise.reject(new Error(`Invalid extensionReference passed in: "${extensionReference}"`));
  }
  const extensionName = IDMap[chromeStoreID];
  let extensionInstalled;
  if (electron_1.session.defaultSession.getExtension) {
    extensionInstalled = !!extensionName && electron_1.session.defaultSession.getAllExtensions().find((e) => e.name === extensionName);
  } else {
    extensionInstalled = !!extensionName && electron_1.BrowserWindow.getDevToolsExtensions && electron_1.BrowserWindow.getDevToolsExtensions().hasOwnProperty(extensionName);
  }
  if (!forceDownload && extensionInstalled) {
    return Promise.resolve(IDMap[chromeStoreID]);
  }
  return downloadChromeExtension_1.default(chromeStoreID, forceDownload || false).then((extensionFolder) => {
    if (extensionInstalled) {
      if (electron_1.session.defaultSession.removeExtension) {
        const extensionId = electron_1.session.defaultSession.getAllExtensions().find((e) => e.name).id;
        electron_1.session.defaultSession.removeExtension(extensionId);
      } else {
        electron_1.BrowserWindow.removeDevToolsExtension(extensionName);
      }
    }
    if (electron_1.session.defaultSession.loadExtension) {
      return electron_1.session.defaultSession.loadExtension(extensionFolder, loadExtensionOptions).then((ext) => {
        return Promise.resolve(ext.name);
      });
    }
    const name = electron_1.BrowserWindow.addDevToolsExtension(extensionFolder);
    fs.writeFileSync(getIDMapPath(), JSON.stringify(Object.assign(IDMap, {
      [chromeStoreID]: name
    })));
    return Promise.resolve(name);
  });
};
var _default = dist$1.default = install;
var EMBER_INSPECTOR = dist$1.EMBER_INSPECTOR = {
  id: "bmdblncegkenkacieihfhpjfppoconhi",
  electron: ">=1.2.1"
};
var REACT_DEVELOPER_TOOLS = dist$1.REACT_DEVELOPER_TOOLS = {
  id: "fmkadmapgofadopljbjfkapdkoienihi",
  electron: ">=1.2.1"
};
var BACKBONE_DEBUGGER = dist$1.BACKBONE_DEBUGGER = {
  id: "bhljhndlimiafopmmhjlgfpnnchjjbhd",
  electron: ">=1.2.1"
};
var JQUERY_DEBUGGER = dist$1.JQUERY_DEBUGGER = {
  id: "dbhhnnnpaeobfddmlalhnehgclcmjimi",
  electron: ">=1.2.1"
};
var ANGULARJS_BATARANG = dist$1.ANGULARJS_BATARANG = {
  id: "ighdmehidhipcmcojjgiloacoafjmpfk",
  electron: ">=1.2.1"
};
var VUEJS_DEVTOOLS = dist$1.VUEJS_DEVTOOLS = {
  id: "nhdogjmejiglipccpnnnanhbledajbpd",
  electron: ">=1.2.1"
};
var VUEJS3_DEVTOOLS = dist$1.VUEJS3_DEVTOOLS = {
  id: "ljjemllljcmogpfapbkkighbhhppjdbg",
  electron: ">=1.2.1"
};
var REDUX_DEVTOOLS = dist$1.REDUX_DEVTOOLS = {
  id: "lmhkpmbekcpmknklioeibfkpmmfibljd",
  electron: ">=1.2.1"
};
var CYCLEJS_DEVTOOL = dist$1.CYCLEJS_DEVTOOL = {
  id: "dfgplfmhhmdekalbpejekgfegkonjpfp",
  electron: ">=1.2.1"
};
var APOLLO_DEVELOPER_TOOLS = dist$1.APOLLO_DEVELOPER_TOOLS = {
  id: "jdkknkkbebbapilgoeccciglkfbmbnfm",
  electron: ">=1.2.1"
};
MOBX_DEVTOOLS = dist$1.MOBX_DEVTOOLS = {
  id: "pfgnfdagidkfgccljigdamigbcnndkod",
  electron: ">=1.2.1"
};
var index = /* @__PURE__ */ _mergeNamespaces({
  __proto__: null,
  get MOBX_DEVTOOLS() {
    return MOBX_DEVTOOLS;
  },
  get APOLLO_DEVELOPER_TOOLS() {
    return APOLLO_DEVELOPER_TOOLS;
  },
  get CYCLEJS_DEVTOOL() {
    return CYCLEJS_DEVTOOL;
  },
  get REDUX_DEVTOOLS() {
    return REDUX_DEVTOOLS;
  },
  get VUEJS3_DEVTOOLS() {
    return VUEJS3_DEVTOOLS;
  },
  get VUEJS_DEVTOOLS() {
    return VUEJS_DEVTOOLS;
  },
  get ANGULARJS_BATARANG() {
    return ANGULARJS_BATARANG;
  },
  get JQUERY_DEBUGGER() {
    return JQUERY_DEBUGGER;
  },
  get BACKBONE_DEBUGGER() {
    return BACKBONE_DEBUGGER;
  },
  get REACT_DEVELOPER_TOOLS() {
    return REACT_DEVELOPER_TOOLS;
  },
  get EMBER_INSPECTOR() {
    return EMBER_INSPECTOR;
  },
  "default": _default
}, [dist$1]);
exports.index = index;
//# sourceMappingURL=index.js.map
