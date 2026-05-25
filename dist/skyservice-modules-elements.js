var _fu;
function _toArray(r) { return _arrayWithHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == typeof e || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n6 = 0, F = function F() {}; return { s: F, n: function n() { return _n6 >= r.length ? { done: !0 } : { done: !1, value: r[_n6++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
(function () {
  "use strict";

  (function (i) {
    try {
      if (typeof document < "u") {
        var t = document.createElement("style");
        t.setAttribute("type", "text/css"), t.appendChild(document.createTextNode("".concat(i))), document.head.appendChild(t);
      }
    } catch (o) {
      console.error("vite-plugin-css-injected-by-js", o);
    }
  })('.toast-notificate__wrap{font-style:"Manrope",sans-serif!important;width:min(370px,calc(100vw - 32px));display:flex;flex-direction:column;gap:10px;background:#fff;box-shadow:0 1px 12px #0000001a!important;flex:1;border-radius:12px;padding:16px 12px}.toast-notificate__content{display:flex;align-items:center;gap:10px}.toast-notificate__icon-wrap{width:40px;height:40px;min-width:40px;border-radius:10px;display:flex;align-items:center;justify-content:center}.toast-notificate__text{display:flex;flex-direction:column;gap:2px}.toast-notificate__title{font-size:14px;font-weight:600;color:#212529;line-height:21px}.toast-notificate__description{font-size:13px;font-weight:400;color:#111;line-height:19px}.toast-notificate__loader{position:relative;width:24px;height:24px;animation:toast-spin 2s linear infinite}.toast-notificate__icon--dim{position:absolute;top:0;left:0}.toast-notificate__icon--bright{position:absolute;top:0;left:0;clip-path:inset(0 50% 0 0)}@keyframes toast-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}.toast-notificate__close-btn{width:24px;height:30px;display:flex;align-items:center;justify-content:center;cursor:pointer}.toast-notificate__icon{transition:fill .15s}.toast-notificate__close-btn:hover .toast-notificate__icon{fill:#292929!important}.toast-notificate__top{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%}.toast-notificate__buttons{display:flex;gap:8px;width:100%}.toast-notificate__btn{flex:1;padding:7px 12px;border-radius:8px;border:1.5px solid var(--btn-color, #5A5A5A);background:transparent;color:var(--btn-color, #5A5A5A);font-size:13px;font-weight:500;cursor:pointer;transition:background .15s,color .15s}.toast-notificate__btn:hover{background:var(--btn-color, #5A5A5A);color:#fff}');
})();
/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function za(e) {
  var t = /* @__PURE__ */Object.create(null);
  var _iterator = _createForOfIteratorHelper(e.split(",")),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var n = _step.value;
      t[n] = 1;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return function (n) {
    return n in t;
  };
}
var Ut = process.env.NODE_ENV !== "production" ? Object.freeze({}) : {},
  Wa = process.env.NODE_ENV !== "production" ? Object.freeze([]) : [],
  Et = function Et() {},
  Ga = function Ga(e) {
    return e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (
    // uppercase letter
    e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97);
  },
  Ya = function Ya(e) {
    return e.startsWith("onUpdate:");
  },
  oe = Object.assign,
  qa = function qa(e, t) {
    var n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
  },
  Za = Object.prototype.hasOwnProperty,
  bn = function bn(e, t) {
    return Za.call(e, t);
  },
  P = Array.isArray,
  ot = function ot(e) {
    return Ln(e) === "[object Map]";
  },
  Lr = function Lr(e) {
    return Ln(e) === "[object Set]";
  },
  K = function K(e) {
    return typeof e == "function";
  },
  se = function se(e) {
    return typeof e == "string";
  },
  Ae = function Ae(e) {
    return typeof e == "symbol";
  },
  H = function H(e) {
    return e !== null && typeof e == "object";
  },
  Xa = function Xa(e) {
    return (H(e) || K(e)) && K(e.then) && K(e.catch);
  },
  Br = Object.prototype.toString,
  Ln = function Ln(e) {
    return Br.call(e);
  },
  Fr = function Fr(e) {
    return Ln(e).slice(8, -1);
  },
  Mr = function Mr(e) {
    return Ln(e) === "[object Object]";
  },
  Bn = function Bn(e) {
    return se(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e;
  },
  Vo = function Vo(e) {
    var t = /* @__PURE__ */Object.create(null);
    return function (n) {
      return t[n] || (t[n] = e(n));
    };
  },
  Ja = /-\w/g,
  Sn = Vo(function (e) {
    return e.replace(Ja, function (t) {
      return t.slice(1).toUpperCase();
    });
  }),
  Ht = Vo(function (e) {
    return e.charAt(0).toUpperCase() + e.slice(1);
  }),
  $r = Vo(function (e) {
    return e ? "on".concat(Ht(e)) : "";
  }),
  Oe = function Oe(e, t) {
    return !Object.is(e, t);
  },
  Qa = function Qa(e, t, n) {
    var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      writable: o,
      value: n
    });
  },
  eu = function eu(e) {
    var t = se(e) ? Number(e) : NaN;
    return isNaN(t) ? e : t;
  };
var as;
var Fn = function Fn() {
  return as || (as = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
};
function Ge(e) {
  if (P(e)) {
    var t = {};
    for (var n = 0; n < e.length; n++) {
      var o = e[n],
        s = se(o) ? su(o) : Ge(o);
      if (s) for (var r in s) t[r] = s[r];
    }
    return t;
  } else if (se(e) || H(e)) return e;
}
var tu = /;(?![^(]*\))/g,
  nu = /:([^]+)/,
  ou = /\/\*[^]*?\*\//g;
function su(e) {
  var t = {};
  return e.replace(ou, "").split(tu).forEach(function (n) {
    if (n) {
      var o = n.split(nu);
      o.length > 1 && (t[o[0].trim()] = o[1].trim());
    }
  }), t;
}
function xe(e) {
  var t = "";
  if (se(e)) t = e;else if (P(e)) for (var n = 0; n < e.length; n++) {
    var o = xe(e[n]);
    o && (t += o + " ");
  } else if (H(e)) for (var _n2 in e) e[_n2] && (t += _n2 + " ");
  return t.trim();
}
var Ur = function Ur(e) {
    return !!(e && e.__v_isRef === !0);
  },
  _Qe = function Qe(e) {
    return se(e) ? e : e == null ? "" : P(e) || H(e) && (e.toString === Br || !K(e.toString)) ? Ur(e) ? _Qe(e.value) : JSON.stringify(e, _Hr, 2) : String(e);
  },
  _Hr = function Hr(e, t) {
    return Ur(t) ? _Hr(e, t.value) : ot(t) ? _defineProperty({}, "Map(".concat(t.size, ")"), _toConsumableArray(t.entries()).reduce(function (n, _ref, r) {
      var _ref2 = _slicedToArray(_ref, 2),
        o = _ref2[0],
        s = _ref2[1];
      return n[Xn(o, r) + " =>"] = s, n;
    }, {})) : Lr(t) ? _defineProperty({}, "Set(".concat(t.size, ")"), _toConsumableArray(t.values()).map(function (n) {
      return Xn(n);
    })) : Ae(t) ? Xn(t) : H(t) && !P(t) && !Mr(t) ? String(t) : t;
  },
  Xn = function Xn(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
    var n;
    return (
      // Symbol.description in es2019+ so we need to cast here to pass
      // the lib: es2016 check
      Ae(e) ? "Symbol(".concat((n = e.description) != null ? n : t, ")") : e
    );
  };
/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function re(e) {
  var _console;
  for (var _len = arguments.length, t = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    t[_key - 1] = arguments[_key];
  }
  (_console = console).warn.apply(_console, ["[Vue warn] ".concat(e)].concat(t));
}
var G;
var ru = /*#__PURE__*/function () {
  // TODO isolatedDeclarations "__v_skip"
  function ru() {
    var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    _classCallCheck(this, ru);
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.__v_skip = !0, this.parent = G, !t && G && (this.index = (G.scopes || (G.scopes = [])).push(this) - 1);
  }
  return _createClass(ru, [{
    key: "active",
    get: function get() {
      return this._active;
    }
  }, {
    key: "pause",
    value: function pause() {
      if (this._active) {
        this._isPaused = !0;
        var t, n;
        if (this.scopes) for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].pause();
        for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].pause();
      }
    }
    /**
     * Resumes the effect scope, including all child scopes and effects.
     */
  }, {
    key: "resume",
    value: function resume() {
      if (this._active && this._isPaused) {
        this._isPaused = !1;
        var t, n;
        if (this.scopes) for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].resume();
        for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].resume();
      }
    }
  }, {
    key: "run",
    value: function run(t) {
      if (this._active) {
        var n = G;
        try {
          return G = this, t();
        } finally {
          G = n;
        }
      } else process.env.NODE_ENV !== "production" && re("cannot run an inactive effect scope.");
    }
    /**
     * This should only be called on non-detached scopes
     * @internal
     */
  }, {
    key: "on",
    value: function on() {
      ++this._on === 1 && (this.prevScope = G, G = this);
    }
    /**
     * This should only be called on non-detached scopes
     * @internal
     */
  }, {
    key: "off",
    value: function off() {
      this._on > 0 && --this._on === 0 && (G = this.prevScope, this.prevScope = void 0);
    }
  }, {
    key: "stop",
    value: function stop(t) {
      if (this._active) {
        this._active = !1;
        var n, o;
        for (n = 0, o = this.effects.length; n < o; n++) this.effects[n].stop();
        for (this.effects.length = 0, n = 0, o = this.cleanups.length; n < o; n++) this.cleanups[n]();
        if (this.cleanups.length = 0, this.scopes) {
          for (n = 0, o = this.scopes.length; n < o; n++) this.scopes[n].stop(!0);
          this.scopes.length = 0;
        }
        if (!this.detached && this.parent && !t) {
          var s = this.parent.scopes.pop();
          s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
        }
        this.parent = void 0;
      }
    }
  }]);
}();
function jr(e) {
  return new ru(e);
}
function Kr() {
  return G;
}
function iu(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  G ? G.cleanups.push(e) : process.env.NODE_ENV !== "production" && !t && re("onScopeDispose() is called when there is no active effect scope to be associated with.");
}
var V;
var Jn = /* @__PURE__ */new WeakSet();
var au = /*#__PURE__*/function () {
  function au(t) {
    _classCallCheck(this, au);
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, G && G.active && G.effects.push(this);
  }
  return _createClass(au, [{
    key: "pause",
    value: function pause() {
      this.flags |= 64;
    }
  }, {
    key: "resume",
    value: function resume() {
      this.flags & 64 && (this.flags &= -65, Jn.has(this) && (Jn.delete(this), this.trigger()));
    }
    /**
     * @internal
     */
  }, {
    key: "notify",
    value: function notify() {
      this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Wr(this);
    }
  }, {
    key: "run",
    value: function run() {
      if (!(this.flags & 1)) return this.fn();
      this.flags |= 2, us(this), Gr(this);
      var t = V,
        n = pe;
      V = this, pe = !0;
      try {
        return this.fn();
      } finally {
        process.env.NODE_ENV !== "production" && V !== this && re("Active effect was not restored correctly - this is likely a Vue internal bug."), Yr(this), V = t, pe = n, this.flags &= -3;
      }
    }
  }, {
    key: "stop",
    value: function stop() {
      if (this.flags & 1) {
        for (var t = this.deps; t; t = t.nextDep) Lo(t);
        this.deps = this.depsTail = void 0, us(this), this.onStop && this.onStop(), this.flags &= -2;
      }
    }
  }, {
    key: "trigger",
    value: function trigger() {
      this.flags & 64 ? Jn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
    }
    /**
     * @internal
     */
  }, {
    key: "runIfDirty",
    value: function runIfDirty() {
      co(this) && this.run();
    }
  }, {
    key: "dirty",
    get: function get() {
      return co(this);
    }
  }]);
}();
var zr = 0,
  Bt,
  Ft;
function Wr(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  if (e.flags |= 8, t) {
    e.next = Ft, Ft = e;
    return;
  }
  e.next = Bt, Bt = e;
}
function Po() {
  zr++;
}
function xo() {
  if (--zr > 0) return;
  if (Ft) {
    var t = Ft;
    for (Ft = void 0; t;) {
      var n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  var e;
  for (; Bt;) {
    var _t2 = Bt;
    for (Bt = void 0; _t2;) {
      var _n3 = _t2.next;
      if (_t2.next = void 0, _t2.flags &= -9, _t2.flags & 1) try {
        _t2.trigger();
      } catch (o) {
        e || (e = o);
      }
      _t2 = _n3;
    }
  }
  if (e) throw e;
}
function Gr(e) {
  for (var t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Yr(e) {
  var t,
    n = e.depsTail,
    o = n;
  for (; o;) {
    var s = o.prevDep;
    o.version === -1 ? (o === n && (n = s), Lo(o), uu(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = s;
  }
  e.deps = t, e.depsTail = n;
}
function co(e) {
  for (var t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (qr(t.dep.computed) || t.dep.version !== t.version)) return !0;
  return !!e._dirty;
}
function qr(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === jt) || (e.globalVersion = jt, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !co(e)))) return;
  e.flags |= 2;
  var t = e.dep,
    n = V,
    o = pe;
  V = e, pe = !0;
  try {
    Gr(e);
    var s = e.fn(e._value);
    (t.version === 0 || Oe(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    V = n, pe = o, Yr(e), e.flags &= -3;
  }
}
function Lo(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  var n = e.dep,
    o = e.prevSub,
    s = e.nextSub;
  if (o && (o.nextSub = s, e.prevSub = void 0), s && (s.prevSub = o, e.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === e && (n.subsHead = s), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (var r = n.computed.deps; r; r = r.nextDep) Lo(r, !0);
  }
  !t && ! --n.sc && n.map && n.map.delete(n.key);
}
function uu(e) {
  var t = e.prevDep,
    n = e.nextDep;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var pe = !0;
var Zr = [];
function wt() {
  Zr.push(pe), pe = !1;
}
function Dt() {
  var e = Zr.pop();
  pe = e === void 0 ? !0 : e;
}
function us(e) {
  var t = e.cleanup;
  if (e.cleanup = void 0, t) {
    var n = V;
    V = void 0;
    try {
      t();
    } finally {
      V = n;
    }
  }
}
var jt = 0;
var lu = /*#__PURE__*/_createClass(function lu(t, n) {
  _classCallCheck(this, lu);
  this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
});
var Bo = /*#__PURE__*/function () {
  // TODO isolatedDeclarations "__v_skip"
  function Bo(t) {
    _classCallCheck(this, Bo);
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
  }
  return _createClass(Bo, [{
    key: "track",
    value: function track(t) {
      if (!V || !pe || V === this.computed) return;
      var n = this.activeLink;
      if (n === void 0 || n.sub !== V) n = this.activeLink = new lu(V, this), V.deps ? (n.prevDep = V.depsTail, V.depsTail.nextDep = n, V.depsTail = n) : V.deps = V.depsTail = n, Xr(n);else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
        var o = n.nextDep;
        o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = V.depsTail, n.nextDep = void 0, V.depsTail.nextDep = n, V.depsTail = n, V.deps === n && (V.deps = o);
      }
      return process.env.NODE_ENV !== "production" && V.onTrack && V.onTrack(oe({
        effect: V
      }, t)), n;
    }
  }, {
    key: "trigger",
    value: function trigger(t) {
      this.version++, jt++, this.notify(t);
    }
  }, {
    key: "notify",
    value: function notify(t) {
      Po();
      try {
        if (process.env.NODE_ENV !== "production") for (var n = this.subsHead; n; n = n.nextSub) n.sub.onTrigger && !(n.sub.flags & 8) && n.sub.onTrigger(oe({
          effect: n.sub
        }, t));
        for (var _n4 = this.subs; _n4; _n4 = _n4.prevSub) _n4.sub.notify() && _n4.sub.dep.notify();
      } finally {
        xo();
      }
    }
  }]);
}();
function Xr(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    var t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (var o = t.deps; o; o = o.nextDep) Xr(o);
    }
    var n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), process.env.NODE_ENV !== "production" && e.dep.subsHead === void 0 && (e.dep.subsHead = e), e.dep.subs = e;
  }
}
var Tn = /* @__PURE__ */new WeakMap(),
  st = /* @__PURE__ */Symbol(process.env.NODE_ENV !== "production" ? "Object iterate" : ""),
  fo = /* @__PURE__ */Symbol(process.env.NODE_ENV !== "production" ? "Map keys iterate" : ""),
  Kt = /* @__PURE__ */Symbol(process.env.NODE_ENV !== "production" ? "Array iterate" : "");
function Q(e, t, n) {
  if (pe && V) {
    var o = Tn.get(e);
    o || Tn.set(e, o = /* @__PURE__ */new Map());
    var s = o.get(n);
    s || (o.set(n, s = new Bo()), s.map = o, s.key = n), process.env.NODE_ENV !== "production" ? s.track({
      target: e,
      type: t,
      key: n
    }) : s.track();
  }
}
function Ue(e, t, n, o, s, r) {
  var i = Tn.get(e);
  if (!i) {
    jt++;
    return;
  }
  var a = function a(u) {
    u && (process.env.NODE_ENV !== "production" ? u.trigger({
      target: e,
      type: t,
      key: n,
      newValue: o,
      oldValue: s,
      oldTarget: r
    }) : u.trigger());
  };
  if (Po(), t === "clear") i.forEach(a);else {
    var u = P(e),
      c = u && Bn(n);
    if (u && n === "length") {
      var f = Number(o);
      i.forEach(function (l, p) {
        (p === "length" || p === Kt || !Ae(p) && p >= f) && a(l);
      });
    } else switch ((n !== void 0 || i.has(void 0)) && a(i.get(n)), c && a(i.get(Kt)), t) {
      case "add":
        u ? c && a(i.get("length")) : (a(i.get(st)), ot(e) && a(i.get(fo)));
        break;
      case "delete":
        u || (a(i.get(st)), ot(e) && a(i.get(fo)));
        break;
      case "set":
        ot(e) && a(i.get(st));
        break;
    }
  }
  xo();
}
function cu(e, t) {
  var n = Tn.get(e);
  return n && n.get(t);
}
function ct(e) {
  var t = /* @__PURE__ */w(e);
  return t === e ? t : (Q(t, "iterate", Kt), /* @__PURE__ */q(e) ? t : t.map(_e));
}
function Mn(e) {
  return Q(e = /* @__PURE__ */w(e), "iterate", Kt), e;
}
function Ce(e, t) {
  return /* @__PURE__ */he(e) ? Ct(/* @__PURE__ */be(e) ? _e(t) : t) : _e(t);
}
var fu = (_fu = {
  __proto__: null
}, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_fu, Symbol.iterator, function () {
  var _this = this;
  return Qn(this, Symbol.iterator, function (e) {
    return Ce(_this, e);
  });
}), "concat", function concat() {
  var _ct;
  for (var _len2 = arguments.length, e = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
    e[_key2] = arguments[_key2];
  }
  return (_ct = ct(this)).concat.apply(_ct, _toConsumableArray(e.map(function (t) {
    return P(t) ? ct(t) : t;
  })));
}), "entries", function entries() {
  var _this2 = this;
  return Qn(this, "entries", function (e) {
    return e[1] = Ce(_this2, e[1]), e;
  });
}), "every", function every(e, t) {
  return we(this, "every", e, t, void 0, arguments);
}), "filter", function filter(e, t) {
  var _this3 = this;
  return we(this, "filter", e, t, function (n) {
    return n.map(function (o) {
      return Ce(_this3, o);
    });
  }, arguments);
}), "find", function find(e, t) {
  var _this4 = this;
  return we(this, "find", e, t, function (n) {
    return Ce(_this4, n);
  }, arguments);
}), "findIndex", function findIndex(e, t) {
  return we(this, "findIndex", e, t, void 0, arguments);
}), "findLast", function findLast(e, t) {
  var _this5 = this;
  return we(this, "findLast", e, t, function (n) {
    return Ce(_this5, n);
  }, arguments);
}), "findLastIndex", function findLastIndex(e, t) {
  return we(this, "findLastIndex", e, t, void 0, arguments);
}), "forEach", function forEach(e, t) {
  return we(this, "forEach", e, t, void 0, arguments);
}), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_fu, "includes", function includes() {
  for (var _len3 = arguments.length, e = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
    e[_key3] = arguments[_key3];
  }
  return eo(this, "includes", e);
}), "indexOf", function indexOf() {
  for (var _len4 = arguments.length, e = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
    e[_key4] = arguments[_key4];
  }
  return eo(this, "indexOf", e);
}), "join", function join(e) {
  return ct(this).join(e);
}), "lastIndexOf", function lastIndexOf() {
  for (var _len5 = arguments.length, e = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
    e[_key5] = arguments[_key5];
  }
  return eo(this, "lastIndexOf", e);
}), "map", function map(e, t) {
  return we(this, "map", e, t, void 0, arguments);
}), "pop", function pop() {
  return Rt(this, "pop");
}), "push", function push() {
  for (var _len6 = arguments.length, e = new Array(_len6), _key6 = 0; _key6 < _len6; _key6++) {
    e[_key6] = arguments[_key6];
  }
  return Rt(this, "push", e);
}), "reduce", function reduce(e) {
  for (var _len7 = arguments.length, t = new Array(_len7 > 1 ? _len7 - 1 : 0), _key7 = 1; _key7 < _len7; _key7++) {
    t[_key7 - 1] = arguments[_key7];
  }
  return ls(this, "reduce", e, t);
}), "reduceRight", function reduceRight(e) {
  for (var _len8 = arguments.length, t = new Array(_len8 > 1 ? _len8 - 1 : 0), _key8 = 1; _key8 < _len8; _key8++) {
    t[_key8 - 1] = arguments[_key8];
  }
  return ls(this, "reduceRight", e, t);
}), "shift", function shift() {
  return Rt(this, "shift");
}), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_fu, "some", function some(e, t) {
  return we(this, "some", e, t, void 0, arguments);
}), "splice", function splice() {
  for (var _len9 = arguments.length, e = new Array(_len9), _key9 = 0; _key9 < _len9; _key9++) {
    e[_key9] = arguments[_key9];
  }
  return Rt(this, "splice", e);
}), "toReversed", function toReversed() {
  return ct(this).toReversed();
}), "toSorted", function toSorted(e) {
  return ct(this).toSorted(e);
}), "toSpliced", function toSpliced() {
  var _ct2;
  return (_ct2 = ct(this)).toSpliced.apply(_ct2, arguments);
}), "unshift", function unshift() {
  for (var _len0 = arguments.length, e = new Array(_len0), _key0 = 0; _key0 < _len0; _key0++) {
    e[_key0] = arguments[_key0];
  }
  return Rt(this, "unshift", e);
}), "values", function values() {
  var _this6 = this;
  return Qn(this, "values", function (e) {
    return Ce(_this6, e);
  });
}));
function Qn(e, t, n) {
  var o = Mn(e),
    s = o[t]();
  return o !== e && ! /* @__PURE__ */q(e) && (s._next = s.next, s.next = function () {
    var r = s._next();
    return r.done || (r.value = n(r.value)), r;
  }), s;
}
var du = Array.prototype;
function we(e, t, n, o, s, r) {
  var i = Mn(e),
    a = i !== e && ! /* @__PURE__ */q(e),
    u = i[t];
  if (u !== du[t]) {
    var l = u.apply(e, r);
    return a ? _e(l) : l;
  }
  var c = n;
  i !== e && (a ? c = function c(l, p) {
    return n.call(this, Ce(e, l), p, e);
  } : n.length > 2 && (c = function c(l, p) {
    return n.call(this, l, p, e);
  }));
  var f = u.call(i, c, o);
  return a && s ? s(f) : f;
}
function ls(e, t, n, o) {
  var s = Mn(e),
    r = s !== e && ! /* @__PURE__ */q(e);
  var i = n,
    a = !1;
  s !== e && (r ? (a = o.length === 0, i = function i(c, f, l) {
    return a && (a = !1, c = Ce(e, c)), n.call(this, c, Ce(e, f), l, e);
  }) : n.length > 3 && (i = function i(c, f, l) {
    return n.call(this, c, f, l, e);
  }));
  var u = s[t].apply(s, [i].concat(_toConsumableArray(o)));
  return a ? Ce(e, u) : u;
}
function eo(e, t, n) {
  var o = /* @__PURE__ */w(e);
  Q(o, "iterate", Kt);
  var s = o[t].apply(o, _toConsumableArray(n));
  return (s === -1 || s === !1) && /* @__PURE__ */yt(n[0]) ? (n[0] = /* @__PURE__ */w(n[0]), o[t].apply(o, _toConsumableArray(n))) : s;
}
function Rt(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  wt(), Po();
  var o = (/* @__PURE__ */w(e))[t].apply(e, n);
  return xo(), Dt(), o;
}
var pu = /* @__PURE__ */za("__proto__,__v_isRef,__isVue"),
  Jr = new Set(/* @__PURE__ */Object.getOwnPropertyNames(Symbol).filter(function (e) {
    return e !== "arguments" && e !== "caller";
  }).map(function (e) {
    return Symbol[e];
  }).filter(Ae));
function hu(e) {
  Ae(e) || (e = String(e));
  var t = /* @__PURE__ */w(this);
  return Q(t, "has", e), t.hasOwnProperty(e);
}
var Qr = /*#__PURE__*/function () {
  function Qr() {
    var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    var n = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
    _classCallCheck(this, Qr);
    this._isReadonly = t, this._isShallow = n;
  }
  return _createClass(Qr, [{
    key: "get",
    value: function get(t, n, o) {
      if (n === "__v_skip") return t.__v_skip;
      var s = this._isReadonly,
        r = this._isShallow;
      if (n === "__v_isReactive") return !s;
      if (n === "__v_isReadonly") return s;
      if (n === "__v_isShallow") return r;
      if (n === "__v_raw") return o === (s ? r ? Su : ni : r ? bu : ti).get(t) ||
      // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
      var i = P(t);
      if (!s) {
        var u;
        if (i && (u = fu[n])) return u;
        if (n === "hasOwnProperty") return hu;
      }
      var a = Reflect.get(t, n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */
      U(t) ? t : o);
      if ((Ae(n) ? Jr.has(n) : pu(n)) || (s || Q(t, "get", n), r)) return a;
      if (/* @__PURE__ */U(a)) {
        var _u2 = i && Bn(n) ? a : a.value;
        return s && H(_u2) ? /* @__PURE__ */ho(_u2) : _u2;
      }
      return H(a) ? s ? /* @__PURE__ */ho(a) : /* @__PURE__ */Fo(a) : a;
    }
  }]);
}();
var _u = /*#__PURE__*/function (_Qr) {
  function _u() {
    var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    _classCallCheck(this, _u);
    return _callSuper(this, _u, [!1, t]);
  }
  _inherits(_u, _Qr);
  return _createClass(_u, [{
    key: "set",
    value: function set(t, n, o, s) {
      var r = t[n];
      var i = P(t) && Bn(n);
      if (!this._isShallow) {
        var c = /* @__PURE__ */he(r);
        if (! /* @__PURE__ */q(o) && ! /* @__PURE__ */he(o) && (r = /* @__PURE__ */w(r), o = /* @__PURE__ */w(o)), !i && /* @__PURE__ */U(r) && ! /* @__PURE__ */U(o)) return c ? (process.env.NODE_ENV !== "production" && re("Set operation on key \"".concat(String(n), "\" failed: target is readonly."), t[n]), !0) : (r.value = o, !0);
      }
      var a = i ? Number(n) < t.length : bn(t, n),
        u = Reflect.set(t, n, o, /* @__PURE__ */U(t) ? t : s);
      return t === /* @__PURE__ */w(s) && (a ? Oe(o, r) && Ue(t, "set", n, o, r) : Ue(t, "add", n, o)), u;
    }
  }, {
    key: "deleteProperty",
    value: function deleteProperty(t, n) {
      var o = bn(t, n),
        s = t[n],
        r = Reflect.deleteProperty(t, n);
      return r && o && Ue(t, "delete", n, void 0, s), r;
    }
  }, {
    key: "has",
    value: function has(t, n) {
      var o = Reflect.has(t, n);
      return (!Ae(n) || !Jr.has(n)) && Q(t, "has", n), o;
    }
  }, {
    key: "ownKeys",
    value: function ownKeys(t) {
      return Q(t, "iterate", P(t) ? "length" : st), Reflect.ownKeys(t);
    }
  }]);
}(Qr);
var gu = /*#__PURE__*/function (_Qr2) {
  function gu() {
    var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
    _classCallCheck(this, gu);
    return _callSuper(this, gu, [!0, t]);
  }
  _inherits(gu, _Qr2);
  return _createClass(gu, [{
    key: "set",
    value: function set(t, n) {
      return process.env.NODE_ENV !== "production" && re("Set operation on key \"".concat(String(n), "\" failed: target is readonly."), t), !0;
    }
  }, {
    key: "deleteProperty",
    value: function deleteProperty(t, n) {
      return process.env.NODE_ENV !== "production" && re("Delete operation on key \"".concat(String(n), "\" failed: target is readonly."), t), !0;
    }
  }]);
}(Qr);
var mu = /* @__PURE__ */new _u(),
  Eu = /* @__PURE__ */new gu(),
  po = function po(e) {
    return e;
  },
  un = function un(e) {
    return Reflect.getPrototypeOf(e);
  };
function vu(e, t, n) {
  return function () {
    var s = this.__v_raw,
      r = /* @__PURE__ */w(s),
      i = ot(r),
      a = e === "entries" || e === Symbol.iterator && i,
      u = e === "keys" && i,
      c = s[e].apply(s, arguments),
      f = n ? po : t ? Ct : _e;
    return !t && Q(r, "iterate", u ? fo : st), oe(
    // inheriting all iterator properties
    Object.create(c), {
      // iterator protocol
      next: function next() {
        var _c$next = c.next(),
          l = _c$next.value,
          p = _c$next.done;
        return p ? {
          value: l,
          done: p
        } : {
          value: a ? [f(l[0]), f(l[1])] : f(l),
          done: p
        };
      }
    });
  };
}
function ln(e) {
  return function () {
    if (process.env.NODE_ENV !== "production") {
      var n = (arguments.length <= 0 ? undefined : arguments[0]) ? "on key \"".concat(arguments.length <= 0 ? undefined : arguments[0], "\" ") : "";
      re("".concat(Ht(e), " operation ").concat(n, "failed: target is readonly."), /* @__PURE__ */w(this));
    }
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function yu(e, t) {
  var n = {
    get: function get(s) {
      var r = this.__v_raw,
        i = /* @__PURE__ */w(r),
        a = /* @__PURE__ */w(s);
      e || (Oe(s, a) && Q(i, "get", s), Q(i, "get", a));
      var _un = un(i),
        u = _un.has,
        c = t ? po : e ? Ct : _e;
      if (u.call(i, s)) return c(r.get(s));
      if (u.call(i, a)) return c(r.get(a));
      r !== i && r.get(s);
    },
    get size() {
      var s = this.__v_raw;
      return !e && Q(/* @__PURE__ */w(s), "iterate", st), s.size;
    },
    has: function has(s) {
      var r = this.__v_raw,
        i = /* @__PURE__ */w(r),
        a = /* @__PURE__ */w(s);
      return e || (Oe(s, a) && Q(i, "has", s), Q(i, "has", a)), s === a ? r.has(s) : r.has(s) || r.has(a);
    },
    forEach: function forEach(s, r) {
      var i = this,
        a = i.__v_raw,
        u = /* @__PURE__ */w(a),
        c = t ? po : e ? Ct : _e;
      return !e && Q(u, "iterate", st), a.forEach(function (f, l) {
        return s.call(r, c(f), c(l), i);
      });
    }
  };
  return oe(n, e ? {
    add: ln("add"),
    set: ln("set"),
    delete: ln("delete"),
    clear: ln("clear")
  } : {
    add: function add(s) {
      var r = /* @__PURE__ */w(this),
        i = un(r),
        a = /* @__PURE__ */w(s),
        u = !t && ! /* @__PURE__ */q(s) && ! /* @__PURE__ */he(s) ? a : s;
      return i.has.call(r, u) || Oe(s, u) && i.has.call(r, s) || Oe(a, u) && i.has.call(r, a) || (r.add(u), Ue(r, "add", u, u)), this;
    },
    set: function set(s, r) {
      !t && ! /* @__PURE__ */q(r) && ! /* @__PURE__ */he(r) && (r = /* @__PURE__ */w(r));
      var i = /* @__PURE__ */w(this),
        _un2 = un(i),
        a = _un2.has,
        u = _un2.get;
      var c = a.call(i, s);
      c ? process.env.NODE_ENV !== "production" && cs(i, a, s) : (s = /* @__PURE__ */w(s), c = a.call(i, s));
      var f = u.call(i, s);
      return i.set(s, r), c ? Oe(r, f) && Ue(i, "set", s, r, f) : Ue(i, "add", s, r), this;
    },
    delete: function _delete(s) {
      var r = /* @__PURE__ */w(this),
        _un3 = un(r),
        i = _un3.has,
        a = _un3.get;
      var u = i.call(r, s);
      u ? process.env.NODE_ENV !== "production" && cs(r, i, s) : (s = /* @__PURE__ */w(s), u = i.call(r, s));
      var c = a ? a.call(r, s) : void 0,
        f = r.delete(s);
      return u && Ue(r, "delete", s, void 0, c), f;
    },
    clear: function clear() {
      var s = /* @__PURE__ */w(this),
        r = s.size !== 0,
        i = process.env.NODE_ENV !== "production" ? ot(s) ? new Map(s) : new Set(s) : void 0,
        a = s.clear();
      return r && Ue(s, "clear", void 0, void 0, i), a;
    }
  }), ["keys", "values", "entries", Symbol.iterator].forEach(function (s) {
    n[s] = vu(s, e, t);
  }), n;
}
function ei(e, t) {
  var n = yu(e, t);
  return function (o, s, r) {
    return s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_raw" ? o : Reflect.get(bn(n, s) && s in o ? n : o, s, r);
  };
}
var Cu = {
    get: /* @__PURE__ */ei(!1, !1)
  },
  Ou = {
    get: /* @__PURE__ */ei(!0, !1)
  };
function cs(e, t, n) {
  var o = /* @__PURE__ */w(n);
  if (o !== n && t.call(e, o)) {
    var s = Fr(e);
    re("Reactive ".concat(s, " contains both the raw and reactive versions of the same object").concat(s === "Map" ? " as keys" : "", ", which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible."));
  }
}
var ti = /* @__PURE__ */new WeakMap(),
  bu = /* @__PURE__ */new WeakMap(),
  ni = /* @__PURE__ */new WeakMap(),
  Su = /* @__PURE__ */new WeakMap();
function Tu(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function Au(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Tu(Fr(e));
}
// @__NO_SIDE_EFFECTS__
function Fo(e) {
  return /* @__PURE__ */he(e) ? e : oi(e, !1, mu, Cu, ti);
}
// @__NO_SIDE_EFFECTS__
function ho(e) {
  return oi(e, !0, Eu, Ou, ni);
}
function oi(e, t, n, o, s) {
  if (!H(e)) return process.env.NODE_ENV !== "production" && re("value cannot be made ".concat(t ? "readonly" : "reactive", ": ").concat(String(e))), e;
  if (e.__v_raw && !(t && e.__v_isReactive)) return e;
  var r = Au(e);
  if (r === 0) return e;
  var i = s.get(e);
  if (i) return i;
  var a = new Proxy(e, r === 2 ? o : n);
  return s.set(e, a), a;
}
// @__NO_SIDE_EFFECTS__
function be(e) {
  return /* @__PURE__ */he(e) ? /* @__PURE__ */be(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function he(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function q(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function yt(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function w(e) {
  var t = e && e.__v_raw;
  return t ? /* @__PURE__ */w(t) : e;
}
function et(e) {
  return !bn(e, "__v_skip") && Object.isExtensible(e) && Qa(e, "__v_skip", !0), e;
}
var _e = function _e(e) {
    return H(e) ? /* @__PURE__ */Fo(e) : e;
  },
  Ct = function Ct(e) {
    return H(e) ? /* @__PURE__ */ho(e) : e;
  };
// @__NO_SIDE_EFFECTS__
function U(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function $n(e) {
  return wu(e, !1);
}
function wu(e, t) {
  return /* @__PURE__ */U(e) ? e : new Du(e, t);
}
var Du = /*#__PURE__*/function () {
  function Du(t, n) {
    _classCallCheck(this, Du);
    this.dep = new Bo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */w(t), this._value = n ? t : _e(t), this.__v_isShallow = n;
  }
  return _createClass(Du, [{
    key: "value",
    get: function get() {
      return process.env.NODE_ENV !== "production" ? this.dep.track({
        target: this,
        type: "get",
        key: "value"
      }) : this.dep.track(), this._value;
    },
    set: function set(t) {
      var n = this._rawValue,
        o = this.__v_isShallow || /* @__PURE__ */q(t) || /* @__PURE__ */he(t);
      t = o ? t : /* @__PURE__ */w(t), Oe(t, n) && (this._rawValue = t, this._value = o ? t : _e(t), process.env.NODE_ENV !== "production" ? this.dep.trigger({
        target: this,
        type: "set",
        key: "value",
        newValue: t,
        oldValue: n
      }) : this.dep.trigger());
    }
  }]);
}();
function Mo(e) {
  return /* @__PURE__ */U(e) ? e.value : e;
}
// @__NO_SIDE_EFFECTS__
function fs(e) {
  process.env.NODE_ENV !== "production" && ! /* @__PURE__ */yt(e) && re("toRefs() expects a reactive object but received a plain one.");
  var t = P(e) ? new Array(e.length) : {};
  for (var n in e) t[n] = si(e, n);
  return t;
}
var Nu = /*#__PURE__*/function () {
  function Nu(t, n, o) {
    _classCallCheck(this, Nu);
    this._object = t, this._defaultValue = o, this.__v_isRef = !0, this._value = void 0, this._key = Ae(n) ? n : String(n), this._raw = /* @__PURE__ */w(t);
    var s = !0,
      r = t;
    if (!P(t) || Ae(this._key) || !Bn(this._key)) do s = ! /* @__PURE__ */yt(r) || /* @__PURE__ */q(r); while (s && (r = r.__v_raw));
    this._shallow = s;
  }
  return _createClass(Nu, [{
    key: "value",
    get: function get() {
      var t = this._object[this._key];
      return this._shallow && (t = Mo(t)), this._value = t === void 0 ? this._defaultValue : t;
    },
    set: function set(t) {
      if (this._shallow && /* @__PURE__ */U(this._raw[this._key])) {
        var n = this._object[this._key];
        if (/* @__PURE__ */U(n)) {
          n.value = t;
          return;
        }
      }
      this._object[this._key] = t;
    }
  }, {
    key: "dep",
    get: function get() {
      return cu(this._raw, this._key);
    }
  }]);
}();
var Iu = /*#__PURE__*/function () {
  function Iu(t) {
    _classCallCheck(this, Iu);
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  return _createClass(Iu, [{
    key: "value",
    get: function get() {
      return this._value = this._getter();
    }
  }]);
}(); // @__NO_SIDE_EFFECTS__
function to(e, t, n) {
  return /* @__PURE__ */U(e) ? e : K(e) ? new Iu(e) : H(e) && arguments.length > 1 ? si(e, t, n) : /* @__PURE__ */$n(e);
}
function si(e, t, n) {
  return new Nu(e, t, n);
}
var ku = /*#__PURE__*/function () {
  function ku(t, n, o) {
    _classCallCheck(this, ku);
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Bo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = jt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  return _createClass(ku, [{
    key: "notify",
    value: function notify() {
      if (this.flags |= 16, !(this.flags & 8) &&
      // avoid infinite self recursion
      V !== this) return Wr(this, !0), !0;
      process.env.NODE_ENV;
    }
  }, {
    key: "value",
    get: function get() {
      var t = process.env.NODE_ENV !== "production" ? this.dep.track({
        target: this,
        type: "get",
        key: "value"
      }) : this.dep.track();
      return qr(this), t && (t.version = this.dep.version), this._value;
    },
    set: function set(t) {
      this.setter ? this.setter(t) : process.env.NODE_ENV !== "production" && re("Write operation failed: computed value is readonly");
    }
  }]);
}(); // @__NO_SIDE_EFFECTS__
function Ru(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
  var o, s;
  K(e) ? o = e : (o = e.get, s = e.set);
  var r = new ku(o, s, n);
  return process.env.NODE_ENV, r;
}
var cn = {},
  An = /* @__PURE__ */new WeakMap();
var Xe;
function Vu(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : Xe;
  if (n) {
    var o = An.get(n);
    o || An.set(n, o = []), o.push(e);
  } else process.env.NODE_ENV !== "production" && !t && re("onWatcherCleanup() was called when there was no active watcher to associate with.");
}
function Pu(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : Ut;
  var o = n.immediate,
    s = n.deep,
    r = n.once,
    i = n.scheduler,
    a = n.augmentJob,
    u = n.call,
    c = function c(S) {
      (n.onWarn || re)("Invalid watch source: ", S, "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.");
    },
    f = function f(S) {
      return s ? S : /* @__PURE__ */q(S) || s === !1 || s === 0 ? He(S, 1) : He(S);
    };
  var l,
    p,
    d,
    _,
    O = !1,
    v = !1;
  if (/* @__PURE__ */U(e) ? (p = function p() {
    return e.value;
  }, O = /* @__PURE__ */q(e)) : /* @__PURE__ */be(e) ? (p = function p() {
    return f(e);
  }, O = !0) : P(e) ? (v = !0, O = e.some(function (S) {
    return /* @__PURE__ */be(S) || /* @__PURE__ */q(S);
  }), p = function p() {
    return e.map(function (S) {
      if (/* @__PURE__ */U(S)) return S.value;
      if (/* @__PURE__ */be(S)) return f(S);
      if (K(S)) return u ? u(S, 2) : S();
      process.env.NODE_ENV !== "production" && c(S);
    });
  }) : K(e) ? t ? p = u ? function () {
    return u(e, 2);
  } : e : p = function p() {
    if (d) {
      wt();
      try {
        d();
      } finally {
        Dt();
      }
    }
    var S = Xe;
    Xe = l;
    try {
      return u ? u(e, 3, [_]) : e(_);
    } finally {
      Xe = S;
    }
  } : (p = Et, process.env.NODE_ENV !== "production" && c(e)), t && s) {
    var S = p,
      R = s === !0 ? 1 / 0 : s;
    p = function p() {
      return He(S(), R);
    };
  }
  var y = Kr(),
    D = function D() {
      l.stop(), y && y.active && qa(y.effects, l);
    };
  if (r && t) {
    var _S = t;
    t = function t() {
      _S.apply(void 0, arguments), D();
    };
  }
  var A = v ? new Array(e.length).fill(cn) : cn;
  var x = function x(S) {
    if (!(!(l.flags & 1) || !l.dirty && !S)) if (t) {
      var _R = l.run();
      if (s || O || (v ? _R.some(function (b, W) {
        return Oe(b, A[W]);
      }) : Oe(_R, A))) {
        d && d();
        var b = Xe;
        Xe = l;
        try {
          var W = [_R,
          // pass undefined as the old value when it's changed for the first time
          A === cn ? void 0 : v && A[0] === cn ? [] : A, _];
          A = _R, u ? u(t, 3, W) :
          // @ts-expect-error
          t.apply(void 0, W);
        } finally {
          Xe = b;
        }
      }
    } else l.run();
  };
  return a && a(x), l = new au(p), l.scheduler = i ? function () {
    return i(x, !1);
  } : x, _ = function _(S) {
    return Vu(S, !1, l);
  }, d = l.onStop = function () {
    var S = An.get(l);
    if (S) {
      if (u) u(S, 4);else {
        var _iterator2 = _createForOfIteratorHelper(S),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var _R2 = _step2.value;
            _R2();
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
      An.delete(l);
    }
  }, process.env.NODE_ENV !== "production" && (l.onTrack = n.onTrack, l.onTrigger = n.onTrigger), t ? o ? x(!0) : A = l.run() : i ? i(x.bind(null, !0), !0) : l.run(), D.pause = l.pause.bind(l), D.resume = l.resume.bind(l), D.stop = D, D;
}
function He(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1 / 0;
  var n = arguments.length > 2 ? arguments[2] : undefined;
  if (t <= 0 || !H(e) || e.__v_skip || (n = n || /* @__PURE__ */new Map(), (n.get(e) || 0) >= t)) return e;
  if (n.set(e, t), t--, /* @__PURE__ */U(e)) He(e.value, t, n);else if (P(e)) for (var o = 0; o < e.length; o++) He(e[o], t, n);else if (Lr(e) || ot(e)) e.forEach(function (o) {
    He(o, t, n);
  });else if (Mr(e)) {
    for (var _o2 in e) He(e[_o2], t, n);
    var _iterator3 = _createForOfIteratorHelper(Object.getOwnPropertySymbols(e)),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var _o3 = _step3.value;
        Object.prototype.propertyIsEnumerable.call(e, _o3) && He(e[_o3], t, n);
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
  }
  return e;
}
/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
var rt = [];
function xu(e) {
  rt.push(e);
}
function Lu() {
  rt.pop();
}
var no = !1;
function $(e) {
  if (no) return;
  no = !0, wt();
  var n = rt.length ? rt[rt.length - 1].component : null,
    o = n && n.appContext.config.warnHandler,
    s = Bu();
  for (var _len1 = arguments.length, t = new Array(_len1 > 1 ? _len1 - 1 : 0), _key1 = 1; _key1 < _len1; _key1++) {
    t[_key1 - 1] = arguments[_key1];
  }
  if (o) Un(o, n, 11, [
  // eslint-disable-next-line no-restricted-syntax
  e + t.map(function (r) {
    var i, a;
    return (a = (i = r.toString) == null ? void 0 : i.call(r)) != null ? a : JSON.stringify(r);
  }).join(""), n && n.proxy, s.map(function (_ref5) {
    var r = _ref5.vnode;
    return "at <".concat(Di(n, r.type), ">");
  }).join("\n"), s]);else {
    var _console2;
    var r = ["[Vue warn]: ".concat(e)].concat(t);
    s.length && r.push.apply(r, ["\n"].concat(_toConsumableArray(Fu(s)))), (_console2 = console).warn.apply(_console2, _toConsumableArray(r));
  }
  Dt(), no = !1;
}
function Bu() {
  var e = rt[rt.length - 1];
  if (!e) return [];
  var t = [];
  for (; e;) {
    var n = t[0];
    n && n.vnode === e ? n.recurseCount++ : t.push({
      vnode: e,
      recurseCount: 0
    });
    var o = e.component && e.component.parent;
    e = o && o.vnode;
  }
  return t;
}
function Fu(e) {
  var t = [];
  return e.forEach(function (n, o) {
    t.push.apply(t, _toConsumableArray(o === 0 ? [] : ["\n"]).concat(_toConsumableArray(Mu(n))));
  }), t;
}
function Mu(_ref6) {
  var e = _ref6.vnode,
    t = _ref6.recurseCount;
  var n = t > 0 ? "... (".concat(t, " recursive calls)") : "",
    o = e.component ? e.component.parent == null : !1,
    s = " at <".concat(Di(e.component, e.type, o)),
    r = ">" + n;
  return e.props ? [s].concat(_toConsumableArray($u(e.props)), [r]) : [s + r];
}
function $u(e) {
  var t = [],
    n = Object.keys(e);
  return n.slice(0, 3).forEach(function (o) {
    t.push.apply(t, _toConsumableArray(ri(o, e[o])));
  }), n.length > 3 && t.push(" ..."), t;
}
function ri(e, t, n) {
  return se(t) ? (t = JSON.stringify(t), n ? t : ["".concat(e, "=").concat(t)]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : ["".concat(e, "=").concat(t)] : /* @__PURE__ */U(t) ? (t = ri(e, /* @__PURE__ */w(t.value), !0), n ? t : ["".concat(e, "=Ref<"), t, ">"]) : K(t) ? ["".concat(e, "=fn").concat(t.name ? "<".concat(t.name, ">") : "")] : (t = /* @__PURE__ */w(t), n ? t : ["".concat(e, "="), t]);
}
function Uu(e, t) {
  process.env.NODE_ENV !== "production" && e !== void 0 && (typeof e != "number" ? $("".concat(t, " is not a valid number - got ").concat(JSON.stringify(e), ".")) : isNaN(e) && $("".concat(t, " is NaN - the duration expression might be incorrect.")));
}
var $o = {
  sp: "serverPrefetch hook",
  bc: "beforeCreate hook",
  c: "created hook",
  bm: "beforeMount hook",
  m: "mounted hook",
  bu: "beforeUpdate hook",
  u: "updated",
  bum: "beforeUnmount hook",
  um: "unmounted hook",
  a: "activated hook",
  da: "deactivated hook",
  ec: "errorCaptured hook",
  rtc: "renderTracked hook",
  rtg: "renderTriggered hook",
  0: "setup function",
  1: "render function",
  2: "watcher getter",
  3: "watcher callback",
  4: "watcher cleanup function",
  5: "native event handler",
  6: "component event handler",
  7: "vnode hook",
  8: "directive hook",
  9: "transition hook",
  10: "app errorHandler",
  11: "app warnHandler",
  12: "ref function",
  13: "async component loader",
  14: "scheduler flush",
  15: "component update",
  16: "app unmount cleanup function"
};
function Un(e, t, n, o) {
  try {
    return o ? e.apply(void 0, _toConsumableArray(o)) : e();
  } catch (s) {
    Uo(s, t, n);
  }
}
function Hn(e, t, n, o) {
  if (K(e)) {
    var s = Un(e, t, n, o);
    return s && Xa(s) && s.catch(function (r) {
      Uo(r, t, n);
    }), s;
  }
  if (P(e)) {
    var _s2 = [];
    for (var r = 0; r < e.length; r++) _s2.push(Hn(e[r], t, n, o));
    return _s2;
  } else process.env.NODE_ENV !== "production" && $("Invalid value type passed to callWithAsyncErrorHandling(): ".concat(typeof e));
}
function Uo(e, t, n) {
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  var s = t ? t.vnode : null,
    _ref7 = t && t.appContext.config || Ut,
    r = _ref7.errorHandler,
    i = _ref7.throwUnhandledErrorInProduction;
  if (t) {
    var a = t.parent;
    var u = t.proxy,
      c = process.env.NODE_ENV !== "production" ? $o[n] : "https://vuejs.org/error-reference/#runtime-".concat(n);
    for (; a;) {
      var f = a.ec;
      if (f) {
        for (var l = 0; l < f.length; l++) if (f[l](e, u, c) === !1) return;
      }
      a = a.parent;
    }
    if (r) {
      wt(), Un(r, null, 10, [e, u, c]), Dt();
      return;
    }
  }
  Hu(e, n, s, o, i);
}
function Hu(e, t, n) {
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  var s = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : !1;
  if (process.env.NODE_ENV !== "production") {
    var r = $o[t];
    if (n && xu(n), $("Unhandled error".concat(r ? " during execution of ".concat(r) : "")), n && Lu(), o) throw e;
    console.error(e);
  } else {
    if (s) throw e;
    console.error(e);
  }
}
var ue = [];
var Ne = -1;
var vt = [];
var $e = null,
  ht = 0;
var ii = /* @__PURE__ */Promise.resolve();
var wn = null;
var ju = 100;
function ds(e) {
  var t = wn || ii;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ku(e) {
  var t = Ne + 1,
    n = ue.length;
  for (; t < n;) {
    var o = t + n >>> 1,
      s = ue[o],
      r = zt(s);
    r < e || r === e && s.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function ai(e) {
  if (!(e.flags & 1)) {
    var t = zt(e),
      n = ue[ue.length - 1];
    !n ||
    // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= zt(n) ? ue.push(e) : ue.splice(Ku(t), 0, e), e.flags |= 1, ui();
  }
}
function ui() {
  wn || (wn = ii.then(ci));
}
function li(e) {
  P(e) ? vt.push.apply(vt, _toConsumableArray(e)) : $e && e.id === -1 ? $e.splice(ht + 1, 0, e) : e.flags & 1 || (vt.push(e), e.flags |= 1), ui();
}
function zu(e) {
  if (vt.length) {
    var t = _toConsumableArray(new Set(vt)).sort(function (n, o) {
      return zt(n) - zt(o);
    });
    if (vt.length = 0, $e) {
      var _$e;
      (_$e = $e).push.apply(_$e, _toConsumableArray(t));
      return;
    }
    for ($e = t, process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */new Map()), ht = 0; ht < $e.length; ht++) {
      var n = $e[ht];
      process.env.NODE_ENV !== "production" && fi(e, n) || (n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2);
    }
    $e = null, ht = 0;
  }
}
var zt = function zt(e) {
  return e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
};
function ci(e) {
  process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */new Map());
  var t = process.env.NODE_ENV !== "production" ? function (n) {
    return fi(e, n);
  } : Et;
  try {
    for (Ne = 0; Ne < ue.length; Ne++) {
      var n = ue[Ne];
      if (n && !(n.flags & 8)) {
        if (process.env.NODE_ENV !== "production" && t(n)) continue;
        n.flags & 4 && (n.flags &= -2), Un(n, n.i, n.i ? 15 : 14), n.flags & 4 || (n.flags &= -2);
      }
    }
  } finally {
    for (; Ne < ue.length; Ne++) {
      var _n5 = ue[Ne];
      _n5 && (_n5.flags &= -2);
    }
    Ne = -1, ue.length = 0, zu(e), wn = null, (ue.length || vt.length) && ci(e);
  }
}
function fi(e, t) {
  var n = e.get(t) || 0;
  if (n > ju) {
    var o = t.i,
      s = o && zo(o.type);
    return Uo("Maximum recursive updates exceeded".concat(s ? " in component <".concat(s, ">") : "", ". This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function."), null, 10), !0;
  }
  return e.set(t, n + 1), !1;
}
var Wt = !1;
var pn = /* @__PURE__ */new Map();
process.env.NODE_ENV !== "production" && (Fn().__VUE_HMR_RUNTIME__ = {
  createRecord: oo(Wu),
  rerender: oo(Gu),
  reload: oo(Yu)
});
var Dn = /* @__PURE__ */new Map();
function Wu(e, t) {
  return Dn.has(e) ? !1 : (Dn.set(e, {
    initialDef: Nn(t),
    instances: /* @__PURE__ */new Set()
  }), !0);
}
function Nn(e) {
  return Ni(e) ? e.__vccOpts : e;
}
function Gu(e, t) {
  var n = Dn.get(e);
  n && (n.initialDef.render = t, _toConsumableArray(n.instances).forEach(function (o) {
    t && (o.render = t, Nn(o.type).render = t), o.renderCache = [], Wt = !0, o.job.flags & 8 || o.update(), Wt = !1;
  }));
}
function Yu(e, t) {
  var n = Dn.get(e);
  if (!n) return;
  t = Nn(t), ps(n.initialDef, t);
  var o = _toConsumableArray(n.instances);
  var _loop = function _loop() {
    var r = o[s],
      i = Nn(r.type);
    var a = pn.get(i);
    a || (i !== n.initialDef && ps(i, t), pn.set(i, a = /* @__PURE__ */new Set())), a.add(r), r.appContext.propsCache.delete(r.type), r.appContext.emitsCache.delete(r.type), r.appContext.optionsCache.delete(r.type), r.ceReload ? (a.add(r), r.ceReload(t.styles), a.delete(r)) : r.parent ? ai(function () {
      r.job.flags & 8 || (Wt = !0, r.parent.update(), Wt = !1, a.delete(r));
    }) : r.appContext.reload ? r.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn("[HMR] Root or manually mounted instance modified. Full reload required."), r.root.ce && r !== r.root && r.root.ce._removeChildStyle(i);
  };
  for (var s = 0; s < o.length; s++) {
    _loop();
  }
  li(function () {
    pn.clear();
  });
}
function ps(e, t) {
  oe(e, t);
  for (var n in e) n !== "__file" && !(n in t) && delete e[n];
}
function oo(e) {
  return function (t, n) {
    try {
      return e(t, n);
    } catch (o) {
      console.error(o), console.warn("[HMR] Something went wrong during Vue component hot-reload. Full reload required.");
    }
  };
}
var je,
  xt = [],
  _o = !1;
function qu(e) {
  var _je;
  for (var _len10 = arguments.length, t = new Array(_len10 > 1 ? _len10 - 1 : 0), _key10 = 1; _key10 < _len10; _key10++) {
    t[_key10 - 1] = arguments[_key10];
  }
  je ? (_je = je).emit.apply(_je, [e].concat(t)) : _o || xt.push({
    event: e,
    args: t
  });
}
function di(e, t) {
  var n, o;
  je = e, je ? (je.enabled = !0, xt.forEach(function (_ref8) {
    var _je2;
    var s = _ref8.event,
      r = _ref8.args;
    return (_je2 = je).emit.apply(_je2, [s].concat(_toConsumableArray(r)));
  }), xt = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */typeof window < "u" &&
  // some envs mock window but not fully
  window.HTMLElement &&
  // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((o = (n = window.navigator) == null ? void 0 : n.userAgent) != null && o.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push(function (r) {
    di(r, t);
  }), setTimeout(function () {
    je || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, _o = !0, xt = []);
  }, 3e3)) : (_o = !0, xt = []);
}
var Zu = /* @__PURE__ */Xu("component:updated"
/* COMPONENT_UPDATED */);
// @__NO_SIDE_EFFECTS__
function Xu(e) {
  return function (t) {
    qu(e, t.appContext.app, t.uid, t.parent ? t.parent.uid : void 0, t);
  };
}
var X = null,
  pi = null;
function hs(e) {
  var t = X;
  return X = e, pi = e && e.type.__scopeId || null, t;
}
function jn(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : X;
  var n = arguments.length > 2 ? arguments[2] : undefined;
  if (!t || e._n) return e;
  var _o4 = function o() {
    _o4._d && gs(-1);
    var r = hs(t);
    var i;
    try {
      i = e.apply(void 0, arguments);
    } finally {
      hs(r), _o4._d && gs(1);
    }
    return process.env.NODE_ENV !== "production" && Zu(t), i;
  };
  return _o4._n = !0, _o4._c = !0, _o4._d = !0, _o4;
}
function In(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
  var o = sn();
  if (o || yi) {
    var s = o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (s && e in s) return s[e];
    if (arguments.length > 1) return n && K(t) ? t.call(o && o.proxy) : t;
    process.env.NODE_ENV !== "production" && $("injection \"".concat(String(e), "\" not found."));
  } else process.env.NODE_ENV !== "production" && $("inject() can only be used inside setup() or functional components.");
}
function go() {
  return !!(sn() || yi);
}
var Ju = /* @__PURE__ */Symbol.for("v-scx"),
  Qu = function Qu() {
    {
      var e = In(Ju);
      return e || process.env.NODE_ENV !== "production" && $("Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."), e;
    }
  };
function hi(e, t, n) {
  return process.env.NODE_ENV !== "production" && !K(t) && $("`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."), el(e, t, n);
}
function el(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : Ut;
  var o = n.immediate,
    s = n.deep,
    r = n.flush,
    i = n.once;
  process.env.NODE_ENV !== "production" && !t && (o !== void 0 && $('watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.'), s !== void 0 && $('watch() "deep" option is only respected when using the watch(source, callback, options?) signature.'), i !== void 0 && $('watch() "once" option is only respected when using the watch(source, callback, options?) signature.'));
  var a = oe({}, n);
  process.env.NODE_ENV !== "production" && (a.onWarn = $);
  var u = t && o || !t && r !== "post";
  var c;
  if (Zt) {
    if (r === "sync") {
      var d = Qu();
      c = d.__watcherHandles || (d.__watcherHandles = []);
    } else if (!u) {
      var _d2 = function _d2() {};
      return _d2.stop = Et, _d2.resume = Et, _d2.pause = Et, _d2;
    }
  }
  var f = ut;
  a.call = function (d, _, O) {
    return Hn(d, f, _, O);
  };
  var l = !1;
  r === "post" ? a.scheduler = function (d) {
    hl(d, f && f.suspense);
  } : r !== "sync" && (l = !0, a.scheduler = function (d, _) {
    _ ? d() : ai(d);
  }), a.augmentJob = function (d) {
    t && (d.flags |= 4), l && (d.flags |= 2, f && (d.id = f.uid, d.i = f));
  };
  var p = Pu(e, t, a);
  return Zt && (c ? c.push(p) : u && p()), p;
}
var tl = function tl(e) {
    return e.__isTeleport;
  },
  qe = /* @__PURE__ */Symbol("_leaveCb"),
  Vt = /* @__PURE__ */Symbol("_enterCb");
function nl() {
  var e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */new Map()
  };
  return al(function () {
    e.isMounted = !0;
  }), ll(function () {
    e.isUnmounting = !0;
  }), e;
}
var ie = [Function, Array],
  ol = {
    mode: String,
    appear: Boolean,
    persisted: Boolean,
    // enter
    onBeforeEnter: ie,
    onEnter: ie,
    onAfterEnter: ie,
    onEnterCancelled: ie,
    // leave
    onBeforeLeave: ie,
    onLeave: ie,
    onAfterLeave: ie,
    onLeaveCancelled: ie,
    // appear
    onBeforeAppear: ie,
    onAppear: ie,
    onAfterAppear: ie,
    onAppearCancelled: ie
  };
function sl(e, t) {
  var n = e.leavingVNodes;
  var o = n.get(t.type);
  return o || (o = /* @__PURE__ */Object.create(null), n.set(t.type, o)), o;
}
function mo(e, t, n, o, s) {
  var r = t.appear,
    i = t.mode,
    _t$persisted = t.persisted,
    a = _t$persisted === void 0 ? !1 : _t$persisted,
    u = t.onBeforeEnter,
    c = t.onEnter,
    f = t.onAfterEnter,
    l = t.onEnterCancelled,
    p = t.onBeforeLeave,
    d = t.onLeave,
    _ = t.onAfterLeave,
    O = t.onLeaveCancelled,
    v = t.onBeforeAppear,
    y = t.onAppear,
    D = t.onAfterAppear,
    A = t.onAppearCancelled,
    x = String(e.key),
    S = sl(n, e),
    R = function R(T, E) {
      T && Hn(T, o, 9, E);
    },
    b = function b(T, E) {
      var m = E[1];
      R(T, E), P(T) ? T.every(function (g) {
        return g.length <= 1;
      }) && m() : T.length <= 1 && m();
    },
    W = {
      mode: i,
      persisted: a,
      beforeEnter: function beforeEnter(T) {
        var E = u;
        if (!n.isMounted) if (r) E = v || u;else return;
        T[qe] && T[qe](!0
        /* cancelled */);
        var m = S[x];
        m && El(e, m) && m.el[qe] && m.el[qe](), R(E, [T]);
      },
      enter: function enter(T) {
        if (!Wt && S[x] === e) return;
        var E = c,
          m = f,
          g = l;
        if (!n.isMounted) if (r) E = y || c, m = D || f, g = A || l;else return;
        var N = !1;
        T[Vt] = function (ee) {
          N || (N = !0, ee ? R(g, [T]) : R(m, [T]), W.delayedLeave && W.delayedLeave(), T[Vt] = void 0);
        };
        var B = T[Vt].bind(null, !1);
        E ? b(E, [T, B]) : B();
      },
      leave: function leave(T, E) {
        var m = String(e.key);
        if (T[Vt] && T[Vt](!0
        /* cancelled */), n.isUnmounting) return E();
        R(p, [T]);
        var g = !1;
        T[qe] = function (B) {
          g || (g = !0, E(), B ? R(O, [T]) : R(_, [T]), T[qe] = void 0, S[m] === e && delete S[m]);
        };
        var N = T[qe].bind(null, !1);
        S[m] = e, d ? b(d, [T, N]) : N();
      },
      clone: function clone(T) {
        return mo(T, t, n, o);
      }
    };
  return W;
}
function kn(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, kn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function _i(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  var n = arguments.length > 2 ? arguments[2] : undefined;
  var o = [],
    s = 0;
  for (var r = 0; r < e.length; r++) {
    var i = e[r];
    var a = n == null ? i.key : String(n) + String(i.key != null ? i.key : r);
    i.type === ge ? (i.patchFlag & 128 && s++, o = o.concat(_i(i.children, t, a))) : (t || i.type !== Gt) && o.push(a != null ? qt(i, {
      key: a
    }) : i);
  }
  if (s > 1) for (var _r2 = 0; _r2 < o.length; _r2++) o[_r2].patchFlag = -2;
  return o;
}
// @__NO_SIDE_EFFECTS__
function Le(e, t) {
  return K(e) ?
  // #8236: extend call and options.name access are considered side-effects
  // by Rollup, so we have to wrap it in a pure-annotated IIFE.
  oe({
    name: e.name
  }, t, {
    setup: e
  }) : e;
}
Fn().requestIdleCallback;
Fn().cancelIdleCallback;
var rl = function rl(e) {
  return !!e.type.__asyncLoader;
};
function il(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : ut;
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
  if (n) {
    var s = n[e] || (n[e] = []),
      r = t.__weh || (t.__weh = function () {
        wt();
        for (var _len11 = arguments.length, i = new Array(_len11), _key11 = 0; _key11 < _len11; _key11++) {
          i[_key11] = arguments[_key11];
        }
        var a = Cl(n),
          u = Hn(t, n, e, i);
        return a(), Dt(), u;
      });
    return o ? s.unshift(r) : s.push(r), r;
  } else if (process.env.NODE_ENV !== "production") {
    var _s3 = $r($o[e].replace(/ hook$/, ""));
    $("".concat(_s3, " is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement."));
  }
}
var Ho = function Ho(e) {
    return function (t) {
      var n = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : ut;
      (!Zt || e === "sp") && il(e, function () {
        return t.apply(void 0, arguments);
      }, n);
    };
  },
  al = Ho("m"),
  ul = Ho("u"),
  ll = Ho("bum"),
  gi = "components";
function Mt(e, t) {
  return Ei(gi, e, !0, t) || e;
}
var mi = /* @__PURE__ */Symbol.for("v-ndc");
function jo(e) {
  return se(e) ? Ei(gi, e, !1) || e : e || mi;
}
function Ei(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !0;
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
  var s = X || ut;
  if (s) {
    var r = s.type;
    {
      var a = zo(r, !1);
      if (a && (a === t || a === Sn(t) || a === Ht(Sn(t)))) return r;
    }
    var i =
    // local registration
    // check instance[type] first which is resolved for options API
    _s(s[e] || r[e], t) ||
    // global registration
    _s(s.appContext[e], t);
    return !i && o ? r : (process.env.NODE_ENV !== "production" && n && !i && $("Failed to resolve ".concat(e.slice(0, -1), ": ").concat(t, "\nIf this is a native custom element, make sure to exclude it from component resolution via compilerOptions.isCustomElement.")), i);
  } else process.env.NODE_ENV !== "production" && $("resolve".concat(Ht(e.slice(0, -1)), " can only be used in render() or setup()."));
}
function _s(e, t) {
  return e && (e[t] || e[Sn(t)] || e[Ht(Sn(t))]);
}
function Eo(e, t, n, o) {
  var s;
  var r = n,
    i = P(e);
  if (i || se(e)) {
    var a = i && /* @__PURE__ */be(e);
    var u = !1,
      c = !1;
    a && (u = ! /* @__PURE__ */q(e), c = /* @__PURE__ */he(e), e = Mn(e)), s = new Array(e.length);
    for (var f = 0, l = e.length; f < l; f++) s[f] = t(u ? c ? Ct(_e(e[f])) : _e(e[f]) : e[f], f, void 0, r);
  } else if (typeof e == "number") {
    if (process.env.NODE_ENV !== "production" && (!Number.isInteger(e) || e < 0)) $("The v-for range expects a positive integer value but got ".concat(e, ".")), s = [];else {
      s = new Array(e);
      for (var _a2 = 0; _a2 < e; _a2++) s[_a2] = t(_a2 + 1, _a2, void 0, r);
    }
  } else if (H(e)) {
    if (e[Symbol.iterator]) s = Array.from(e, function (a, u) {
      return t(a, u, void 0, r);
    });else {
      var _a3 = Object.keys(e);
      s = new Array(_a3.length);
      for (var _u3 = 0, _c2 = _a3.length; _u3 < _c2; _u3++) {
        var _f2 = _a3[_u3];
        s[_u3] = t(e[_f2], _f2, _u3, r);
      }
    }
  } else s = [];
  return s;
}
function cl(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var o = arguments.length > 3 ? arguments[3] : undefined;
  var s = arguments.length > 4 ? arguments[4] : undefined;
  if (X.ce || X.parent && rl(X.parent) && X.parent.ce) {
    var c = Object.keys(n).length > 0;
    return k(), le(ge, null, [Re("slot", n, o)], c ? -2 : 64);
  }
  var r = e[t];
  process.env.NODE_ENV !== "production" && r && r.length > 1 && ($("SSR-optimized slot function detected in a non-SSR-optimized render function. You need to mark this component with $dynamic-slots in the parent template."), r = function r() {
    return [];
  }), r && r._c && (r._d = !1), k();
  var i = r && vi(r(n)),
    a = n.key ||
    // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    i && i.key,
    u = le(ge, {
      key: (a && !Ae(a) ? a : "_".concat(t)) + (
      // #7256 force differentiate fallback content from actual content
      !i && o ? "_fb" : "")
    }, i || [], i && e._ === 1 ? 64 : -2);
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), r && r._c && (r._d = !0), u;
}
function vi(e) {
  return e.some(function (t) {
    return Si(t) ? !(t.type === Gt || t.type === ge && !vi(t.children)) : !0;
  }) ? e : null;
}
function fl(e, t) {
  var n = {};
  if (process.env.NODE_ENV !== "production" && !H(e)) return $("v-on with no argument expects an object value."), n;
  for (var o in e) n[$r(o)] = e[o];
  return n;
}
var dl = {};
process.env.NODE_ENV !== "production" && (dl.ownKeys = function (e) {
  return $("Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."), Reflect.ownKeys(e);
});
var yi = null;
var pl = {},
  Ci = function Ci(e) {
    return Object.getPrototypeOf(e) === pl;
  },
  hl = gl,
  _l = function _l(e) {
    return e.__isSuspense;
  };
function gl(e, t) {
  var _t$effects;
  t && t.pendingBranch ? P(e) ? (_t$effects = t.effects).push.apply(_t$effects, _toConsumableArray(e)) : t.effects.push(e) : li(e);
}
var ge = /* @__PURE__ */Symbol.for("v-fgt"),
  Oi = /* @__PURE__ */Symbol.for("v-txt"),
  Gt = /* @__PURE__ */Symbol.for("v-cmt"),
  hn = [];
var ne = null;
function k() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
  hn.push(ne = e ? null : []);
}
function ml() {
  hn.pop(), ne = hn[hn.length - 1] || null;
}
var Yt = 1;
function gs(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  Yt += e, e < 0 && ne && t && (ne.hasOnce = !0);
}
function bi(e) {
  return e.dynamicChildren = Yt > 0 ? ne || Wa : null, ml(), Yt > 0 && ne && ne.push(e), e;
}
function M(e, t, n, o, s, r) {
  return bi(Se(e, t, n, o, s, r, !0));
}
function le(e, t, n, o, s) {
  return bi(Re(e, t, n, o, s, !0));
}
function Si(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function El(e, t) {
  if (process.env.NODE_ENV !== "production" && t.shapeFlag & 6 && e.component) {
    var n = pn.get(t.type);
    if (n && n.has(e.component)) return e.shapeFlag &= -257, t.shapeFlag &= -513, !1;
  }
  return e.type === t.type && e.key === t.key;
}
var vl = function vl() {
    return Ai.apply(void 0, arguments);
  },
  Ti = function Ti(_ref9) {
    var e = _ref9.key;
    return e !== null && e !== void 0 ? e : null;
  },
  _n = function _n(_ref0) {
    var e = _ref0.ref,
      t = _ref0.ref_key,
      n = _ref0.ref_for;
    return typeof e == "number" && (e = "" + e), e != null ? se(e) || /* @__PURE__ */U(e) || K(e) ? {
      i: X,
      r: e,
      k: t,
      f: !!n
    } : e : null;
  };
function Se(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
  var s = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : null;
  var r = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : e === ge ? 0 : 1;
  var i = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : !1;
  var a = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : !1;
  var u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ti(t),
    ref: t && _n(t),
    scopeId: pi,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: o,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: X
  };
  return a ? (Ko(u, n), r & 128 && e.normalize(u)) : n && (u.shapeFlag |= se(n) ? 8 : 16), process.env.NODE_ENV !== "production" && u.key !== u.key && $("VNode created with invalid key (NaN). VNode type:", u.type), Yt > 0 &&
  // avoid a block node from tracking itself
  !i &&
  // has current parent block
  ne && (
  // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  u.patchFlag > 0 || r & 6) &&
  // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && ne.push(u), u;
}
var Re = process.env.NODE_ENV !== "production" ? vl : Ai;
function Ai(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
  var s = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : null;
  var r = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : !1;
  if ((!e || e === mi) && (process.env.NODE_ENV !== "production" && !e && $("Invalid vnode type when creating vnode: ".concat(e, ".")), e = Gt), Si(e)) {
    var a = qt(e, t, !0
    /* mergeRef: true */);
    return n && Ko(a, n), Yt > 0 && !r && ne && (a.shapeFlag & 6 ? ne[ne.indexOf(e)] = a : ne.push(a)), a.patchFlag = -2, a;
  }
  if (Ni(e) && (e = e.__vccOpts), t) {
    t = yl(t);
    var _t3 = t,
      _a4 = _t3.class,
      u = _t3.style;
    _a4 && !se(_a4) && (t.class = xe(_a4)), H(u) && (/* @__PURE__ */yt(u) && !P(u) && (u = oe({}, u)), t.style = Ge(u));
  }
  var i = se(e) ? 1 : _l(e) ? 128 : tl(e) ? 64 : H(e) ? 4 : K(e) ? 2 : 0;
  return process.env.NODE_ENV !== "production" && i & 4 && /* @__PURE__ */yt(e) && (e = /* @__PURE__ */w(e), $("Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.", "\nComponent that was made reactive: ", e)), Se(e, t, n, o, s, i, r, !0);
}
function yl(e) {
  return e ? /* @__PURE__ */yt(e) || Ci(e) ? oe({}, e) : e : null;
}
function qt(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !1;
  var s = e.props,
    r = e.ref,
    i = e.patchFlag,
    a = e.children,
    u = e.transition,
    c = t ? zn(s || {}, t) : s,
    f = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: e.type,
      props: c,
      key: c && Ti(c),
      ref: t && t.ref ?
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? P(r) ? r.concat(_n(t)) : [r, _n(t)] : _n(t) : r,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: process.env.NODE_ENV !== "production" && i === -1 && P(a) ? a.map(wi) : a,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      // if the vnode is cloned with extra props, we can no longer assume its
      // existing patch flag to be reliable and need to add the FULL_PROPS flag.
      // note: preserve flag for fragments since they use the flag for children
      // fast paths only.
      patchFlag: t && e.type !== ge ? i === -1 ? 16 : i | 16 : i,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: u,
      // These should technically only be non-null on mounted VNodes. However,
      // they *should* be copied for kept-alive vnodes. So we just always copy
      // them since them being non-null during a mount doesn't affect the logic as
      // they will simply be overwritten.
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && qt(e.ssContent),
      ssFallback: e.ssFallback && qt(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce
    };
  return u && o && kn(f, u.clone(f)), f;
}
function wi(e) {
  var t = qt(e);
  return P(e.children) && (t.children = e.children.map(wi)), t;
}
function Kn() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : " ";
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  return Re(Oi, null, e, t);
}
function ye() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  return t ? (k(), le(Gt, null, e)) : Re(Gt, null, e);
}
function Ko(e, t) {
  var n = 0;
  var o = e.shapeFlag;
  if (t == null) t = null;else if (P(t)) n = 16;else if (typeof t == "object") {
    if (o & 65) {
      var s = t.default;
      s && (s._c && (s._d = !1), Ko(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      var _s4 = t._;
      !_s4 && !Ci(t) ? t._ctx = X : _s4 === 3 && X && (X.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  } else K(t) ? (t = {
    default: t,
    _ctx: X
  }, n = 32) : (t = String(t), o & 64 ? (n = 16, t = [Kn(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function zn() {
  var t = {};
  for (var n = 0; n < arguments.length; n++) {
    var o = n < 0 || arguments.length <= n ? undefined : arguments[n];
    for (var s in o) if (s === "class") t.class !== o.class && (t.class = xe([t.class, o.class]));else if (s === "style") t.style = Ge([t.style, o.style]);else if (Ga(s)) {
      var r = t[s],
        i = o[s];
      i && r !== i && !(P(r) && r.includes(i)) ? t[s] = r ? [].concat(r, i) : i : i == null && r == null &&
      // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
      // the model listener.
      !Ya(s) && (t[s] = i);
    } else s !== "" && (t[s] = o[s]);
  }
  return t;
}
var ut = null;
var sn = function sn() {
  return ut || X;
};
var vo;
{
  var e = Fn(),
    t = function t(n, o) {
      var s;
      return (s = e[n]) || (s = e[n] = []), s.push(o), function (r) {
        s.length > 1 ? s.forEach(function (i) {
          return i(r);
        }) : s[0](r);
      };
    };
  vo = t("__VUE_INSTANCE_SETTERS__", function (n) {
    return ut = n;
  }), t("__VUE_SSR_SETTERS__", function (n) {
    return Zt = n;
  });
}
var Cl = function Cl(e) {
  var t = ut;
  return vo(e), e.scope.on(), function () {
    e.scope.off(), vo(t);
  };
};
var Zt = !1;
process.env.NODE_ENV;
var Ol = /(?:^|[-_])\w/g,
  bl = function bl(e) {
    return e.replace(Ol, function (t) {
      return t.toUpperCase();
    }).replace(/[-_]/g, "");
  };
function zo(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !0;
  return K(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Di(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
  var o = zo(t);
  if (!o && t.__file) {
    var s = t.__file.match(/([^/\\]+)\.\w+$/);
    s && (o = s[1]);
  }
  if (!o && e) {
    var _s5 = function _s5(r) {
      for (var i in r) if (r[i] === t) return i;
    };
    o = _s5(e.components) || e.parent && _s5(e.parent.type.components) || _s5(e.appContext.components);
  }
  return o ? bl(o) : n ? "App" : "Anonymous";
}
function Ni(e) {
  return K(e) && "__vccOpts" in e;
}
var Ot = function Ot(e, t) {
  var n = /* @__PURE__ */Ru(e, t, Zt);
  if (process.env.NODE_ENV !== "production") {
    var o = sn();
    o && o.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
  }
  return n;
};
function Sl() {
  if (process.env.NODE_ENV === "production" || typeof window > "u") return;
  var e = {
      style: "color:#3ba776"
    },
    t = {
      style: "color:#1677ff"
    },
    n = {
      style: "color:#f5222d"
    },
    o = {
      style: "color:#eb2f96"
    },
    s = {
      __vue_custom_formatter: !0,
      header: function header(l) {
        if (!H(l)) return null;
        if (l.__isVue) return ["div", e, "VueInstance"];
        if (/* @__PURE__ */U(l)) {
          wt();
          var p = l.value;
          return Dt(), ["div", {}, ["span", e, f(l)], "<", a(p), ">"];
        } else {
          if (/* @__PURE__ */be(l)) return ["div", {}, ["span", e, /* @__PURE__ */q(l) ? "ShallowReactive" : "Reactive"], "<", a(l), ">".concat(/* @__PURE__ */he(l) ? " (readonly)" : "")];
          if (/* @__PURE__ */he(l)) return ["div", {}, ["span", e, /* @__PURE__ */q(l) ? "ShallowReadonly" : "Readonly"], "<", a(l), ">"];
        }
        return null;
      },
      hasBody: function hasBody(l) {
        return l && l.__isVue;
      },
      body: function body(l) {
        if (l && l.__isVue) return ["div", {}].concat(_toConsumableArray(r(l.$)));
      }
    };
  function r(l) {
    var p = [];
    l.type.props && l.props && p.push(i("props", /* @__PURE__ */w(l.props))), l.setupState !== Ut && p.push(i("setup", l.setupState)), l.data !== Ut && p.push(i("data", /* @__PURE__ */w(l.data)));
    var d = u(l, "computed");
    d && p.push(i("computed", d));
    var _ = u(l, "inject");
    return _ && p.push(i("injected", _)), p.push(["div", {}, ["span", {
      style: o.style + ";opacity:0.66"
    }, "$ (internal): "], ["object", {
      object: l
    }]]), p;
  }
  function i(l, p) {
    return p = oe({}, p), Object.keys(p).length ? ["div", {
      style: "line-height:1.25em;margin-bottom:0.6em"
    }, ["div", {
      style: "color:#476582"
    }, l], ["div", {
      style: "padding-left:1.25em"
    }].concat(_toConsumableArray(Object.keys(p).map(function (d) {
      return ["div", {}, ["span", o, d + ": "], a(p[d], !1)];
    })))] : ["span", {}];
  }
  function a(l) {
    var p = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !0;
    return typeof l == "number" ? ["span", t, l] : typeof l == "string" ? ["span", n, JSON.stringify(l)] : typeof l == "boolean" ? ["span", o, l] : H(l) ? ["object", {
      object: p ? /* @__PURE__ */w(l) : l
    }] : ["span", n, String(l)];
  }
  function u(l, p) {
    var d = l.type;
    if (K(d)) return;
    var _ = {};
    for (var O in l.ctx) c(d, O, p) && (_[O] = l.ctx[O]);
    return _;
  }
  function c(l, p, d) {
    var _ = l[d];
    if (P(_) && _.includes(p) || H(_) && p in _ || l.extends && c(l.extends, p, d) || l.mixins && l.mixins.some(function (O) {
      return c(O, p, d);
    })) return !0;
  }
  function f(l) {
    return /* @__PURE__ */q(l) ? "ShallowRef" : l.effect ? "ComputedRef" : "Ref";
  }
  window.devtoolsFormatters ? window.devtoolsFormatters.push(s) : window.devtoolsFormatters = [s];
}
var Ii = process.env.NODE_ENV !== "production" ? $ : Et;
process.env.NODE_ENV;
process.env.NODE_ENV;
/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
var Tl;
var ms = typeof window < "u" && window.trustedTypes;
if (ms) try {
  Tl = /* @__PURE__ */ms.createPolicy("vue", {
    createHTML: function createHTML(e) {
      return e;
    }
  });
} catch (e) {
  process.env.NODE_ENV !== "production" && Ii("Error creating trusted types policy: ".concat(e));
}
var Fe = "transition",
  Pt = "animation",
  Xt = /* @__PURE__ */Symbol("_vtc"),
  ki = {
    name: String,
    type: String,
    css: {
      type: Boolean,
      default: !0
    },
    duration: [String, Number, Object],
    enterFromClass: String,
    enterActiveClass: String,
    enterToClass: String,
    appearFromClass: String,
    appearActiveClass: String,
    appearToClass: String,
    leaveFromClass: String,
    leaveActiveClass: String,
    leaveToClass: String
  },
  Al = /* @__PURE__ */oe({}, ol, ki),
  Ze = function Ze(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
    P(e) ? e.forEach(function (n) {
      return n.apply(void 0, _toConsumableArray(t));
    }) : e && e.apply(void 0, _toConsumableArray(t));
  },
  Es = function Es(e) {
    return e ? P(e) ? e.some(function (t) {
      return t.length > 1;
    }) : e.length > 1 : !1;
  };
function wl(e) {
  var t = {};
  for (var g in e) g in ki || (t[g] = e[g]);
  if (e.css === !1) return t;
  var _e$name = e.name,
    n = _e$name === void 0 ? "v" : _e$name,
    o = e.type,
    s = e.duration,
    _e$enterFromClass = e.enterFromClass,
    r = _e$enterFromClass === void 0 ? "".concat(n, "-enter-from") : _e$enterFromClass,
    _e$enterActiveClass = e.enterActiveClass,
    i = _e$enterActiveClass === void 0 ? "".concat(n, "-enter-active") : _e$enterActiveClass,
    _e$enterToClass = e.enterToClass,
    a = _e$enterToClass === void 0 ? "".concat(n, "-enter-to") : _e$enterToClass,
    _e$appearFromClass = e.appearFromClass,
    u = _e$appearFromClass === void 0 ? r : _e$appearFromClass,
    _e$appearActiveClass = e.appearActiveClass,
    c = _e$appearActiveClass === void 0 ? i : _e$appearActiveClass,
    _e$appearToClass = e.appearToClass,
    f = _e$appearToClass === void 0 ? a : _e$appearToClass,
    _e$leaveFromClass = e.leaveFromClass,
    l = _e$leaveFromClass === void 0 ? "".concat(n, "-leave-from") : _e$leaveFromClass,
    _e$leaveActiveClass = e.leaveActiveClass,
    p = _e$leaveActiveClass === void 0 ? "".concat(n, "-leave-active") : _e$leaveActiveClass,
    _e$leaveToClass = e.leaveToClass,
    d = _e$leaveToClass === void 0 ? "".concat(n, "-leave-to") : _e$leaveToClass,
    _ = Dl(s),
    O = _ && _[0],
    v = _ && _[1],
    y = t.onBeforeEnter,
    D = t.onEnter,
    A = t.onEnterCancelled,
    x = t.onLeave,
    S = t.onLeaveCancelled,
    _t$onBeforeAppear = t.onBeforeAppear,
    R = _t$onBeforeAppear === void 0 ? y : _t$onBeforeAppear,
    _t$onAppear = t.onAppear,
    b = _t$onAppear === void 0 ? D : _t$onAppear,
    _t$onAppearCancelled = t.onAppearCancelled,
    W = _t$onAppearCancelled === void 0 ? A : _t$onAppearCancelled,
    T = function T(g, N, B, ee) {
      g._enterCancelled = ee, Me(g, N ? f : a), Me(g, N ? c : i), B && B();
    },
    E = function E(g, N) {
      g._isLeaving = !1, Me(g, l), Me(g, d), Me(g, p), N && N();
    },
    m = function m(g) {
      return function (N, B) {
        var ee = g ? b : D,
          J = function J() {
            return T(N, g, B);
          };
        Ze(ee, [N, J]), vs(function () {
          Me(N, g ? u : r), ve(N, g ? f : a), Es(ee) || ys(N, o, O, J);
        });
      };
    };
  return oe(t, {
    onBeforeEnter: function onBeforeEnter(g) {
      Ze(y, [g]), ve(g, r), ve(g, i);
    },
    onBeforeAppear: function onBeforeAppear(g) {
      Ze(R, [g]), ve(g, u), ve(g, c);
    },
    onEnter: m(!1),
    onAppear: m(!0),
    onLeave: function onLeave(g, N) {
      g._isLeaving = !0;
      var B = function B() {
        return E(g, N);
      };
      ve(g, l), g._enterCancelled ? (ve(g, p), yo(g)) : (yo(g), ve(g, p)), vs(function () {
        g._isLeaving && (Me(g, l), ve(g, d), Es(x) || ys(g, o, v, B));
      }), Ze(x, [g, B]);
    },
    onEnterCancelled: function onEnterCancelled(g) {
      T(g, !1, void 0, !0), Ze(A, [g]);
    },
    onAppearCancelled: function onAppearCancelled(g) {
      T(g, !0, void 0, !0), Ze(W, [g]);
    },
    onLeaveCancelled: function onLeaveCancelled(g) {
      E(g), Ze(S, [g]);
    }
  });
}
function Dl(e) {
  if (e == null) return null;
  if (H(e)) return [so(e.enter), so(e.leave)];
  {
    var _t4 = so(e);
    return [_t4, _t4];
  }
}
function so(e) {
  var t = eu(e);
  return process.env.NODE_ENV !== "production" && Uu(t, "<transition> explicit duration"), t;
}
function ve(e, t) {
  t.split(/\s+/).forEach(function (n) {
    return n && e.classList.add(n);
  }), (e[Xt] || (e[Xt] = /* @__PURE__ */new Set())).add(t);
}
function Me(e, t) {
  t.split(/\s+/).forEach(function (o) {
    return o && e.classList.remove(o);
  });
  var n = e[Xt];
  n && (n.delete(t), n.size || (e[Xt] = void 0));
}
function vs(e) {
  requestAnimationFrame(function () {
    requestAnimationFrame(e);
  });
}
var Nl = 0;
function ys(e, t, n, o) {
  var s = e._endId = ++Nl,
    r = function r() {
      s === e._endId && o();
    };
  if (n != null) return setTimeout(r, n);
  var _Ri = Ri(e, t),
    i = _Ri.type,
    a = _Ri.timeout,
    u = _Ri.propCount;
  if (!i) return o();
  var c = i + "end";
  var f = 0;
  var l = function l() {
      e.removeEventListener(c, p), r();
    },
    p = function p(d) {
      d.target === e && ++f >= u && l();
    };
  setTimeout(function () {
    f < u && l();
  }, a + 1), e.addEventListener(c, p);
}
function Ri(e, t) {
  var n = window.getComputedStyle(e),
    o = function o(_) {
      return (n[_] || "").split(", ");
    },
    s = o("".concat(Fe, "Delay")),
    r = o("".concat(Fe, "Duration")),
    i = Cs(s, r),
    a = o("".concat(Pt, "Delay")),
    u = o("".concat(Pt, "Duration")),
    c = Cs(a, u);
  var f = null,
    l = 0,
    p = 0;
  t === Fe ? i > 0 && (f = Fe, l = i, p = r.length) : t === Pt ? c > 0 && (f = Pt, l = c, p = u.length) : (l = Math.max(i, c), f = l > 0 ? i > c ? Fe : Pt : null, p = f ? f === Fe ? r.length : u.length : 0);
  var d = f === Fe && /\b(?:transform|all)(?:,|$)/.test(o("".concat(Fe, "Property")).toString());
  return {
    type: f,
    timeout: l,
    propCount: p,
    hasTransform: d
  };
}
function Cs(e, t) {
  for (; e.length < t.length;) e = e.concat(e);
  return Math.max.apply(Math, _toConsumableArray(t.map(function (n, o) {
    return Os(n) + Os(e[o]);
  })));
}
function Os(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function yo(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
process.env.NODE_ENV;
var Vi = /* @__PURE__ */new WeakMap(),
  Pi = /* @__PURE__ */new WeakMap(),
  Rn = /* @__PURE__ */Symbol("_moveCb"),
  bs = /* @__PURE__ */Symbol("_enterCb"),
  Il = function Il(e) {
    return delete e.props.mode, e;
  },
  kl = /* @__PURE__ */Il({
    name: "TransitionGroup",
    props: /* @__PURE__ */oe({}, Al, {
      tag: String,
      moveClass: String
    }),
    setup: function setup(e, _ref1) {
      var t = _ref1.slots;
      var n = sn(),
        o = nl();
      var s, r;
      return ul(function () {
        if (!s.length) return;
        var i = e.moveClass || "".concat(e.name || "v", "-move");
        if (!Ll(s[0].el, n.vnode.el, i)) {
          s = [];
          return;
        }
        s.forEach(Vl), s.forEach(Pl);
        var a = s.filter(xl);
        yo(n.vnode.el), a.forEach(function (u) {
          var c = u.el,
            f = c.style;
          ve(c, i), f.transform = f.webkitTransform = f.transitionDuration = "";
          var l = c[Rn] = function (p) {
            p && p.target !== c || (!p || p.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", l), c[Rn] = null, Me(c, i));
          };
          c.addEventListener("transitionend", l);
        }), s = [];
      }), function () {
        var i = /* @__PURE__ */w(e),
          a = wl(i);
        var u = i.tag || ge;
        if (s = [], r) for (var c = 0; c < r.length; c++) {
          var f = r[c];
          f.el && f.el instanceof Element && (s.push(f), kn(f, mo(f, a, o, n)), Vi.set(f, xi(f.el)));
        }
        r = t.default ? _i(t.default()) : [];
        for (var _c3 = 0; _c3 < r.length; _c3++) {
          var _f3 = r[_c3];
          _f3.key != null ? kn(_f3, mo(_f3, a, o, n)) : process.env.NODE_ENV !== "production" && _f3.type !== Oi && Ii("<TransitionGroup> children must be keyed.");
        }
        return Re(u, null, r);
      };
    }
  }),
  Rl = kl;
function Vl(e) {
  var t = e.el;
  t[Rn] && t[Rn](), t[bs] && t[bs]();
}
function Pl(e) {
  Pi.set(e, xi(e.el));
}
function xl(e) {
  var t = Vi.get(e),
    n = Pi.get(e),
    o = t.left - n.left,
    s = t.top - n.top;
  if (o || s) {
    var r = e.el,
      i = r.style,
      a = r.getBoundingClientRect();
    var u = 1,
      c = 1;
    return r.offsetWidth && (u = a.width / r.offsetWidth), r.offsetHeight && (c = a.height / r.offsetHeight), (!Number.isFinite(u) || u === 0) && (u = 1), (!Number.isFinite(c) || c === 0) && (c = 1), Math.abs(u - 1) < 0.01 && (u = 1), Math.abs(c - 1) < 0.01 && (c = 1), i.transform = i.webkitTransform = "translate(".concat(o / u, "px,").concat(s / c, "px)"), i.transitionDuration = "0s", e;
  }
}
function xi(e) {
  var t = e.getBoundingClientRect();
  return {
    left: t.left,
    top: t.top
  };
}
function Ll(e, t, n) {
  var o = e.cloneNode(),
    s = e[Xt];
  s && s.forEach(function (a) {
    a.split(/\s+/).forEach(function (u) {
      return u && o.classList.remove(u);
    });
  }), n.split(/\s+/).forEach(function (a) {
    return a && o.classList.add(a);
  }), o.style.display = "none";
  var r = t.nodeType === 1 ? t : t.parentNode;
  r.appendChild(o);
  var _Ri2 = Ri(o),
    i = _Ri2.hasTransform;
  return r.removeChild(o), i;
}
var Bl = ["ctrl", "shift", "alt", "meta"],
  Fl = {
    stop: function stop(e) {
      return e.stopPropagation();
    },
    prevent: function prevent(e) {
      return e.preventDefault();
    },
    self: function self(e) {
      return e.target !== e.currentTarget;
    },
    ctrl: function ctrl(e) {
      return !e.ctrlKey;
    },
    shift: function shift(e) {
      return !e.shiftKey;
    },
    alt: function alt(e) {
      return !e.altKey;
    },
    meta: function meta(e) {
      return !e.metaKey;
    },
    left: function left(e) {
      return "button" in e && e.button !== 0;
    },
    middle: function middle(e) {
      return "button" in e && e.button !== 1;
    },
    right: function right(e) {
      return "button" in e && e.button !== 2;
    },
    exact: function exact(e, t) {
      return Bl.some(function (n) {
        return e["".concat(n, "Key")] && !t.includes(n);
      });
    }
  },
  Li = function Li(e, t) {
    if (!e) return e;
    var n = e._withMods || (e._withMods = {}),
      o = t.join(".");
    return n[o] || (n[o] = function (s) {
      for (var i = 0; i < t.length; i++) {
        var a = Fl[t[i]];
        if (a && a(s, t)) return;
      }
      for (var _len12 = arguments.length, r = new Array(_len12 > 1 ? _len12 - 1 : 0), _key12 = 1; _key12 < _len12; _key12++) {
        r[_key12 - 1] = arguments[_key12];
      }
      return e.apply(void 0, [s].concat(r));
    });
  };
/**
* vue v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ml() {
  Sl();
}
process.env.NODE_ENV !== "production" && Ml();
var $l = Object.create,
  Bi = Object.defineProperty,
  Ul = Object.getOwnPropertyDescriptor,
  Wo = Object.getOwnPropertyNames,
  Hl = Object.getPrototypeOf,
  jl = Object.prototype.hasOwnProperty,
  Kl = function Kl(e, t) {
    return function () {
      return e && (t = (0, e[Wo(e)[0]])(e = 0)), t;
    };
  },
  zl = function zl(e, t) {
    return function () {
      return t || (0, e[Wo(e)[0]])((t = {
        exports: {}
      }).exports, t), t.exports;
    };
  },
  Wl = function Wl(e, t, n, o) {
    if (t && typeof t == "object" || typeof t == "function") {
      var _iterator4 = _createForOfIteratorHelper(Wo(t)),
        _step4;
      try {
        var _loop2 = function _loop2() {
          var s = _step4.value;
          !jl.call(e, s) && s !== n && Bi(e, s, {
            get: function get() {
              return t[s];
            },
            enumerable: !(o = Ul(t, s)) || o.enumerable
          });
        };
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          _loop2();
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
    }
    return e;
  },
  Gl = function Gl(e, t, n) {
    return n = e != null ? $l(Hl(e)) : {}, Wl(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    Bi(n, "default", {
      value: e,
      enumerable: !0
    }), e);
  },
  rn = Kl({
    "../../node_modules/.pnpm/tsup@8.4.0_@microsoft+api-extractor@7.51.1_@types+node@22.13.14__jiti@2.4.2_postcss@8.5_96eb05a9d65343021e53791dd83f3773/node_modules/tsup/assets/esm_shims.js": function __node_modules_Pnpm_tsup840_MicrosoftApiExtractor7511_TypesNode221314__jiti242_postcss85_96eb05a9d65343021e53791dd83f3773_node_modules_tsup_assets_esm_shimsJs() {}
  }),
  Yl = zl({
    "../../node_modules/.pnpm/rfdc@1.4.1/node_modules/rfdc/index.js": function __node_modules_Pnpm_rfdc141_node_modules_rfdc_indexJs(e, t) {
      rn(), t.exports = o;
      function n(r) {
        return r instanceof Buffer ? Buffer.from(r) : new r.constructor(r.buffer.slice(), r.byteOffset, r.length);
      }
      function o(r) {
        if (r = r || {}, r.circles) return s(r);
        var i = /* @__PURE__ */new Map();
        if (i.set(Date, function (l) {
          return new Date(l);
        }), i.set(Map, function (l, p) {
          return new Map(u(Array.from(l), p));
        }), i.set(Set, function (l, p) {
          return new Set(u(Array.from(l), p));
        }), r.constructorHandlers) {
          var _iterator5 = _createForOfIteratorHelper(r.constructorHandlers),
            _step5;
          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              var l = _step5.value;
              i.set(l[0], l[1]);
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
        }
        var a = null;
        return r.proto ? f : c;
        function u(l, p) {
          var d = Object.keys(l),
            _ = new Array(d.length);
          for (var O = 0; O < d.length; O++) {
            var v = d[O],
              y = l[v];
            typeof y != "object" || y === null ? _[v] = y : y.constructor !== Object && (a = i.get(y.constructor)) ? _[v] = a(y, p) : ArrayBuffer.isView(y) ? _[v] = n(y) : _[v] = p(y);
          }
          return _;
        }
        function c(l) {
          if (typeof l != "object" || l === null) return l;
          if (Array.isArray(l)) return u(l, c);
          if (l.constructor !== Object && (a = i.get(l.constructor))) return a(l, c);
          var p = {};
          for (var d in l) {
            if (Object.hasOwnProperty.call(l, d) === !1) continue;
            var _ = l[d];
            typeof _ != "object" || _ === null ? p[d] = _ : _.constructor !== Object && (a = i.get(_.constructor)) ? p[d] = a(_, c) : ArrayBuffer.isView(_) ? p[d] = n(_) : p[d] = c(_);
          }
          return p;
        }
        function f(l) {
          if (typeof l != "object" || l === null) return l;
          if (Array.isArray(l)) return u(l, f);
          if (l.constructor !== Object && (a = i.get(l.constructor))) return a(l, f);
          var p = {};
          for (var d in l) {
            var _ = l[d];
            typeof _ != "object" || _ === null ? p[d] = _ : _.constructor !== Object && (a = i.get(_.constructor)) ? p[d] = a(_, f) : ArrayBuffer.isView(_) ? p[d] = n(_) : p[d] = f(_);
          }
          return p;
        }
      }
      function s(r) {
        var i = [],
          a = [],
          u = /* @__PURE__ */new Map();
        if (u.set(Date, function (d) {
          return new Date(d);
        }), u.set(Map, function (d, _) {
          return new Map(f(Array.from(d), _));
        }), u.set(Set, function (d, _) {
          return new Set(f(Array.from(d), _));
        }), r.constructorHandlers) {
          var _iterator6 = _createForOfIteratorHelper(r.constructorHandlers),
            _step6;
          try {
            for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
              var d = _step6.value;
              u.set(d[0], d[1]);
            }
          } catch (err) {
            _iterator6.e(err);
          } finally {
            _iterator6.f();
          }
        }
        var c = null;
        return r.proto ? p : l;
        function f(d, _) {
          var O = Object.keys(d),
            v = new Array(O.length);
          for (var y = 0; y < O.length; y++) {
            var D = O[y],
              A = d[D];
            if (typeof A != "object" || A === null) v[D] = A;else if (A.constructor !== Object && (c = u.get(A.constructor))) v[D] = c(A, _);else if (ArrayBuffer.isView(A)) v[D] = n(A);else {
              var x = i.indexOf(A);
              x !== -1 ? v[D] = a[x] : v[D] = _(A);
            }
          }
          return v;
        }
        function l(d) {
          if (typeof d != "object" || d === null) return d;
          if (Array.isArray(d)) return f(d, l);
          if (d.constructor !== Object && (c = u.get(d.constructor))) return c(d, l);
          var _ = {};
          i.push(d), a.push(_);
          for (var O in d) {
            if (Object.hasOwnProperty.call(d, O) === !1) continue;
            var v = d[O];
            if (typeof v != "object" || v === null) _[O] = v;else if (v.constructor !== Object && (c = u.get(v.constructor))) _[O] = c(v, l);else if (ArrayBuffer.isView(v)) _[O] = n(v);else {
              var y = i.indexOf(v);
              y !== -1 ? _[O] = a[y] : _[O] = l(v);
            }
          }
          return i.pop(), a.pop(), _;
        }
        function p(d) {
          if (typeof d != "object" || d === null) return d;
          if (Array.isArray(d)) return f(d, p);
          if (d.constructor !== Object && (c = u.get(d.constructor))) return c(d, p);
          var _ = {};
          i.push(d), a.push(_);
          for (var O in d) {
            var v = d[O];
            if (typeof v != "object" || v === null) _[O] = v;else if (v.constructor !== Object && (c = u.get(v.constructor))) _[O] = c(v, p);else if (ArrayBuffer.isView(v)) _[O] = n(v);else {
              var y = i.indexOf(v);
              y !== -1 ? _[O] = a[y] : _[O] = p(v);
            }
          }
          return i.pop(), a.pop(), _;
        }
      }
    }
  });
rn();
rn();
rn();
var Fi = typeof navigator < "u",
  C = typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : typeof global < "u" ? global : {};
typeof C.chrome < "u" && C.chrome.devtools;
Fi && (C.self, C.top);
var Ss;
typeof navigator < "u" && ((Ss = navigator.userAgent) == null || Ss.toLowerCase().includes("electron"));
rn();
var ql = Gl(Yl()),
  Zl = /(?:^|[-_/])(\w)/g;
function Xl(e, t) {
  return t ? t.toUpperCase() : "";
}
function Jl(e) {
  return e && "".concat(e).replace(Zl, Xl);
}
function Ql(e, t) {
  var n = e.replace(/^[a-z]:/i, "").replace(/\\/g, "/");
  n.endsWith("index".concat(t)) && (n = n.replace("/index".concat(t), t));
  var o = n.lastIndexOf("/"),
    s = n.substring(o + 1);
  {
    var r = s.lastIndexOf(t);
    return s.substring(0, r);
  }
}
var Ts = (0, ql.default)({
  circles: !0
});
var ec = {
  trailing: !0
};
function bt(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 25;
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  if (n = _objectSpread(_objectSpread({}, ec), n), !Number.isFinite(t)) throw new TypeError("Expected `wait` to be a finite number");
  var o,
    s,
    r = [],
    i,
    a;
  var _u4 = function u(c, f) {
    return i = tc(e, c, f), i.finally(function () {
      if (i = null, n.trailing && a && !s) {
        var l = _u4(c, a);
        return a = null, l;
      }
    }), i;
  };
  return function () {
    var _this7 = this;
    for (var _len13 = arguments.length, c = new Array(_len13), _key13 = 0; _key13 < _len13; _key13++) {
      c[_key13] = arguments[_key13];
    }
    return i ? (n.trailing && (a = c), i) : new Promise(function (f) {
      var l = !s && n.leading;
      clearTimeout(s), s = setTimeout(function () {
        s = null;
        var p = n.leading ? o : _u4(_this7, c);
        for (var _i2 = 0, _r3 = r; _i2 < _r3.length; _i2++) {
          var d = _r3[_i2];
          d(p);
        }
        r = [];
      }, t), l ? (o = _u4(_this7, c), f(o)) : r.push(f);
    });
  };
}
function tc(_x, _x2, _x3) {
  return _tc.apply(this, arguments);
}
function _tc() {
  _tc = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(e, t, n) {
    return _regenerator().w(function (_context19) {
      while (1) switch (_context19.n) {
        case 0:
          _context19.n = 1;
          return e.apply(t, n);
        case 1:
          return _context19.a(2, _context19.v);
      }
    }, _callee19);
  }));
  return _tc.apply(this, arguments);
}
function Co(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var n = arguments.length > 2 ? arguments[2] : undefined;
  for (var o in e) {
    var s = e[o],
      r = n ? "".concat(n, ":").concat(o) : o;
    typeof s == "object" && s !== null ? Co(s, t, r) : typeof s == "function" && (t[r] = s);
  }
  return t;
}
var nc = {
    run: function run(e) {
      return e();
    }
  },
  oc = function oc() {
    return nc;
  },
  Mi = typeof console.createTask < "u" ? console.createTask : oc;
function sc(e, t) {
  var n = t.shift(),
    o = Mi(n);
  return e.reduce(function (s, r) {
    return s.then(function () {
      return o.run(function () {
        return r.apply(void 0, _toConsumableArray(t));
      });
    });
  }, Promise.resolve());
}
function rc(e, t) {
  var n = t.shift(),
    o = Mi(n);
  return Promise.all(e.map(function (s) {
    return o.run(function () {
      return s.apply(void 0, _toConsumableArray(t));
    });
  }));
}
function ro(e, t) {
  for (var _i3 = 0, _arr = _toConsumableArray(e); _i3 < _arr.length; _i3++) {
    var n = _arr[_i3];
    n(t);
  }
}
var ic = /*#__PURE__*/function () {
  function ic() {
    _classCallCheck(this, ic);
    this._hooks = {}, this._before = void 0, this._after = void 0, this._deprecatedMessages = void 0, this._deprecatedHooks = {}, this.hook = this.hook.bind(this), this.callHook = this.callHook.bind(this), this.callHookWith = this.callHookWith.bind(this);
  }
  return _createClass(ic, [{
    key: "hook",
    value: function hook(t, n) {
      var _this8 = this;
      var o = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      if (!t || typeof n != "function") return function () {};
      var s = t;
      var r;
      for (; this._deprecatedHooks[t];) r = this._deprecatedHooks[t], t = r.to;
      if (r && !o.allowDeprecated) {
        var i = r.message;
        i || (i = "".concat(s, " hook has been deprecated") + (r.to ? ", please use ".concat(r.to) : "")), this._deprecatedMessages || (this._deprecatedMessages = /* @__PURE__ */new Set()), this._deprecatedMessages.has(i) || (console.warn(i), this._deprecatedMessages.add(i));
      }
      if (!n.name) try {
        Object.defineProperty(n, "name", {
          get: function get() {
            return "_" + t.replace(/\W+/g, "_") + "_hook_cb";
          },
          configurable: !0
        });
      } catch (_unused) {}
      return this._hooks[t] = this._hooks[t] || [], this._hooks[t].push(n), function () {
        n && (_this8.removeHook(t, n), n = void 0);
      };
    }
  }, {
    key: "hookOnce",
    value: function hookOnce(t, n) {
      var o,
        _s6 = function s() {
          return typeof o == "function" && o(), o = void 0, _s6 = void 0, n.apply(void 0, arguments);
        };
      return o = this.hook(t, _s6), o;
    }
  }, {
    key: "removeHook",
    value: function removeHook(t, n) {
      if (this._hooks[t]) {
        var o = this._hooks[t].indexOf(n);
        o !== -1 && this._hooks[t].splice(o, 1), this._hooks[t].length === 0 && delete this._hooks[t];
      }
    }
  }, {
    key: "deprecateHook",
    value: function deprecateHook(t, n) {
      this._deprecatedHooks[t] = typeof n == "string" ? {
        to: n
      } : n;
      var o = this._hooks[t] || [];
      delete this._hooks[t];
      var _iterator7 = _createForOfIteratorHelper(o),
        _step7;
      try {
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          var s = _step7.value;
          this.hook(t, s);
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
    }
  }, {
    key: "deprecateHooks",
    value: function deprecateHooks(t) {
      Object.assign(this._deprecatedHooks, t);
      for (var n in t) this.deprecateHook(n, t[n]);
    }
  }, {
    key: "addHooks",
    value: function addHooks(t) {
      var _this9 = this;
      var n = Co(t),
        o = Object.keys(n).map(function (s) {
          return _this9.hook(s, n[s]);
        });
      return function () {
        var _iterator8 = _createForOfIteratorHelper(o.splice(0, o.length)),
          _step8;
        try {
          for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
            var s = _step8.value;
            s();
          }
        } catch (err) {
          _iterator8.e(err);
        } finally {
          _iterator8.f();
        }
      };
    }
  }, {
    key: "removeHooks",
    value: function removeHooks(t) {
      var n = Co(t);
      for (var o in n) this.removeHook(o, n[o]);
    }
  }, {
    key: "removeAllHooks",
    value: function removeAllHooks() {
      for (var _t5 in this._hooks) delete this._hooks[_t5];
    }
  }, {
    key: "callHook",
    value: function callHook(t) {
      for (var _len14 = arguments.length, n = new Array(_len14 > 1 ? _len14 - 1 : 0), _key14 = 1; _key14 < _len14; _key14++) {
        n[_key14 - 1] = arguments[_key14];
      }
      return n.unshift(t), this.callHookWith.apply(this, [sc, t].concat(n));
    }
  }, {
    key: "callHookParallel",
    value: function callHookParallel(t) {
      for (var _len15 = arguments.length, n = new Array(_len15 > 1 ? _len15 - 1 : 0), _key15 = 1; _key15 < _len15; _key15++) {
        n[_key15 - 1] = arguments[_key15];
      }
      return n.unshift(t), this.callHookWith.apply(this, [rc, t].concat(n));
    }
  }, {
    key: "callHookWith",
    value: function callHookWith(t, n) {
      var _this0 = this;
      for (var _len16 = arguments.length, o = new Array(_len16 > 2 ? _len16 - 2 : 0), _key16 = 2; _key16 < _len16; _key16++) {
        o[_key16 - 2] = arguments[_key16];
      }
      var s = this._before || this._after ? {
        name: n,
        args: o,
        context: {}
      } : void 0;
      this._before && ro(this._before, s);
      var r = t(n in this._hooks ? _toConsumableArray(this._hooks[n]) : [], o);
      return r instanceof Promise ? r.finally(function () {
        _this0._after && s && ro(_this0._after, s);
      }) : (this._after && s && ro(this._after, s), r);
    }
  }, {
    key: "beforeEach",
    value: function beforeEach(t) {
      var _this1 = this;
      return this._before = this._before || [], this._before.push(t), function () {
        if (_this1._before !== void 0) {
          var n = _this1._before.indexOf(t);
          n !== -1 && _this1._before.splice(n, 1);
        }
      };
    }
  }, {
    key: "afterEach",
    value: function afterEach(t) {
      var _this10 = this;
      return this._after = this._after || [], this._after.push(t), function () {
        if (_this10._after !== void 0) {
          var n = _this10._after.indexOf(t);
          n !== -1 && _this10._after.splice(n, 1);
        }
      };
    }
  }]);
}();
function $i() {
  return new ic();
}
var ac = Object.create,
  Ui = Object.defineProperty,
  uc = Object.getOwnPropertyDescriptor,
  Go = Object.getOwnPropertyNames,
  lc = Object.getPrototypeOf,
  cc = Object.prototype.hasOwnProperty,
  fc = function fc(e, t) {
    return function () {
      return e && (t = (0, e[Go(e)[0]])(e = 0)), t;
    };
  },
  Hi = function Hi(e, t) {
    return function () {
      return t || (0, e[Go(e)[0]])((t = {
        exports: {}
      }).exports, t), t.exports;
    };
  },
  dc = function dc(e, t, n, o) {
    if (t && typeof t == "object" || typeof t == "function") {
      var _iterator9 = _createForOfIteratorHelper(Go(t)),
        _step9;
      try {
        var _loop3 = function _loop3() {
          var s = _step9.value;
          !cc.call(e, s) && s !== n && Ui(e, s, {
            get: function get() {
              return t[s];
            },
            enumerable: !(o = uc(t, s)) || o.enumerable
          });
        };
        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
          _loop3();
        }
      } catch (err) {
        _iterator9.e(err);
      } finally {
        _iterator9.f();
      }
    }
    return e;
  },
  pc = function pc(e, t, n) {
    return n = e != null ? ac(lc(e)) : {}, dc(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    Ui(n, "default", {
      value: e,
      enumerable: !0
    }), e);
  },
  h = fc({
    "../../node_modules/.pnpm/tsup@8.4.0_@microsoft+api-extractor@7.51.1_@types+node@22.13.14__jiti@2.4.2_postcss@8.5_96eb05a9d65343021e53791dd83f3773/node_modules/tsup/assets/esm_shims.js": function __node_modules_Pnpm_tsup840_MicrosoftApiExtractor7511_TypesNode221314__jiti242_postcss85_96eb05a9d65343021e53791dd83f3773_node_modules_tsup_assets_esm_shimsJs() {}
  }),
  hc = Hi({
    "../../node_modules/.pnpm/speakingurl@14.0.1/node_modules/speakingurl/lib/speakingurl.js": function __node_modules_Pnpm_speakingurl1401_node_modules_speakingurl_lib_speakingurlJs(e, t) {
      h(), function (n) {
        var o = {
            // latin
            À: "A",
            Á: "A",
            Â: "A",
            Ã: "A",
            Ä: "Ae",
            Å: "A",
            Æ: "AE",
            Ç: "C",
            È: "E",
            É: "E",
            Ê: "E",
            Ë: "E",
            Ì: "I",
            Í: "I",
            Î: "I",
            Ï: "I",
            Ð: "D",
            Ñ: "N",
            Ò: "O",
            Ó: "O",
            Ô: "O",
            Õ: "O",
            Ö: "Oe",
            Ő: "O",
            Ø: "O",
            Ù: "U",
            Ú: "U",
            Û: "U",
            Ü: "Ue",
            Ű: "U",
            Ý: "Y",
            Þ: "TH",
            ß: "ss",
            à: "a",
            á: "a",
            â: "a",
            ã: "a",
            ä: "ae",
            å: "a",
            æ: "ae",
            ç: "c",
            è: "e",
            é: "e",
            ê: "e",
            ë: "e",
            ì: "i",
            í: "i",
            î: "i",
            ï: "i",
            ð: "d",
            ñ: "n",
            ò: "o",
            ó: "o",
            ô: "o",
            õ: "o",
            ö: "oe",
            ő: "o",
            ø: "o",
            ù: "u",
            ú: "u",
            û: "u",
            ü: "ue",
            ű: "u",
            ý: "y",
            þ: "th",
            ÿ: "y",
            "ẞ": "SS",
            // language specific
            // Arabic
            ا: "a",
            أ: "a",
            إ: "i",
            آ: "aa",
            ؤ: "u",
            ئ: "e",
            ء: "a",
            ب: "b",
            ت: "t",
            ث: "th",
            ج: "j",
            ح: "h",
            خ: "kh",
            د: "d",
            ذ: "th",
            ر: "r",
            ز: "z",
            س: "s",
            ش: "sh",
            ص: "s",
            ض: "dh",
            ط: "t",
            ظ: "z",
            ع: "a",
            غ: "gh",
            ف: "f",
            ق: "q",
            ك: "k",
            ل: "l",
            م: "m",
            ن: "n",
            ه: "h",
            و: "w",
            ي: "y",
            ى: "a",
            ة: "h",
            ﻻ: "la",
            ﻷ: "laa",
            ﻹ: "lai",
            ﻵ: "laa",
            // Persian additional characters than Arabic
            گ: "g",
            چ: "ch",
            پ: "p",
            ژ: "zh",
            ک: "k",
            ی: "y",
            // Arabic diactrics
            "َ": "a",
            "ً": "an",
            "ِ": "e",
            "ٍ": "en",
            "ُ": "u",
            "ٌ": "on",
            "ْ": "",
            // Arabic numbers
            "٠": "0",
            "١": "1",
            "٢": "2",
            "٣": "3",
            "٤": "4",
            "٥": "5",
            "٦": "6",
            "٧": "7",
            "٨": "8",
            "٩": "9",
            // Persian numbers
            "۰": "0",
            "۱": "1",
            "۲": "2",
            "۳": "3",
            "۴": "4",
            "۵": "5",
            "۶": "6",
            "۷": "7",
            "۸": "8",
            "۹": "9",
            // Burmese consonants
            က: "k",
            ခ: "kh",
            ဂ: "g",
            ဃ: "ga",
            င: "ng",
            စ: "s",
            ဆ: "sa",
            ဇ: "z",
            "စျ": "za",
            ည: "ny",
            ဋ: "t",
            ဌ: "ta",
            ဍ: "d",
            ဎ: "da",
            ဏ: "na",
            တ: "t",
            ထ: "ta",
            ဒ: "d",
            ဓ: "da",
            န: "n",
            ပ: "p",
            ဖ: "pa",
            ဗ: "b",
            ဘ: "ba",
            မ: "m",
            ယ: "y",
            ရ: "ya",
            လ: "l",
            ဝ: "w",
            သ: "th",
            ဟ: "h",
            ဠ: "la",
            အ: "a",
            // consonant character combos
            "ြ": "y",
            "ျ": "ya",
            "ွ": "w",
            "ြွ": "yw",
            "ျွ": "ywa",
            "ှ": "h",
            // independent vowels
            ဧ: "e",
            "၏": "-e",
            ဣ: "i",
            ဤ: "-i",
            ဉ: "u",
            ဦ: "-u",
            ဩ: "aw",
            "သြော": "aw",
            ဪ: "aw",
            // numbers
            "၀": "0",
            "၁": "1",
            "၂": "2",
            "၃": "3",
            "၄": "4",
            "၅": "5",
            "၆": "6",
            "၇": "7",
            "၈": "8",
            "၉": "9",
            // virama and tone marks which are silent in transliteration
            "္": "",
            "့": "",
            "း": "",
            // Czech
            č: "c",
            ď: "d",
            ě: "e",
            ň: "n",
            ř: "r",
            š: "s",
            ť: "t",
            ů: "u",
            ž: "z",
            Č: "C",
            Ď: "D",
            Ě: "E",
            Ň: "N",
            Ř: "R",
            Š: "S",
            Ť: "T",
            Ů: "U",
            Ž: "Z",
            // Dhivehi
            ހ: "h",
            ށ: "sh",
            ނ: "n",
            ރ: "r",
            ބ: "b",
            ޅ: "lh",
            ކ: "k",
            އ: "a",
            ވ: "v",
            މ: "m",
            ފ: "f",
            ދ: "dh",
            ތ: "th",
            ލ: "l",
            ގ: "g",
            ޏ: "gn",
            ސ: "s",
            ޑ: "d",
            ޒ: "z",
            ޓ: "t",
            ޔ: "y",
            ޕ: "p",
            ޖ: "j",
            ޗ: "ch",
            ޘ: "tt",
            ޙ: "hh",
            ޚ: "kh",
            ޛ: "th",
            ޜ: "z",
            ޝ: "sh",
            ޞ: "s",
            ޟ: "d",
            ޠ: "t",
            ޡ: "z",
            ޢ: "a",
            ޣ: "gh",
            ޤ: "q",
            ޥ: "w",
            "ަ": "a",
            "ާ": "aa",
            "ި": "i",
            "ީ": "ee",
            "ު": "u",
            "ޫ": "oo",
            "ެ": "e",
            "ޭ": "ey",
            "ޮ": "o",
            "ޯ": "oa",
            "ް": "",
            // Georgian https://en.wikipedia.org/wiki/Romanization_of_Georgian
            // National system (2002)
            ა: "a",
            ბ: "b",
            გ: "g",
            დ: "d",
            ე: "e",
            ვ: "v",
            ზ: "z",
            თ: "t",
            ი: "i",
            კ: "k",
            ლ: "l",
            მ: "m",
            ნ: "n",
            ო: "o",
            პ: "p",
            ჟ: "zh",
            რ: "r",
            ს: "s",
            ტ: "t",
            უ: "u",
            ფ: "p",
            ქ: "k",
            ღ: "gh",
            ყ: "q",
            შ: "sh",
            ჩ: "ch",
            ც: "ts",
            ძ: "dz",
            წ: "ts",
            ჭ: "ch",
            ხ: "kh",
            ჯ: "j",
            ჰ: "h",
            // Greek
            α: "a",
            β: "v",
            γ: "g",
            δ: "d",
            ε: "e",
            ζ: "z",
            η: "i",
            θ: "th",
            ι: "i",
            κ: "k",
            λ: "l",
            μ: "m",
            ν: "n",
            ξ: "ks",
            ο: "o",
            π: "p",
            ρ: "r",
            σ: "s",
            τ: "t",
            υ: "y",
            φ: "f",
            χ: "x",
            ψ: "ps",
            ω: "o",
            ά: "a",
            έ: "e",
            ί: "i",
            ό: "o",
            ύ: "y",
            ή: "i",
            ώ: "o",
            ς: "s",
            ϊ: "i",
            ΰ: "y",
            ϋ: "y",
            ΐ: "i",
            Α: "A",
            Β: "B",
            Γ: "G",
            Δ: "D",
            Ε: "E",
            Ζ: "Z",
            Η: "I",
            Θ: "TH",
            Ι: "I",
            Κ: "K",
            Λ: "L",
            Μ: "M",
            Ν: "N",
            Ξ: "KS",
            Ο: "O",
            Π: "P",
            Ρ: "R",
            Σ: "S",
            Τ: "T",
            Υ: "Y",
            Φ: "F",
            Χ: "X",
            Ψ: "PS",
            Ω: "O",
            Ά: "A",
            Έ: "E",
            Ί: "I",
            Ό: "O",
            Ύ: "Y",
            Ή: "I",
            Ώ: "O",
            Ϊ: "I",
            Ϋ: "Y",
            // Latvian
            ā: "a",
            // 'č': 'c', // duplicate
            ē: "e",
            ģ: "g",
            ī: "i",
            ķ: "k",
            ļ: "l",
            ņ: "n",
            // 'š': 's', // duplicate
            ū: "u",
            // 'ž': 'z', // duplicate
            Ā: "A",
            // 'Č': 'C', // duplicate
            Ē: "E",
            Ģ: "G",
            Ī: "I",
            Ķ: "k",
            Ļ: "L",
            Ņ: "N",
            // 'Š': 'S', // duplicate
            Ū: "U",
            // 'Ž': 'Z', // duplicate
            // Macedonian
            Ќ: "Kj",
            ќ: "kj",
            Љ: "Lj",
            љ: "lj",
            Њ: "Nj",
            њ: "nj",
            Тс: "Ts",
            тс: "ts",
            // Polish
            ą: "a",
            ć: "c",
            ę: "e",
            ł: "l",
            ń: "n",
            // 'ó': 'o', // duplicate
            ś: "s",
            ź: "z",
            ż: "z",
            Ą: "A",
            Ć: "C",
            Ę: "E",
            Ł: "L",
            Ń: "N",
            Ś: "S",
            Ź: "Z",
            Ż: "Z",
            // Ukranian
            Є: "Ye",
            І: "I",
            Ї: "Yi",
            Ґ: "G",
            є: "ye",
            і: "i",
            ї: "yi",
            ґ: "g",
            // Romanian
            ă: "a",
            Ă: "A",
            ș: "s",
            Ș: "S",
            // 'ş': 's', // duplicate
            // 'Ş': 'S', // duplicate
            ț: "t",
            Ț: "T",
            ţ: "t",
            Ţ: "T",
            // Russian https://en.wikipedia.org/wiki/Romanization_of_Russian
            // ICAO
            а: "a",
            б: "b",
            в: "v",
            г: "g",
            д: "d",
            е: "e",
            ё: "yo",
            ж: "zh",
            з: "z",
            и: "i",
            й: "i",
            к: "k",
            л: "l",
            м: "m",
            н: "n",
            о: "o",
            п: "p",
            р: "r",
            с: "s",
            т: "t",
            у: "u",
            ф: "f",
            х: "kh",
            ц: "c",
            ч: "ch",
            ш: "sh",
            щ: "sh",
            ъ: "",
            ы: "y",
            ь: "",
            э: "e",
            ю: "yu",
            я: "ya",
            А: "A",
            Б: "B",
            В: "V",
            Г: "G",
            Д: "D",
            Е: "E",
            Ё: "Yo",
            Ж: "Zh",
            З: "Z",
            И: "I",
            Й: "I",
            К: "K",
            Л: "L",
            М: "M",
            Н: "N",
            О: "O",
            П: "P",
            Р: "R",
            С: "S",
            Т: "T",
            У: "U",
            Ф: "F",
            Х: "Kh",
            Ц: "C",
            Ч: "Ch",
            Ш: "Sh",
            Щ: "Sh",
            Ъ: "",
            Ы: "Y",
            Ь: "",
            Э: "E",
            Ю: "Yu",
            Я: "Ya",
            // Serbian
            ђ: "dj",
            ј: "j",
            // 'љ': 'lj',  // duplicate
            // 'њ': 'nj', // duplicate
            ћ: "c",
            џ: "dz",
            Ђ: "Dj",
            Ј: "j",
            // 'Љ': 'Lj', // duplicate
            // 'Њ': 'Nj', // duplicate
            Ћ: "C",
            Џ: "Dz",
            // Slovak
            ľ: "l",
            ĺ: "l",
            ŕ: "r",
            Ľ: "L",
            Ĺ: "L",
            Ŕ: "R",
            // Turkish
            ş: "s",
            Ş: "S",
            ı: "i",
            İ: "I",
            // 'ç': 'c', // duplicate
            // 'Ç': 'C', // duplicate
            // 'ü': 'u', // duplicate, see langCharMap
            // 'Ü': 'U', // duplicate, see langCharMap
            // 'ö': 'o', // duplicate, see langCharMap
            // 'Ö': 'O', // duplicate, see langCharMap
            ğ: "g",
            Ğ: "G",
            // Vietnamese
            ả: "a",
            Ả: "A",
            ẳ: "a",
            Ẳ: "A",
            ẩ: "a",
            Ẩ: "A",
            đ: "d",
            Đ: "D",
            ẹ: "e",
            Ẹ: "E",
            ẽ: "e",
            Ẽ: "E",
            ẻ: "e",
            Ẻ: "E",
            ế: "e",
            Ế: "E",
            ề: "e",
            Ề: "E",
            ệ: "e",
            Ệ: "E",
            ễ: "e",
            Ễ: "E",
            ể: "e",
            Ể: "E",
            ỏ: "o",
            ọ: "o",
            Ọ: "o",
            ố: "o",
            Ố: "O",
            ồ: "o",
            Ồ: "O",
            ổ: "o",
            Ổ: "O",
            ộ: "o",
            Ộ: "O",
            ỗ: "o",
            Ỗ: "O",
            ơ: "o",
            Ơ: "O",
            ớ: "o",
            Ớ: "O",
            ờ: "o",
            Ờ: "O",
            ợ: "o",
            Ợ: "O",
            ỡ: "o",
            Ỡ: "O",
            Ở: "o",
            ở: "o",
            ị: "i",
            Ị: "I",
            ĩ: "i",
            Ĩ: "I",
            ỉ: "i",
            Ỉ: "i",
            ủ: "u",
            Ủ: "U",
            ụ: "u",
            Ụ: "U",
            ũ: "u",
            Ũ: "U",
            ư: "u",
            Ư: "U",
            ứ: "u",
            Ứ: "U",
            ừ: "u",
            Ừ: "U",
            ự: "u",
            Ự: "U",
            ữ: "u",
            Ữ: "U",
            ử: "u",
            Ử: "ư",
            ỷ: "y",
            Ỷ: "y",
            ỳ: "y",
            Ỳ: "Y",
            ỵ: "y",
            Ỵ: "Y",
            ỹ: "y",
            Ỹ: "Y",
            ạ: "a",
            Ạ: "A",
            ấ: "a",
            Ấ: "A",
            ầ: "a",
            Ầ: "A",
            ậ: "a",
            Ậ: "A",
            ẫ: "a",
            Ẫ: "A",
            // 'ă': 'a', // duplicate
            // 'Ă': 'A', // duplicate
            ắ: "a",
            Ắ: "A",
            ằ: "a",
            Ằ: "A",
            ặ: "a",
            Ặ: "A",
            ẵ: "a",
            Ẵ: "A",
            "⓪": "0",
            "①": "1",
            "②": "2",
            "③": "3",
            "④": "4",
            "⑤": "5",
            "⑥": "6",
            "⑦": "7",
            "⑧": "8",
            "⑨": "9",
            "⑩": "10",
            "⑪": "11",
            "⑫": "12",
            "⑬": "13",
            "⑭": "14",
            "⑮": "15",
            "⑯": "16",
            "⑰": "17",
            "⑱": "18",
            "⑲": "18",
            "⑳": "18",
            "⓵": "1",
            "⓶": "2",
            "⓷": "3",
            "⓸": "4",
            "⓹": "5",
            "⓺": "6",
            "⓻": "7",
            "⓼": "8",
            "⓽": "9",
            "⓾": "10",
            "⓿": "0",
            "⓫": "11",
            "⓬": "12",
            "⓭": "13",
            "⓮": "14",
            "⓯": "15",
            "⓰": "16",
            "⓱": "17",
            "⓲": "18",
            "⓳": "19",
            "⓴": "20",
            "Ⓐ": "A",
            "Ⓑ": "B",
            "Ⓒ": "C",
            "Ⓓ": "D",
            "Ⓔ": "E",
            "Ⓕ": "F",
            "Ⓖ": "G",
            "Ⓗ": "H",
            "Ⓘ": "I",
            "Ⓙ": "J",
            "Ⓚ": "K",
            "Ⓛ": "L",
            "Ⓜ": "M",
            "Ⓝ": "N",
            "Ⓞ": "O",
            "Ⓟ": "P",
            "Ⓠ": "Q",
            "Ⓡ": "R",
            "Ⓢ": "S",
            "Ⓣ": "T",
            "Ⓤ": "U",
            "Ⓥ": "V",
            "Ⓦ": "W",
            "Ⓧ": "X",
            "Ⓨ": "Y",
            "Ⓩ": "Z",
            "ⓐ": "a",
            "ⓑ": "b",
            "ⓒ": "c",
            "ⓓ": "d",
            "ⓔ": "e",
            "ⓕ": "f",
            "ⓖ": "g",
            "ⓗ": "h",
            "ⓘ": "i",
            "ⓙ": "j",
            "ⓚ": "k",
            "ⓛ": "l",
            "ⓜ": "m",
            "ⓝ": "n",
            "ⓞ": "o",
            "ⓟ": "p",
            "ⓠ": "q",
            "ⓡ": "r",
            "ⓢ": "s",
            "ⓣ": "t",
            "ⓤ": "u",
            "ⓦ": "v",
            "ⓥ": "w",
            "ⓧ": "x",
            "ⓨ": "y",
            "ⓩ": "z",
            // symbols
            "“": '"',
            "”": '"',
            "‘": "'",
            "’": "'",
            "∂": "d",
            ƒ: "f",
            "™": "(TM)",
            "©": "(C)",
            œ: "oe",
            Œ: "OE",
            "®": "(R)",
            "†": "+",
            "℠": "(SM)",
            "…": "...",
            "˚": "o",
            º: "o",
            ª: "a",
            "•": "*",
            "၊": ",",
            "။": ".",
            // currency
            $: "USD",
            "€": "EUR",
            "₢": "BRN",
            "₣": "FRF",
            "£": "GBP",
            "₤": "ITL",
            "₦": "NGN",
            "₧": "ESP",
            "₩": "KRW",
            "₪": "ILS",
            "₫": "VND",
            "₭": "LAK",
            "₮": "MNT",
            "₯": "GRD",
            "₱": "ARS",
            "₲": "PYG",
            "₳": "ARA",
            "₴": "UAH",
            "₵": "GHS",
            "¢": "cent",
            "¥": "CNY",
            元: "CNY",
            円: "YEN",
            "﷼": "IRR",
            "₠": "EWE",
            "฿": "THB",
            "₨": "INR",
            "₹": "INR",
            "₰": "PF",
            "₺": "TRY",
            "؋": "AFN",
            "₼": "AZN",
            лв: "BGN",
            "៛": "KHR",
            "₡": "CRC",
            "₸": "KZT",
            ден: "MKD",
            zł: "PLN",
            "₽": "RUB",
            "₾": "GEL"
          },
          s = [
          // burmese
          "်",
          // Dhivehi
          "ް"],
          r = {
            // Burmese
            // dependent vowels
            "ာ": "a",
            "ါ": "a",
            "ေ": "e",
            "ဲ": "e",
            "ိ": "i",
            "ီ": "i",
            "ို": "o",
            "ု": "u",
            "ူ": "u",
            "ေါင်": "aung",
            "ော": "aw",
            "ော်": "aw",
            "ေါ": "aw",
            "ေါ်": "aw",
            "်": "်",
            // this is special case but the character will be converted to latin in the code
            "က်": "et",
            "ိုက်": "aik",
            "ောက်": "auk",
            "င်": "in",
            "ိုင်": "aing",
            "ောင်": "aung",
            "စ်": "it",
            "ည်": "i",
            "တ်": "at",
            "ိတ်": "eik",
            "ုတ်": "ok",
            "ွတ်": "ut",
            "ေတ်": "it",
            "ဒ်": "d",
            "ိုဒ်": "ok",
            "ုဒ်": "ait",
            "န်": "an",
            "ာန်": "an",
            "ိန်": "ein",
            "ုန်": "on",
            "ွန်": "un",
            "ပ်": "at",
            "ိပ်": "eik",
            "ုပ်": "ok",
            "ွပ်": "ut",
            "န်ုပ်": "nub",
            "မ်": "an",
            "ိမ်": "ein",
            "ုမ်": "on",
            "ွမ်": "un",
            "ယ်": "e",
            "ိုလ်": "ol",
            "ဉ်": "in",
            "ံ": "an",
            "ိံ": "ein",
            "ုံ": "on",
            // Dhivehi
            "ައް": "ah",
            "ަށް": "ah"
          },
          i = {
            en: {},
            // default language
            az: {
              // Azerbaijani
              ç: "c",
              ə: "e",
              ğ: "g",
              ı: "i",
              ö: "o",
              ş: "s",
              ü: "u",
              Ç: "C",
              Ə: "E",
              Ğ: "G",
              İ: "I",
              Ö: "O",
              Ş: "S",
              Ü: "U"
            },
            cs: {
              // Czech
              č: "c",
              ď: "d",
              ě: "e",
              ň: "n",
              ř: "r",
              š: "s",
              ť: "t",
              ů: "u",
              ž: "z",
              Č: "C",
              Ď: "D",
              Ě: "E",
              Ň: "N",
              Ř: "R",
              Š: "S",
              Ť: "T",
              Ů: "U",
              Ž: "Z"
            },
            fi: {
              // Finnish
              // 'å': 'a', duplicate see charMap/latin
              // 'Å': 'A', duplicate see charMap/latin
              ä: "a",
              // ok
              Ä: "A",
              // ok
              ö: "o",
              // ok
              Ö: "O"
              // ok
            },
            hu: {
              // Hungarian
              ä: "a",
              // ok
              Ä: "A",
              // ok
              // 'á': 'a', duplicate see charMap/latin
              // 'Á': 'A', duplicate see charMap/latin
              ö: "o",
              // ok
              Ö: "O",
              // ok
              // 'ő': 'o', duplicate see charMap/latin
              // 'Ő': 'O', duplicate see charMap/latin
              ü: "u",
              Ü: "U",
              ű: "u",
              Ű: "U"
            },
            lt: {
              // Lithuanian
              ą: "a",
              č: "c",
              ę: "e",
              ė: "e",
              į: "i",
              š: "s",
              ų: "u",
              ū: "u",
              ž: "z",
              Ą: "A",
              Č: "C",
              Ę: "E",
              Ė: "E",
              Į: "I",
              Š: "S",
              Ų: "U",
              Ū: "U"
            },
            lv: {
              // Latvian
              ā: "a",
              č: "c",
              ē: "e",
              ģ: "g",
              ī: "i",
              ķ: "k",
              ļ: "l",
              ņ: "n",
              š: "s",
              ū: "u",
              ž: "z",
              Ā: "A",
              Č: "C",
              Ē: "E",
              Ģ: "G",
              Ī: "i",
              Ķ: "k",
              Ļ: "L",
              Ņ: "N",
              Š: "S",
              Ū: "u",
              Ž: "Z"
            },
            pl: {
              // Polish
              ą: "a",
              ć: "c",
              ę: "e",
              ł: "l",
              ń: "n",
              ó: "o",
              ś: "s",
              ź: "z",
              ż: "z",
              Ą: "A",
              Ć: "C",
              Ę: "e",
              Ł: "L",
              Ń: "N",
              Ó: "O",
              Ś: "S",
              Ź: "Z",
              Ż: "Z"
            },
            sv: {
              // Swedish
              // 'å': 'a', duplicate see charMap/latin
              // 'Å': 'A', duplicate see charMap/latin
              ä: "a",
              // ok
              Ä: "A",
              // ok
              ö: "o",
              // ok
              Ö: "O"
              // ok
            },
            sk: {
              // Slovak
              ä: "a",
              Ä: "A"
            },
            sr: {
              // Serbian
              љ: "lj",
              њ: "nj",
              Љ: "Lj",
              Њ: "Nj",
              đ: "dj",
              Đ: "Dj"
            },
            tr: {
              // Turkish
              Ü: "U",
              Ö: "O",
              ü: "u",
              ö: "o"
            }
          },
          a = {
            ar: {
              "∆": "delta",
              "∞": "la-nihaya",
              "♥": "hob",
              "&": "wa",
              "|": "aw",
              "<": "aqal-men",
              ">": "akbar-men",
              "∑": "majmou",
              "¤": "omla"
            },
            az: {},
            ca: {
              "∆": "delta",
              "∞": "infinit",
              "♥": "amor",
              "&": "i",
              "|": "o",
              "<": "menys que",
              ">": "mes que",
              "∑": "suma dels",
              "¤": "moneda"
            },
            cs: {
              "∆": "delta",
              "∞": "nekonecno",
              "♥": "laska",
              "&": "a",
              "|": "nebo",
              "<": "mensi nez",
              ">": "vetsi nez",
              "∑": "soucet",
              "¤": "mena"
            },
            de: {
              "∆": "delta",
              "∞": "unendlich",
              "♥": "Liebe",
              "&": "und",
              "|": "oder",
              "<": "kleiner als",
              ">": "groesser als",
              "∑": "Summe von",
              "¤": "Waehrung"
            },
            dv: {
              "∆": "delta",
              "∞": "kolunulaa",
              "♥": "loabi",
              "&": "aai",
              "|": "noonee",
              "<": "ah vure kuda",
              ">": "ah vure bodu",
              "∑": "jumula",
              "¤": "faisaa"
            },
            en: {
              "∆": "delta",
              "∞": "infinity",
              "♥": "love",
              "&": "and",
              "|": "or",
              "<": "less than",
              ">": "greater than",
              "∑": "sum",
              "¤": "currency"
            },
            es: {
              "∆": "delta",
              "∞": "infinito",
              "♥": "amor",
              "&": "y",
              "|": "u",
              "<": "menos que",
              ">": "mas que",
              "∑": "suma de los",
              "¤": "moneda"
            },
            fa: {
              "∆": "delta",
              "∞": "bi-nahayat",
              "♥": "eshgh",
              "&": "va",
              "|": "ya",
              "<": "kamtar-az",
              ">": "bishtar-az",
              "∑": "majmooe",
              "¤": "vahed"
            },
            fi: {
              "∆": "delta",
              "∞": "aarettomyys",
              "♥": "rakkaus",
              "&": "ja",
              "|": "tai",
              "<": "pienempi kuin",
              ">": "suurempi kuin",
              "∑": "summa",
              "¤": "valuutta"
            },
            fr: {
              "∆": "delta",
              "∞": "infiniment",
              "♥": "Amour",
              "&": "et",
              "|": "ou",
              "<": "moins que",
              ">": "superieure a",
              "∑": "somme des",
              "¤": "monnaie"
            },
            ge: {
              "∆": "delta",
              "∞": "usasruloba",
              "♥": "siqvaruli",
              "&": "da",
              "|": "an",
              "<": "naklebi",
              ">": "meti",
              "∑": "jami",
              "¤": "valuta"
            },
            gr: {},
            hu: {
              "∆": "delta",
              "∞": "vegtelen",
              "♥": "szerelem",
              "&": "es",
              "|": "vagy",
              "<": "kisebb mint",
              ">": "nagyobb mint",
              "∑": "szumma",
              "¤": "penznem"
            },
            it: {
              "∆": "delta",
              "∞": "infinito",
              "♥": "amore",
              "&": "e",
              "|": "o",
              "<": "minore di",
              ">": "maggiore di",
              "∑": "somma",
              "¤": "moneta"
            },
            lt: {
              "∆": "delta",
              "∞": "begalybe",
              "♥": "meile",
              "&": "ir",
              "|": "ar",
              "<": "maziau nei",
              ">": "daugiau nei",
              "∑": "suma",
              "¤": "valiuta"
            },
            lv: {
              "∆": "delta",
              "∞": "bezgaliba",
              "♥": "milestiba",
              "&": "un",
              "|": "vai",
              "<": "mazak neka",
              ">": "lielaks neka",
              "∑": "summa",
              "¤": "valuta"
            },
            my: {
              "∆": "kwahkhyaet",
              "∞": "asaonasme",
              "♥": "akhyait",
              "&": "nhin",
              "|": "tho",
              "<": "ngethaw",
              ">": "kyithaw",
              "∑": "paungld",
              "¤": "ngwekye"
            },
            mk: {},
            nl: {
              "∆": "delta",
              "∞": "oneindig",
              "♥": "liefde",
              "&": "en",
              "|": "of",
              "<": "kleiner dan",
              ">": "groter dan",
              "∑": "som",
              "¤": "valuta"
            },
            pl: {
              "∆": "delta",
              "∞": "nieskonczonosc",
              "♥": "milosc",
              "&": "i",
              "|": "lub",
              "<": "mniejsze niz",
              ">": "wieksze niz",
              "∑": "suma",
              "¤": "waluta"
            },
            pt: {
              "∆": "delta",
              "∞": "infinito",
              "♥": "amor",
              "&": "e",
              "|": "ou",
              "<": "menor que",
              ">": "maior que",
              "∑": "soma",
              "¤": "moeda"
            },
            ro: {
              "∆": "delta",
              "∞": "infinit",
              "♥": "dragoste",
              "&": "si",
              "|": "sau",
              "<": "mai mic ca",
              ">": "mai mare ca",
              "∑": "suma",
              "¤": "valuta"
            },
            ru: {
              "∆": "delta",
              "∞": "beskonechno",
              "♥": "lubov",
              "&": "i",
              "|": "ili",
              "<": "menshe",
              ">": "bolshe",
              "∑": "summa",
              "¤": "valjuta"
            },
            sk: {
              "∆": "delta",
              "∞": "nekonecno",
              "♥": "laska",
              "&": "a",
              "|": "alebo",
              "<": "menej ako",
              ">": "viac ako",
              "∑": "sucet",
              "¤": "mena"
            },
            sr: {},
            tr: {
              "∆": "delta",
              "∞": "sonsuzluk",
              "♥": "ask",
              "&": "ve",
              "|": "veya",
              "<": "kucuktur",
              ">": "buyuktur",
              "∑": "toplam",
              "¤": "para birimi"
            },
            uk: {
              "∆": "delta",
              "∞": "bezkinechnist",
              "♥": "lubov",
              "&": "i",
              "|": "abo",
              "<": "menshe",
              ">": "bilshe",
              "∑": "suma",
              "¤": "valjuta"
            },
            vn: {
              "∆": "delta",
              "∞": "vo cuc",
              "♥": "yeu",
              "&": "va",
              "|": "hoac",
              "<": "nho hon",
              ">": "lon hon",
              "∑": "tong",
              "¤": "tien te"
            }
          },
          u = [";", "?", ":", "@", "&", "=", "+", "$", ",", "/"].join(""),
          c = [";", "?", ":", "@", "&", "=", "+", "$", ","].join(""),
          f = [".", "!", "~", "*", "'", "(", ")"].join(""),
          l = function l(v, y) {
            var D = "-",
              A = "",
              x = "",
              S = !0,
              R = {},
              b,
              W,
              T,
              E,
              m,
              g,
              N,
              B,
              ee,
              J,
              I,
              me,
              F,
              lt,
              Be = "";
            if (typeof v != "string") return "";
            if (typeof y == "string" && (D = y), N = a.en, B = i.en, typeof y == "object") {
              b = y.maintainCase || !1, R = y.custom && typeof y.custom == "object" ? y.custom : R, T = +y.truncate > 1 && y.truncate || !1, E = y.uric || !1, m = y.uricNoSlash || !1, g = y.mark || !1, S = !(y.symbols === !1 || y.lang === !1), D = y.separator || D, E && (Be += u), m && (Be += c), g && (Be += f), N = y.lang && a[y.lang] && S ? a[y.lang] : S ? a.en : {}, B = y.lang && i[y.lang] ? i[y.lang] : y.lang === !1 || y.lang === !0 ? {} : i.en, y.titleCase && typeof y.titleCase.length == "number" && Array.prototype.toString.call(y.titleCase) ? (y.titleCase.forEach(function (ce) {
                R[ce + ""] = ce + "";
              }), W = !0) : W = !!y.titleCase, y.custom && typeof y.custom.length == "number" && Array.prototype.toString.call(y.custom) && y.custom.forEach(function (ce) {
                R[ce + ""] = ce + "";
              }), Object.keys(R).forEach(function (ce) {
                var kt;
                ce.length > 1 ? kt = new RegExp("\\b" + d(ce) + "\\b", "gi") : kt = new RegExp(d(ce), "gi"), v = v.replace(kt, R[ce]);
              });
              for (I in R) Be += I;
            }
            for (Be += D, Be = d(Be), v = v.replace(/(^\s+|\s+$)/g, ""), F = !1, lt = !1, J = 0, me = v.length; J < me; J++) I = v[J], _(I, R) ? F = !1 : B[I] ? (I = F && B[I].match(/[A-Za-z0-9]/) ? " " + B[I] : B[I], F = !1) : I in o ? (J + 1 < me && s.indexOf(v[J + 1]) >= 0 ? (x += I, I = "") : lt === !0 ? (I = r[x] + o[I], x = "") : I = F && o[I].match(/[A-Za-z0-9]/) ? " " + o[I] : o[I], F = !1, lt = !1) : I in r ? (x += I, I = "", J === me - 1 && (I = r[x]), lt = !0) : /* process symbol chars */N[I] && !(E && u.indexOf(I) !== -1) && !(m && c.indexOf(I) !== -1) ? (I = F || A.substr(-1).match(/[A-Za-z0-9]/) ? D + N[I] : N[I], I += v[J + 1] !== void 0 && v[J + 1].match(/[A-Za-z0-9]/) ? D : "", F = !0) : (lt === !0 ? (I = r[x] + I, x = "", lt = !1) : F && (/[A-Za-z0-9]/.test(I) || A.substr(-1).match(/A-Za-z0-9]/)) && (I = " " + I), F = !1), A += I.replace(new RegExp("[^\\w\\s" + Be + "_-]", "g"), D);
            return W && (A = A.replace(/(\w)(\S*)/g, function (ce, kt, is) {
              var Zn = kt.toUpperCase() + (is !== null ? is : "");
              return Object.keys(R).indexOf(Zn.toLowerCase()) < 0 ? Zn : Zn.toLowerCase();
            })), A = A.replace(/\s+/g, D).replace(new RegExp("\\" + D + "+", "g"), D).replace(new RegExp("(^\\" + D + "+|\\" + D + "+$)", "g"), ""), T && A.length > T && (ee = A.charAt(T) === D, A = A.slice(0, T), ee || (A = A.slice(0, A.lastIndexOf(D)))), !b && !W && (A = A.toLowerCase()), A;
          },
          p = function p(v) {
            return function (D) {
              return l(D, v);
            };
          },
          d = function d(v) {
            return v.replace(/[-\\^$*+?.()|[\]{}\/]/g, "\\$&");
          },
          _ = function _(O, v) {
            for (var y in v) if (v[y] === O) return !0;
          };
        if (typeof t < "u" && t.exports) t.exports = l, t.exports.createSlug = p;else if (typeof define < "u" && define.amd) define([], function () {
          return l;
        });else try {
          if (n.getSlug || n.createSlug) throw "speakingurl: globals exists /(getSlug|createSlug)/";
          n.getSlug = l, n.createSlug = p;
        } catch (_unused2) {}
      }(e);
    }
  }),
  _c = Hi({
    "../../node_modules/.pnpm/speakingurl@14.0.1/node_modules/speakingurl/index.js": function __node_modules_Pnpm_speakingurl1401_node_modules_speakingurl_indexJs(e, t) {
      h(), t.exports = hc();
    }
  });
h();
h();
h();
h();
h();
h();
h();
h();
function gc(e) {
  var t;
  var n = e.name || e._componentTag || e.__VUE_DEVTOOLS_COMPONENT_GUSSED_NAME__ || e.__name;
  return n === "index" && (t = e.__file) != null && t.endsWith("index.vue") ? "" : n;
}
function mc(e) {
  var t = e.__file;
  if (t) return Jl(Ql(t, ".vue"));
}
function As(e, t) {
  return e.type.__VUE_DEVTOOLS_COMPONENT_GUSSED_NAME__ = t, t;
}
function Yo(e) {
  if (e.__VUE_DEVTOOLS_NEXT_APP_RECORD__) return e.__VUE_DEVTOOLS_NEXT_APP_RECORD__;
  if (e.root) return e.appContext.app.__VUE_DEVTOOLS_NEXT_APP_RECORD__;
}
function ji(e) {
  var t, n;
  var o = (t = e.subTree) == null ? void 0 : t.type,
    s = Yo(e);
  return s ? ((n = s === null || s === void 0 ? void 0 : s.types) == null ? void 0 : n.Fragment) === o : !1;
}
function Wn(e) {
  var t, n, o;
  var s = gc((e === null || e === void 0 ? void 0 : e.type) || {});
  if (s) return s;
  if ((e === null || e === void 0 ? void 0 : e.root) === e) return "Root";
  for (var i in (n = (t = e.parent) == null ? void 0 : t.type) == null ? void 0 : n.components) if (e.parent.type.components[i] === (e === null || e === void 0 ? void 0 : e.type)) return As(e, i);
  for (var _i4 in (o = e.appContext) == null ? void 0 : o.components) if (e.appContext.components[_i4] === (e === null || e === void 0 ? void 0 : e.type)) return As(e, _i4);
  var r = mc((e === null || e === void 0 ? void 0 : e.type) || {});
  return r || "Anonymous Component";
}
function Ec(e) {
  var t, n, o;
  var s = (o = (n = (t = e === null || e === void 0 ? void 0 : e.appContext) == null ? void 0 : t.app) == null ? void 0 : n.__VUE_DEVTOOLS_NEXT_APP_RECORD_ID__) != null ? o : 0,
    r = e === (e === null || e === void 0 ? void 0 : e.root) ? "root" : e.uid;
  return "".concat(s, ":").concat(r);
}
function Oo(e, t) {
  return t = t || "".concat(e.id, ":root"), e.instanceMap.get(t) || e.instanceMap.get(":root");
}
function vc() {
  var e = {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    get width() {
      return e.right - e.left;
    },
    get height() {
      return e.bottom - e.top;
    }
  };
  return e;
}
var fn;
function yc(e) {
  return fn || (fn = document.createRange()), fn.selectNode(e), fn.getBoundingClientRect();
}
function Cc(e) {
  var t = vc();
  if (!e.children) return t;
  for (var n = 0, o = e.children.length; n < o; n++) {
    var s = e.children[n];
    var r = void 0;
    if (s.component) r = it(s.component);else if (s.el) {
      var i = s.el;
      i.nodeType === 1 || i.getBoundingClientRect ? r = i.getBoundingClientRect() : i.nodeType === 3 && i.data.trim() && (r = yc(i));
    }
    r && Oc(t, r);
  }
  return t;
}
function Oc(e, t) {
  return (!e.top || t.top < e.top) && (e.top = t.top), (!e.bottom || t.bottom > e.bottom) && (e.bottom = t.bottom), (!e.left || t.left < e.left) && (e.left = t.left), (!e.right || t.right > e.right) && (e.right = t.right), e;
}
var ws = {
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  width: 0,
  height: 0
};
function it(e) {
  var t = e.subTree.el;
  return typeof window > "u" ? ws : ji(e) ? Cc(e.subTree) : (t === null || t === void 0 ? void 0 : t.nodeType) === 1 ? t === null || t === void 0 ? void 0 : t.getBoundingClientRect() : e.subTree.component ? it(e.subTree.component) : ws;
}
h();
function qo(e) {
  return ji(e) ? bc(e.subTree) : e.subTree ? [e.subTree.el] : [];
}
function bc(e) {
  if (!e.children) return [];
  var t = [];
  return e.children.forEach(function (n) {
    n.component ? t.push.apply(t, _toConsumableArray(qo(n.component))) : (n === null || n === void 0 ? void 0 : n.el) && t.push(n.el);
  }), t;
}
var Ki = "__vue-devtools-component-inspector__",
  zi = "__vue-devtools-component-inspector__card__",
  Wi = "__vue-devtools-component-inspector__name__",
  Gi = "__vue-devtools-component-inspector__indicator__",
  Yi = {
    display: "block",
    zIndex: 2147483640,
    position: "fixed",
    backgroundColor: "#42b88325",
    border: "1px solid #42b88350",
    borderRadius: "5px",
    transition: "all 0.1s ease-in",
    pointerEvents: "none"
  },
  Sc = {
    fontFamily: "Arial, Helvetica, sans-serif",
    padding: "5px 8px",
    borderRadius: "4px",
    textAlign: "left",
    position: "absolute",
    left: 0,
    color: "#e9e9e9",
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "24px",
    backgroundColor: "#42b883",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)"
  },
  Tc = {
    display: "inline-block",
    fontWeight: 400,
    fontStyle: "normal",
    fontSize: "12px",
    opacity: 0.7
  };
function Nt() {
  return document.getElementById(Ki);
}
function Ac() {
  return document.getElementById(zi);
}
function wc() {
  return document.getElementById(Gi);
}
function Dc() {
  return document.getElementById(Wi);
}
function Zo(e) {
  return {
    left: "".concat(Math.round(e.left * 100) / 100, "px"),
    top: "".concat(Math.round(e.top * 100) / 100, "px"),
    width: "".concat(Math.round(e.width * 100) / 100, "px"),
    height: "".concat(Math.round(e.height * 100) / 100, "px")
  };
}
function Xo(e) {
  var t;
  var n = document.createElement("div");
  n.id = (t = e.elementId) != null ? t : Ki, Object.assign(n.style, _objectSpread(_objectSpread(_objectSpread({}, Yi), Zo(e.bounds)), e.style));
  var o = document.createElement("span");
  o.id = zi, Object.assign(o.style, _objectSpread(_objectSpread({}, Sc), {}, {
    top: e.bounds.top < 35 ? 0 : "-35px"
  }));
  var s = document.createElement("span");
  s.id = Wi, s.innerHTML = "&lt;".concat(e.name, "&gt;&nbsp;&nbsp;");
  var r = document.createElement("i");
  return r.id = Gi, r.innerHTML = "".concat(Math.round(e.bounds.width * 100) / 100, " x ").concat(Math.round(e.bounds.height * 100) / 100), Object.assign(r.style, Tc), o.appendChild(s), o.appendChild(r), n.appendChild(o), document.body.appendChild(n), n;
}
function Jo(e) {
  var t = Nt(),
    n = Ac(),
    o = Dc(),
    s = wc();
  t && (Object.assign(t.style, _objectSpread(_objectSpread({}, Yi), Zo(e.bounds))), Object.assign(n.style, {
    top: e.bounds.top < 35 ? 0 : "-35px"
  }), o.innerHTML = "&lt;".concat(e.name, "&gt;&nbsp;&nbsp;"), s.innerHTML = "".concat(Math.round(e.bounds.width * 100) / 100, " x ").concat(Math.round(e.bounds.height * 100) / 100));
}
function Nc(e) {
  var t = it(e);
  if (!t.width && !t.height) return;
  var n = Wn(e);
  Nt() ? Jo({
    bounds: t,
    name: n
  }) : Xo({
    bounds: t,
    name: n
  });
}
function qi() {
  var e = Nt();
  e && (e.style.display = "none");
}
var bo = null;
function So(e) {
  var t = e.target;
  if (t) {
    var n = t.__vueParentComponent;
    if (n && (bo = n, n.vnode.el)) {
      var s = it(n),
        r = Wn(n);
      Nt() ? Jo({
        bounds: s,
        name: r
      }) : Xo({
        bounds: s,
        name: r
      });
    }
  }
}
function Ic(e, t) {
  if (e.preventDefault(), e.stopPropagation(), bo) {
    var n = Ec(bo);
    t(n);
  }
}
var Vn = null;
function kc() {
  qi(), window.removeEventListener("mouseover", So), window.removeEventListener("click", Vn, !0), Vn = null;
}
function Rc() {
  return window.addEventListener("mouseover", So), new Promise(function (e) {
    function t(n) {
      n.preventDefault(), n.stopPropagation(), Ic(n, function (o) {
        window.removeEventListener("click", t, !0), Vn = null, window.removeEventListener("mouseover", So);
        var s = Nt();
        s && (s.style.display = "none"), e(JSON.stringify({
          id: o
        }));
      });
    }
    Vn = t, window.addEventListener("click", t, !0);
  });
}
function Vc(e) {
  var t = Oo(Z.value, e.id);
  if (t) {
    var _qo = qo(t),
      _qo2 = _slicedToArray(_qo, 1),
      n = _qo2[0];
    if (typeof n.scrollIntoView == "function") n.scrollIntoView({
      behavior: "smooth"
    });else {
      var o = it(t),
        s = document.createElement("div"),
        r = _objectSpread(_objectSpread({}, Zo(o)), {}, {
          position: "absolute"
        });
      Object.assign(s.style, r), document.body.appendChild(s), s.scrollIntoView({
        behavior: "smooth"
      }), setTimeout(function () {
        document.body.removeChild(s);
      }, 2e3);
    }
    setTimeout(function () {
      var o = it(t);
      if (o.width || o.height) {
        var _s7 = Wn(t),
          _r4 = Nt();
        _r4 ? Jo(_objectSpread(_objectSpread({}, e), {}, {
          name: _s7,
          bounds: o
        })) : Xo(_objectSpread(_objectSpread({}, e), {}, {
          name: _s7,
          bounds: o
        })), setTimeout(function () {
          _r4 && (_r4.style.display = "none");
        }, 1500);
      }
    }, 1200);
  }
}
h();
var Ds, Ns;
(Ns = (Ds = C).__VUE_DEVTOOLS_COMPONENT_INSPECTOR_ENABLED__) != null || (Ds.__VUE_DEVTOOLS_COMPONENT_INSPECTOR_ENABLED__ = !0);
function Pc(e) {
  var t = 0;
  var n = setInterval(function () {
    C.__VUE_INSPECTOR__ && (clearInterval(n), t += 30, e()), t >= /* 5s */
    5e3 && clearInterval(n);
  }, 30);
}
function xc() {
  var e = C.__VUE_INSPECTOR__,
    t = e.openInEditor;
  e.openInEditor = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var _args = arguments;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          e.disable(), t.apply(void 0, _args);
        case 1:
          return _context.a(2);
      }
    }, _callee);
  }));
}
function Lc() {
  return new Promise(function (e) {
    function t() {
      xc(), e(C.__VUE_INSPECTOR__);
    }
    C.__VUE_INSPECTOR__ ? t() : Pc(function () {
      t();
    });
  });
}
h();
h();
function Bc(e) {
  return !!(e && e.__v_isReadonly);
}
function Zi(e) {
  return Bc(e) ? Zi(e.__v_raw) : !!(e && e.__v_isReactive);
}
function io(e) {
  return !!(e && e.__v_isRef === !0);
}
function Lt(e) {
  var t = e && e.__v_raw;
  return t ? Lt(t) : e;
}
var Fc = /*#__PURE__*/function () {
    function Fc() {
      _classCallCheck(this, Fc);
      this.refEditor = new Mc();
    }
    return _createClass(Fc, [{
      key: "set",
      value: function set(e, t, n, o) {
        var s = Array.isArray(t) ? t : t.split(".");
        for (; s.length > 1;) {
          var a = s.shift();
          e instanceof Map ? e = e.get(a) : e instanceof Set ? e = Array.from(e.values())[a] : e = e[a], this.refEditor.isRef(e) && (e = this.refEditor.get(e));
        }
        var r = s[0],
          i = this.refEditor.get(e)[r];
        o ? o(e, r, n) : this.refEditor.isRef(i) ? this.refEditor.set(i, n) : e[r] = n;
      }
    }, {
      key: "get",
      value: function get(e, t) {
        var n = Array.isArray(t) ? t : t.split(".");
        for (var o = 0; o < n.length; o++) if (e instanceof Map ? e = e.get(n[o]) : e = e[n[o]], this.refEditor.isRef(e) && (e = this.refEditor.get(e)), !e) return;
        return e;
      }
    }, {
      key: "has",
      value: function has(e, t) {
        var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
        if (typeof e > "u") return !1;
        var o = Array.isArray(t) ? t.slice() : t.split("."),
          s = n ? 2 : 1;
        for (; e && o.length > s;) {
          var r = o.shift();
          e = e[r], this.refEditor.isRef(e) && (e = this.refEditor.get(e));
        }
        return e != null && Object.prototype.hasOwnProperty.call(e, o[0]);
      }
    }, {
      key: "createDefaultSetCallback",
      value: function createDefaultSetCallback(e) {
        var _this11 = this;
        return function (t, n, o) {
          if ((e.remove || e.newKey) && (Array.isArray(t) ? t.splice(n, 1) : Lt(t) instanceof Map ? t.delete(n) : Lt(t) instanceof Set ? t.delete(Array.from(t.values())[n]) : Reflect.deleteProperty(t, n)), !e.remove) {
            var s = t[e.newKey || n];
            _this11.refEditor.isRef(s) ? _this11.refEditor.set(s, o) : Lt(t) instanceof Map ? t.set(e.newKey || n, o) : Lt(t) instanceof Set ? t.add(o) : t[e.newKey || n] = o;
          }
        };
      }
    }]);
  }(),
  Mc = /*#__PURE__*/function () {
    function Mc() {
      _classCallCheck(this, Mc);
    }
    return _createClass(Mc, [{
      key: "set",
      value: function set(e, t) {
        if (io(e)) e.value = t;else {
          if (e instanceof Set && Array.isArray(t)) {
            e.clear(), t.forEach(function (s) {
              return e.add(s);
            });
            return;
          }
          var n = Object.keys(t);
          if (e instanceof Map) {
            var s = new Set(e.keys());
            n.forEach(function (r) {
              e.set(r, Reflect.get(t, r)), s.delete(r);
            }), s.forEach(function (r) {
              return e.delete(r);
            });
            return;
          }
          var o = new Set(Object.keys(e));
          n.forEach(function (s) {
            Reflect.set(e, s, Reflect.get(t, s)), o.delete(s);
          }), o.forEach(function (s) {
            return Reflect.deleteProperty(e, s);
          });
        }
      }
    }, {
      key: "get",
      value: function get(e) {
        return io(e) ? e.value : e;
      }
    }, {
      key: "isRef",
      value: function isRef(e) {
        return io(e) || Zi(e);
      }
    }]);
  }();
h();
h();
h();
var $c = "__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS_STATE__";
function Uc() {
  if (typeof window > "u" || !Fi || typeof localStorage > "u" || localStorage === null) return {
    recordingState: !1,
    mouseEventEnabled: !1,
    keyboardEventEnabled: !1,
    componentEventEnabled: !1,
    performanceEventEnabled: !1,
    selected: ""
  };
  var e = typeof localStorage.getItem < "u" ? localStorage.getItem($c) : null;
  return e ? JSON.parse(e) : {
    recordingState: !1,
    mouseEventEnabled: !1,
    keyboardEventEnabled: !1,
    componentEventEnabled: !1,
    performanceEventEnabled: !1,
    selected: ""
  };
}
h();
h();
h();
var Is, ks;
(ks = (Is = C).__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS) != null || (Is.__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS = []);
var Hc = new Proxy(C.__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS, {
  get: function get(e, t, n) {
    return Reflect.get(e, t, n);
  }
});
function jc(e, t) {
  j.timelineLayersState[t.id] = !1, Hc.push(_objectSpread(_objectSpread({}, e), {}, {
    descriptorId: t.id,
    appRecord: Yo(t.app)
  }));
}
var Rs, Vs;
(Vs = (Rs = C).__VUE_DEVTOOLS_KIT_INSPECTOR__) != null || (Rs.__VUE_DEVTOOLS_KIT_INSPECTOR__ = []);
var Qo = new Proxy(C.__VUE_DEVTOOLS_KIT_INSPECTOR__, {
    get: function get(e, t, n) {
      return Reflect.get(e, t, n);
    }
  }),
  Xi = bt(function () {
    It.hooks.callHook("sendInspectorToClient", Ji());
  });
function Kc(e, t) {
  var n, o;
  Qo.push({
    options: e,
    descriptor: t,
    treeFilterPlaceholder: (n = e.treeFilterPlaceholder) != null ? n : "Search tree...",
    stateFilterPlaceholder: (o = e.stateFilterPlaceholder) != null ? o : "Search state...",
    treeFilter: "",
    selectedNodeId: "",
    appRecord: Yo(t.app)
  }), Xi();
}
function Ji() {
  return Qo.filter(function (e) {
    return e.descriptor.app === Z.value.app;
  }).filter(function (e) {
    return e.descriptor.id !== "components";
  }).map(function (e) {
    var t;
    var n = e.descriptor,
      o = e.options;
    return {
      id: o.id,
      label: o.label,
      logo: n.logo,
      icon: "custom-ic-baseline-".concat((t = o === null || o === void 0 ? void 0 : o.icon) == null ? void 0 : t.replace(/_/g, "-")),
      packageName: n.packageName,
      homepage: n.homepage,
      pluginId: n.id
    };
  });
}
function gn(e, t) {
  return Qo.find(function (n) {
    return n.options.id === e && (t ? n.descriptor.app === t : !0);
  });
}
function zc() {
  var e = $i();
  e.hook("addInspector", function (_ref11) {
    var o = _ref11.inspector,
      s = _ref11.plugin;
    Kc(o, s.descriptor);
  });
  var t = bt(/*#__PURE__*/function () {
    var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(_ref12) {
      var o, s, r, i, a;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            o = _ref12.inspectorId, s = _ref12.plugin;
            if (!(!o || !((r = s === null || s === void 0 ? void 0 : s.descriptor) != null && r.app) || j.highPerfModeEnabled)) {
              _context4.n = 1;
              break;
            }
            return _context4.a(2);
          case 1:
            i = gn(o, s.descriptor.app), a = {
              app: s.descriptor.app,
              inspectorId: o,
              filter: (i === null || i === void 0 ? void 0 : i.treeFilter) || "",
              rootNodes: []
            };
            _context4.n = 2;
            return new Promise(function (u) {
              e.callHookWith(/*#__PURE__*/function () {
                var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(c) {
                  return _regenerator().w(function (_context2) {
                    while (1) switch (_context2.n) {
                      case 0:
                        _context2.n = 1;
                        return Promise.all(c.map(function (f) {
                          return f(a);
                        }));
                      case 1:
                        u();
                      case 2:
                        return _context2.a(2);
                    }
                  }, _callee2);
                }));
                return function (_x5) {
                  return _ref14.apply(this, arguments);
                };
              }(), "getInspectorTree"
              /* GET_INSPECTOR_TREE */);
            });
          case 2:
            e.callHookWith(/*#__PURE__*/function () {
              var _ref15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(u) {
                return _regenerator().w(function (_context3) {
                  while (1) switch (_context3.n) {
                    case 0:
                      _context3.n = 1;
                      return Promise.all(u.map(function (c) {
                        return c({
                          inspectorId: o,
                          rootNodes: a.rootNodes
                        });
                      }));
                    case 1:
                      return _context3.a(2);
                  }
                }, _callee3);
              }));
              return function (_x6) {
                return _ref15.apply(this, arguments);
              };
            }(), "sendInspectorTreeToClient"
            /* SEND_INSPECTOR_TREE_TO_CLIENT */);
          case 3:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return function (_x4) {
      return _ref13.apply(this, arguments);
    };
  }(), 120);
  e.hook("sendInspectorTree", t);
  var n = bt(/*#__PURE__*/function () {
    var _ref17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(_ref16) {
      var o, s, r, i, a, u, _t6;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            o = _ref16.inspectorId, s = _ref16.plugin;
            if (!(!o || !((r = s === null || s === void 0 ? void 0 : s.descriptor) != null && r.app) || j.highPerfModeEnabled)) {
              _context7.n = 1;
              break;
            }
            return _context7.a(2);
          case 1:
            i = gn(o, s.descriptor.app), a = {
              app: s.descriptor.app,
              inspectorId: o,
              nodeId: (i === null || i === void 0 ? void 0 : i.selectedNodeId) || "",
              state: null
            }, u = {
              currentTab: "custom-inspector:".concat(o)
            };
            _t6 = a.nodeId;
            if (!_t6) {
              _context7.n = 2;
              break;
            }
            _context7.n = 2;
            return new Promise(function (c) {
              e.callHookWith(/*#__PURE__*/function () {
                var _ref18 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(f) {
                  return _regenerator().w(function (_context5) {
                    while (1) switch (_context5.n) {
                      case 0:
                        _context5.n = 1;
                        return Promise.all(f.map(function (l) {
                          return l(a, u);
                        }));
                      case 1:
                        c();
                      case 2:
                        return _context5.a(2);
                    }
                  }, _callee5);
                }));
                return function (_x8) {
                  return _ref18.apply(this, arguments);
                };
              }(), "getInspectorState"
              /* GET_INSPECTOR_STATE */);
            });
          case 2:
            e.callHookWith(/*#__PURE__*/function () {
              var _ref19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(c) {
                return _regenerator().w(function (_context6) {
                  while (1) switch (_context6.n) {
                    case 0:
                      _context6.n = 1;
                      return Promise.all(c.map(function (f) {
                        return f({
                          inspectorId: o,
                          nodeId: a.nodeId,
                          state: a.state
                        });
                      }));
                    case 1:
                      return _context6.a(2);
                  }
                }, _callee6);
              }));
              return function (_x9) {
                return _ref19.apply(this, arguments);
              };
            }(), "sendInspectorStateToClient"
            /* SEND_INSPECTOR_STATE_TO_CLIENT */);
          case 3:
            return _context7.a(2);
        }
      }, _callee7);
    }));
    return function (_x7) {
      return _ref17.apply(this, arguments);
    };
  }(), 120);
  return e.hook("sendInspectorState", n), e.hook("customInspectorSelectNode", function (_ref20) {
    var o = _ref20.inspectorId,
      s = _ref20.nodeId,
      r = _ref20.plugin;
    var i = gn(o, r.descriptor.app);
    i && (i.selectedNodeId = s);
  }), e.hook("timelineLayerAdded", function (_ref21) {
    var o = _ref21.options,
      s = _ref21.plugin;
    jc(o, s.descriptor);
  }), e.hook("timelineEventAdded", function (_ref22) {
    var o = _ref22.options,
      s = _ref22.plugin;
    var r;
    var i = ["performance", "component-event", "keyboard", "mouse"];
    j.highPerfModeEnabled || !((r = j.timelineLayersState) != null && r[s.descriptor.id]) && !i.includes(o.layerId) || e.callHookWith(/*#__PURE__*/function () {
      var _ref23 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(a) {
        return _regenerator().w(function (_context8) {
          while (1) switch (_context8.n) {
            case 0:
              _context8.n = 1;
              return Promise.all(a.map(function (u) {
                return u(o);
              }));
            case 1:
              return _context8.a(2);
          }
        }, _callee8);
      }));
      return function (_x0) {
        return _ref23.apply(this, arguments);
      };
    }(), "sendTimelineEventToClient"
    /* SEND_TIMELINE_EVENT_TO_CLIENT */);
  }), e.hook("getComponentInstances", /*#__PURE__*/function () {
    var _ref25 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(_ref24) {
      var o, s, r;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            o = _ref24.app;
            s = o.__VUE_DEVTOOLS_NEXT_APP_RECORD__;
            if (s) {
              _context9.n = 1;
              break;
            }
            return _context9.a(2, null);
          case 1:
            r = s.id.toString();
            return _context9.a(2, _toConsumableArray(s.instanceMap).filter(function (_ref26) {
              var _ref27 = _slicedToArray(_ref26, 1),
                a = _ref27[0];
              return a.split(":")[0] === r;
            }).map(function (_ref28) {
              var _ref29 = _slicedToArray(_ref28, 2),
                a = _ref29[1];
              return a;
            }));
        }
      }, _callee9);
    }));
    return function (_x1) {
      return _ref25.apply(this, arguments);
    };
  }()), e.hook("getComponentBounds", /*#__PURE__*/function () {
    var _ref31 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(_ref30) {
      var o;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            o = _ref30.instance;
            return _context0.a(2, it(o));
        }
      }, _callee0);
    }));
    return function (_x10) {
      return _ref31.apply(this, arguments);
    };
  }()), e.hook("getComponentName", function (_ref32) {
    var o = _ref32.instance;
    return Wn(o);
  }), e.hook("componentHighlight", function (_ref33) {
    var o = _ref33.uid;
    var s = Z.value.instanceMap.get(o);
    s && Nc(s);
  }), e.hook("componentUnhighlight", function () {
    qi();
  }), e;
}
var Ps, xs;
(xs = (Ps = C).__VUE_DEVTOOLS_KIT_APP_RECORDS__) != null || (Ps.__VUE_DEVTOOLS_KIT_APP_RECORDS__ = []);
var Ls, Bs;
(Bs = (Ls = C).__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__) != null || (Ls.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__ = {});
var Fs, Ms;
(Ms = (Fs = C).__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__) != null || (Fs.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__ = "");
var $s, Us;
(Us = ($s = C).__VUE_DEVTOOLS_KIT_CUSTOM_TABS__) != null || ($s.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__ = []);
var Hs, js;
(js = (Hs = C).__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__) != null || (Hs.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__ = []);
var tt = "__VUE_DEVTOOLS_KIT_GLOBAL_STATE__";
function Wc() {
  return {
    connected: !1,
    clientConnected: !1,
    vitePluginDetected: !0,
    appRecords: [],
    activeAppRecordId: "",
    tabs: [],
    commands: [],
    highPerfModeEnabled: !0,
    devtoolsClientDetected: {},
    perfUniqueGroupId: 0,
    timelineLayersState: Uc()
  };
}
var Ks, zs;
(zs = (Ks = C)[tt]) != null || (Ks[tt] = Wc());
var Gc = bt(function (e) {
  It.hooks.callHook("devtoolsStateUpdated", {
    state: e
  });
});
bt(function (e, t) {
  It.hooks.callHook("devtoolsConnectedUpdated", {
    state: e,
    oldState: t
  });
});
var Gn = new Proxy(C.__VUE_DEVTOOLS_KIT_APP_RECORDS__, {
    get: function get(e, t, n) {
      return t === "value" ? C.__VUE_DEVTOOLS_KIT_APP_RECORDS__ : C.__VUE_DEVTOOLS_KIT_APP_RECORDS__[t];
    }
  }),
  Z = new Proxy(C.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__, {
    get: function get(e, t, n) {
      return t === "value" ? C.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__ : t === "id" ? C.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__ : C.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__[t];
    }
  });
function Qi() {
  Gc(_objectSpread(_objectSpread({}, C[tt]), {}, {
    appRecords: Gn.value,
    activeAppRecordId: Z.id,
    tabs: C.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__,
    commands: C.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__
  }));
}
function Yc(e) {
  C.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__ = e, Qi();
}
function qc(e) {
  C.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__ = e, Qi();
}
var j = new Proxy(C[tt], {
  get: function get(e, t) {
    return t === "appRecords" ? Gn : t === "activeAppRecordId" ? Z.id : t === "tabs" ? C.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__ : t === "commands" ? C.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__ : C[tt][t];
  },
  deleteProperty: function deleteProperty(e, t) {
    return delete e[t], !0;
  },
  set: function set(e, t, n) {
    return _objectSpread({}, C[tt]), e[t] = n, C[tt][t] = n, !0;
  }
});
function Zc() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var t, n, o;
  var s = e.file,
    r = e.host,
    _e$baseUrl = e.baseUrl,
    i = _e$baseUrl === void 0 ? window.location.origin : _e$baseUrl,
    _e$line = e.line,
    a = _e$line === void 0 ? 0 : _e$line,
    _e$column = e.column,
    u = _e$column === void 0 ? 0 : _e$column;
  if (s) {
    if (r === "chrome-extension") {
      var c = s.replace(/\\/g, "\\\\"),
        f = (n = (t = window.VUE_DEVTOOLS_CONFIG) == null ? void 0 : t.openInEditorHost) != null ? n : "/";
      fetch("".concat(f, "__open-in-editor?file=").concat(encodeURI(s))).then(function (l) {
        if (!l.ok) {
          var p = "Opening component ".concat(c, " failed");
          console.log("%c".concat(p), "color:red");
        }
      });
    } else if (j.vitePluginDetected) {
      var _c4 = (o = C.__VUE_DEVTOOLS_OPEN_IN_EDITOR_BASE_URL__) != null ? o : i;
      C.__VUE_INSPECTOR__.openInEditor(_c4, s, a, u);
    }
  }
}
h();
h();
h();
h();
h();
var Ws, Gs;
(Gs = (Ws = C).__VUE_DEVTOOLS_KIT_PLUGIN_BUFFER__) != null || (Ws.__VUE_DEVTOOLS_KIT_PLUGIN_BUFFER__ = []);
var es = new Proxy(C.__VUE_DEVTOOLS_KIT_PLUGIN_BUFFER__, {
  get: function get(e, t, n) {
    return Reflect.get(e, t, n);
  }
});
function To(e) {
  var t = {};
  return Object.keys(e).forEach(function (n) {
    t[n] = e[n].defaultValue;
  }), t;
}
function ts(e) {
  return "__VUE_DEVTOOLS_NEXT_PLUGIN_SETTINGS__".concat(e, "__");
}
function Xc(e) {
  var t, n, o;
  var s = (n = (t = es.find(function (r) {
    var i;
    return r[0].id === e && !!((i = r[0]) != null && i.settings);
  })) == null ? void 0 : t[0]) != null ? n : null;
  return (o = s === null || s === void 0 ? void 0 : s.settings) != null ? o : null;
}
function ea(e, t) {
  var n, o, s;
  var r = ts(e);
  if (r) {
    var i = localStorage.getItem(r);
    if (i) return JSON.parse(i);
  }
  if (e) {
    var _i5 = (o = (n = es.find(function (a) {
      return a[0].id === e;
    })) == null ? void 0 : n[0]) != null ? o : null;
    return To((s = _i5 === null || _i5 === void 0 ? void 0 : _i5.settings) != null ? s : {});
  }
  return To(t);
}
function Jc(e, t) {
  var n = ts(e);
  localStorage.getItem(n) || localStorage.setItem(n, JSON.stringify(To(t)));
}
function Qc(e, t, n) {
  var o = ts(e),
    s = localStorage.getItem(o),
    r = JSON.parse(s || "{}"),
    i = _objectSpread(_objectSpread({}, r), {}, _defineProperty({}, t, n));
  localStorage.setItem(o, JSON.stringify(i)), It.hooks.callHookWith(function (a) {
    a.forEach(function (u) {
      return u({
        pluginId: e,
        key: t,
        oldValue: r[t],
        newValue: n,
        settings: i
      });
    });
  }, "setPluginSettings"
  /* SET_PLUGIN_SETTINGS */);
}
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
var Ys,
  qs,
  te = (qs = (Ys = C).__VUE_DEVTOOLS_HOOK) != null ? qs : Ys.__VUE_DEVTOOLS_HOOK = $i(),
  ef = {
    vueAppInit: function vueAppInit(e) {
      te.hook("app:init", e);
    },
    vueAppUnmount: function vueAppUnmount(e) {
      te.hook("app:unmount", e);
    },
    vueAppConnected: function vueAppConnected(e) {
      te.hook("app:connected", e);
    },
    componentAdded: function componentAdded(e) {
      return te.hook("component:added", e);
    },
    componentEmit: function componentEmit(e) {
      return te.hook("component:emit", e);
    },
    componentUpdated: function componentUpdated(e) {
      return te.hook("component:updated", e);
    },
    componentRemoved: function componentRemoved(e) {
      return te.hook("component:removed", e);
    },
    setupDevtoolsPlugin: function setupDevtoolsPlugin(e) {
      te.hook("devtools-plugin:setup", e);
    },
    perfStart: function perfStart(e) {
      return te.hook("perf:start", e);
    },
    perfEnd: function perfEnd(e) {
      return te.hook("perf:end", e);
    }
  },
  ta = {
    on: ef,
    setupDevToolsPlugin: function setupDevToolsPlugin(e, t) {
      return te.callHook("devtools-plugin:setup", e, t);
    }
  },
  tf = /*#__PURE__*/function () {
    function tf(_ref34) {
      var e = _ref34.plugin,
        t = _ref34.ctx;
      _classCallCheck(this, tf);
      this.hooks = t.hooks, this.plugin = e;
    }
    return _createClass(tf, [{
      key: "on",
      get: function get() {
        var _this12 = this;
        return {
          // component inspector
          visitComponentTree: function visitComponentTree(e) {
            _this12.hooks.hook("visitComponentTree", e);
          },
          inspectComponent: function inspectComponent(e) {
            _this12.hooks.hook("inspectComponent", e);
          },
          editComponentState: function editComponentState(e) {
            _this12.hooks.hook("editComponentState", e);
          },
          // custom inspector
          getInspectorTree: function getInspectorTree(e) {
            _this12.hooks.hook("getInspectorTree", e);
          },
          getInspectorState: function getInspectorState(e) {
            _this12.hooks.hook("getInspectorState", e);
          },
          editInspectorState: function editInspectorState(e) {
            _this12.hooks.hook("editInspectorState", e);
          },
          // timeline
          inspectTimelineEvent: function inspectTimelineEvent(e) {
            _this12.hooks.hook("inspectTimelineEvent", e);
          },
          timelineCleared: function timelineCleared(e) {
            _this12.hooks.hook("timelineCleared", e);
          },
          // settings
          setPluginSettings: function setPluginSettings(e) {
            _this12.hooks.hook("setPluginSettings", e);
          }
        };
      }
      // component inspector
    }, {
      key: "notifyComponentUpdate",
      value: function notifyComponentUpdate(e) {
        var _this13 = this;
        var t;
        if (j.highPerfModeEnabled) return;
        var n = Ji().find(function (o) {
          return o.packageName === _this13.plugin.descriptor.packageName;
        });
        if (n !== null && n !== void 0 && n.id) {
          if (e) {
            var o = [e.appContext.app, e.uid, (t = e.parent) == null ? void 0 : t.uid, e];
            te.callHook.apply(te, ["component:updated"].concat(o));
          } else te.callHook("component:updated"
          /* COMPONENT_UPDATED */);
          this.hooks.callHook("sendInspectorState", {
            inspectorId: n.id,
            plugin: this.plugin
          });
        }
      }
      // custom inspector
    }, {
      key: "addInspector",
      value: function addInspector(e) {
        this.hooks.callHook("addInspector", {
          inspector: e,
          plugin: this.plugin
        }), this.plugin.descriptor.settings && Jc(e.id, this.plugin.descriptor.settings);
      }
    }, {
      key: "sendInspectorTree",
      value: function sendInspectorTree(e) {
        j.highPerfModeEnabled || this.hooks.callHook("sendInspectorTree", {
          inspectorId: e,
          plugin: this.plugin
        });
      }
    }, {
      key: "sendInspectorState",
      value: function sendInspectorState(e) {
        j.highPerfModeEnabled || this.hooks.callHook("sendInspectorState", {
          inspectorId: e,
          plugin: this.plugin
        });
      }
    }, {
      key: "selectInspectorNode",
      value: function selectInspectorNode(e, t) {
        this.hooks.callHook("customInspectorSelectNode", {
          inspectorId: e,
          nodeId: t,
          plugin: this.plugin
        });
      }
    }, {
      key: "visitComponentTree",
      value: function visitComponentTree(e) {
        return this.hooks.callHook("visitComponentTree", e);
      }
      // timeline
    }, {
      key: "now",
      value: function now() {
        return j.highPerfModeEnabled ? 0 : Date.now();
      }
    }, {
      key: "addTimelineLayer",
      value: function addTimelineLayer(e) {
        this.hooks.callHook("timelineLayerAdded", {
          options: e,
          plugin: this.plugin
        });
      }
    }, {
      key: "addTimelineEvent",
      value: function addTimelineEvent(e) {
        j.highPerfModeEnabled || this.hooks.callHook("timelineEventAdded", {
          options: e,
          plugin: this.plugin
        });
      }
      // settings
    }, {
      key: "getSettings",
      value: function getSettings(e) {
        return ea(e !== null && e !== void 0 ? e : this.plugin.descriptor.id, this.plugin.descriptor.settings);
      }
      // utilities
    }, {
      key: "getComponentInstances",
      value: function getComponentInstances(e) {
        return this.hooks.callHook("getComponentInstances", {
          app: e
        });
      }
    }, {
      key: "getComponentBounds",
      value: function getComponentBounds(e) {
        return this.hooks.callHook("getComponentBounds", {
          instance: e
        });
      }
    }, {
      key: "getComponentName",
      value: function getComponentName(e) {
        return this.hooks.callHook("getComponentName", {
          instance: e
        });
      }
    }, {
      key: "highlightElement",
      value: function highlightElement(e) {
        var t = e.__VUE_DEVTOOLS_NEXT_UID__;
        return this.hooks.callHook("componentHighlight", {
          uid: t
        });
      }
    }, {
      key: "unhighlightElement",
      value: function unhighlightElement() {
        return this.hooks.callHook("componentUnhighlight"
        /* COMPONENT_UNHIGHLIGHT */);
      }
    }]);
  }(),
  nf = tf;
h();
h();
h();
h();
var of = "__vue_devtool_undefined__",
  sf = "__vue_devtool_infinity__",
  rf = "__vue_devtool_negative_infinity__",
  af = "__vue_devtool_nan__";
h();
h();
var uf = _defineProperty(_defineProperty(_defineProperty(_defineProperty({}, of, "undefined"), af, "NaN"), sf, "Infinity"), rf, "-Infinity");
Object.entries(uf).reduce(function (e, _ref35) {
  var _ref36 = _slicedToArray(_ref35, 2),
    t = _ref36[0],
    n = _ref36[1];
  return e[n] = t, e;
}, {});
h();
h();
h();
h();
h();
var Zs, Xs;
(Xs = (Zs = C).__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__) != null || (Zs.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__ = /* @__PURE__ */new Set());
function na(e, t) {
  return ta.setupDevToolsPlugin(e, t);
}
function lf(e, t) {
  var _e2 = _slicedToArray(e, 2),
    n = _e2[0],
    o = _e2[1];
  if (n.app !== t) return;
  var s = new nf({
    plugin: {
      setupFn: o,
      descriptor: n
    },
    ctx: It
  });
  n.packageName === "vuex" && s.on.editInspectorState(function (r) {
    s.sendInspectorState(r.inspectorId);
  }), o(s);
}
function oa(e, t) {
  C.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__.has(e) || j.highPerfModeEnabled && !(t !== null && t !== void 0 && t.inspectingComponent) || (C.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__.add(e), es.forEach(function (n) {
    lf(n, e);
  }));
}
h();
h();
var Jt = "__VUE_DEVTOOLS_ROUTER__",
  St = "__VUE_DEVTOOLS_ROUTER_INFO__",
  Js,
  Qs;
(Qs = (Js = C)[St]) != null || (Js[St] = {
  currentRoute: null,
  routes: []
});
var er, tr;
(tr = (er = C)[Jt]) != null || (er[Jt] = {});
new Proxy(C[St], {
  get: function get(e, t) {
    return C[St][t];
  }
});
new Proxy(C[Jt], {
  get: function get(e, t) {
    if (t === "value") return C[Jt];
  }
});
function cf(e) {
  var t = /* @__PURE__ */new Map();
  return ((e === null || e === void 0 ? void 0 : e.getRoutes()) || []).filter(function (n) {
    return !t.has(n.path) && t.set(n.path, 1);
  });
}
function ns(e) {
  return e.map(function (t) {
    var _s8;
    var n = t.path,
      o = t.name,
      s = t.children,
      r = t.meta;
    return (_s8 = s) !== null && _s8 !== void 0 && _s8.length && (s = ns(s)), {
      path: n,
      name: o,
      children: s,
      meta: r
    };
  });
}
function ff(e) {
  if (e) {
    var _t7 = e.fullPath,
      n = e.hash,
      o = e.href,
      s = e.path,
      r = e.name,
      i = e.matched,
      a = e.params,
      u = e.query;
    return {
      fullPath: _t7,
      hash: n,
      href: o,
      path: s,
      name: r,
      params: a,
      query: u,
      matched: ns(i)
    };
  }
  return e;
}
function df(e, t) {
  function n() {
    var o;
    var s = (o = e.app) == null ? void 0 : o.config.globalProperties.$router,
      r = ff(s === null || s === void 0 ? void 0 : s.currentRoute.value),
      i = ns(cf(s)),
      a = console.warn;
    console.warn = function () {}, C[St] = {
      currentRoute: r ? Ts(r) : {},
      routes: Ts(i)
    }, C[Jt] = s, console.warn = a;
  }
  n(), ta.on.componentUpdated(bt(function () {
    var o;
    ((o = t.value) == null ? void 0 : o.app) === e.app && (n(), !j.highPerfModeEnabled && It.hooks.callHook("routerInfoUpdated", {
      state: C[St]
    }));
  }, 200));
}
function pf(e) {
  return {
    // get inspector tree
    getInspectorTree: function getInspectorTree(t) {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
        var n;
        return _regenerator().w(function (_context10) {
          while (1) switch (_context10.n) {
            case 0:
              n = _objectSpread(_objectSpread({}, t), {}, {
                app: Z.value.app,
                rootNodes: []
              });
              _context10.n = 1;
              return new Promise(function (o) {
                e.callHookWith(/*#__PURE__*/function () {
                  var _ref37 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(s) {
                    return _regenerator().w(function (_context1) {
                      while (1) switch (_context1.n) {
                        case 0:
                          _context1.n = 1;
                          return Promise.all(s.map(function (r) {
                            return r(n);
                          }));
                        case 1:
                          o();
                        case 2:
                          return _context1.a(2);
                      }
                    }, _callee1);
                  }));
                  return function (_x11) {
                    return _ref37.apply(this, arguments);
                  };
                }(), "getInspectorTree"
                /* GET_INSPECTOR_TREE */);
              });
            case 1:
              return _context10.a(2, n.rootNodes);
          }
        }, _callee10);
      }))();
    },
    // get inspector state
    getInspectorState: function getInspectorState(t) {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
        var n, o;
        return _regenerator().w(function (_context12) {
          while (1) switch (_context12.n) {
            case 0:
              n = _objectSpread(_objectSpread({}, t), {}, {
                app: Z.value.app,
                state: null
              }), o = {
                currentTab: "custom-inspector:".concat(t.inspectorId)
              };
              _context12.n = 1;
              return new Promise(function (s) {
                e.callHookWith(/*#__PURE__*/function () {
                  var _ref38 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(r) {
                    return _regenerator().w(function (_context11) {
                      while (1) switch (_context11.n) {
                        case 0:
                          _context11.n = 1;
                          return Promise.all(r.map(function (i) {
                            return i(n, o);
                          }));
                        case 1:
                          s();
                        case 2:
                          return _context11.a(2);
                      }
                    }, _callee11);
                  }));
                  return function (_x12) {
                    return _ref38.apply(this, arguments);
                  };
                }(), "getInspectorState"
                /* GET_INSPECTOR_STATE */);
              });
            case 1:
              return _context12.a(2, n.state);
          }
        }, _callee12);
      }))();
    },
    // edit inspector state
    editInspectorState: function editInspectorState(t) {
      var n = new Fc(),
        o = _objectSpread(_objectSpread({}, t), {}, {
          app: Z.value.app,
          set: function set(s) {
            var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : t.path;
            var i = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : t.state.value;
            var a = arguments.length > 3 ? arguments[3] : undefined;
            n.set(s, r, i, a || n.createDefaultSetCallback(t.state));
          }
        });
      e.callHookWith(function (s) {
        s.forEach(function (r) {
          return r(o);
        });
      }, "editInspectorState"
      /* EDIT_INSPECTOR_STATE */);
    },
    // send inspector state
    sendInspectorState: function sendInspectorState(t) {
      var n = gn(t);
      e.callHook("sendInspectorState", {
        inspectorId: t,
        plugin: {
          descriptor: n.descriptor,
          setupFn: function setupFn() {
            return {};
          }
        }
      });
    },
    // inspect component inspector
    inspectComponentInspector: function inspectComponentInspector() {
      return Rc();
    },
    // cancel inspect component inspector
    cancelInspectComponentInspector: function cancelInspectComponentInspector() {
      return kc();
    },
    // get component render code
    getComponentRenderCode: function getComponentRenderCode(t) {
      var n = Oo(Z.value, t);
      if (n) return typeof (n === null || n === void 0 ? void 0 : n.type) != "function" ? n.render.toString() : n.type.toString();
    },
    // scroll to component
    scrollToComponent: function scrollToComponent(t) {
      return Vc({
        id: t
      });
    },
    // open in editor
    openInEditor: Zc,
    // get vue inspector
    getVueInspector: Lc,
    // toggle app
    toggleApp: function toggleApp(t, n) {
      var o = Gn.value.find(function (s) {
        return s.id === t;
      });
      o && (qc(t), Yc(o), df(o, Z), Xi(), oa(o.app, n));
    },
    // inspect dom
    inspectDOM: function inspectDOM(t) {
      var n = Oo(Z.value, t);
      if (n) {
        var _qo3 = qo(n),
          _qo4 = _slicedToArray(_qo3, 1),
          o = _qo4[0];
        o && (C.__VUE_DEVTOOLS_INSPECT_DOM_TARGET__ = o);
      }
    },
    updatePluginSettings: function updatePluginSettings(t, n, o) {
      Qc(t, n, o);
    },
    getPluginSettings: function getPluginSettings(t) {
      return {
        options: Xc(t),
        values: ea(t)
      };
    }
  };
}
h();
var nr, or;
(or = (nr = C).__VUE_DEVTOOLS_ENV__) != null || (nr.__VUE_DEVTOOLS_ENV__ = {
  vitePluginDetected: !1
});
var sr = zc(),
  rr,
  ir;
(ir = (rr = C).__VUE_DEVTOOLS_KIT_CONTEXT__) != null || (rr.__VUE_DEVTOOLS_KIT_CONTEXT__ = {
  hooks: sr,
  get state() {
    return _objectSpread(_objectSpread({}, j), {}, {
      activeAppRecordId: Z.id,
      activeAppRecord: Z.value,
      appRecords: Gn.value
    });
  },
  api: pf(sr)
});
var It = C.__VUE_DEVTOOLS_KIT_CONTEXT__;
h();
pc(_c());
var ar, ur;
(ur = (ar = C).__VUE_DEVTOOLS_NEXT_APP_RECORD_INFO__) != null || (ar.__VUE_DEVTOOLS_NEXT_APP_RECORD_INFO__ = {
  id: 0,
  appIds: /* @__PURE__ */new Set()
});
h();
h();
function hf(e) {
  j.highPerfModeEnabled = e !== null && e !== void 0 ? e : !j.highPerfModeEnabled, !e && Z.value && oa(Z.value.app);
}
h();
h();
h();
function _f(e) {
  j.devtoolsClientDetected = _objectSpread(_objectSpread({}, j.devtoolsClientDetected), e);
  var t = Object.values(j.devtoolsClientDetected).some(Boolean);
  hf(!t);
}
var lr, cr;
(cr = (lr = C).__VUE_DEVTOOLS_UPDATE_CLIENT_DETECTED__) != null || (lr.__VUE_DEVTOOLS_UPDATE_CLIENT_DETECTED__ = _f);
h();
h();
h();
h();
h();
h();
h();
var gf = /*#__PURE__*/function () {
    function gf() {
      _classCallCheck(this, gf);
      this.keyToValue = /* @__PURE__ */new Map(), this.valueToKey = /* @__PURE__ */new Map();
    }
    return _createClass(gf, [{
      key: "set",
      value: function set(e, t) {
        this.keyToValue.set(e, t), this.valueToKey.set(t, e);
      }
    }, {
      key: "getByKey",
      value: function getByKey(e) {
        return this.keyToValue.get(e);
      }
    }, {
      key: "getByValue",
      value: function getByValue(e) {
        return this.valueToKey.get(e);
      }
    }, {
      key: "clear",
      value: function clear() {
        this.keyToValue.clear(), this.valueToKey.clear();
      }
    }]);
  }(),
  sa = /*#__PURE__*/function () {
    function sa(e) {
      _classCallCheck(this, sa);
      this.generateIdentifier = e, this.kv = new gf();
    }
    return _createClass(sa, [{
      key: "register",
      value: function register(e, t) {
        this.kv.getByValue(e) || (t || (t = this.generateIdentifier(e)), this.kv.set(t, e));
      }
    }, {
      key: "clear",
      value: function clear() {
        this.kv.clear();
      }
    }, {
      key: "getIdentifier",
      value: function getIdentifier(e) {
        return this.kv.getByValue(e);
      }
    }, {
      key: "getValue",
      value: function getValue(e) {
        return this.kv.getByKey(e);
      }
    }]);
  }(),
  mf = /*#__PURE__*/function (_sa) {
    function mf() {
      var _this14;
      _classCallCheck(this, mf);
      _this14 = _callSuper(this, mf, [function (e) {
        return e.name;
      }]), _this14.classToAllowedProps = /* @__PURE__ */new Map();
      return _this14;
    }
    _inherits(mf, _sa);
    return _createClass(mf, [{
      key: "register",
      value: function register(e, t) {
        typeof t == "object" ? (t.allowProps && this.classToAllowedProps.set(e, t.allowProps), _superPropGet(mf, "register", this, 3)([e, t.identifier])) : _superPropGet(mf, "register", this, 3)([e, t]);
      }
    }, {
      key: "getAllowedProps",
      value: function getAllowedProps(e) {
        return this.classToAllowedProps.get(e);
      }
    }]);
  }(sa);
h();
h();
function Ef(e) {
  if ("values" in Object) return Object.values(e);
  var t = [];
  for (var n in e) e.hasOwnProperty(n) && t.push(e[n]);
  return t;
}
function vf(e, t) {
  var n = Ef(e);
  if ("find" in n) return n.find(t);
  var o = n;
  for (var s = 0; s < o.length; s++) {
    var r = o[s];
    if (t(r)) return r;
  }
}
function Tt(e, t) {
  Object.entries(e).forEach(function (_ref39) {
    var _ref40 = _slicedToArray(_ref39, 2),
      n = _ref40[0],
      o = _ref40[1];
    return t(o, n);
  });
}
function mn(e, t) {
  return e.indexOf(t) !== -1;
}
function fr(e, t) {
  for (var n = 0; n < e.length; n++) {
    var o = e[n];
    if (t(o)) return o;
  }
}
var yf = /*#__PURE__*/function () {
  function yf() {
    _classCallCheck(this, yf);
    this.transfomers = {};
  }
  return _createClass(yf, [{
    key: "register",
    value: function register(e) {
      this.transfomers[e.name] = e;
    }
  }, {
    key: "findApplicable",
    value: function findApplicable(e) {
      return vf(this.transfomers, function (t) {
        return t.isApplicable(e);
      });
    }
  }, {
    key: "findByName",
    value: function findByName(e) {
      return this.transfomers[e];
    }
  }]);
}();
h();
h();
var Cf = function Cf(e) {
    return Object.prototype.toString.call(e).slice(8, -1);
  },
  ra = function ra(e) {
    return typeof e > "u";
  },
  Of = function Of(e) {
    return e === null;
  },
  Qt = function Qt(e) {
    return typeof e != "object" || e === null || e === Object.prototype ? !1 : Object.getPrototypeOf(e) === null ? !0 : Object.getPrototypeOf(e) === Object.prototype;
  },
  Ao = function Ao(e) {
    return Qt(e) && Object.keys(e).length === 0;
  },
  Ye = function Ye(e) {
    return Array.isArray(e);
  },
  bf = function bf(e) {
    return typeof e == "string";
  },
  Sf = function Sf(e) {
    return typeof e == "number" && !isNaN(e);
  },
  Tf = function Tf(e) {
    return typeof e == "boolean";
  },
  Af = function Af(e) {
    return e instanceof RegExp;
  },
  en = function en(e) {
    return e instanceof Map;
  },
  tn = function tn(e) {
    return e instanceof Set;
  },
  ia = function ia(e) {
    return Cf(e) === "Symbol";
  },
  wf = function wf(e) {
    return e instanceof Date && !isNaN(e.valueOf());
  },
  Df = function Df(e) {
    return e instanceof Error;
  },
  dr = function dr(e) {
    return typeof e == "number" && isNaN(e);
  },
  Nf = function Nf(e) {
    return Tf(e) || Of(e) || ra(e) || Sf(e) || bf(e) || ia(e);
  },
  If = function If(e) {
    return typeof e == "bigint";
  },
  kf = function kf(e) {
    return e === 1 / 0 || e === -1 / 0;
  },
  Rf = function Rf(e) {
    return ArrayBuffer.isView(e) && !(e instanceof DataView);
  },
  Vf = function Vf(e) {
    return e instanceof URL;
  };
h();
var aa = function aa(e) {
    return e.replace(/\./g, "\\.");
  },
  ao = function ao(e) {
    return e.map(String).map(aa).join(".");
  },
  $t = function $t(e) {
    var t = [];
    var n = "";
    for (var s = 0; s < e.length; s++) {
      var r = e.charAt(s);
      if (r === "\\" && e.charAt(s + 1) === ".") {
        n += ".", s++;
        continue;
      }
      if (r === ".") {
        t.push(n), n = "";
        continue;
      }
      n += r;
    }
    var o = n;
    return t.push(o), t;
  };
h();
function Ee(e, t, n, o) {
  return {
    isApplicable: e,
    annotation: t,
    transform: n,
    untransform: o
  };
}
var ua = [Ee(ra, "undefined", function () {
  return null;
}, function () {}), Ee(If, "bigint", function (e) {
  return e.toString();
}, function (e) {
  return typeof BigInt < "u" ? BigInt(e) : (console.error("Please add a BigInt polyfill."), e);
}), Ee(wf, "Date", function (e) {
  return e.toISOString();
}, function (e) {
  return new Date(e);
}), Ee(Df, "Error", function (e, t) {
  var n = {
    name: e.name,
    message: e.message
  };
  return t.allowedErrorProps.forEach(function (o) {
    n[o] = e[o];
  }), n;
}, function (e, t) {
  var n = new Error(e.message);
  return n.name = e.name, n.stack = e.stack, t.allowedErrorProps.forEach(function (o) {
    n[o] = e[o];
  }), n;
}), Ee(Af, "regexp", function (e) {
  return "" + e;
}, function (e) {
  var t = e.slice(1, e.lastIndexOf("/")),
    n = e.slice(e.lastIndexOf("/") + 1);
  return new RegExp(t, n);
}), Ee(tn, "set",
// (sets only exist in es6+)
// eslint-disable-next-line es5/no-es6-methods
function (e) {
  return _toConsumableArray(e.values());
}, function (e) {
  return new Set(e);
}), Ee(en, "map", function (e) {
  return _toConsumableArray(e.entries());
}, function (e) {
  return new Map(e);
}), Ee(function (e) {
  return dr(e) || kf(e);
}, "number", function (e) {
  return dr(e) ? "NaN" : e > 0 ? "Infinity" : "-Infinity";
}, Number), Ee(function (e) {
  return e === 0 && 1 / e === -1 / 0;
}, "number", function () {
  return "-0";
}, Number), Ee(Vf, "URL", function (e) {
  return e.toString();
}, function (e) {
  return new URL(e);
})];
function Yn(e, t, n, o) {
  return {
    isApplicable: e,
    annotation: t,
    transform: n,
    untransform: o
  };
}
var la = Yn(function (e, t) {
    return ia(e) ? !!t.symbolRegistry.getIdentifier(e) : !1;
  }, function (e, t) {
    return ["symbol", t.symbolRegistry.getIdentifier(e)];
  }, function (e) {
    return e.description;
  }, function (e, t, n) {
    var o = n.symbolRegistry.getValue(t[1]);
    if (!o) throw new Error("Trying to deserialize unknown symbol");
    return o;
  }),
  Pf = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array, Uint8ClampedArray].reduce(function (e, t) {
    return e[t.name] = t, e;
  }, {}),
  ca = Yn(Rf, function (e) {
    return ["typed-array", e.constructor.name];
  }, function (e) {
    return _toConsumableArray(e);
  }, function (e, t) {
    var n = Pf[t[1]];
    if (!n) throw new Error("Trying to deserialize unknown typed array");
    return new n(e);
  });
function fa(e, t) {
  return e !== null && e !== void 0 && e.constructor ? !!t.classRegistry.getIdentifier(e.constructor) : !1;
}
var da = Yn(fa, function (e, t) {
    return ["class", t.classRegistry.getIdentifier(e.constructor)];
  }, function (e, t) {
    var n = t.classRegistry.getAllowedProps(e.constructor);
    if (!n) return _objectSpread({}, e);
    var o = {};
    return n.forEach(function (s) {
      o[s] = e[s];
    }), o;
  }, function (e, t, n) {
    var o = n.classRegistry.getValue(t[1]);
    if (!o) throw new Error("Trying to deserialize unknown class '".concat(t[1], "' - check https://github.com/blitz-js/superjson/issues/116#issuecomment-773996564"));
    return Object.assign(Object.create(o.prototype), e);
  }),
  pa = Yn(function (e, t) {
    return !!t.customTransformerRegistry.findApplicable(e);
  }, function (e, t) {
    return ["custom", t.customTransformerRegistry.findApplicable(e).name];
  }, function (e, t) {
    return t.customTransformerRegistry.findApplicable(e).serialize(e);
  }, function (e, t, n) {
    var o = n.customTransformerRegistry.findByName(t[1]);
    if (!o) throw new Error("Trying to deserialize unknown custom value");
    return o.deserialize(e);
  }),
  xf = [da, la, pa, ca],
  pr = function pr(e, t) {
    var n = fr(xf, function (s) {
      return s.isApplicable(e, t);
    });
    if (n) return {
      value: n.transform(e, t),
      type: n.annotation(e, t)
    };
    var o = fr(ua, function (s) {
      return s.isApplicable(e, t);
    });
    if (o) return {
      value: o.transform(e, t),
      type: o.annotation
    };
  },
  ha = {};
ua.forEach(function (e) {
  ha[e.annotation] = e;
});
var Lf = function Lf(e, t, n) {
  if (Ye(t)) switch (t[0]) {
    case "symbol":
      return la.untransform(e, t, n);
    case "class":
      return da.untransform(e, t, n);
    case "custom":
      return pa.untransform(e, t, n);
    case "typed-array":
      return ca.untransform(e, t, n);
    default:
      throw new Error("Unknown transformation: " + t);
  } else {
    var o = ha[t];
    if (!o) throw new Error("Unknown transformation: " + t);
    return o.untransform(e, n);
  }
};
h();
var _t = function _t(e, t) {
  if (t > e.size) throw new Error("index out of bounds");
  var n = e.keys();
  for (; t > 0;) n.next(), t--;
  return n.next().value;
};
function _a(e) {
  if (mn(e, "__proto__")) throw new Error("__proto__ is not allowed as a property");
  if (mn(e, "prototype")) throw new Error("prototype is not allowed as a property");
  if (mn(e, "constructor")) throw new Error("constructor is not allowed as a property");
}
var Bf = function Bf(e, t) {
    _a(t);
    for (var n = 0; n < t.length; n++) {
      var o = t[n];
      if (tn(e)) e = _t(e, +o);else if (en(e)) {
        var s = +o,
          r = +t[++n] == 0 ? "key" : "value",
          i = _t(e, s);
        switch (r) {
          case "key":
            e = i;
            break;
          case "value":
            e = e.get(i);
            break;
        }
      } else e = e[o];
    }
    return e;
  },
  wo = function wo(e, t, n) {
    if (_a(t), t.length === 0) return n(e);
    var o = e;
    for (var r = 0; r < t.length - 1; r++) {
      var i = t[r];
      if (Ye(o)) {
        var a = +i;
        o = o[a];
      } else if (Qt(o)) o = o[i];else if (tn(o)) {
        var _a5 = +i;
        o = _t(o, _a5);
      } else if (en(o)) {
        if (r === t.length - 2) break;
        var u = +i,
          c = +t[++r] == 0 ? "key" : "value",
          f = _t(o, u);
        switch (c) {
          case "key":
            o = f;
            break;
          case "value":
            o = o.get(f);
            break;
        }
      }
    }
    var s = t[t.length - 1];
    if (Ye(o) ? o[+s] = n(o[+s]) : Qt(o) && (o[s] = n(o[s])), tn(o)) {
      var _r5 = _t(o, +s),
        _i6 = n(_r5);
      _r5 !== _i6 && (o.delete(_r5), o.add(_i6));
    }
    if (en(o)) {
      var _r6 = +t[t.length - 2],
        _i7 = _t(o, _r6);
      switch (+s == 0 ? "key" : "value") {
        case "key":
          {
            var _u5 = n(_i7);
            o.set(_u5, o.get(_i7)), _u5 !== _i7 && o.delete(_i7);
            break;
          }
        case "value":
          {
            o.set(_i7, n(o.get(_i7)));
            break;
          }
      }
    }
    return e;
  };
function Do(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  if (!e) return;
  if (!Ye(e)) {
    Tt(e, function (r, i) {
      return Do(r, t, [].concat(_toConsumableArray(n), _toConsumableArray($t(i))));
    });
    return;
  }
  var _e3 = _slicedToArray(e, 2),
    o = _e3[0],
    s = _e3[1];
  s && Tt(s, function (r, i) {
    Do(r, t, [].concat(_toConsumableArray(n), _toConsumableArray($t(i))));
  }), t(o, n);
}
function Ff(e, t, n) {
  return Do(t, function (o, s) {
    e = wo(e, s, function (r) {
      return Lf(r, o, n);
    });
  }), e;
}
function Mf(e, t) {
  function n(o, s) {
    var r = Bf(e, $t(s));
    o.map($t).forEach(function (i) {
      e = wo(e, i, function () {
        return r;
      });
    });
  }
  if (Ye(t)) {
    var _t8 = _slicedToArray(t, 2),
      o = _t8[0],
      s = _t8[1];
    o.forEach(function (r) {
      e = wo(e, $t(r), function () {
        return e;
      });
    }), s && Tt(s, n);
  } else Tt(t, n);
  return e;
}
var $f = function $f(e, t) {
  return Qt(e) || Ye(e) || en(e) || tn(e) || fa(e, t);
};
function Uf(e, t, n) {
  var o = n.get(e);
  o ? o.push(t) : n.set(e, [t]);
}
function Hf(e, t) {
  var n = {};
  var o;
  return e.forEach(function (s) {
    if (s.length <= 1) return;
    t || (s = s.map(function (a) {
      return a.map(String);
    }).sort(function (a, u) {
      return a.length - u.length;
    }));
    var _s9 = s,
      _s0 = _toArray(_s9),
      r = _s0[0],
      i = _arrayLikeToArray(_s0).slice(1);
    r.length === 0 ? o = i.map(ao) : n[ao(r)] = i.map(ao);
  }), o ? Ao(n) ? [o] : [o, n] : Ao(n) ? void 0 : n;
}
var _ga = function ga(e, t, n, o) {
  var s = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : [];
  var r = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : [];
  var i = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : /* @__PURE__ */new Map();
  var a;
  var u = Nf(e);
  if (!u) {
    Uf(e, s, t);
    var _ = i.get(e);
    if (_) return o ? {
      transformedValue: null
    } : _;
  }
  if (!$f(e, n)) {
    var _2 = pr(e, n),
      O = _2 ? {
        transformedValue: _2.value,
        annotations: [_2.type]
      } : {
        transformedValue: e
      };
    return u || i.set(e, O), O;
  }
  if (mn(r, e)) return {
    transformedValue: null
  };
  var c = pr(e, n),
    f = (a = c === null || c === void 0 ? void 0 : c.value) != null ? a : e,
    l = Ye(f) ? [] : {},
    p = {};
  Tt(f, function (_, O) {
    if (O === "__proto__" || O === "constructor" || O === "prototype") throw new Error("Detected property ".concat(O, ". This is a prototype pollution risk, please remove it from your object."));
    var v = _ga(_, t, n, o, [].concat(_toConsumableArray(s), [O]), [].concat(_toConsumableArray(r), [e]), i);
    l[O] = v.transformedValue, Ye(v.annotations) ? p[O] = v.annotations : Qt(v.annotations) && Tt(v.annotations, function (y, D) {
      p[aa(O) + "." + D] = y;
    });
  });
  var d = Ao(p) ? {
    transformedValue: l,
    annotations: c ? [c.type] : void 0
  } : {
    transformedValue: l,
    annotations: c ? [c.type, p] : p
  };
  return u || i.set(e, d), d;
};
h();
h();
function ma(e) {
  return Object.prototype.toString.call(e).slice(8, -1);
}
function hr(e) {
  return ma(e) === "Array";
}
function jf(e) {
  if (ma(e) !== "Object") return !1;
  var t = Object.getPrototypeOf(e);
  return !!t && t.constructor === Object && t === Object.prototype;
}
function Kf(e, t, n, o, s) {
  var r = {}.propertyIsEnumerable.call(o, t) ? "enumerable" : "nonenumerable";
  r === "enumerable" && (e[t] = n), s && r === "nonenumerable" && Object.defineProperty(e, t, {
    value: n,
    enumerable: !1,
    writable: !0,
    configurable: !0
  });
}
function No(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  if (hr(e)) return e.map(function (s) {
    return No(s, t);
  });
  if (!jf(e)) return e;
  var n = Object.getOwnPropertyNames(e),
    o = Object.getOwnPropertySymbols(e);
  return [].concat(_toConsumableArray(n), _toConsumableArray(o)).reduce(function (s, r) {
    if (hr(t.props) && !t.props.includes(r)) return s;
    var i = e[r],
      a = No(i, t);
    return Kf(s, r, a, e, t.nonenumerable), s;
  }, {});
}
var L = /*#__PURE__*/function () {
  /**
   * @param dedupeReferentialEqualities  If true, SuperJSON will make sure only one instance of referentially equal objects are serialized and the rest are replaced with `null`.
   */
  function L() {
    var _ref41 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
      _ref41$dedupe = _ref41.dedupe,
      e = _ref41$dedupe === void 0 ? !1 : _ref41$dedupe;
    _classCallCheck(this, L);
    this.classRegistry = new mf(), this.symbolRegistry = new sa(function (t) {
      var n;
      return (n = t.description) != null ? n : "";
    }), this.customTransformerRegistry = new yf(), this.allowedErrorProps = [], this.dedupe = e;
  }
  return _createClass(L, [{
    key: "serialize",
    value: function serialize(e) {
      var t = /* @__PURE__ */new Map(),
        n = _ga(e, t, this, this.dedupe),
        o = {
          json: n.transformedValue
        };
      n.annotations && (o.meta = _objectSpread(_objectSpread({}, o.meta), {}, {
        values: n.annotations
      }));
      var s = Hf(t, this.dedupe);
      return s && (o.meta = _objectSpread(_objectSpread({}, o.meta), {}, {
        referentialEqualities: s
      })), o;
    }
  }, {
    key: "deserialize",
    value: function deserialize(e) {
      var t = e.json,
        n = e.meta;
      var o = No(t);
      return n !== null && n !== void 0 && n.values && (o = Ff(o, n.values, this)), n !== null && n !== void 0 && n.referentialEqualities && (o = Mf(o, n.referentialEqualities)), o;
    }
  }, {
    key: "stringify",
    value: function stringify(e) {
      return JSON.stringify(this.serialize(e));
    }
  }, {
    key: "parse",
    value: function parse(e) {
      return this.deserialize(JSON.parse(e));
    }
  }, {
    key: "registerClass",
    value: function registerClass(e, t) {
      this.classRegistry.register(e, t);
    }
  }, {
    key: "registerSymbol",
    value: function registerSymbol(e, t) {
      this.symbolRegistry.register(e, t);
    }
  }, {
    key: "registerCustom",
    value: function registerCustom(e, t) {
      this.customTransformerRegistry.register(_objectSpread({
        name: t
      }, e));
    }
  }, {
    key: "allowErrorProps",
    value: function allowErrorProps() {
      var _this$allowedErrorPro;
      (_this$allowedErrorPro = this.allowedErrorProps).push.apply(_this$allowedErrorPro, arguments);
    }
  }]);
}();
L.defaultInstance = new L();
L.serialize = L.defaultInstance.serialize.bind(L.defaultInstance);
L.deserialize = L.defaultInstance.deserialize.bind(L.defaultInstance);
L.stringify = L.defaultInstance.stringify.bind(L.defaultInstance);
L.parse = L.defaultInstance.parse.bind(L.defaultInstance);
L.registerClass = L.defaultInstance.registerClass.bind(L.defaultInstance);
L.registerSymbol = L.defaultInstance.registerSymbol.bind(L.defaultInstance);
L.registerCustom = L.defaultInstance.registerCustom.bind(L.defaultInstance);
L.allowErrorProps = L.defaultInstance.allowErrorProps.bind(L.defaultInstance);
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
h();
var _r, gr;
(gr = (_r = C).__VUE_DEVTOOLS_KIT_MESSAGE_CHANNELS__) != null || (_r.__VUE_DEVTOOLS_KIT_MESSAGE_CHANNELS__ = []);
var mr, Er;
(Er = (mr = C).__VUE_DEVTOOLS_KIT_RPC_CLIENT__) != null || (mr.__VUE_DEVTOOLS_KIT_RPC_CLIENT__ = null);
var vr, yr;
(yr = (vr = C).__VUE_DEVTOOLS_KIT_RPC_SERVER__) != null || (vr.__VUE_DEVTOOLS_KIT_RPC_SERVER__ = null);
var Cr, Or;
(Or = (Cr = C).__VUE_DEVTOOLS_KIT_VITE_RPC_CLIENT__) != null || (Cr.__VUE_DEVTOOLS_KIT_VITE_RPC_CLIENT__ = null);
var br, Sr;
(Sr = (br = C).__VUE_DEVTOOLS_KIT_VITE_RPC_SERVER__) != null || (br.__VUE_DEVTOOLS_KIT_VITE_RPC_SERVER__ = null);
var Tr, Ar;
(Ar = (Tr = C).__VUE_DEVTOOLS_KIT_BROADCAST_RPC_SERVER__) != null || (Tr.__VUE_DEVTOOLS_KIT_BROADCAST_RPC_SERVER__ = null);
h();
h();
h();
h();
h();
h();
h();
/*!
 * pinia v3.0.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
var Ie = typeof window < "u";
var nt;
var At = function At(e) {
  return nt = e;
};
process.env.NODE_ENV;
var Pn = process.env.NODE_ENV !== "production" ? Symbol("pinia") : (/* istanbul ignore next */
Symbol());
function at(e) {
  return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Te;
(function (e) {
  e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(Te || (Te = {}));
var wr = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : {
  HTMLElement: null
};
function zf(e) {
  var _ref42 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
    _ref42$autoBom = _ref42.autoBom,
    t = _ref42$autoBom === void 0 ? !1 : _ref42$autoBom;
  return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["\uFEFF", e], {
    type: e.type
  }) : e;
}
function os(e, t, n) {
  var o = new XMLHttpRequest();
  o.open("GET", e), o.responseType = "blob", o.onload = function () {
    ya(o.response, t, n);
  }, o.onerror = function () {
    console.error("could not download file");
  }, o.send();
}
function Ea(e) {
  var t = new XMLHttpRequest();
  t.open("HEAD", e, !1);
  try {
    t.send();
  } catch (_unused3) {}
  return t.status >= 200 && t.status <= 299;
}
function En(e) {
  try {
    e.dispatchEvent(new MouseEvent("click"));
  } catch (_unused4) {
    var n = new MouseEvent("click", {
      bubbles: !0,
      cancelable: !0,
      view: window,
      detail: 0,
      screenX: 80,
      screenY: 20,
      clientX: 80,
      clientY: 20,
      ctrlKey: !1,
      altKey: !1,
      shiftKey: !1,
      metaKey: !1,
      button: 0,
      relatedTarget: null
    });
    e.dispatchEvent(n);
  }
}
var vn = typeof navigator == "object" ? navigator : {
    userAgent: ""
  },
  va = /Macintosh/.test(vn.userAgent) && /AppleWebKit/.test(vn.userAgent) && !/Safari/.test(vn.userAgent),
  ya = Ie ?
  // Use download attribute first if possible (#193 Lumia mobile) unless this is a macOS WebView or mini program
  typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !va ? Wf :
  // Use msSaveOrOpenBlob as a second approach
  "msSaveOrOpenBlob" in vn ? Gf :
  // Fallback to using FileReader and a popup
  Yf : function () {};
function Wf(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "download";
  var n = arguments.length > 2 ? arguments[2] : undefined;
  var o = document.createElement("a");
  o.download = t, o.rel = "noopener", typeof e == "string" ? (o.href = e, o.origin !== location.origin ? Ea(o.href) ? os(e, t, n) : (o.target = "_blank", En(o)) : En(o)) : (o.href = URL.createObjectURL(e), setTimeout(function () {
    URL.revokeObjectURL(o.href);
  }, 4e4), setTimeout(function () {
    En(o);
  }, 0));
}
function Gf(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "download";
  var n = arguments.length > 2 ? arguments[2] : undefined;
  if (typeof e == "string") {
    if (Ea(e)) os(e, t, n);else {
      var o = document.createElement("a");
      o.href = e, o.target = "_blank", setTimeout(function () {
        En(o);
      });
    }
  } else navigator.msSaveOrOpenBlob(zf(e, n), t);
}
function Yf(e, t, n, o) {
  if (o = o || open("", "_blank"), o && (o.document.title = o.document.body.innerText = "downloading..."), typeof e == "string") return os(e, t, n);
  var s = e.type === "application/octet-stream",
    r = /constructor/i.test(String(wr.HTMLElement)) || "safari" in wr,
    i = /CriOS\/[\d]+/.test(navigator.userAgent);
  if ((i || s && r || va) && typeof FileReader < "u") {
    var a = new FileReader();
    a.onloadend = function () {
      var u = a.result;
      if (typeof u != "string") throw o = null, new Error("Wrong reader.result type");
      u = i ? u : u.replace(/^data:[^;]*;/, "data:attachment/file;"), o ? o.location.href = u : location.assign(u), o = null;
    }, a.readAsDataURL(e);
  } else {
    var _a6 = URL.createObjectURL(e);
    o ? o.location.assign(_a6) : location.href = _a6, o = null, setTimeout(function () {
      URL.revokeObjectURL(_a6);
    }, 4e4);
  }
}
function z(e, t) {
  var n = "🍍 " + e;
  typeof __VUE_DEVTOOLS_TOAST__ == "function" ? __VUE_DEVTOOLS_TOAST__(n, t) : t === "error" ? console.error(n) : t === "warn" ? console.warn(n) : console.log(n);
}
function ss(e) {
  return "_a" in e && "install" in e;
}
function Ca() {
  if (!("clipboard" in navigator)) return z("Your browser doesn't support the Clipboard API", "error"), !0;
}
function Oa(e) {
  return e instanceof Error && e.message.toLowerCase().includes("document is not focused") ? (z('You need to activate the "Emulate a focused page" setting in the "Rendering" panel of devtools.', "warn"), !0) : !1;
}
function qf(_x13) {
  return _qf.apply(this, arguments);
}
function _qf() {
  _qf = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(e) {
    var _t14;
    return _regenerator().w(function (_context20) {
      while (1) switch (_context20.p = _context20.n) {
        case 0:
          if (Ca()) {
            _context20.n = 5;
            break;
          }
          _context20.p = 1;
          _context20.n = 2;
          return navigator.clipboard.writeText(JSON.stringify(e.state.value));
        case 2:
          z("Global state copied to clipboard.");
          _context20.n = 5;
          break;
        case 3:
          _context20.p = 3;
          _t14 = _context20.v;
          if (!Oa(_t14)) {
            _context20.n = 4;
            break;
          }
          return _context20.a(2);
        case 4:
          z("Failed to serialize the state. Check the console for more details.", "error"), console.error(_t14);
        case 5:
          return _context20.a(2);
      }
    }, _callee20, null, [[1, 3]]);
  }));
  return _qf.apply(this, arguments);
}
function Zf(_x14) {
  return _Zf.apply(this, arguments);
}
function _Zf() {
  _Zf = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(e) {
    var _t15, _t16, _t17, _t18;
    return _regenerator().w(function (_context21) {
      while (1) switch (_context21.p = _context21.n) {
        case 0:
          if (Ca()) {
            _context21.n = 5;
            break;
          }
          _context21.p = 1;
          _t15 = ba;
          _t16 = e;
          _t17 = JSON;
          _context21.n = 2;
          return navigator.clipboard.readText();
        case 2:
          _t15(_t16, _t17.parse.call(_t17, _context21.v));
          z("Global state pasted from clipboard.");
          _context21.n = 5;
          break;
        case 3:
          _context21.p = 3;
          _t18 = _context21.v;
          if (!Oa(_t18)) {
            _context21.n = 4;
            break;
          }
          return _context21.a(2);
        case 4:
          z("Failed to deserialize the state from clipboard. Check the console for more details.", "error"), console.error(_t18);
        case 5:
          return _context21.a(2);
      }
    }, _callee21, null, [[1, 3]]);
  }));
  return _Zf.apply(this, arguments);
}
function Xf(_x15) {
  return _Xf.apply(this, arguments);
}
function _Xf() {
  _Xf = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(e) {
    return _regenerator().w(function (_context22) {
      while (1) switch (_context22.n) {
        case 0:
          try {
            ya(new Blob([JSON.stringify(e.state.value)], {
              type: "text/plain;charset=utf-8"
            }), "pinia-state.json");
          } catch (t) {
            z("Failed to export the state as JSON. Check the console for more details.", "error"), console.error(t);
          }
        case 1:
          return _context22.a(2);
      }
    }, _callee22);
  }));
  return _Xf.apply(this, arguments);
}
var De;
function Jf() {
  De || (De = document.createElement("input"), De.type = "file", De.accept = ".json");
  function e() {
    return new Promise(function (t, n) {
      De.onchange = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
        var o, s, _t9, _t0, _t1, _t10;
        return _regenerator().w(function (_context13) {
          while (1) switch (_context13.n) {
            case 0:
              o = De.files;
              if (o) {
                _context13.n = 1;
                break;
              }
              return _context13.a(2, t(null));
            case 1:
              s = o.item(0);
              _t9 = t;
              if (!s) {
                _context13.n = 3;
                break;
              }
              _context13.n = 2;
              return s.text();
            case 2:
              _t1 = _context13.v;
              _t10 = s;
              _t0 = {
                text: _t1,
                file: _t10
              };
              _context13.n = 4;
              break;
            case 3:
              _t0 = null;
            case 4:
              return _context13.a(2, _t9(_t0));
          }
        }, _callee13);
      })), De.oncancel = function () {
        return t(null);
      }, De.onerror = n, De.click();
    });
  }
  return e;
}
function Qf(_x16) {
  return _Qf.apply(this, arguments);
}
function _Qf() {
  _Qf = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(e) {
    var n, o, s, _t19;
    return _regenerator().w(function (_context23) {
      while (1) switch (_context23.p = _context23.n) {
        case 0:
          _context23.p = 0;
          _context23.n = 1;
          return Jf()();
        case 1:
          n = _context23.v;
          if (n) {
            _context23.n = 2;
            break;
          }
          return _context23.a(2);
        case 2:
          o = n.text, s = n.file;
          ba(e, JSON.parse(o)), z("Global state imported from \"".concat(s.name, "\"."));
          _context23.n = 4;
          break;
        case 3:
          _context23.p = 3;
          _t19 = _context23.v;
          z("Failed to import the state from JSON. Check the console for more details.", "error"), console.error(_t19);
        case 4:
          return _context23.a(2);
      }
    }, _callee23, null, [[0, 3]]);
  }));
  return _Qf.apply(this, arguments);
}
function ba(e, t) {
  for (var n in t) {
    var o = e.state.value[n];
    o ? Object.assign(o, t[n]) : e.state.value[n] = t[n];
  }
}
function fe(e) {
  return {
    _custom: {
      display: e
    }
  };
}
var Sa = "🍍 Pinia (root)",
  yn = "_root";
function ed(e) {
  return ss(e) ? {
    id: yn,
    label: Sa
  } : {
    id: e.$id,
    label: e.$id
  };
}
function td(e) {
  if (ss(e)) {
    var n = Array.from(e._s.keys()),
      o = e._s;
    return {
      state: n.map(function (r) {
        return {
          editable: !0,
          key: r,
          value: e.state.value[r]
        };
      }),
      getters: n.filter(function (r) {
        return o.get(r)._getters;
      }).map(function (r) {
        var i = o.get(r);
        return {
          editable: !1,
          key: r,
          value: i._getters.reduce(function (a, u) {
            return a[u] = i[u], a;
          }, {})
        };
      })
    };
  }
  var t = {
    state: Object.keys(e.$state).map(function (n) {
      return {
        editable: !0,
        key: n,
        value: e.$state[n]
      };
    })
  };
  return e._getters && e._getters.length && (t.getters = e._getters.map(function (n) {
    return {
      editable: !1,
      key: n,
      value: e[n]
    };
  })), e._customProperties.size && (t.customProperties = Array.from(e._customProperties).map(function (n) {
    return {
      editable: !0,
      key: n,
      value: e[n]
    };
  })), t;
}
function nd(e) {
  return e ? Array.isArray(e) ? e.reduce(function (t, n) {
    return t.keys.push(n.key), t.operations.push(n.type), t.oldValue[n.key] = n.oldValue, t.newValue[n.key] = n.newValue, t;
  }, {
    oldValue: {},
    keys: [],
    operations: [],
    newValue: {}
  }) : {
    operation: fe(e.type),
    key: fe(e.key),
    oldValue: e.oldValue,
    newValue: e.newValue
  } : {};
}
function od(e) {
  switch (e) {
    case Te.direct:
      return "mutation";
    case Te.patchFunction:
      return "$patch";
    case Te.patchObject:
      return "$patch";
    default:
      return "unknown";
  }
}
var gt = !0;
var Cn = [],
  Je = "pinia:mutations",
  Y = "pinia",
  sd = Object.assign,
  xn = function xn(e) {
    return "🍍 " + e;
  };
function rd(e, t) {
  na({
    id: "dev.esm.pinia",
    label: "Pinia 🍍",
    logo: "https://pinia.vuejs.org/logo.svg",
    packageName: "pinia",
    homepage: "https://pinia.vuejs.org",
    componentStateTypes: Cn,
    app: e
  }, function (n) {
    typeof n.now != "function" && z("You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html."), n.addTimelineLayer({
      id: Je,
      label: "Pinia 🍍",
      color: 15064968
    }), n.addInspector({
      id: Y,
      label: "Pinia 🍍",
      icon: "storage",
      treeFilterPlaceholder: "Search stores",
      actions: [{
        icon: "content_copy",
        action: function action() {
          qf(t);
        },
        tooltip: "Serialize and copy the state"
      }, {
        icon: "content_paste",
        action: function () {
          var _action = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
            return _regenerator().w(function (_context14) {
              while (1) switch (_context14.n) {
                case 0:
                  _context14.n = 1;
                  return Zf(t);
                case 1:
                  n.sendInspectorTree(Y);
                  n.sendInspectorState(Y);
                case 2:
                  return _context14.a(2);
              }
            }, _callee14);
          }));
          function action() {
            return _action.apply(this, arguments);
          }
          return action;
        }(),
        tooltip: "Replace the state with the content of your clipboard"
      }, {
        icon: "save",
        action: function action() {
          Xf(t);
        },
        tooltip: "Save the state as a JSON file"
      }, {
        icon: "folder_open",
        action: function () {
          var _action2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
            return _regenerator().w(function (_context15) {
              while (1) switch (_context15.n) {
                case 0:
                  _context15.n = 1;
                  return Qf(t);
                case 1:
                  n.sendInspectorTree(Y);
                  n.sendInspectorState(Y);
                case 2:
                  return _context15.a(2);
              }
            }, _callee15);
          }));
          function action() {
            return _action2.apply(this, arguments);
          }
          return action;
        }(),
        tooltip: "Import the state from a JSON file"
      }],
      nodeActions: [{
        icon: "restore",
        tooltip: 'Reset the state (with "$reset")',
        action: function action(o) {
          var s = t._s.get(o);
          s ? typeof s.$reset != "function" ? z("Cannot reset \"".concat(o, "\" store because it doesn't have a \"$reset\" method implemented."), "warn") : (s.$reset(), z("Store \"".concat(o, "\" reset."))) : z("Cannot reset \"".concat(o, "\" store because it wasn't found."), "warn");
        }
      }]
    }), n.on.inspectComponent(function (o) {
      var s = o.componentInstance && o.componentInstance.proxy;
      if (s && s._pStores) {
        var r = o.componentInstance.proxy._pStores;
        Object.values(r).forEach(function (i) {
          o.instanceData.state.push({
            type: xn(i.$id),
            key: "state",
            editable: !0,
            value: i._isOptionsAPI ? {
              _custom: {
                value: /* @__PURE__ */w(i.$state),
                actions: [{
                  icon: "restore",
                  tooltip: "Reset the state of this store",
                  action: function action() {
                    return i.$reset();
                  }
                }]
              }
            } :
            // NOTE: workaround to unwrap transferred refs
            Object.keys(i.$state).reduce(function (a, u) {
              return a[u] = i.$state[u], a;
            }, {})
          }), i._getters && i._getters.length && o.instanceData.state.push({
            type: xn(i.$id),
            key: "getters",
            editable: !1,
            value: i._getters.reduce(function (a, u) {
              try {
                a[u] = i[u];
              } catch (c) {
                a[u] = c;
              }
              return a;
            }, {})
          });
        });
      }
    }), n.on.getInspectorTree(function (o) {
      if (o.app === e && o.inspectorId === Y) {
        var s = [t];
        s = s.concat(Array.from(t._s.values())), o.rootNodes = (o.filter ? s.filter(function (r) {
          return "$id" in r ? r.$id.toLowerCase().includes(o.filter.toLowerCase()) : Sa.toLowerCase().includes(o.filter.toLowerCase());
        }) : s).map(ed);
      }
    }), globalThis.$pinia = t, n.on.getInspectorState(function (o) {
      if (o.app === e && o.inspectorId === Y) {
        var s = o.nodeId === yn ? t : t._s.get(o.nodeId);
        if (!s) return;
        s && (o.nodeId !== yn && (globalThis.$store = /* @__PURE__ */w(s)), o.state = td(s));
      }
    }), n.on.editInspectorState(function (o) {
      if (o.app === e && o.inspectorId === Y) {
        var s = o.nodeId === yn ? t : t._s.get(o.nodeId);
        if (!s) return z("store \"".concat(o.nodeId, "\" not found"), "error");
        var r = o.path;
        ss(s) ? r.unshift("state") : (r.length !== 1 || !s._customProperties.has(r[0]) || r[0] in s.$state) && r.unshift("$state"), gt = !1, o.set(s, r, o.state.value), gt = !0;
      }
    }), n.on.editComponentState(function (o) {
      if (o.type.startsWith("🍍")) {
        var s = o.type.replace(/^🍍\s*/, ""),
          r = t._s.get(s);
        if (!r) return z("store \"".concat(s, "\" not found"), "error");
        var i = o.path;
        if (i[0] !== "state") return z("Invalid path for store \"".concat(s, "\":\n").concat(i, "\nOnly state can be modified."));
        i[0] = "$state", gt = !1, o.set(r, i, o.state.value), gt = !0;
      }
    });
  });
}
function id(e, t) {
  Cn.includes(xn(t.$id)) || Cn.push(xn(t.$id)), na({
    id: "dev.esm.pinia",
    label: "Pinia 🍍",
    logo: "https://pinia.vuejs.org/logo.svg",
    packageName: "pinia",
    homepage: "https://pinia.vuejs.org",
    componentStateTypes: Cn,
    app: e,
    settings: {
      logStoreChanges: {
        label: "Notify about new/deleted stores",
        type: "boolean",
        defaultValue: !0
      }
      // useEmojis: {
      //   label: 'Use emojis in messages ⚡️',
      //   type: 'boolean',
      //   defaultValue: true,
      // },
    }
  }, function (n) {
    var o = typeof n.now == "function" ? n.now.bind(n) : Date.now;
    t.$onAction(function (_ref3) {
      var i = _ref3.after,
        a = _ref3.onError,
        u = _ref3.name,
        c = _ref3.args;
      var f = Ta++;
      n.addTimelineEvent({
        layerId: Je,
        event: {
          time: o(),
          title: "🛫 " + u,
          subtitle: "start",
          data: {
            store: fe(t.$id),
            action: fe(u),
            args: c
          },
          groupId: f
        }
      }), i(function (l) {
        We = void 0, n.addTimelineEvent({
          layerId: Je,
          event: {
            time: o(),
            title: "🛬 " + u,
            subtitle: "end",
            data: {
              store: fe(t.$id),
              action: fe(u),
              args: c,
              result: l
            },
            groupId: f
          }
        });
      }), a(function (l) {
        We = void 0, n.addTimelineEvent({
          layerId: Je,
          event: {
            time: o(),
            logType: "error",
            title: "💥 " + u,
            subtitle: "end",
            data: {
              store: fe(t.$id),
              action: fe(u),
              args: c,
              error: l
            },
            groupId: f
          }
        });
      });
    }, !0), t._customProperties.forEach(function (i) {
      hi(function () {
        return Mo(t[i]);
      }, function (a, u) {
        n.notifyComponentUpdate(), n.sendInspectorState(Y), gt && n.addTimelineEvent({
          layerId: Je,
          event: {
            time: o(),
            title: "Change",
            subtitle: i,
            data: {
              newValue: a,
              oldValue: u
            },
            groupId: We
          }
        });
      }, {
        deep: !0
      });
    }), t.$subscribe(function (_ref4, u) {
      var i = _ref4.events,
        a = _ref4.type;
      if (n.notifyComponentUpdate(), n.sendInspectorState(Y), !gt) return;
      var c = {
        time: o(),
        title: od(a),
        data: sd({
          store: fe(t.$id)
        }, nd(i)),
        groupId: We
      };
      a === Te.patchFunction ? c.subtitle = "⤵️" : a === Te.patchObject ? c.subtitle = "🧩" : i && !Array.isArray(i) && (c.subtitle = i.type), i && (c.data["rawEvent(s)"] = {
        _custom: {
          display: "DebuggerEvent",
          type: "object",
          tooltip: "raw DebuggerEvent[]",
          value: i
        }
      }), n.addTimelineEvent({
        layerId: Je,
        event: c
      });
    }, {
      detached: !0,
      flush: "sync"
    });
    var s = t._hotUpdate;
    t._hotUpdate = et(function (i) {
      s(i), n.addTimelineEvent({
        layerId: Je,
        event: {
          time: o(),
          title: "🔥 " + t.$id,
          subtitle: "HMR update",
          data: {
            store: fe(t.$id),
            info: fe("HMR update")
          }
        }
      }), n.notifyComponentUpdate(), n.sendInspectorTree(Y), n.sendInspectorState(Y);
    });
    var r = t.$dispose;
    t.$dispose = function () {
      r(), n.notifyComponentUpdate(), n.sendInspectorTree(Y), n.sendInspectorState(Y), n.getSettings().logStoreChanges && z("Disposed \"".concat(t.$id, "\" store \uD83D\uDDD1"));
    }, n.notifyComponentUpdate(), n.sendInspectorTree(Y), n.sendInspectorState(Y), n.getSettings().logStoreChanges && z("\"".concat(t.$id, "\" store installed \uD83C\uDD95"));
  });
}
var Ta = 0,
  We;
function Dr(e, t, n) {
  var o = t.reduce(function (s, r) {
    return s[r] = (/* @__PURE__ */w(e))[r], s;
  }, {});
  var _loop4 = function _loop4(s) {
    e[s] = function () {
      var r = Ta,
        i = n ? new Proxy(e, {
          get: function get() {
            return We = r, Reflect.get.apply(Reflect, arguments);
          },
          set: function set() {
            return We = r, Reflect.set.apply(Reflect, arguments);
          }
        }) : e;
      We = r;
      var a = o[s].apply(i, arguments);
      return We = void 0, a;
    };
  };
  for (var s in o) {
    _loop4(s);
  }
}
function ad(_ref10) {
  var e = _ref10.app,
    t = _ref10.store,
    n = _ref10.options;
  if (!t.$id.startsWith("__hot:")) {
    if (t._isOptionsAPI = !!n.state, !t._p._testing) {
      Dr(t, Object.keys(n.actions), t._isOptionsAPI);
      var o = t._hotUpdate;
      (/* @__PURE__ */w(t))._hotUpdate = function (s) {
        o.apply(this, arguments), Dr(t, Object.keys(s._hmrPayload.actions), !!t._isOptionsAPI);
      };
    }
    id(e,
    // FIXME: is there a way to allow the assignment from Store<Id, S, G, A> to StoreGeneric?
    t);
  }
}
function ud() {
  var e = jr(!0),
    t = e.run(function () {
      return /* @__PURE__ */$n({});
    });
  var n = [],
    o = [];
  var s = et({
    install: function install(r) {
      At(s), s._a = r, r.provide(Pn, s), r.config.globalProperties.$pinia = s, process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test" && Ie && rd(r, s), o.forEach(function (i) {
        return n.push(i);
      }), o = [];
    },
    use: function use(r) {
      return this._a ? n.push(r) : o.push(r), this;
    },
    _p: n,
    // it's actually undefined here
    // @ts-expect-error
    _a: null,
    _e: e,
    _s: /* @__PURE__ */new Map(),
    state: t
  });
  return process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test" && Ie && typeof Proxy < "u" && s.use(ad), s;
}
function Aa(e, t) {
  for (var n in t) {
    var o = t[n];
    if (!(n in e)) continue;
    var s = e[n];
    at(s) && at(o) && ! /* @__PURE__ */U(o) && ! /* @__PURE__ */be(o) ? e[n] = Aa(s, o) : e[n] = o;
  }
  return e;
}
var wa = function wa() {};
function Nr(e, t, n) {
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : wa;
  e.add(t);
  var s = function s() {
    e.delete(t) && o();
  };
  return !n && Kr() && iu(s), s;
}
function ft(e) {
  for (var _len17 = arguments.length, t = new Array(_len17 > 1 ? _len17 - 1 : 0), _key17 = 1; _key17 < _len17; _key17++) {
    t[_key17 - 1] = arguments[_key17];
  }
  e.forEach(function (n) {
    n.apply(void 0, t);
  });
}
var ld = function ld(e) {
    return e();
  },
  Ir = Symbol(),
  uo = Symbol();
function Io(e, t) {
  e instanceof Map && t instanceof Map ? t.forEach(function (n, o) {
    return e.set(o, n);
  }) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
  for (var n in t) {
    if (!t.hasOwnProperty(n)) continue;
    var o = t[n],
      s = e[n];
    at(s) && at(o) && e.hasOwnProperty(n) && ! /* @__PURE__ */U(o) && ! /* @__PURE__ */be(o) ? e[n] = Io(s, o) : e[n] = o;
  }
  return e;
}
var cd = process.env.NODE_ENV !== "production" ? Symbol("pinia:skipHydration") : (/* istanbul ignore next */
Symbol());
function fd(e) {
  return !at(e) || !Object.prototype.hasOwnProperty.call(e, cd);
}
var ae = Object.assign;
function kr(e) {
  return !!(/* @__PURE__ */U(e) && e.effect);
}
function Rr(e, t, n, o) {
  var s = t.state,
    r = t.actions,
    i = t.getters,
    a = n.state.value[e];
  var u;
  function c() {
    !a && (process.env.NODE_ENV === "production" || !o) && (n.state.value[e] = s ? s() : {});
    var f = process.env.NODE_ENV !== "production" && o ?
    // use ref() to unwrap refs inside state TODO: check if this is still necessary
    /* @__PURE__ */
    fs((/* @__PURE__ */$n(s ? s() : {})).value) : /* @__PURE__ */fs(n.state.value[e]);
    return ae(f, r, Object.keys(i || {}).reduce(function (l, p) {
      return process.env.NODE_ENV !== "production" && p in f && console.warn("[\uD83C\uDF4D]: A getter cannot have the same name as another state property. Rename one of them. Found with \"".concat(p, "\" in store \"").concat(e, "\".")), l[p] = et(Ot(function () {
        At(n);
        var d = n._s.get(e);
        return i[p].call(d, d);
      })), l;
    }, {}));
  }
  return u = ko(e, c, t, n, o, !0), u;
}
function ko(e, t) {
  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var o = arguments.length > 3 ? arguments[3] : undefined;
  var s = arguments.length > 4 ? arguments[4] : undefined;
  var r = arguments.length > 5 ? arguments[5] : undefined;
  var i;
  var a = ae({
    actions: {}
  }, n);
  if (process.env.NODE_ENV !== "production" && !o._e.active) throw new Error("Pinia destroyed");
  var u = {
    deep: !0
  };
  process.env.NODE_ENV !== "production" && (u.onTrigger = function (E) {
    c ? d = E : c == !1 && !b._hotUpdating && (Array.isArray(d) ? d.push(E) : console.error("🍍 debuggerEvents should be an array. This is most likely an internal Pinia bug."));
  });
  var c,
    f,
    l = /* @__PURE__ */new Set(),
    p = /* @__PURE__ */new Set(),
    d;
  var _ = o.state.value[e];
  !r && !_ && (process.env.NODE_ENV === "production" || !s) && (o.state.value[e] = {});
  var O = /* @__PURE__ */$n({});
  var v;
  function y(E) {
    var m;
    c = f = !1, process.env.NODE_ENV !== "production" && (d = []), typeof E == "function" ? (E(o.state.value[e]), m = {
      type: Te.patchFunction,
      storeId: e,
      events: d
    }) : (Io(o.state.value[e], E), m = {
      type: Te.patchObject,
      payload: E,
      storeId: e,
      events: d
    });
    var g = v = Symbol();
    ds().then(function () {
      v === g && (c = !0);
    }), f = !0, ft(l, m, o.state.value[e]);
  }
  var D = r ? function () {
    var m = n.state,
      g = m ? m() : {};
    this.$patch(function (N) {
      ae(N, g);
    });
  } : (/* istanbul ignore next */
  process.env.NODE_ENV !== "production" ? function () {
    throw new Error("\uD83C\uDF4D: Store \"".concat(e, "\" is built using the setup syntax and does not implement $reset()."));
  } : wa);
  function A() {
    i.stop(), l.clear(), p.clear(), o._s.delete(e);
  }
  var x = function x(E) {
      var m = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
      if (Ir in E) return E[uo] = m, E;
      var _g = function g() {
        At(o);
        var N = Array.from(arguments),
          B = /* @__PURE__ */new Set(),
          ee = /* @__PURE__ */new Set();
        function J(F) {
          B.add(F);
        }
        function I(F) {
          ee.add(F);
        }
        ft(p, {
          args: N,
          name: _g[uo],
          store: b,
          after: J,
          onError: I
        });
        var me;
        try {
          me = E.apply(this && this.$id === e ? this : b, N);
        } catch (F) {
          throw ft(ee, F), F;
        }
        return me instanceof Promise ? me.then(function (F) {
          return ft(B, F), F;
        }).catch(function (F) {
          return ft(ee, F), Promise.reject(F);
        }) : (ft(B, me), me);
      };
      return _g[Ir] = !0, _g[uo] = m, _g;
    },
    S = /* @__PURE__ */et({
      actions: {},
      getters: {},
      state: [],
      hotState: O
    }),
    R = {
      _p: o,
      // _s: scope,
      $id: e,
      $onAction: Nr.bind(null, p),
      $patch: y,
      $reset: D,
      $subscribe: function $subscribe(E) {
        var m = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
        var g = Nr(l, E, m.detached, function () {
            return N();
          }),
          N = i.run(function () {
            return hi(function () {
              return o.state.value[e];
            }, function (B) {
              (m.flush === "sync" ? f : c) && E({
                storeId: e,
                type: Te.direct,
                events: d
              }, B);
            }, ae({}, u, m));
          });
        return g;
      },
      $dispose: A
    },
    b = /* @__PURE__ */Fo(process.env.NODE_ENV !== "production" || process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test" && Ie ? ae({
      _hmrPayload: S,
      _customProperties: et(/* @__PURE__ */new Set())
      // devtools custom properties
    }, R
    // must be added later
    // setupStore
    ) : R);
  o._s.set(e, b);
  var T = (o._a && o._a.runWithContext || ld)(function () {
    return o._e.run(function () {
      return (i = jr()).run(function () {
        return t({
          action: x
        });
      });
    });
  });
  for (var E in T) {
    var m = T[E];
    if (/* @__PURE__ */U(m) && !kr(m) || /* @__PURE__ */be(m)) process.env.NODE_ENV !== "production" && s ? O.value[E] = /* @__PURE__ */to(T, E) : r || (_ && fd(m) && (/* @__PURE__ */U(m) ? m.value = _[E] : Io(m, _[E])), o.state.value[e][E] = m), process.env.NODE_ENV !== "production" && S.state.push(E);else if (typeof m == "function") {
      var g = process.env.NODE_ENV !== "production" && s ? m : x(m, E);
      T[E] = g, process.env.NODE_ENV !== "production" && (S.actions[E] = m), a.actions[E] = m;
    } else process.env.NODE_ENV !== "production" && kr(m) && (S.getters[E] = r ?
    // @ts-expect-error
    n.getters[E] : m, Ie && (T._getters || (
    // @ts-expect-error: same
    T._getters = et([]))).push(E));
  }
  if (ae(b, T), ae(/* @__PURE__ */w(b), T), Object.defineProperty(b, "$state", {
    get: function get() {
      return process.env.NODE_ENV !== "production" && s ? O.value : o.state.value[e];
    },
    set: function set(E) {
      if (process.env.NODE_ENV !== "production" && s) throw new Error("cannot set hotState");
      y(function (m) {
        ae(m, E);
      });
    }
  }), process.env.NODE_ENV !== "production" && (b._hotUpdate = et(function (E) {
    b._hotUpdating = !0, E._hmrPayload.state.forEach(function (m) {
      if (m in b.$state) {
        var _g2 = E.$state[m],
          N = b.$state[m];
        typeof _g2 == "object" && at(_g2) && at(N) ? Aa(_g2, N) : E.$state[m] = N;
      }
      b[m] = /* @__PURE__ */to(E.$state, m);
    }), Object.keys(b.$state).forEach(function (m) {
      m in E.$state || delete b[m];
    }), c = !1, f = !1, o.state.value[e] = /* @__PURE__ */to(E._hmrPayload, "hotState"), f = !0, ds().then(function () {
      c = !0;
    });
    for (var _m in E._hmrPayload.actions) {
      var _g3 = E[_m];
      b[_m] =
      //
      x(_g3, _m);
    }
    var _loop5 = function _loop5() {
      var g = E._hmrPayload.getters[_m2],
        N = r ?
        // special handling of options api
        Ot(function () {
          return At(o), g.call(b, b);
        }) : g;
      b[_m2] =
      //
      N;
    };
    for (var _m2 in E._hmrPayload.getters) {
      _loop5();
    }
    Object.keys(b._hmrPayload.getters).forEach(function (m) {
      m in E._hmrPayload.getters || delete b[m];
    }), Object.keys(b._hmrPayload.actions).forEach(function (m) {
      m in E._hmrPayload.actions || delete b[m];
    }), b._hmrPayload = E._hmrPayload, b._getters = E._getters, b._hotUpdating = !1;
  })), process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test" && Ie) {
    var _E = {
      writable: !0,
      configurable: !0,
      // avoid warning on devtools trying to display this property
      enumerable: !1
    };
    ["_p", "_hmrPayload", "_getters", "_customProperties"].forEach(function (m) {
      Object.defineProperty(b, m, ae({
        value: b[m]
      }, _E));
    });
  }
  return o._p.forEach(function (E) {
    if (process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test" && Ie) {
      var _m3 = i.run(function () {
        return E({
          store: b,
          app: o._a,
          pinia: o,
          options: a
        });
      });
      Object.keys(_m3 || {}).forEach(function (g) {
        return b._customProperties.add(g);
      }), ae(b, _m3);
    } else ae(b, i.run(function () {
      return E({
        store: b,
        app: o._a,
        pinia: o,
        options: a
      });
    }));
  }), process.env.NODE_ENV !== "production" && b.$state && typeof b.$state == "object" && typeof b.$state.constructor == "function" && !b.$state.constructor.toString().includes("[native code]") && console.warn("[\uD83C\uDF4D]: The \"state\" must be a plain object. It cannot be\n\tstate: () => new MyClass()\nFound in store \"".concat(b.$id, "\".")), _ && r && n.hydrate && n.hydrate(b.$state, _), c = !0, f = !0, b;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function dd(e, t, n) {
  var o;
  var s = typeof t == "function";
  o = s ? n : t;
  function r(i, a) {
    var u = go();
    if (i =
    // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    (process.env.NODE_ENV === "test" && nt && nt._testing ? null : i) || (u ? In(Pn, null) : null), i && At(i), process.env.NODE_ENV !== "production" && !nt) throw new Error("[\uD83C\uDF4D]: \"getActivePinia()\" was called but there was no active Pinia. Are you trying to use a store before calling \"app.use(pinia)\"?\nSee https://pinia.vuejs.org/core-concepts/outside-component-usage.html for help.\nThis will fail in production.");
    i = nt, i._s.has(e) || (s ? ko(e, t, o, i) : Rr(e, o, i), process.env.NODE_ENV !== "production" && (r._pinia = i));
    var c = i._s.get(e);
    if (process.env.NODE_ENV !== "production" && a) {
      var f = "__hot:" + e,
        l = s ? ko(f, t, o, i, !0) : Rr(f, ae({}, o), i, !0);
      a._hotUpdate(l), delete i.state.value[f], i._s.delete(f);
    }
    if (process.env.NODE_ENV !== "production" && Ie) {
      var _f4 = sn();
      if (_f4 && _f4.proxy &&
      // avoid adding stores that are just built for hot module replacement
      !a) {
        var _l2 = _f4.proxy,
          p = "_pStores" in _l2 ? _l2._pStores : _l2._pStores = {};
        p[e] = c;
      }
    }
    return c;
  }
  return r.$id = e, r;
}
var pd = function pd() {
    var e = window;
    return e.__sharedPinia__ || (e.__sharedPinia__ = ud()), At(e.__sharedPinia__), e.__sharedPinia__;
  },
  hd = /* @__PURE__ */dd("global", {
    state: function state() {
      return {
        activeToastInstance: /* @__PURE__ */new Map()
      };
    },
    actions: {
      registerToastInstance: function registerToastInstance(e, t) {
        e && this.activeToastInstance.set(e, t);
      },
      unregisterToastInstance: function unregisterToastInstance(e) {
        e && this.activeToastInstance.delete(e);
      }
    }
  }),
  _d = {
    // Іконка для повідомлення (інформація)
    info: {
      viewBox: "0 0 24 24",
      path: ["M2.75 12C2.75 17.0858 6.91421 21.25 12 21.25C17.0858 21.25 21.25 17.0858 21.25 12C21.25 6.91421 17.0858 2.75 12 2.75C6.91421 2.75 2.75 6.91421 2.75 12ZM1.25 12C1.25 6.08579 6.08579 1.25 12 1.25C17.9142 1.25 22.75 6.08579 22.75 12C22.75 17.9142 17.9142 22.75 12 22.75C6.08579 22.75 1.25 17.9142 1.25 12Z", "M12.75 11V16C12.75 16.4142 12.4142 16.75 12 16.75C11.5858 16.75 11.25 16.4142 11.25 16V11C11.25 10.5858 11.5858 10.25 12 10.25C12.4142 10.25 12.75 10.5858 12.75 11Z", "M12 9C11.4477 9 11 8.55228 11 8C11 7.44772 11.4477 7 12 7C12.5523 7 13 7.44772 13 8C13 8.55228 12.5523 9 12 9Z"]
    },
    // Іконка для повідомлення (успіх)
    success: {
      viewBox: "0 0 24 24",
      path: ["M22.5 12C22.5 6.20101 17.799 1.5 12 1.5C6.20101 1.5 1.5 6.20101 1.5 12C1.5 17.799 6.20101 22.5 12 22.5V24C5.37258 24 0 18.6274 0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24V22.5C17.799 22.5 22.5 17.799 22.5 12ZM15.4697 8.80273C15.7626 8.51006 16.2374 8.51006 16.5303 8.80273C16.8231 9.09557 16.823 9.57038 16.5303 9.86328L11.1973 15.1973C10.9045 15.4901 10.4296 15.4898 10.1367 15.1973L7.46973 12.5303C7.17683 12.2374 7.17683 11.7626 7.46973 11.4697C7.76262 11.1768 8.23738 11.1768 8.53027 11.4697L10.666 13.6055L15.4697 8.80273Z"]
    },
    // Іконка для повідомлення (помилки)
    error: {
      viewBox: "0 0 26 26",
      path: ["M24 12.75C24 6.5368 18.9632 1.5 12.75 1.5C6.5368 1.5 1.5 6.5368 1.5 12.75C1.5 18.9632 6.5368 24 12.75 24C18.9632 24 24 18.9632 24 12.75ZM12 14.083V7.41699C12 7.00278 12.3358 6.66699 12.75 6.66699C13.1642 6.66699 13.5 7.00278 13.5 7.41699V14.083C13.5 14.4972 13.1642 14.833 12.75 14.833C12.3358 14.833 12 14.4972 12 14.083ZM13.5664 18.083C13.5664 18.4972 13.2306 18.833 12.8164 18.833H12.6836C12.2694 18.833 11.9336 18.4972 11.9336 18.083V17.9502C11.9336 17.7512 12.0125 17.5596 12.1533 17.4189C12.2943 17.2782 12.4864 17.1998 12.6855 17.2002H12.8184C13.2318 17.2013 13.5664 17.5367 13.5664 17.9502V18.083ZM25.5 12.75C25.5 19.7916 19.7916 25.5 12.75 25.5C5.70837 25.5 0 19.7916 0 12.75C0 5.70837 5.70837 0 12.75 0C19.7916 0 25.5 5.70837 25.5 12.75Z"]
    },
    // Іконка для повідомлення (попередження)
    warning: {
      viewBox: "0 0 26 24",
      path: ["M11.3448 0.305045C12.2384 -0.101748 13.2608 -0.101615 14.1544 0.305045C14.7432 0.573111 15.1917 1.07452 15.6183 1.69176C16.0479 2.31335 16.5257 3.16161 17.13 4.2318L23.6515 15.7816C24.2558 16.8519 24.7345 17.699 25.046 18.39C25.3561 19.0779 25.5537 19.7195 25.4874 20.3646C25.3866 21.3458 24.8819 22.2421 24.0939 22.8275C23.5725 23.2147 22.9213 23.3616 22.1818 23.431C21.4391 23.5007 20.4804 23.5004 19.2736 23.5004H6.22668C5.01987 23.5004 4.06119 23.5007 3.31848 23.431C2.57894 23.3616 1.92771 23.2147 1.40637 22.8275C0.618234 22.242 0.11366 21.3457 0.0128112 20.3646C-0.0534888 19.7195 0.144085 19.0779 0.454217 18.39C0.765752 17.6991 1.24447 16.8518 1.84875 15.7816L8.37121 4.22985C8.97487 3.16074 9.45269 2.31306 9.88195 1.69176C10.3082 1.07482 10.7561 0.573072 11.3448 0.305045ZM13.5333 1.67028C13.0346 1.44328 12.4657 1.44339 11.9669 1.67028C11.7577 1.76553 11.5007 1.98804 11.1163 2.5443C10.735 3.0962 10.296 3.87234 9.67785 4.96715L3.15539 16.5189C2.53682 17.6144 2.09839 18.3919 1.8214 19.0062C1.54304 19.6236 1.47997 19.9678 1.505 20.2113C1.5635 20.7804 1.85576 21.2927 2.3009 21.6234C2.48624 21.761 2.7995 21.876 3.45812 21.9379C4.11418 21.9994 4.98947 22.0004 6.22668 22.0004H19.2736C20.5108 22.0004 21.3861 21.9994 22.0421 21.9379C22.7007 21.876 23.014 21.761 23.1993 21.6234C23.6446 21.2926 23.9367 20.7803 23.9952 20.2113C24.0203 19.9678 23.9571 19.6236 23.6788 19.0062C23.4019 18.392 22.9643 17.6143 22.3458 16.5189L15.8243 4.96911C15.2057 3.87343 14.7655 3.09642 14.3839 2.5443C13.9995 1.98813 13.7427 1.76562 13.5333 1.67028ZM12.0001 13.1254V7.62536C12.0001 7.21117 12.3359 6.87536 12.7501 6.87536C13.1643 6.87536 13.5001 7.21117 13.5001 7.62536V13.1254C13.5001 13.5396 13.1643 13.8754 12.7501 13.8754C12.3359 13.8754 12.0001 13.5396 12.0001 13.1254ZM13.5685 17.3881C13.5684 17.8016 13.233 18.1372 12.8195 18.1381H12.6847C12.4856 18.1385 12.2944 18.0599 12.1534 17.9193C12.0125 17.7786 11.9327 17.5872 11.9327 17.3881V17.2504C11.9327 16.8363 12.2687 16.5006 12.6827 16.5004H12.8185C13.2326 16.5004 13.5685 16.8362 13.5685 17.2504V17.3881Z"]
    },
    // Іконка для повідомлення (завантаження)
    loader: {
      viewBox: "0 0 23 23",
      path: ["M10 21.75V16.75C10 16.3358 10.3358 16 10.75 16C11.1642 16 11.5 16.3358 11.5 16.75V21.75C11.5 22.1642 11.1642 22.5 10.75 22.5C10.3358 22.5 10 22.1642 10 21.75ZM6.21973 15.2197C6.51262 14.9268 6.98738 14.9268 7.28027 15.2197C7.57317 15.5126 7.57317 15.9874 7.28027 16.2803L4.28027 19.2803C3.98738 19.5732 3.51262 19.5732 3.21973 19.2803C2.92683 18.9874 2.92683 18.5126 3.21973 18.2197L6.21973 15.2197ZM15.2197 15.2197C15.5126 14.9268 15.9874 14.9268 16.2803 15.2197L19.2803 18.2197C19.5732 18.5126 19.5732 18.9874 19.2803 19.2803C18.9874 19.5732 18.5126 19.5732 18.2197 19.2803L15.2197 16.2803C14.9268 15.9874 14.9268 15.5126 15.2197 15.2197ZM5.75 10C6.16421 10 6.5 10.3358 6.5 10.75C6.5 11.1642 6.16421 11.5 5.75 11.5H0.75C0.335786 11.5 0 11.1642 0 10.75C0 10.3358 0.335786 10 0.75 10H5.75ZM21.75 10C22.1642 10 22.5 10.3358 22.5 10.75C22.5 11.1642 22.1642 11.5 21.75 11.5H16.75C16.3358 11.5 16 11.1642 16 10.75C16 10.3358 16.3358 10 16.75 10H21.75ZM3.21973 3.21973C3.51262 2.92683 3.98738 2.92683 4.28027 3.21973L7.28027 6.21973C7.57317 6.51262 7.57317 6.98738 7.28027 7.28027C6.98738 7.57317 6.51262 7.57317 6.21973 7.28027L3.21973 4.28027C2.92683 3.98738 2.92683 3.51262 3.21973 3.21973ZM18.2197 3.21973C18.5126 2.92683 18.9874 2.92683 19.2803 3.21973C19.5732 3.51262 19.5732 3.98738 19.2803 4.28027L16.2803 7.28027C15.9874 7.57317 15.5126 7.57317 15.2197 7.28027C14.9268 6.98738 14.9268 6.51262 15.2197 6.21973L18.2197 3.21973ZM10 5.75V0.75C10 0.335786 10.3358 0 10.75 0C11.1642 0 11.5 0.335786 11.5 0.75V5.75C11.5 6.16421 11.1642 6.5 10.75 6.5C10.3358 6.5 10 6.16421 10 5.75Z"]
    },
    // SVG (5).svg — іконка закриття (хрестик)
    close: {
      viewBox: "0 0 10 10",
      path: ["M8.21967 0.21967C8.51256 -0.0732232 8.98732 -0.0732233 9.28022 0.21967C9.57311 0.512563 9.57311 0.987324 9.28022 1.28022L5.81049 4.74994L9.28022 8.21967C9.57311 8.51256 9.57311 8.98732 9.28022 9.28022C8.98732 9.57311 8.51256 9.57311 8.21967 9.28022L4.74994 5.81049L1.28022 9.28022C0.987324 9.57311 0.512563 9.57311 0.21967 9.28022C-0.0732233 8.98732 -0.0732232 8.51256 0.21967 8.21967L3.6894 4.74994L0.21967 1.28022C-0.0732233 0.987324 -0.0732233 0.512563 0.21967 0.21967C0.512563 -0.0732233 0.987324 -0.0732233 1.28022 0.21967L4.74994 3.6894L8.21967 0.21967Z"]
    }
  },
  gd = /* @__PURE__ */Le({
    props: {
      // Ширина іконки
      width: {
        type: String,
        default: "20px"
        // Значення за замовчуванням
      },
      // Висота іконки
      height: {
        type: String,
        default: "20px"
        // Значення за замовчуванням
      },
      // Колір іконки
      fill: {
        type: String,
        default: "none"
        // Значення за замовчуванням
      },
      // Назва іконки
      iconName: {
        type: String,
        required: !0
        // Робимо `iconName` обов'язковим
      },
      // Кастомний клас для іконки
      iconClass: {
        type: String,
        default: ""
        // Порожній клас за замовчуванням
      }
    },
    setup: function setup(e) {
      var t = _d,
        n = Ot(function () {
          var _t$e$iconName;
          return (_t$e$iconName = t[e.iconName]) === null || _t$e$iconName === void 0 ? void 0 : _t$e$iconName.viewBox;
        }),
        o = Ot(function () {
          var _t$e$iconName2;
          return (_t$e$iconName2 = t[e.iconName]) === null || _t$e$iconName2 === void 0 ? void 0 : _t$e$iconName2.path;
        });
      return {
        viewBox: n,
        paths: o
      };
    }
  }),
  md = function md(e, t) {
    var n = e.__vccOpts || e;
    var _iterator0 = _createForOfIteratorHelper(t),
      _step0;
    try {
      for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
        var _step0$value = _slicedToArray(_step0.value, 2),
          o = _step0$value[0],
          s = _step0$value[1];
        n[o] = s;
      }
    } catch (err) {
      _iterator0.e(err);
    } finally {
      _iterator0.f();
    }
    return n;
  },
  Ed = ["width", "height", "fill", "viewBox"],
  vd = ["d"];
function yd(e, t, n, o, s, r) {
  return k(), M("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: e.width,
    height: e.height,
    fill: e.fill,
    viewBox: e.viewBox
  }, [(k(!0), M(ge, null, Eo(e.paths, function (i, a) {
    return k(), M("path", {
      key: a,
      d: i,
      class: xe(e.iconClass)
    }, null, 10, vd);
  }), 128))], 8, Ed);
}
var dn = /* @__PURE__ */md(gd, [["render", yd]]),
  Cd = {
    class: "toast-notificate__wrap"
  },
  Od = {
    class: "toast-notificate__top"
  },
  bd = {
    class: "toast-notificate__content"
  },
  Sd = {
    key: 0,
    class: "toast-notificate__loader"
  },
  Td = {
    class: "toast-notificate__text"
  },
  Ad = {
    key: 0,
    class: "toast-notificate__title"
  },
  wd = {
    key: 1,
    class: "toast-notificate__description"
  },
  Dd = /* @__PURE__ */Le({
    __name: "CustomNotification",
    props: {
      type: {
        default: ""
      },
      title: {
        default: ""
      },
      description: {
        default: ""
      },
      useCloseButton: {
        type: Boolean,
        default: !0
      },
      onClose: {
        type: Function,
        default: function _default() {}
      },
      additionalInfo: {
        default: null
      }
    },
    emits: ["close-toast"],
    setup: function setup(e, _ref43) {
      var t = _ref43.emit;
      var n = {
          info: {
            iconName: "info",
            containerColor: "#00A5FF"
          },
          success: {
            iconName: "success",
            containerColor: "#39B362"
          },
          error: {
            iconName: "error",
            containerColor: "#FE7066"
          },
          warning: {
            iconName: "warning",
            containerColor: "#FFA26B"
          },
          loading: {
            iconName: "loader",
            containerColor: "#5A5A5A",
            animated: !0
          }
        },
        o = e,
        s = t,
        r = {
          info: "#00A5FF",
          success: "#39B362",
          error: "#FE7066",
          warning: "#FFA26B",
          loading: "#5A5A5A"
        },
        i = Ot(function () {
          return n[o.type];
        }),
        a = Ot(function () {
          var _r$o$type;
          return (_r$o$type = r[o.type]) !== null && _r$o$type !== void 0 ? _r$o$type : "#5A5A5A";
        }),
        u = function u() {
          s("close-toast");
        },
        c = function c() {
          var _o$onClose;
          (_o$onClose = o.onClose) !== null && _o$onClose !== void 0 && _o$onClose.call(o), u();
        };
      return function (f, l) {
        var _i$value, _e$additionalInfo, _e$additionalInfo2, _e$additionalInfo3, _e$additionalInfo4;
        return k(), M("div", Cd, [Se("div", Od, [Se("div", bd, [i.value ? (k(), M("div", {
          key: 0,
          class: "toast-notificate__icon-wrap",
          style: Ge({
            backgroundColor: i.value.containerColor
          })
        }, [(_i$value = i.value) !== null && _i$value !== void 0 && _i$value.animated ? (k(), M("div", Sd, [Re(dn, {
          iconName: i.value.iconName,
          class: "toast-notificate__icon toast-notificate__icon--dim",
          width: "24",
          height: "24",
          fill: "rgba(255,255,255,0.3)"
        }, null, 8, ["iconName"]), Re(dn, {
          iconName: i.value.iconName,
          class: "toast-notificate__icon toast-notificate__icon--bright",
          width: "24",
          height: "24",
          fill: "#ffffff"
        }, null, 8, ["iconName"])])) : (k(), le(dn, {
          key: 1,
          iconName: i.value.iconName,
          class: "toast-notificate__icon",
          width: "24",
          height: "24",
          fill: "#fff"
        }, null, 8, ["iconName"]))], 4)) : ye("", !0), Se("div", Td, [e.title ? (k(), M("span", Ad, _Qe(e.title), 1)) : ye("", !0), e.description ? (k(), M("span", wd, _Qe(e.description), 1)) : ye("", !0)])]), e.useCloseButton ? (k(), M("div", {
          key: 0,
          class: "toast-notificate__close-btn",
          onClick: c
        }, [Re(dn, {
          iconName: "close",
          class: "toast-notificate__icon",
          width: "12",
          height: "12",
          fill: "#A0A0A0"
        })])) : ye("", !0)]), (_e$additionalInfo = e.additionalInfo) !== null && _e$additionalInfo !== void 0 && _e$additionalInfo.leftBtn || (_e$additionalInfo2 = e.additionalInfo) !== null && _e$additionalInfo2 !== void 0 && _e$additionalInfo2.rightBtn ? (k(), M("div", {
          key: 0,
          class: "toast-notificate__buttons",
          onClick: l[2] || (l[2] = Li(function () {}, ["stop"]))
        }, [(_e$additionalInfo3 = e.additionalInfo) !== null && _e$additionalInfo3 !== void 0 && _e$additionalInfo3.leftBtn ? (k(), M("button", {
          key: 0,
          class: "toast-notificate__btn",
          style: Ge({
            "--btn-color": a.value
          }),
          onClick: l[0] || (l[0] = function (p) {
            return e.additionalInfo.leftBtn.buttonAction({
              close: u
            });
          })
        }, _Qe(e.additionalInfo.leftBtn.buttonText), 5)) : ye("", !0), (_e$additionalInfo4 = e.additionalInfo) !== null && _e$additionalInfo4 !== void 0 && _e$additionalInfo4.rightBtn ? (k(), M("button", {
          key: 1,
          class: "toast-notificate__btn",
          style: Ge({
            "--btn-color": a.value
          }),
          onClick: l[1] || (l[1] = function (p) {
            return e.additionalInfo.rightBtn.buttonAction({
              close: u
            });
          })
        }, _Qe(e.additionalInfo.rightBtn.buttonText), 5)) : ye("", !0)])) : ye("", !0)]);
      };
    }
  });
var rs = function rs(e) {
    return typeof e == "function";
  },
  qn = function qn(e) {
    return typeof e == "string";
  },
  Da = function Da(e) {
    return qn(e) && e.trim().length > 0;
  },
  Nd = function Nd(e) {
    return typeof e == "number";
  },
  mt = function mt(e) {
    return typeof e > "u";
  },
  nn = function nn(e) {
    return typeof e == "object" && e !== null;
  },
  Id = function Id(e) {
    return Ve(e, "tag") && Da(e.tag);
  },
  Na = function Na(e) {
    return window.TouchEvent && e instanceof TouchEvent;
  },
  Ia = function Ia(e) {
    return Ve(e, "component") && ka(e.component);
  },
  kd = function kd(e) {
    return rs(e) || nn(e);
  },
  ka = function ka(e) {
    return !mt(e) && (qn(e) || kd(e) || Ia(e));
  },
  Vr = function Vr(e) {
    return nn(e) && ["height", "width", "right", "left", "top", "bottom"].every(function (t) {
      return Nd(e[t]);
    });
  },
  Ve = function Ve(e, t) {
    return (nn(e) || rs(e)) && t in e;
  };
function lo(e) {
  return Na(e) ? e.targetTouches[0].clientX : e.clientX;
}
function Pr(e) {
  return Na(e) ? e.targetTouches[0].clientY : e.clientY;
}
var Rd = function Rd(e) {
    mt(e.remove) ? e.parentNode && e.parentNode.removeChild(e) : e.remove();
  },
  _an = function an(e) {
    return Ia(e) ? _an(e.component) : Id(e) ? /* @__PURE__ */Le({
      render: function render() {
        return e;
      }
    }) : typeof e == "string" ? e : /* @__PURE__ */w(Mo(e));
  },
  Vd = function Vd(e) {
    if (typeof e == "string") return e;
    var t = Ve(e, "props") && nn(e.props) ? e.props : {},
      n = Ve(e, "listeners") && nn(e.listeners) ? e.listeners : {};
    return {
      component: _an(e),
      props: t,
      listeners: n
    };
  },
  Pd = /*#__PURE__*/function () {
    function Pd() {
      _classCallCheck(this, Pd);
      this.allHandlers = {};
    }
    return _createClass(Pd, [{
      key: "getHandlers",
      value: function getHandlers(e) {
        return this.allHandlers[e] || [];
      }
    }, {
      key: "on",
      value: function on(e, t) {
        var n = this.getHandlers(e);
        n.push(t), this.allHandlers[e] = n;
      }
    }, {
      key: "off",
      value: function off(e, t) {
        var n = this.getHandlers(e);
        n.splice(n.indexOf(t) >>> 0, 1);
      }
    }, {
      key: "emit",
      value: function emit(e, t) {
        this.getHandlers(e).forEach(function (o) {
          return o(t);
        });
      }
    }]);
  }(),
  Ke;
(function (e) {
  e.SUCCESS = "success", e.ERROR = "error", e.WARNING = "warning", e.INFO = "info", e.DEFAULT = "default";
})(Ke || (Ke = {}));
var on;
(function (e) {
  e.TOP_LEFT = "top-left", e.TOP_CENTER = "top-center", e.TOP_RIGHT = "top-right", e.BOTTOM_LEFT = "bottom-left", e.BOTTOM_CENTER = "bottom-center", e.BOTTOM_RIGHT = "bottom-right";
})(on || (on = {}));
var ze;
(function (e) {
  e.ADD = "add", e.DISMISS = "dismiss", e.UPDATE = "update", e.CLEAR = "clear", e.UPDATE_DEFAULTS = "update_defaults";
})(ze || (ze = {}));
var ke = "Vue-Toastification",
  de = {
    type: {
      type: String,
      default: Ke.DEFAULT
    },
    classNames: {
      type: [String, Array],
      default: function _default() {
        return [];
      }
    },
    trueBoolean: {
      type: Boolean,
      default: !0
    }
  },
  Ra = {
    type: de.type,
    customIcon: {
      type: [String, Boolean, Object, Function],
      default: !0
    }
  },
  On = {
    component: {
      type: [String, Object, Function, Boolean],
      default: "button"
    },
    classNames: de.classNames,
    showOnHover: {
      type: Boolean,
      default: !1
    },
    ariaLabel: {
      type: String,
      default: "close"
    }
  },
  Ro = {
    timeout: {
      type: [Number, Boolean],
      default: 5e3
    },
    hideProgressBar: {
      type: Boolean,
      default: !1
    },
    isRunning: {
      type: Boolean,
      default: !1
    }
  },
  Va = {
    transition: {
      type: [Object, String],
      default: "".concat(ke, "__bounce")
    }
  },
  xd = {
    position: {
      type: String,
      default: on.TOP_RIGHT
    },
    draggable: de.trueBoolean,
    draggablePercent: {
      type: Number,
      default: 0.6
    },
    pauseOnFocusLoss: de.trueBoolean,
    pauseOnHover: de.trueBoolean,
    closeOnClick: de.trueBoolean,
    timeout: Ro.timeout,
    hideProgressBar: Ro.hideProgressBar,
    toastClassName: de.classNames,
    bodyClassName: de.classNames,
    icon: Ra.customIcon,
    closeButton: On.component,
    closeButtonClassName: On.classNames,
    showCloseButtonOnHover: On.showOnHover,
    accessibility: {
      type: Object,
      default: function _default() {
        return {
          toastRole: "alert",
          closeButtonLabel: "close"
        };
      }
    },
    rtl: {
      type: Boolean,
      default: !1
    },
    eventBus: {
      type: Object,
      required: !1,
      default: function _default() {
        return new Pd();
      }
    }
  },
  Ld = {
    id: {
      type: [String, Number],
      required: !0,
      default: 0
    },
    type: de.type,
    content: {
      type: [String, Object, Function],
      required: !0,
      default: ""
    },
    onClick: {
      type: Function,
      default: void 0
    },
    onClose: {
      type: Function,
      default: void 0
    }
  },
  Bd = {
    container: {
      type: [Object, Function],
      default: function _default() {
        return document.body;
      }
    },
    newestOnTop: de.trueBoolean,
    maxToasts: {
      type: Number,
      default: 20
    },
    transition: Va.transition,
    toastDefaults: Object,
    filterBeforeCreate: {
      type: Function,
      default: function _default(e) {
        return e;
      }
    },
    filterToasts: {
      type: Function,
      default: function _default(e) {
        return e;
      }
    },
    containerClassName: de.classNames,
    onMounted: Function,
    shareAppContext: [Boolean, Object]
  },
  Pe = {
    CORE_TOAST: xd,
    TOAST: Ld,
    CONTAINER: Bd,
    PROGRESS_BAR: Ro,
    ICON: Ra,
    TRANSITION: Va,
    CLOSE_BUTTON: On
  },
  Pa = /* @__PURE__ */Le({
    name: "VtProgressBar",
    props: Pe.PROGRESS_BAR,
    data: function data() {
      return {
        hasClass: !0
      };
    },
    computed: {
      style: function style() {
        return {
          animationDuration: "".concat(this.timeout, "ms"),
          animationPlayState: this.isRunning ? "running" : "paused",
          opacity: this.hideProgressBar ? 0 : 1
        };
      },
      cpClass: function cpClass() {
        return this.hasClass ? "".concat(ke, "__progress-bar") : "";
      }
    },
    watch: {
      timeout: function timeout() {
        var _this15 = this;
        this.hasClass = !1, this.$nextTick(function () {
          return _this15.hasClass = !0;
        });
      }
    },
    mounted: function mounted() {
      this.$el.addEventListener("animationend", this.animationEnded);
    },
    beforeUnmount: function beforeUnmount() {
      this.$el.removeEventListener("animationend", this.animationEnded);
    },
    methods: {
      animationEnded: function animationEnded() {
        this.$emit("close-toast");
      }
    }
  });
function Fd(e, t) {
  return k(), M("div", {
    style: Ge(e.style),
    class: xe(e.cpClass)
  }, null, 6);
}
Pa.render = Fd;
var Md = Pa,
  xa = /* @__PURE__ */Le({
    name: "VtCloseButton",
    props: Pe.CLOSE_BUTTON,
    computed: {
      buttonComponent: function buttonComponent() {
        return this.component !== !1 ? _an(this.component) : "button";
      },
      classes: function classes() {
        var e = ["".concat(ke, "__close-button")];
        return this.showOnHover && e.push("show-on-hover"), e.concat(this.classNames);
      }
    }
  }),
  $d = /* @__PURE__ */Kn(" × ");
function Ud(e, t) {
  return k(), le(jo(e.buttonComponent), zn({
    "aria-label": e.ariaLabel,
    class: e.classes
  }, e.$attrs), {
    default: jn(function () {
      return [$d];
    }),
    _: 1
  }, 16, ["aria-label", "class"]);
}
xa.render = Ud;
var Hd = xa,
  La = {},
  jd = {
    "aria-hidden": "true",
    focusable: "false",
    "data-prefix": "fas",
    "data-icon": "check-circle",
    class: "svg-inline--fa fa-check-circle fa-w-16",
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 512 512"
  },
  Kd = /* @__PURE__ */Se("path", {
    fill: "currentColor",
    d: "M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
  }, null, -1),
  zd = [Kd];
function Wd(e, t) {
  return k(), M("svg", jd, zd);
}
La.render = Wd;
var Gd = La,
  Ba = {},
  Yd = {
    "aria-hidden": "true",
    focusable: "false",
    "data-prefix": "fas",
    "data-icon": "info-circle",
    class: "svg-inline--fa fa-info-circle fa-w-16",
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 512 512"
  },
  qd = /* @__PURE__ */Se("path", {
    fill: "currentColor",
    d: "M256 8C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm0 110c23.196 0 42 18.804 42 42s-18.804 42-42 42-42-18.804-42-42 18.804-42 42-42zm56 254c0 6.627-5.373 12-12 12h-88c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h12v-64h-12c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h64c6.627 0 12 5.373 12 12v100h12c6.627 0 12 5.373 12 12v24z"
  }, null, -1),
  Zd = [qd];
function Xd(e, t) {
  return k(), M("svg", Yd, Zd);
}
Ba.render = Xd;
var xr = Ba,
  Fa = {},
  Jd = {
    "aria-hidden": "true",
    focusable: "false",
    "data-prefix": "fas",
    "data-icon": "exclamation-circle",
    class: "svg-inline--fa fa-exclamation-circle fa-w-16",
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 512 512"
  },
  Qd = /* @__PURE__ */Se("path", {
    fill: "currentColor",
    d: "M504 256c0 136.997-111.043 248-248 248S8 392.997 8 256C8 119.083 119.043 8 256 8s248 111.083 248 248zm-248 50c-25.405 0-46 20.595-46 46s20.595 46 46 46 46-20.595 46-46-20.595-46-46-46zm-43.673-165.346l7.418 136c.347 6.364 5.609 11.346 11.982 11.346h48.546c6.373 0 11.635-4.982 11.982-11.346l7.418-136c.375-6.874-5.098-12.654-11.982-12.654h-63.383c-6.884 0-12.356 5.78-11.981 12.654z"
  }, null, -1),
  e1 = [Qd];
function t1(e, t) {
  return k(), M("svg", Jd, e1);
}
Fa.render = t1;
var n1 = Fa,
  Ma = {},
  o1 = {
    "aria-hidden": "true",
    focusable: "false",
    "data-prefix": "fas",
    "data-icon": "exclamation-triangle",
    class: "svg-inline--fa fa-exclamation-triangle fa-w-18",
    role: "img",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 576 512"
  },
  s1 = /* @__PURE__ */Se("path", {
    fill: "currentColor",
    d: "M569.517 440.013C587.975 472.007 564.806 512 527.94 512H48.054c-36.937 0-59.999-40.055-41.577-71.987L246.423 23.985c18.467-32.009 64.72-31.951 83.154 0l239.94 416.028zM288 354c-25.405 0-46 20.595-46 46s20.595 46 46 46 46-20.595 46-46-20.595-46-46-46zm-43.673-165.346l7.418 136c.347 6.364 5.609 11.346 11.982 11.346h48.546c6.373 0 11.635-4.982 11.982-11.346l7.418-136c.375-6.874-5.098-12.654-11.982-12.654h-63.383c-6.884 0-12.356 5.78-11.981 12.654z"
  }, null, -1),
  r1 = [s1];
function i1(e, t) {
  return k(), M("svg", o1, r1);
}
Ma.render = i1;
var a1 = Ma,
  $a = /* @__PURE__ */Le({
    name: "VtIcon",
    props: Pe.ICON,
    computed: {
      customIconChildren: function customIconChildren() {
        return Ve(this.customIcon, "iconChildren") ? this.trimValue(this.customIcon.iconChildren) : "";
      },
      customIconClass: function customIconClass() {
        return qn(this.customIcon) ? this.trimValue(this.customIcon) : Ve(this.customIcon, "iconClass") ? this.trimValue(this.customIcon.iconClass) : "";
      },
      customIconTag: function customIconTag() {
        return Ve(this.customIcon, "iconTag") ? this.trimValue(this.customIcon.iconTag, "i") : "i";
      },
      hasCustomIcon: function hasCustomIcon() {
        return this.customIconClass.length > 0;
      },
      component: function component() {
        return this.hasCustomIcon ? this.customIconTag : ka(this.customIcon) ? _an(this.customIcon) : this.iconTypeComponent;
      },
      iconTypeComponent: function iconTypeComponent() {
        return _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty({}, Ke.DEFAULT, xr), Ke.INFO, xr), Ke.SUCCESS, Gd), Ke.ERROR, a1), Ke.WARNING, n1)[this.type];
      },
      iconClasses: function iconClasses() {
        var e = ["".concat(ke, "__icon")];
        return this.hasCustomIcon ? e.concat(this.customIconClass) : e;
      }
    },
    methods: {
      trimValue: function trimValue(e) {
        var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
        return Da(e) ? e.trim() : t;
      }
    }
  });
function u1(e, t) {
  return k(), le(jo(e.component), {
    class: xe(e.iconClasses)
  }, {
    default: jn(function () {
      return [Kn(_Qe(e.customIconChildren), 1)];
    }),
    _: 1
  }, 8, ["class"]);
}
$a.render = u1;
var l1 = $a,
  Ua = /* @__PURE__ */Le({
    name: "VtToast",
    components: {
      ProgressBar: Md,
      CloseButton: Hd,
      Icon: l1
    },
    inheritAttrs: !1,
    props: Object.assign({}, Pe.CORE_TOAST, Pe.TOAST),
    data: function data() {
      return {
        isRunning: !0,
        disableTransitions: !1,
        beingDragged: !1,
        dragStart: 0,
        dragPos: {
          x: 0,
          y: 0
        },
        dragRect: {}
      };
    },
    computed: {
      classes: function classes() {
        var e = ["".concat(ke, "__toast"), "".concat(ke, "__toast--").concat(this.type), "".concat(this.position)].concat(this.toastClassName);
        return this.disableTransitions && e.push("disable-transition"), this.rtl && e.push("".concat(ke, "__toast--rtl")), e;
      },
      bodyClasses: function bodyClasses() {
        return ["".concat(ke, "__toast-").concat(qn(this.content) ? "body" : "component-body")].concat(this.bodyClassName);
      },
      draggableStyle: function draggableStyle() {
        return this.dragStart === this.dragPos.x ? {} : this.beingDragged ? {
          transform: "translateX(".concat(this.dragDelta, "px)"),
          opacity: 1 - Math.abs(this.dragDelta / this.removalDistance)
        } : {
          transition: "transform 0.2s, opacity 0.2s",
          transform: "translateX(0)",
          opacity: 1
        };
      },
      dragDelta: function dragDelta() {
        return this.beingDragged ? this.dragPos.x - this.dragStart : 0;
      },
      removalDistance: function removalDistance() {
        return Vr(this.dragRect) ? (this.dragRect.right - this.dragRect.left) * this.draggablePercent : 0;
      }
    },
    mounted: function mounted() {
      this.draggable && this.draggableSetup(), this.pauseOnFocusLoss && this.focusSetup();
    },
    beforeUnmount: function beforeUnmount() {
      this.draggable && this.draggableCleanup(), this.pauseOnFocusLoss && this.focusCleanup();
    },
    methods: {
      hasProp: Ve,
      getVueComponentFromObj: _an,
      closeToast: function closeToast() {
        this.eventBus.emit(ze.DISMISS, this.id);
      },
      clickHandler: function clickHandler() {
        this.onClick && this.onClick(this.closeToast), this.closeOnClick && (!this.beingDragged || this.dragStart === this.dragPos.x) && this.closeToast();
      },
      timeoutHandler: function timeoutHandler() {
        this.closeToast();
      },
      hoverPause: function hoverPause() {
        this.pauseOnHover && (this.isRunning = !1);
      },
      hoverPlay: function hoverPlay() {
        this.pauseOnHover && (this.isRunning = !0);
      },
      focusPause: function focusPause() {
        this.isRunning = !1;
      },
      focusPlay: function focusPlay() {
        this.isRunning = !0;
      },
      focusSetup: function focusSetup() {
        addEventListener("blur", this.focusPause), addEventListener("focus", this.focusPlay);
      },
      focusCleanup: function focusCleanup() {
        removeEventListener("blur", this.focusPause), removeEventListener("focus", this.focusPlay);
      },
      draggableSetup: function draggableSetup() {
        var e = this.$el;
        e.addEventListener("touchstart", this.onDragStart, {
          passive: !0
        }), e.addEventListener("mousedown", this.onDragStart), addEventListener("touchmove", this.onDragMove, {
          passive: !1
        }), addEventListener("mousemove", this.onDragMove), addEventListener("touchend", this.onDragEnd), addEventListener("mouseup", this.onDragEnd);
      },
      draggableCleanup: function draggableCleanup() {
        var e = this.$el;
        e.removeEventListener("touchstart", this.onDragStart), e.removeEventListener("mousedown", this.onDragStart), removeEventListener("touchmove", this.onDragMove), removeEventListener("mousemove", this.onDragMove), removeEventListener("touchend", this.onDragEnd), removeEventListener("mouseup", this.onDragEnd);
      },
      onDragStart: function onDragStart(e) {
        this.beingDragged = !0, this.dragPos = {
          x: lo(e),
          y: Pr(e)
        }, this.dragStart = lo(e), this.dragRect = this.$el.getBoundingClientRect();
      },
      onDragMove: function onDragMove(e) {
        this.beingDragged && (e.preventDefault(), this.isRunning && (this.isRunning = !1), this.dragPos = {
          x: lo(e),
          y: Pr(e)
        });
      },
      onDragEnd: function onDragEnd() {
        var _this16 = this;
        this.beingDragged && (Math.abs(this.dragDelta) >= this.removalDistance ? (this.disableTransitions = !0, this.$nextTick(function () {
          return _this16.closeToast();
        })) : setTimeout(function () {
          _this16.beingDragged = !1, Vr(_this16.dragRect) && _this16.pauseOnHover && _this16.dragRect.bottom >= _this16.dragPos.y && _this16.dragPos.y >= _this16.dragRect.top && _this16.dragRect.left <= _this16.dragPos.x && _this16.dragPos.x <= _this16.dragRect.right ? _this16.isRunning = !1 : _this16.isRunning = !0;
        }));
      }
    }
  }),
  c1 = ["role"];
function f1(e, t) {
  var n = Mt("Icon"),
    o = Mt("CloseButton"),
    s = Mt("ProgressBar");
  return k(), M("div", {
    class: xe(e.classes),
    style: Ge(e.draggableStyle),
    onClick: t[0] || (t[0] = function () {
      return e.clickHandler && e.clickHandler.apply(e, arguments);
    }),
    onMouseenter: t[1] || (t[1] = function () {
      return e.hoverPause && e.hoverPause.apply(e, arguments);
    }),
    onMouseleave: t[2] || (t[2] = function () {
      return e.hoverPlay && e.hoverPlay.apply(e, arguments);
    })
  }, [e.icon ? (k(), le(n, {
    key: 0,
    "custom-icon": e.icon,
    type: e.type
  }, null, 8, ["custom-icon", "type"])) : ye("v-if", !0), Se("div", {
    role: e.accessibility.toastRole || "alert",
    class: xe(e.bodyClasses)
  }, [typeof e.content == "string" ? (k(), M(ge, {
    key: 0
  }, [Kn(_Qe(e.content), 1)], 2112)) : (k(), le(jo(e.getVueComponentFromObj(e.content)), zn({
    key: 1,
    "toast-id": e.id
  }, e.hasProp(e.content, "props") ? e.content.props : {}, fl(e.hasProp(e.content, "listeners") ? e.content.listeners : {}), {
    onCloseToast: e.closeToast
  }), null, 16, ["toast-id", "onCloseToast"]))], 10, c1), e.closeButton ? (k(), le(o, {
    key: 1,
    component: e.closeButton,
    "class-names": e.closeButtonClassName,
    "show-on-hover": e.showCloseButtonOnHover,
    "aria-label": e.accessibility.closeButtonLabel,
    onClick: Li(e.closeToast, ["stop"])
  }, null, 8, ["component", "class-names", "show-on-hover", "aria-label", "onClick"])) : ye("v-if", !0), e.timeout ? (k(), le(s, {
    key: 2,
    "is-running": e.isRunning,
    "hide-progress-bar": e.hideProgressBar,
    timeout: e.timeout,
    onCloseToast: e.timeoutHandler
  }, null, 8, ["is-running", "hide-progress-bar", "timeout", "onCloseToast"])) : ye("v-if", !0)], 38);
}
Ua.render = f1;
var d1 = Ua,
  Ha = /* @__PURE__ */Le({
    name: "VtTransition",
    props: Pe.TRANSITION,
    emits: ["leave"],
    methods: {
      hasProp: Ve,
      leave: function leave(e) {
        e instanceof HTMLElement && (e.style.left = e.offsetLeft + "px", e.style.top = e.offsetTop + "px", e.style.width = getComputedStyle(e).width, e.style.position = "absolute");
      }
    }
  });
function p1(e, t) {
  return k(), le(Rl, {
    tag: "div",
    "enter-active-class": e.transition.enter ? e.transition.enter : "".concat(e.transition, "-enter-active"),
    "move-class": e.transition.move ? e.transition.move : "".concat(e.transition, "-move"),
    "leave-active-class": e.transition.leave ? e.transition.leave : "".concat(e.transition, "-leave-active"),
    onLeave: e.leave
  }, {
    default: jn(function () {
      return [cl(e.$slots, "default")];
    }),
    _: 3
  }, 8, ["enter-active-class", "move-class", "leave-active-class", "onLeave"]);
}
Ha.render = p1;
var h1 = Ha,
  _1 = /* @__PURE__ */Le({
    name: "VueToastification",
    devtools: {
      hide: !0
    },
    components: {
      Toast: d1,
      VtTransition: h1
    },
    props: Object.assign({}, Pe.CORE_TOAST, Pe.CONTAINER, Pe.TRANSITION),
    data: function data() {
      return {
        count: 0,
        positions: Object.values(on),
        toasts: {},
        defaults: {}
      };
    },
    computed: {
      toastArray: function toastArray() {
        return Object.values(this.toasts);
      },
      filteredToasts: function filteredToasts() {
        return this.defaults.filterToasts(this.toastArray);
      }
    },
    beforeMount: function beforeMount() {
      var e = this.eventBus;
      e.on(ze.ADD, this.addToast), e.on(ze.CLEAR, this.clearToasts), e.on(ze.DISMISS, this.dismissToast), e.on(ze.UPDATE, this.updateToast), e.on(ze.UPDATE_DEFAULTS, this.updateDefaults), this.defaults = this.$props;
    },
    mounted: function mounted() {
      this.setup(this.container);
    },
    methods: {
      setup: function setup(e) {
        var _this17 = this;
        return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16() {
          var _t11;
          return _regenerator().w(function (_context16) {
            while (1) switch (_context16.n) {
              case 0:
                _t11 = rs(e);
                if (!_t11) {
                  _context16.n = 2;
                  break;
                }
                _context16.n = 1;
                return e();
              case 1:
                e = _context16.v;
              case 2:
                Rd(_this17.$el);
                e.appendChild(_this17.$el);
              case 3:
                return _context16.a(2);
            }
          }, _callee16);
        }))();
      },
      setToast: function setToast(e) {
        mt(e.id) || (this.toasts[e.id] = e);
      },
      addToast: function addToast(e) {
        e.content = Vd(e.content);
        var t = Object.assign({}, this.defaults, e.type && this.defaults.toastDefaults && this.defaults.toastDefaults[e.type], e),
          n = this.defaults.filterBeforeCreate(t, this.toastArray);
        n && this.setToast(n);
      },
      dismissToast: function dismissToast(e) {
        var t = this.toasts[e];
        !mt(t) && !mt(t.onClose) && t.onClose(), delete this.toasts[e];
      },
      clearToasts: function clearToasts() {
        var _this18 = this;
        Object.keys(this.toasts).forEach(function (e) {
          _this18.dismissToast(e);
        });
      },
      getPositionToasts: function getPositionToasts(e) {
        var t = this.filteredToasts.filter(function (n) {
          return n.position === e;
        }).slice(0, this.defaults.maxToasts);
        return this.defaults.newestOnTop ? t.reverse() : t;
      },
      updateDefaults: function updateDefaults(e) {
        mt(e.container) || this.setup(e.container), this.defaults = Object.assign({}, this.defaults, e);
      },
      updateToast: function updateToast(_ref44) {
        var e = _ref44.id,
          t = _ref44.options,
          n = _ref44.create;
        this.toasts[e] ? (t.timeout && t.timeout === this.toasts[e].timeout && t.timeout++, this.setToast(Object.assign({}, this.toasts[e], t))) : n && this.addToast(Object.assign({}, {
          id: e
        }, t));
      },
      getClasses: function getClasses(e) {
        return ["".concat(ke, "__container"), e].concat(this.defaults.containerClassName);
      }
    }
  });
function g1(e, t) {
  var n = Mt("Toast"),
    o = Mt("VtTransition");
  return k(), M("div", null, [(k(!0), M(ge, null, Eo(e.positions, function (s) {
    return k(), M("div", {
      key: s
    }, [Re(o, {
      transition: e.defaults.transition,
      class: xe(e.getClasses(s))
    }, {
      default: jn(function () {
        return [(k(!0), M(ge, null, Eo(e.getPositionToasts(s), function (r) {
          return k(), le(n, zn({
            key: r.id
          }, r), null, 16);
        }), 128))];
      }),
      _: 2
    }, 1032, ["transition", "class"])]);
  }), 128))]);
}
_1.render = g1;
var ja = "sky-toast-notification",
  dt = {
    duration: 4e3,
    position: on.BOTTOM_RIGHT,
    closeOnClick: !0,
    pauseOnHover: !1,
    draggable: !0,
    hideProgressBar: !0
  },
  Ka = function Ka(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 20;
    var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 50;
    return new Promise(function (o, s) {
      var _r7 = function r(i) {
        pd();
        var u = hd().activeToastInstance;
        var c;
        if (u.size === 1) c = u.values().next().value;else if (u.size > 1) {
          if (!e) return s(new Error("[notify] Multiple toast instances found, but no elementId specified"));
          c = u.get(e);
        }
        if (c) return o(c);
        if (i <= 0) return s(new Error("[notify] Toast instance not ready"));
        setTimeout(function () {
          return _r7(i - 1);
        }, n);
      };
      _r7(t);
    });
  },
  pt = /*#__PURE__*/function () {
    var _ref45 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(e, t) {
      var _t$toastOptions, _o$duration, _o$position, _o$closeOnClick, _o$pauseOnHover, _o$draggable, _o$hideProgressBar, _t$toastData, _t$toastData2, _t$toastData$useClose, _t$toastData3, _t$toastData4;
      var n, o, r, i, _t12;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.p = _context17.n) {
          case 0:
            _context17.p = 0;
            _context17.n = 1;
            return Ka("".concat(ja, "-").concat(t === null || t === void 0 ? void 0 : t.elementId));
          case 1:
            n = _context17.v;
            _context17.n = 3;
            break;
          case 2:
            _context17.p = 2;
            _t12 = _context17.v;
            return _context17.a(2, (console.error("[notify] No active toast instance found", _t12), null));
          case 3:
            o = (_t$toastOptions = t.toastOptions) !== null && _t$toastOptions !== void 0 ? _t$toastOptions : {}, r = {
              timeout: e === "loading" || o.duration === !1 ? !1 : (_o$duration = o.duration) !== null && _o$duration !== void 0 ? _o$duration : dt.duration,
              position: (_o$position = o.position) !== null && _o$position !== void 0 ? _o$position : dt.position,
              closeOnClick: (_o$closeOnClick = o.closeOnClick) !== null && _o$closeOnClick !== void 0 ? _o$closeOnClick : dt.closeOnClick,
              pauseOnHover: (_o$pauseOnHover = o.pauseOnHover) !== null && _o$pauseOnHover !== void 0 ? _o$pauseOnHover : dt.pauseOnHover,
              draggable: (_o$draggable = o.draggable) !== null && _o$draggable !== void 0 ? _o$draggable : dt.draggable,
              hideProgressBar: (_o$hideProgressBar = o.hideProgressBar) !== null && _o$hideProgressBar !== void 0 ? _o$hideProgressBar : dt.hideProgressBar
            }, i = n({
              component: Dd,
              props: {
                type: e,
                title: (_t$toastData = t.toastData) === null || _t$toastData === void 0 ? void 0 : _t$toastData.title,
                description: (_t$toastData2 = t.toastData) === null || _t$toastData2 === void 0 ? void 0 : _t$toastData2.description,
                useCloseButton: (_t$toastData$useClose = (_t$toastData3 = t.toastData) === null || _t$toastData3 === void 0 ? void 0 : _t$toastData3.useCloseButton) !== null && _t$toastData$useClose !== void 0 ? _t$toastData$useClose : !0,
                onClose: (_t$toastData4 = t.toastData) === null || _t$toastData4 === void 0 ? void 0 : _t$toastData4.onClose,
                additionalInfo: t.toastAdditionalInfo
              },
              listeners: {
                "close-toast": function closeToast() {
                  return n.dismiss(i);
                }
              }
            }, r);
            return _context17.a(2, i);
        }
      }, _callee17, null, [[0, 2]]);
    }));
    return function pt(_x17, _x18) {
      return _ref45.apply(this, arguments);
    };
  }(),
  m1 = /*#__PURE__*/function () {
    var _ref46 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(e, t) {
      var n, _t13;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.p = _context18.n) {
          case 0:
            _context18.p = 0;
            _context18.n = 1;
            return Ka(t ? "".concat(ja, "-").concat(t) : "");
          case 1:
            n = _context18.v;
            _context18.n = 3;
            break;
          case 2:
            _context18.p = 2;
            _t13 = _context18.v;
            console.error("[notify] No active toast instance found", _t13);
            return _context18.a(2);
          case 3:
            n.dismiss(e);
          case 4:
            return _context18.a(2);
        }
      }, _callee18, null, [[0, 2]]);
    }));
    return function m1(_x19, _x20) {
      return _ref46.apply(this, arguments);
    };
  }(),
  E1 = {
    default: function _default(e) {
      return pt("default", e);
    },
    success: function success(e) {
      return pt("success", e);
    },
    error: function error(e) {
      return pt("error", e);
    },
    warning: function warning(e) {
      return pt("warning", e);
    },
    info: function info(e) {
      return pt("info", e);
    },
    loading: function loading(e) {
      return pt("loading", e);
    },
    dismiss: function dismiss(e, t) {
      return m1(e, t);
    }
  },
  v1 = {
    notify: E1
  };
export { hd as globalStore, v1 as notificationModule };