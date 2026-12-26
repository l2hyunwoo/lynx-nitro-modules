(() => {
  var __create = Object.create;
  var __getProtoOf = Object.getPrototypeOf;
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  function __accessProp(key) {
    return this[key];
  }
  var __reExport = (target, mod, secondTarget) => {
    var keys = __getOwnPropNames(mod);
    for (let key of keys)
      if (!__hasOwnProp.call(target, key) && key !== "default")
        __defProp(target, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
    if (secondTarget) {
      for (let key of keys)
        if (!__hasOwnProp.call(secondTarget, key) && key !== "default")
          __defProp(secondTarget, key, {
            get: __accessProp.bind(mod, key),
            enumerable: true
          });
      return secondTarget;
    }
  };
  var __toESMCache_node;
  var __toESMCache_esm;
  var __toESM = (mod, isNodeMode, target) => {
    var canCache = mod != null && typeof mod === "object";
    if (canCache) {
      var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
      var cached = cache.get(mod);
      if (cached)
        return cached;
    }
    target = mod != null ? __create(__getProtoOf(mod)) : {};
    const to = isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
    if (canCache)
      cache.set(mod, to);
    return to;
  };
  var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
  var __returnValue = (v) => v;
  function __exportSetter(name, newValue) {
    this[name] = __returnValue.bind(null, newValue);
  }
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, {
        get: all[name],
        enumerable: true,
        configurable: true,
        set: __exportSetter.bind(all, name)
      });
  };

  // ../../../packages/nitro-core/js/lib/commonjs/globals.js
  var require_globals = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
  });

  // ../../../packages/nitro-core/js/lib/commonjs/AnyHybridObject.js
  var require_AnyHybridObject = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
  });

  // ../../../packages/nitro-core/js/lib/commonjs/AnyJSON.js
  var require_AnyJSON = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
  });

  // ../../../packages/nitro-core/js/lib/commonjs/BoxedHybridObject.js
  var require_BoxedHybridObject = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
  });

  // ../../../packages/nitro-core/js/lib/commonjs/CustomType.js
  var require_CustomType = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
  });

  // ../../../packages/nitro-core/js/lib/commonjs/version.js
  var require_version = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.version = undefined;
    exports.version = "1.0.0-alpha.0";
  });

  // ../../../packages/nitro-core/js/lib/commonjs/NitroModules.js
  var require_NitroModules = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NitroModules = undefined;
    var version_js_1 = require_version();
    var proxy = globalThis.NitroModulesProxy;
    if (proxy == null) {
      throw new Error("Nitro Modules must be installed before importing nitro-core.");
    }
    if (proxy.version !== version_js_1.version) {
      console.warn(`The native Nitro Modules version is ${proxy.version}, but the JS version is ${version_js_1.version}. Keep both versions in sync.`);
    }
    exports.NitroModules = proxy;
  });

  // ../../../packages/nitro-core/js/lib/commonjs/HybridObject.js
  var require_HybridObject = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.HybridObject = undefined;
    var NitroModules_js_1 = require_NitroModules();
    var NativeHybridObject = NitroModules_js_1.NitroModules.getHybridClass("HybridObject");
    exports.HybridObject = NativeHybridObject;
  });

  // ../../../packages/nitro-core/js/lib/commonjs/HybridObjectDecorators.js
  var require_HybridObjectDecorators = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.iOS = undefined;
    exports.Apple = Apple;
    exports.Android = Android;
    function createDecoratorCallError(name) {
      return new Error(`\`@${name}(...)\` is a Nitrogen annotation for \`export declare class\` HybridObject specs and must never run. ` + `If the spec uses \`class\`, change it to \`declare class\`. ` + `If a transpiler emitted decorator calls for a declared class, as swc does with decorators enabled, ` + `compile \`.nitro.ts\` specs with tsc, esbuild, oxc or Babel instead, or use the library's built output.`);
    }
    function Apple(_options) {
      throw createDecoratorCallError("Apple");
    }
    exports.iOS = Apple;
    function Android(_options) {
      throw createDecoratorCallError("Android");
    }
  });

  // ../../../packages/nitro-core/js/lib/commonjs/NitroModulesProxy.js
  var require_NitroModulesProxy = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NitroModulesProxy = undefined;
    var NitroModules_js_1 = require_NitroModules();
    var NativeNitroModulesProxy = NitroModules_js_1.NitroModules.getHybridClass("NitroModulesProxy");
    exports.NitroModulesProxy = NativeNitroModulesProxy;
  });

  // ../../../packages/nitro-core/js/lib/commonjs/Inline.js
  var require_Inline = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
  });

  // ../../../packages/nitro-core/js/lib/commonjs/Int64.js
  var require_Int64 = __commonJS((exports) => {
    Object.defineProperty(exports, "__esModule", { value: true });
  });

  // ../../../packages/nitro-core/js/lib/commonjs/index.js
  var require_commonjs = __commonJS((exports) => {
    var __createBinding = exports && exports.__createBinding || (Object.create ? function(o, m, k, k2) {
      if (k2 === undefined)
        k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    } : function(o, m, k, k2) {
      if (k2 === undefined)
        k2 = k;
      o[k2] = m[k];
    });
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m)
        if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p))
          __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Android = exports.iOS = exports.Apple = exports.HybridObject = undefined;
    require_globals();
    __exportStar(require_AnyHybridObject(), exports);
    __exportStar(require_AnyJSON(), exports);
    __exportStar(require_BoxedHybridObject(), exports);
    __exportStar(require_CustomType(), exports);
    var HybridObject_js_1 = require_HybridObject();
    Object.defineProperty(exports, "HybridObject", { enumerable: true, get: function() {
      return HybridObject_js_1.HybridObject;
    } });
    var HybridObjectDecorators_js_1 = require_HybridObjectDecorators();
    Object.defineProperty(exports, "Apple", { enumerable: true, get: function() {
      return HybridObjectDecorators_js_1.Apple;
    } });
    Object.defineProperty(exports, "iOS", { enumerable: true, get: function() {
      return HybridObjectDecorators_js_1.iOS;
    } });
    Object.defineProperty(exports, "Android", { enumerable: true, get: function() {
      return HybridObjectDecorators_js_1.Android;
    } });
    __exportStar(require_NitroModules(), exports);
    __exportStar(require_NitroModulesProxy(), exports);
    __exportStar(require_Inline(), exports);
    __exportStar(require_Int64(), exports);
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/Base.cjs
  var require_Base = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get Base() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.Base");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/Child.cjs
  var require_Child = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get Child() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.Child");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/Grandchild.cjs
  var require_Grandchild = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get Grandchild() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.Grandchild");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/CppBase.cjs
  var require_CppBase = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get CppBase() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.CppBase");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/CppChild.cjs
  var require_CppChild = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get CppChild() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.CppChild");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/CppGrandchild.cjs
  var require_CppGrandchild = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get CppGrandchild() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.CppGrandchild");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/PlatformObject.cjs
  var require_PlatformObject = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get PlatformObject() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.PlatformObject");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/SomeExternalObjectChild.cjs
  var require_SomeExternalObjectChild = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get SomeExternalObjectChild() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.SomeExternalObjectChild");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/TestObjectCpp.cjs
  var require_TestObjectCpp = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get TestObjectCpp() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.TestObjectCpp");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test/nitrogen/generated/shared/javascript/TestObjectSwiftKotlin.cjs
  var require_TestObjectSwiftKotlin = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get TestObjectSwiftKotlin() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.TestObjectSwiftKotlin");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test-external/nitrogen/generated/shared/javascript/Base.cjs
  var require_Base2 = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get Base() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.external.Base");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test-external/nitrogen/generated/shared/javascript/CppValueSource.cjs
  var require_CppValueSource = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get CppValueSource() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.external.CppValueSource");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test-external/nitrogen/generated/shared/javascript/SharedSpecializationsCpp.cjs
  var require_SharedSpecializationsCpp = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get SharedSpecializationsCpp() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.external.SharedSpecializationsCpp");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test-external/nitrogen/generated/shared/javascript/SharedSpecializations.cjs
  var require_SharedSpecializations = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get SharedSpecializations() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.external.SharedSpecializations");
        }
        return hybridClass;
      }
    };
  });

  // ../nitro-test-external/nitrogen/generated/shared/javascript/SomeExternalObject.cjs
  var require_SomeExternalObject = __commonJS((exports, module) => {
    var { NitroModules } = require_commonjs();
    var hybridClass;
    module.exports = {
      get SomeExternalObject() {
        if (hybridClass === undefined) {
          hybridClass = NitroModules.getHybridClass("test.external.SomeExternalObject");
        }
        return hybridClass;
      }
    };
  });

  // ../../../node_modules/chai/index.js
  var __defProp2 = Object.defineProperty;
  var __name = (target, value) => __defProp2(target, "name", { value, configurable: true });
  var __export2 = (target, all) => {
    for (var name in all)
      __defProp2(target, name, { get: all[name], enumerable: true });
  };
  var utils_exports = {};
  __export2(utils_exports, {
    addChainableMethod: () => addChainableMethod,
    addLengthGuard: () => addLengthGuard,
    addMethod: () => addMethod,
    addProperty: () => addProperty,
    checkError: () => check_error_exports,
    compareByInspect: () => compareByInspect,
    eql: () => deep_eql_default,
    expectTypes: () => expectTypes,
    flag: () => flag,
    getActual: () => getActual,
    getMessage: () => getMessage2,
    getName: () => getName,
    getOperator: () => getOperator,
    getOwnEnumerableProperties: () => getOwnEnumerableProperties,
    getOwnEnumerablePropertySymbols: () => getOwnEnumerablePropertySymbols,
    getPathInfo: () => getPathInfo,
    hasProperty: () => hasProperty,
    inspect: () => inspect2,
    isNaN: () => isNaN2,
    isNumeric: () => isNumeric,
    isProxyEnabled: () => isProxyEnabled,
    isRegExp: () => isRegExp2,
    objDisplay: () => objDisplay,
    overwriteChainableMethod: () => overwriteChainableMethod,
    overwriteMethod: () => overwriteMethod,
    overwriteProperty: () => overwriteProperty,
    proxify: () => proxify,
    test: () => test,
    transferFlags: () => transferFlags,
    type: () => type
  });
  var check_error_exports = {};
  __export2(check_error_exports, {
    compatibleConstructor: () => compatibleConstructor,
    compatibleInstance: () => compatibleInstance,
    compatibleMessage: () => compatibleMessage,
    getConstructorName: () => getConstructorName,
    getMessage: () => getMessage
  });
  function isErrorInstance(obj) {
    return obj instanceof Error || Object.prototype.toString.call(obj) === "[object Error]";
  }
  __name(isErrorInstance, "isErrorInstance");
  function isRegExp(obj) {
    return Object.prototype.toString.call(obj) === "[object RegExp]";
  }
  __name(isRegExp, "isRegExp");
  function compatibleInstance(thrown, errorLike) {
    return isErrorInstance(errorLike) && thrown === errorLike;
  }
  __name(compatibleInstance, "compatibleInstance");
  function compatibleConstructor(thrown, errorLike) {
    if (isErrorInstance(errorLike)) {
      return thrown.constructor === errorLike.constructor || thrown instanceof errorLike.constructor;
    } else if ((typeof errorLike === "object" || typeof errorLike === "function") && errorLike.prototype) {
      return thrown.constructor === errorLike || thrown instanceof errorLike;
    }
    return false;
  }
  __name(compatibleConstructor, "compatibleConstructor");
  function compatibleMessage(thrown, errMatcher) {
    const comparisonString = typeof thrown === "string" ? thrown : thrown.message;
    if (isRegExp(errMatcher)) {
      return errMatcher.test(comparisonString);
    } else if (typeof errMatcher === "string") {
      return comparisonString.indexOf(errMatcher) !== -1;
    }
    return false;
  }
  __name(compatibleMessage, "compatibleMessage");
  function getConstructorName(errorLike) {
    let constructorName = errorLike;
    if (isErrorInstance(errorLike)) {
      constructorName = errorLike.constructor.name;
    } else if (typeof errorLike === "function") {
      constructorName = errorLike.name;
      if (constructorName === "") {
        const newConstructorName = new errorLike().name;
        constructorName = newConstructorName || constructorName;
      }
    }
    return constructorName;
  }
  __name(getConstructorName, "getConstructorName");
  function getMessage(errorLike) {
    let msg = "";
    if (errorLike && errorLike.message) {
      msg = errorLike.message;
    } else if (typeof errorLike === "string") {
      msg = errorLike;
    }
    return msg;
  }
  __name(getMessage, "getMessage");
  function flag(obj, key, value) {
    let flags = obj.__flags || (obj.__flags = /* @__PURE__ */ Object.create(null));
    if (arguments.length === 3) {
      flags[key] = value;
    } else {
      return flags[key];
    }
  }
  __name(flag, "flag");
  function test(obj, args) {
    let negate = flag(obj, "negate"), expr = args[0];
    return negate ? !expr : expr;
  }
  __name(test, "test");
  function type(obj) {
    if (typeof obj === "undefined") {
      return "undefined";
    }
    if (obj === null) {
      return "null";
    }
    const stringTag = obj[Symbol.toStringTag];
    if (typeof stringTag === "string") {
      return stringTag;
    }
    const type3 = Object.prototype.toString.call(obj).slice(8, -1);
    return type3;
  }
  __name(type, "type");
  var canElideFrames = "captureStackTrace" in Error;
  var AssertionError = class _AssertionError extends Error {
    static {
      __name(this, "AssertionError");
    }
    message;
    get name() {
      return "AssertionError";
    }
    get ok() {
      return false;
    }
    constructor(message = "Unspecified AssertionError", props, ssf) {
      super(message);
      this.message = message;
      if (canElideFrames) {
        Error.captureStackTrace(this, ssf || _AssertionError);
      }
      for (const key in props) {
        if (!(key in this)) {
          this[key] = props[key];
        }
      }
    }
    toJSON(stack) {
      return {
        ...this,
        name: this.name,
        message: this.message,
        ok: false,
        stack: stack !== false ? this.stack : undefined
      };
    }
  };
  function expectTypes(obj, types) {
    let flagMsg = flag(obj, "message");
    let ssfi = flag(obj, "ssfi");
    flagMsg = flagMsg ? flagMsg + ": " : "";
    obj = flag(obj, "object");
    types = types.map(function(t) {
      return t.toLowerCase();
    });
    types.sort();
    let str = types.map(function(t, index) {
      let art = ~["a", "e", "i", "o", "u"].indexOf(t.charAt(0)) ? "an" : "a";
      let or = types.length > 1 && index === types.length - 1 ? "or " : "";
      return or + art + " " + t;
    }).join(", ");
    let objType = type(obj).toLowerCase();
    if (!types.some(function(expected) {
      return objType === expected;
    })) {
      throw new AssertionError(flagMsg + "object tested must be " + str + ", but " + objType + " given", undefined, ssfi);
    }
  }
  __name(expectTypes, "expectTypes");
  function getActual(obj, args) {
    return args.length > 4 ? args[4] : obj._obj;
  }
  __name(getActual, "getActual");
  var ansiColors = {
    bold: ["1", "22"],
    dim: ["2", "22"],
    italic: ["3", "23"],
    underline: ["4", "24"],
    inverse: ["7", "27"],
    hidden: ["8", "28"],
    strike: ["9", "29"],
    black: ["30", "39"],
    red: ["31", "39"],
    green: ["32", "39"],
    yellow: ["33", "39"],
    blue: ["34", "39"],
    magenta: ["35", "39"],
    cyan: ["36", "39"],
    white: ["37", "39"],
    brightblack: ["30;1", "39"],
    brightred: ["31;1", "39"],
    brightgreen: ["32;1", "39"],
    brightyellow: ["33;1", "39"],
    brightblue: ["34;1", "39"],
    brightmagenta: ["35;1", "39"],
    brightcyan: ["36;1", "39"],
    brightwhite: ["37;1", "39"],
    grey: ["90", "39"]
  };
  var styles = {
    special: "cyan",
    number: "yellow",
    bigint: "yellow",
    boolean: "yellow",
    undefined: "grey",
    null: "bold",
    string: "green",
    symbol: "green",
    date: "magenta",
    regexp: "red"
  };
  var truncator = "…";
  function colorise(value, styleType) {
    const color = ansiColors[styles[styleType]] || ansiColors[styleType] || "";
    if (!color) {
      return String(value);
    }
    return `\x1B[${color[0]}m${String(value)}\x1B[${color[1]}m`;
  }
  __name(colorise, "colorise");
  function normaliseOptions({
    showHidden = false,
    depth = 2,
    colors = false,
    customInspect = true,
    showProxy = false,
    maxArrayLength = Infinity,
    breakLength = Infinity,
    seen = [],
    truncate: truncate2 = Infinity,
    stylize = String
  } = {}, inspect3) {
    const options = {
      showHidden: Boolean(showHidden),
      depth: Number(depth),
      colors: Boolean(colors),
      customInspect: Boolean(customInspect),
      showProxy: Boolean(showProxy),
      maxArrayLength: Number(maxArrayLength),
      breakLength: Number(breakLength),
      truncate: Number(truncate2),
      seen,
      inspect: inspect3,
      stylize
    };
    if (options.colors) {
      options.stylize = colorise;
    }
    return options;
  }
  __name(normaliseOptions, "normaliseOptions");
  function isHighSurrogate(char) {
    return char >= "\uD800" && char <= "\uDBFF";
  }
  __name(isHighSurrogate, "isHighSurrogate");
  function truncate(string, length, tail = truncator) {
    string = String(string);
    const tailLength = tail.length;
    const stringLength = string.length;
    if (tailLength > length && stringLength > tailLength) {
      return tail;
    }
    if (stringLength > length && stringLength > tailLength) {
      let end = length - tailLength;
      if (end > 0 && isHighSurrogate(string[end - 1])) {
        end = end - 1;
      }
      return `${string.slice(0, end)}${tail}`;
    }
    return string;
  }
  __name(truncate, "truncate");
  function inspectList(list, options, inspectItem, separator = ", ") {
    inspectItem = inspectItem || options.inspect;
    const size = list.length;
    if (size === 0)
      return "";
    const originalLength = options.truncate;
    let output = "";
    let peek = "";
    let truncated = "";
    for (let i = 0;i < size; i += 1) {
      const last = i + 1 === list.length;
      const secondToLast = i + 2 === list.length;
      truncated = `${truncator}(${list.length - i})`;
      const value = list[i];
      options.truncate = originalLength - output.length - (last ? 0 : separator.length);
      const string = peek || inspectItem(value, options) + (last ? "" : separator);
      const nextLength = output.length + string.length;
      const truncatedLength = nextLength + truncated.length;
      if (last && nextLength > originalLength && output.length + truncated.length <= originalLength) {
        break;
      }
      if (!last && !secondToLast && truncatedLength > originalLength) {
        break;
      }
      peek = last ? "" : inspectItem(list[i + 1], options) + (secondToLast ? "" : separator);
      if (!last && secondToLast && truncatedLength > originalLength && nextLength + peek.length > originalLength) {
        break;
      }
      output += string;
      if (!last && !secondToLast && nextLength + peek.length >= originalLength) {
        truncated = `${truncator}(${list.length - i - 1})`;
        break;
      }
      truncated = "";
    }
    return `${output}${truncated}`;
  }
  __name(inspectList, "inspectList");
  function quoteComplexKey(key) {
    if (key.match(/^[a-zA-Z_][a-zA-Z_0-9]*$/)) {
      return key;
    }
    return JSON.stringify(key).replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'");
  }
  __name(quoteComplexKey, "quoteComplexKey");
  function inspectProperty([key, value], options) {
    options.truncate -= 2;
    if (typeof key === "string") {
      key = quoteComplexKey(key);
    } else if (typeof key !== "number") {
      key = `[${options.inspect(key, options)}]`;
    }
    options.truncate -= key.length;
    value = options.inspect(value, options);
    return `${key}: ${value}`;
  }
  __name(inspectProperty, "inspectProperty");
  function inspectArray(array, options) {
    const nonIndexProperties = Object.keys(array).slice(array.length);
    if (!array.length && !nonIndexProperties.length)
      return "[]";
    options.truncate -= 4;
    const listContents = inspectList(array, options);
    options.truncate -= listContents.length;
    let propertyContents = "";
    if (nonIndexProperties.length) {
      propertyContents = inspectList(nonIndexProperties.map((key) => [key, array[key]]), options, inspectProperty);
    }
    return `[ ${listContents}${propertyContents ? `, ${propertyContents}` : ""} ]`;
  }
  __name(inspectArray, "inspectArray");
  var getArrayName = /* @__PURE__ */ __name((array) => {
    if (typeof Buffer === "function" && array instanceof Buffer) {
      return "Buffer";
    }
    if (array[Symbol.toStringTag]) {
      return array[Symbol.toStringTag];
    }
    return array.constructor.name;
  }, "getArrayName");
  function inspectTypedArray(array, options) {
    const name = getArrayName(array);
    options.truncate -= name.length + 4;
    const nonIndexProperties = Object.keys(array).slice(array.length);
    if (!array.length && !nonIndexProperties.length)
      return `${name}[]`;
    let output = "";
    for (let i = 0;i < array.length; i++) {
      const string = `${options.stylize(truncate(array[i], options.truncate), "number")}${i === array.length - 1 ? "" : ", "}`;
      options.truncate -= string.length;
      if (array[i] !== array.length && options.truncate <= 3) {
        output += `${truncator}(${array.length - array[i] + 1})`;
        break;
      }
      output += string;
    }
    let propertyContents = "";
    if (nonIndexProperties.length) {
      propertyContents = inspectList(nonIndexProperties.map((key) => [key, array[key]]), options, inspectProperty);
    }
    return `${name}[ ${output}${propertyContents ? `, ${propertyContents}` : ""} ]`;
  }
  __name(inspectTypedArray, "inspectTypedArray");
  function inspectDate(dateObject, options) {
    const stringRepresentation = dateObject.toJSON();
    if (stringRepresentation === null) {
      return "Invalid Date";
    }
    const split = stringRepresentation.split("T");
    const date = split[0];
    return options.stylize(`${date}T${truncate(split[1], options.truncate - date.length - 1)}`, "date");
  }
  __name(inspectDate, "inspectDate");
  function inspectFunction(func, options) {
    const functionType = func[Symbol.toStringTag] || "Function";
    const name = func.name;
    if (!name) {
      return options.stylize(`[${functionType}]`, "special");
    }
    return options.stylize(`[${functionType} ${truncate(name, options.truncate - 11)}]`, "special");
  }
  __name(inspectFunction, "inspectFunction");
  function inspectMapEntry([key, value], options) {
    options.truncate -= 4;
    key = options.inspect(key, options);
    options.truncate -= key.length;
    value = options.inspect(value, options);
    return `${key} => ${value}`;
  }
  __name(inspectMapEntry, "inspectMapEntry");
  function mapToEntries(map) {
    const entries = [];
    map.forEach((value, key) => {
      entries.push([key, value]);
    });
    return entries;
  }
  __name(mapToEntries, "mapToEntries");
  function inspectMap(map, options) {
    if (map.size === 0)
      return "Map{}";
    options.truncate -= 7;
    return `Map{ ${inspectList(mapToEntries(map), options, inspectMapEntry)} }`;
  }
  __name(inspectMap, "inspectMap");
  var isNaN = Number.isNaN || ((i) => i !== i);
  function inspectNumber(number, options) {
    if (isNaN(number)) {
      return options.stylize("NaN", "number");
    }
    if (number === Infinity) {
      return options.stylize("Infinity", "number");
    }
    if (number === -Infinity) {
      return options.stylize("-Infinity", "number");
    }
    if (number === 0) {
      return options.stylize(1 / number === Infinity ? "+0" : "-0", "number");
    }
    return options.stylize(truncate(String(number), options.truncate), "number");
  }
  __name(inspectNumber, "inspectNumber");
  function inspectBigInt(number, options) {
    let nums = truncate(number.toString(), options.truncate - 1);
    if (nums !== truncator)
      nums += "n";
    return options.stylize(nums, "bigint");
  }
  __name(inspectBigInt, "inspectBigInt");
  function inspectRegExp(value, options) {
    const flags = value.toString().split("/")[2];
    const sourceLength = options.truncate - (2 + flags.length);
    const source = value.source;
    return options.stylize(`/${truncate(source, sourceLength)}/${flags}`, "regexp");
  }
  __name(inspectRegExp, "inspectRegExp");
  function arrayFromSet(set2) {
    const values = [];
    set2.forEach((value) => {
      values.push(value);
    });
    return values;
  }
  __name(arrayFromSet, "arrayFromSet");
  function inspectSet(set2, options) {
    if (set2.size === 0)
      return "Set{}";
    options.truncate -= 7;
    return `Set{ ${inspectList(arrayFromSet(set2), options)} }`;
  }
  __name(inspectSet, "inspectSet");
  var stringEscapeChars = new RegExp("['\\u0000-\\u001f\\u007f-\\u009f\\u00ad\\u0600-\\u0604\\u070f\\u17b4\\u17b5\\u200c-\\u200f\\u2028-\\u202f\\u2060-\\u206f\\ufeff\\ufff0-\\uffff]", "g");
  var escapeCharacters = {
    "\b": "\\b",
    "\t": "\\t",
    "\n": "\\n",
    "\f": "\\f",
    "\r": "\\r",
    "'": "\\'",
    "\\": "\\\\"
  };
  var hex = 16;
  var unicodeLength = 4;
  function escape(char) {
    return escapeCharacters[char] || `\\u${`0000${char.charCodeAt(0).toString(hex)}`.slice(-unicodeLength)}`;
  }
  __name(escape, "escape");
  function inspectString(string, options) {
    if (stringEscapeChars.test(string)) {
      string = string.replace(stringEscapeChars, escape);
    }
    return options.stylize(`'${truncate(string, options.truncate - 2)}'`, "string");
  }
  __name(inspectString, "inspectString");
  function inspectSymbol(value) {
    if ("description" in Symbol.prototype) {
      return value.description ? `Symbol(${value.description})` : "Symbol()";
    }
    return value.toString();
  }
  __name(inspectSymbol, "inspectSymbol");
  var getPromiseValue = /* @__PURE__ */ __name(() => "Promise{…}", "getPromiseValue");
  var promise_default = getPromiseValue;
  function inspectObject(object, options) {
    const properties = Object.getOwnPropertyNames(object);
    const symbols = Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(object) : [];
    if (properties.length === 0 && symbols.length === 0) {
      return "{}";
    }
    options.truncate -= 4;
    options.seen = options.seen || [];
    if (options.seen.includes(object)) {
      return "[Circular]";
    }
    options.seen.push(object);
    const propertyContents = inspectList(properties.map((key) => [key, object[key]]), options, inspectProperty);
    const symbolContents = inspectList(symbols.map((key) => [key, object[key]]), options, inspectProperty);
    options.seen.pop();
    let sep = "";
    if (propertyContents && symbolContents) {
      sep = ", ";
    }
    return `{ ${propertyContents}${sep}${symbolContents} }`;
  }
  __name(inspectObject, "inspectObject");
  var toStringTag = typeof Symbol !== "undefined" && Symbol.toStringTag ? Symbol.toStringTag : false;
  function inspectClass(value, options) {
    let name = "";
    if (toStringTag && toStringTag in value) {
      name = value[toStringTag];
    }
    name = name || value.constructor.name;
    if (!name || name === "_class") {
      name = "<Anonymous Class>";
    }
    options.truncate -= name.length;
    return `${name}${inspectObject(value, options)}`;
  }
  __name(inspectClass, "inspectClass");
  function inspectArguments(args, options) {
    if (args.length === 0)
      return "Arguments[]";
    options.truncate -= 13;
    return `Arguments[ ${inspectList(args, options)} ]`;
  }
  __name(inspectArguments, "inspectArguments");
  var errorKeys = [
    "stack",
    "line",
    "column",
    "name",
    "message",
    "fileName",
    "lineNumber",
    "columnNumber",
    "number",
    "description",
    "cause"
  ];
  function inspectObject2(error, options) {
    const properties = Object.getOwnPropertyNames(error).filter((key) => errorKeys.indexOf(key) === -1);
    const name = error.name;
    options.truncate -= name.length;
    let message = "";
    if (typeof error.message === "string") {
      message = truncate(error.message, options.truncate);
    } else {
      properties.unshift("message");
    }
    message = message ? `: ${message}` : "";
    options.truncate -= message.length + 5;
    options.seen = options.seen || [];
    if (options.seen.includes(error)) {
      return "[Circular]";
    }
    options.seen.push(error);
    const propertyContents = inspectList(properties.map((key) => [key, error[key]]), options, inspectProperty);
    return `${name}${message}${propertyContents ? ` { ${propertyContents} }` : ""}`;
  }
  __name(inspectObject2, "inspectObject");
  function inspectAttribute([key, value], options) {
    options.truncate -= 3;
    if (!value) {
      return `${options.stylize(String(key), "yellow")}`;
    }
    return `${options.stylize(String(key), "yellow")}=${options.stylize(`"${value}"`, "string")}`;
  }
  __name(inspectAttribute, "inspectAttribute");
  function inspectNodeCollection(collection, options) {
    return inspectList(collection, options, inspectNode, `
`);
  }
  __name(inspectNodeCollection, "inspectNodeCollection");
  function inspectNode(node, options) {
    switch (node.nodeType) {
      case 1:
        return inspectHTML(node, options);
      case 3:
        return options.inspect(node.data, options);
      default:
        return options.inspect(node, options);
    }
  }
  __name(inspectNode, "inspectNode");
  function inspectHTML(element, options) {
    const properties = element.getAttributeNames();
    const name = element.tagName.toLowerCase();
    const head = options.stylize(`<${name}`, "special");
    const headClose = options.stylize(`>`, "special");
    const tail = options.stylize(`</${name}>`, "special");
    options.truncate -= name.length * 2 + 5;
    let propertyContents = "";
    if (properties.length > 0) {
      propertyContents += " ";
      propertyContents += inspectList(properties.map((key) => [key, element.getAttribute(key)]), options, inspectAttribute, " ");
    }
    options.truncate -= propertyContents.length;
    const truncate2 = options.truncate;
    let children = inspectNodeCollection(element.children, options);
    if (children && children.length > truncate2) {
      children = `${truncator}(${element.children.length})`;
    }
    return `${head}${propertyContents}${headClose}${children}${tail}`;
  }
  __name(inspectHTML, "inspectHTML");
  var symbolsSupported = typeof Symbol === "function" && typeof Symbol.for === "function";
  var chaiInspect = symbolsSupported ? Symbol.for("chai/inspect") : "@@chai/inspect";
  var nodeInspect = Symbol.for("nodejs.util.inspect.custom");
  var constructorMap = /* @__PURE__ */ new WeakMap;
  var stringTagMap = {};
  var baseTypesMap = {
    undefined: /* @__PURE__ */ __name((value, options) => options.stylize("undefined", "undefined"), "undefined"),
    null: /* @__PURE__ */ __name((value, options) => options.stylize("null", "null"), "null"),
    boolean: /* @__PURE__ */ __name((value, options) => options.stylize(String(value), "boolean"), "boolean"),
    Boolean: /* @__PURE__ */ __name((value, options) => options.stylize(String(value), "boolean"), "Boolean"),
    number: inspectNumber,
    Number: inspectNumber,
    bigint: inspectBigInt,
    BigInt: inspectBigInt,
    string: inspectString,
    String: inspectString,
    function: inspectFunction,
    Function: inspectFunction,
    symbol: inspectSymbol,
    Symbol: inspectSymbol,
    Array: inspectArray,
    Date: inspectDate,
    Map: inspectMap,
    Set: inspectSet,
    RegExp: inspectRegExp,
    Promise: promise_default,
    WeakSet: /* @__PURE__ */ __name((value, options) => options.stylize("WeakSet{…}", "special"), "WeakSet"),
    WeakMap: /* @__PURE__ */ __name((value, options) => options.stylize("WeakMap{…}", "special"), "WeakMap"),
    Arguments: inspectArguments,
    Int8Array: inspectTypedArray,
    Uint8Array: inspectTypedArray,
    Uint8ClampedArray: inspectTypedArray,
    Int16Array: inspectTypedArray,
    Uint16Array: inspectTypedArray,
    Int32Array: inspectTypedArray,
    Uint32Array: inspectTypedArray,
    Float32Array: inspectTypedArray,
    Float64Array: inspectTypedArray,
    Generator: /* @__PURE__ */ __name(() => "", "Generator"),
    DataView: /* @__PURE__ */ __name(() => "", "DataView"),
    ArrayBuffer: /* @__PURE__ */ __name(() => "", "ArrayBuffer"),
    Error: inspectObject2,
    HTMLCollection: inspectNodeCollection,
    NodeList: inspectNodeCollection
  };
  var inspectCustom = /* @__PURE__ */ __name((value, options, type3) => {
    if (chaiInspect in value && typeof value[chaiInspect] === "function") {
      return value[chaiInspect](options);
    }
    if (nodeInspect in value && typeof value[nodeInspect] === "function") {
      return value[nodeInspect](options.depth, options);
    }
    if ("inspect" in value && typeof value.inspect === "function") {
      return value.inspect(options.depth, options);
    }
    if ("constructor" in value && constructorMap.has(value.constructor)) {
      return constructorMap.get(value.constructor)(value, options);
    }
    if (stringTagMap[type3]) {
      return stringTagMap[type3](value, options);
    }
    return "";
  }, "inspectCustom");
  var toString = Object.prototype.toString;
  function inspect(value, opts = {}) {
    const options = normaliseOptions(opts, inspect);
    const { customInspect } = options;
    let type3 = value === null ? "null" : typeof value;
    if (type3 === "object") {
      type3 = toString.call(value).slice(8, -1);
    }
    if (type3 in baseTypesMap) {
      return baseTypesMap[type3](value, options);
    }
    if (customInspect && value) {
      const output = inspectCustom(value, options, type3);
      if (output) {
        if (typeof output === "string")
          return output;
        return inspect(output, options);
      }
    }
    const proto = value ? Object.getPrototypeOf(value) : false;
    if (proto === Object.prototype || proto === null) {
      return inspectObject(value, options);
    }
    if (value && typeof HTMLElement === "function" && value instanceof HTMLElement) {
      return inspectHTML(value, options);
    }
    if ("constructor" in value) {
      if (value.constructor !== Object) {
        return inspectClass(value, options);
      }
      return inspectObject(value, options);
    }
    if (value === Object(value)) {
      return inspectObject(value, options);
    }
    return options.stylize(String(value), type3);
  }
  __name(inspect, "inspect");
  var config = {
    includeStack: false,
    showDiff: true,
    truncateThreshold: 40,
    useProxy: true,
    proxyExcludedKeys: ["then", "catch", "inspect", "toJSON"],
    deepEqual: null
  };
  function inspect2(obj, showHidden, depth, colors) {
    let options = {
      colors,
      depth: typeof depth === "undefined" ? 2 : depth,
      showHidden,
      truncate: config.truncateThreshold ? config.truncateThreshold : Infinity
    };
    return inspect(obj, options);
  }
  __name(inspect2, "inspect");
  function objDisplay(obj) {
    let str = inspect2(obj), type3 = Object.prototype.toString.call(obj);
    if (config.truncateThreshold && str.length >= config.truncateThreshold) {
      if (type3 === "[object Function]") {
        return !obj.name || obj.name === "" ? "[Function]" : "[Function: " + obj.name + "]";
      } else if (type3 === "[object Array]") {
        return "[ Array(" + obj.length + ") ]";
      } else if (type3 === "[object Object]") {
        let keys = Object.keys(obj), kstr = keys.length > 2 ? keys.splice(0, 2).join(", ") + ", ..." : keys.join(", ");
        return "{ Object (" + kstr + ") }";
      } else {
        return str;
      }
    } else {
      return str;
    }
  }
  __name(objDisplay, "objDisplay");
  function getMessage2(obj, args) {
    let negate = flag(obj, "negate");
    let val = flag(obj, "object");
    let expected = args[3];
    let actual = getActual(obj, args);
    let msg = negate ? args[2] : args[1];
    let flagMsg = flag(obj, "message");
    if (typeof msg === "function")
      msg = msg();
    msg = msg || "";
    msg = msg.replace(/#\{this\}/g, function() {
      return objDisplay(val);
    }).replace(/#\{act\}/g, function() {
      return objDisplay(actual);
    }).replace(/#\{exp\}/g, function() {
      return objDisplay(expected);
    });
    return flagMsg ? flagMsg + ": " + msg : msg;
  }
  __name(getMessage2, "getMessage");
  function transferFlags(assertion, object, includeAll) {
    let flags = assertion.__flags || (assertion.__flags = /* @__PURE__ */ Object.create(null));
    if (!object.__flags) {
      object.__flags = /* @__PURE__ */ Object.create(null);
    }
    includeAll = arguments.length === 3 ? includeAll : true;
    for (let flag3 in flags) {
      if (includeAll || flag3 !== "object" && flag3 !== "ssfi" && flag3 !== "lockSsfi" && flag3 != "message") {
        object.__flags[flag3] = flags[flag3];
      }
    }
  }
  __name(transferFlags, "transferFlags");
  function type2(obj) {
    if (typeof obj === "undefined") {
      return "undefined";
    }
    if (obj === null) {
      return "null";
    }
    const stringTag = obj[Symbol.toStringTag];
    if (typeof stringTag === "string") {
      return stringTag;
    }
    const sliceStart = 8;
    const sliceEnd = -1;
    return Object.prototype.toString.call(obj).slice(sliceStart, sliceEnd);
  }
  __name(type2, "type");
  function FakeMap() {
    this._key = "chai/deep-eql__" + Math.random() + Date.now();
  }
  __name(FakeMap, "FakeMap");
  FakeMap.prototype = {
    get: /* @__PURE__ */ __name(function get(key) {
      return key[this._key];
    }, "get"),
    set: /* @__PURE__ */ __name(function set(key, value) {
      if (Object.isExtensible(key)) {
        Object.defineProperty(key, this._key, {
          value,
          configurable: true
        });
      }
    }, "set")
  };
  var MemoizeMap = typeof WeakMap === "function" ? WeakMap : FakeMap;
  function memoizeCompare(leftHandOperand, rightHandOperand, memoizeMap) {
    if (!memoizeMap || isPrimitive(leftHandOperand) || isPrimitive(rightHandOperand)) {
      return null;
    }
    var leftHandMap = memoizeMap.get(leftHandOperand);
    if (leftHandMap) {
      var result = leftHandMap.get(rightHandOperand);
      if (typeof result === "boolean") {
        return result;
      }
    }
    return null;
  }
  __name(memoizeCompare, "memoizeCompare");
  function memoizeSet(leftHandOperand, rightHandOperand, memoizeMap, result) {
    if (!memoizeMap || isPrimitive(leftHandOperand) || isPrimitive(rightHandOperand)) {
      return;
    }
    var leftHandMap = memoizeMap.get(leftHandOperand);
    if (leftHandMap) {
      leftHandMap.set(rightHandOperand, result);
    } else {
      leftHandMap = new MemoizeMap;
      leftHandMap.set(rightHandOperand, result);
      memoizeMap.set(leftHandOperand, leftHandMap);
    }
  }
  __name(memoizeSet, "memoizeSet");
  var deep_eql_default = deepEqual;
  function deepEqual(leftHandOperand, rightHandOperand, options) {
    if (options && options.comparator) {
      return extensiveDeepEqual(leftHandOperand, rightHandOperand, options);
    }
    var simpleResult = simpleEqual(leftHandOperand, rightHandOperand);
    if (simpleResult !== null) {
      return simpleResult;
    }
    return extensiveDeepEqual(leftHandOperand, rightHandOperand, options);
  }
  __name(deepEqual, "deepEqual");
  function simpleEqual(leftHandOperand, rightHandOperand) {
    if (leftHandOperand === rightHandOperand) {
      return leftHandOperand !== 0 || 1 / leftHandOperand === 1 / rightHandOperand;
    }
    if (leftHandOperand !== leftHandOperand && rightHandOperand !== rightHandOperand) {
      return true;
    }
    if (isPrimitive(leftHandOperand) || isPrimitive(rightHandOperand)) {
      return false;
    }
    return null;
  }
  __name(simpleEqual, "simpleEqual");
  function extensiveDeepEqual(leftHandOperand, rightHandOperand, options) {
    options = options || {};
    options.memoize = options.memoize === false ? false : options.memoize || new MemoizeMap;
    var comparator = options && options.comparator;
    var memoizeResultLeft = memoizeCompare(leftHandOperand, rightHandOperand, options.memoize);
    if (memoizeResultLeft !== null) {
      return memoizeResultLeft;
    }
    var memoizeResultRight = memoizeCompare(rightHandOperand, leftHandOperand, options.memoize);
    if (memoizeResultRight !== null) {
      return memoizeResultRight;
    }
    if (comparator) {
      var comparatorResult = comparator(leftHandOperand, rightHandOperand);
      if (comparatorResult === false || comparatorResult === true) {
        memoizeSet(leftHandOperand, rightHandOperand, options.memoize, comparatorResult);
        return comparatorResult;
      }
      var simpleResult = simpleEqual(leftHandOperand, rightHandOperand);
      if (simpleResult !== null) {
        return simpleResult;
      }
    }
    var leftHandType = type2(leftHandOperand);
    if (leftHandType !== type2(rightHandOperand)) {
      memoizeSet(leftHandOperand, rightHandOperand, options.memoize, false);
      return false;
    }
    memoizeSet(leftHandOperand, rightHandOperand, options.memoize, true);
    var result = extensiveDeepEqualByType(leftHandOperand, rightHandOperand, leftHandType, options);
    memoizeSet(leftHandOperand, rightHandOperand, options.memoize, result);
    return result;
  }
  __name(extensiveDeepEqual, "extensiveDeepEqual");
  function extensiveDeepEqualByType(leftHandOperand, rightHandOperand, leftHandType, options) {
    switch (leftHandType) {
      case "String":
      case "Number":
      case "Boolean":
      case "Date":
        return deepEqual(leftHandOperand.valueOf(), rightHandOperand.valueOf());
      case "Promise":
      case "Symbol":
      case "function":
      case "WeakMap":
      case "WeakSet":
        return leftHandOperand === rightHandOperand;
      case "Error":
        return keysEqual(leftHandOperand, rightHandOperand, ["name", "message", "code"], options);
      case "Arguments":
      case "Int8Array":
      case "Uint8Array":
      case "Uint8ClampedArray":
      case "Int16Array":
      case "Uint16Array":
      case "Int32Array":
      case "Uint32Array":
      case "Float32Array":
      case "Float64Array":
      case "Array":
        return iterableEqual(leftHandOperand, rightHandOperand, options);
      case "RegExp":
        return regexpEqual(leftHandOperand, rightHandOperand);
      case "Generator":
        return generatorEqual(leftHandOperand, rightHandOperand, options);
      case "DataView":
        return iterableEqual(new Uint8Array(leftHandOperand.buffer), new Uint8Array(rightHandOperand.buffer), options);
      case "ArrayBuffer":
        return iterableEqual(new Uint8Array(leftHandOperand), new Uint8Array(rightHandOperand), options);
      case "Set":
        return entriesEqual(leftHandOperand, rightHandOperand, options);
      case "Map":
        return entriesEqual(leftHandOperand, rightHandOperand, options);
      case "Temporal.PlainDate":
      case "Temporal.PlainTime":
      case "Temporal.PlainDateTime":
      case "Temporal.Instant":
      case "Temporal.ZonedDateTime":
      case "Temporal.PlainYearMonth":
      case "Temporal.PlainMonthDay":
        return leftHandOperand.equals(rightHandOperand);
      case "Temporal.Duration":
        return leftHandOperand.total("nanoseconds") === rightHandOperand.total("nanoseconds");
      case "Temporal.TimeZone":
      case "Temporal.Calendar":
        return leftHandOperand.toString() === rightHandOperand.toString();
      default:
        return objectEqual(leftHandOperand, rightHandOperand, options);
    }
  }
  __name(extensiveDeepEqualByType, "extensiveDeepEqualByType");
  function regexpEqual(leftHandOperand, rightHandOperand) {
    return leftHandOperand.toString() === rightHandOperand.toString();
  }
  __name(regexpEqual, "regexpEqual");
  function entriesEqual(leftHandOperand, rightHandOperand, options) {
    try {
      if (leftHandOperand.size !== rightHandOperand.size) {
        return false;
      }
      if (leftHandOperand.size === 0) {
        return true;
      }
    } catch (sizeError) {
      return false;
    }
    var leftHandItems = [];
    var rightHandItems = [];
    leftHandOperand.forEach(/* @__PURE__ */ __name(function gatherEntries(key, value) {
      leftHandItems.push([key, value]);
    }, "gatherEntries"));
    rightHandOperand.forEach(/* @__PURE__ */ __name(function gatherEntries(key, value) {
      rightHandItems.push([key, value]);
    }, "gatherEntries"));
    return iterableEqual(leftHandItems.sort(), rightHandItems.sort(), options);
  }
  __name(entriesEqual, "entriesEqual");
  function iterableEqual(leftHandOperand, rightHandOperand, options) {
    var length = leftHandOperand.length;
    if (length !== rightHandOperand.length) {
      return false;
    }
    if (length === 0) {
      return true;
    }
    var index = -1;
    while (++index < length) {
      if (deepEqual(leftHandOperand[index], rightHandOperand[index], options) === false) {
        return false;
      }
    }
    return true;
  }
  __name(iterableEqual, "iterableEqual");
  function generatorEqual(leftHandOperand, rightHandOperand, options) {
    return iterableEqual(getGeneratorEntries(leftHandOperand), getGeneratorEntries(rightHandOperand), options);
  }
  __name(generatorEqual, "generatorEqual");
  function hasIteratorFunction(target) {
    return typeof Symbol !== "undefined" && typeof target === "object" && typeof Symbol.iterator !== "undefined" && typeof target[Symbol.iterator] === "function";
  }
  __name(hasIteratorFunction, "hasIteratorFunction");
  function getIteratorEntries(target) {
    if (hasIteratorFunction(target)) {
      try {
        return getGeneratorEntries(target[Symbol.iterator]());
      } catch (iteratorError) {
        return [];
      }
    }
    return [];
  }
  __name(getIteratorEntries, "getIteratorEntries");
  function getGeneratorEntries(generator) {
    var generatorResult = generator.next();
    var accumulator = [generatorResult.value];
    while (generatorResult.done === false) {
      generatorResult = generator.next();
      accumulator.push(generatorResult.value);
    }
    return accumulator;
  }
  __name(getGeneratorEntries, "getGeneratorEntries");
  function getEnumerableKeys(target) {
    var keys = [];
    for (var key in target) {
      keys.push(key);
    }
    return keys;
  }
  __name(getEnumerableKeys, "getEnumerableKeys");
  function getEnumerableSymbols(target) {
    var keys = [];
    var allKeys = Object.getOwnPropertySymbols(target);
    for (var i = 0;i < allKeys.length; i += 1) {
      var key = allKeys[i];
      if (Object.getOwnPropertyDescriptor(target, key).enumerable) {
        keys.push(key);
      }
    }
    return keys;
  }
  __name(getEnumerableSymbols, "getEnumerableSymbols");
  function keysEqual(leftHandOperand, rightHandOperand, keys, options) {
    var length = keys.length;
    if (length === 0) {
      return true;
    }
    for (var i = 0;i < length; i += 1) {
      if (deepEqual(leftHandOperand[keys[i]], rightHandOperand[keys[i]], options) === false) {
        return false;
      }
    }
    return true;
  }
  __name(keysEqual, "keysEqual");
  function objectEqual(leftHandOperand, rightHandOperand, options) {
    var leftHandKeys = getEnumerableKeys(leftHandOperand);
    var rightHandKeys = getEnumerableKeys(rightHandOperand);
    var leftHandSymbols = getEnumerableSymbols(leftHandOperand);
    var rightHandSymbols = getEnumerableSymbols(rightHandOperand);
    leftHandKeys = leftHandKeys.concat(leftHandSymbols);
    rightHandKeys = rightHandKeys.concat(rightHandSymbols);
    if (leftHandKeys.length && leftHandKeys.length === rightHandKeys.length) {
      if (iterableEqual(mapSymbols(leftHandKeys).sort(), mapSymbols(rightHandKeys).sort()) === false) {
        return false;
      }
      return keysEqual(leftHandOperand, rightHandOperand, leftHandKeys, options);
    }
    var leftHandEntries = getIteratorEntries(leftHandOperand);
    var rightHandEntries = getIteratorEntries(rightHandOperand);
    if (leftHandEntries.length && leftHandEntries.length === rightHandEntries.length) {
      leftHandEntries.sort();
      rightHandEntries.sort();
      return iterableEqual(leftHandEntries, rightHandEntries, options);
    }
    if (leftHandKeys.length === 0 && leftHandEntries.length === 0 && rightHandKeys.length === 0 && rightHandEntries.length === 0) {
      return true;
    }
    return false;
  }
  __name(objectEqual, "objectEqual");
  function isPrimitive(value) {
    return value === null || typeof value !== "object";
  }
  __name(isPrimitive, "isPrimitive");
  function mapSymbols(arr) {
    return arr.map(/* @__PURE__ */ __name(function mapSymbol(entry) {
      if (typeof entry === "symbol") {
        return entry.toString();
      }
      return entry;
    }, "mapSymbol"));
  }
  __name(mapSymbols, "mapSymbols");
  function hasProperty(obj, name) {
    if (typeof obj === "undefined" || obj === null) {
      return false;
    }
    return name in Object(obj);
  }
  __name(hasProperty, "hasProperty");
  function parsePath(path) {
    const str = path.replace(/([^\\])\[/g, "$1.[");
    const parts = str.match(/(\\\.|[^.]+?)+/g);
    return parts.map((value) => {
      if (value === "constructor" || value === "__proto__" || value === "prototype") {
        return {};
      }
      const regexp = /^\[(\d+)\]$/;
      const mArr = regexp.exec(value);
      let parsed = null;
      if (mArr) {
        parsed = { i: parseFloat(mArr[1]) };
      } else {
        parsed = { p: value.replace(/\\([.[\]])/g, "$1") };
      }
      return parsed;
    });
  }
  __name(parsePath, "parsePath");
  function internalGetPathValue(obj, parsed, pathDepth) {
    let temporaryValue = obj;
    let res = null;
    pathDepth = typeof pathDepth === "undefined" ? parsed.length : pathDepth;
    for (let i = 0;i < pathDepth; i++) {
      const part = parsed[i];
      if (temporaryValue) {
        if (typeof part.p === "undefined") {
          temporaryValue = temporaryValue[part.i];
        } else {
          temporaryValue = temporaryValue[part.p];
        }
        if (i === pathDepth - 1) {
          res = temporaryValue;
        }
      }
    }
    return res;
  }
  __name(internalGetPathValue, "internalGetPathValue");
  function getPathInfo(obj, path) {
    const parsed = parsePath(path);
    const last = parsed[parsed.length - 1];
    const info = {
      parent: parsed.length > 1 ? internalGetPathValue(obj, parsed, parsed.length - 1) : obj,
      name: last.p || last.i,
      value: internalGetPathValue(obj, parsed)
    };
    info.exists = hasProperty(info.parent, info.name);
    return info;
  }
  __name(getPathInfo, "getPathInfo");
  var Assertion = class _Assertion {
    static {
      __name(this, "Assertion");
    }
    __flags = {};
    constructor(obj, msg, ssfi, lockSsfi) {
      flag(this, "ssfi", ssfi || _Assertion);
      flag(this, "lockSsfi", lockSsfi);
      flag(this, "object", obj);
      flag(this, "message", msg);
      flag(this, "eql", config.deepEqual || deep_eql_default);
      return proxify(this);
    }
    static get includeStack() {
      console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead.");
      return config.includeStack;
    }
    static set includeStack(value) {
      console.warn("Assertion.includeStack is deprecated, use chai.config.includeStack instead.");
      config.includeStack = value;
    }
    static get showDiff() {
      console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead.");
      return config.showDiff;
    }
    static set showDiff(value) {
      console.warn("Assertion.showDiff is deprecated, use chai.config.showDiff instead.");
      config.showDiff = value;
    }
    static addProperty(name, fn) {
      addProperty(this.prototype, name, fn);
    }
    static addMethod(name, fn) {
      addMethod(this.prototype, name, fn);
    }
    static addChainableMethod(name, fn, chainingBehavior) {
      addChainableMethod(this.prototype, name, fn, chainingBehavior);
    }
    static overwriteProperty(name, fn) {
      overwriteProperty(this.prototype, name, fn);
    }
    static overwriteMethod(name, fn) {
      overwriteMethod(this.prototype, name, fn);
    }
    static overwriteChainableMethod(name, fn, chainingBehavior) {
      overwriteChainableMethod(this.prototype, name, fn, chainingBehavior);
    }
    assert(_expr, msg, _negateMsg, expected, _actual, showDiff) {
      const ok = test(this, arguments);
      if (showDiff !== false)
        showDiff = true;
      if (expected === undefined && _actual === undefined)
        showDiff = false;
      if (config.showDiff !== true)
        showDiff = false;
      if (!ok) {
        msg = getMessage2(this, arguments);
        const actual = getActual(this, arguments);
        const assertionErrorObjectProperties = {
          actual,
          expected,
          showDiff
        };
        const operator = getOperator(this, arguments);
        if (operator) {
          assertionErrorObjectProperties.operator = operator;
        }
        throw new AssertionError(msg, assertionErrorObjectProperties, config.includeStack ? this.assert : flag(this, "ssfi"));
      }
    }
    get _obj() {
      return flag(this, "object");
    }
    set _obj(val) {
      flag(this, "object", val);
    }
  };
  function isProxyEnabled() {
    return config.useProxy && typeof Proxy !== "undefined" && typeof Reflect !== "undefined";
  }
  __name(isProxyEnabled, "isProxyEnabled");
  function addProperty(ctx, name, getter) {
    getter = getter === undefined ? function() {} : getter;
    Object.defineProperty(ctx, name, {
      get: /* @__PURE__ */ __name(function propertyGetter() {
        if (!isProxyEnabled() && !flag(this, "lockSsfi")) {
          flag(this, "ssfi", propertyGetter);
        }
        let result = getter.call(this);
        if (result !== undefined)
          return result;
        let newAssertion = new Assertion;
        transferFlags(this, newAssertion);
        return newAssertion;
      }, "propertyGetter"),
      configurable: true
    });
  }
  __name(addProperty, "addProperty");
  var fnLengthDesc = Object.getOwnPropertyDescriptor(function() {}, "length");
  function addLengthGuard(fn, assertionName, isChainable) {
    if (!fnLengthDesc.configurable)
      return fn;
    Object.defineProperty(fn, "length", {
      get: /* @__PURE__ */ __name(function() {
        if (isChainable) {
          throw Error("Invalid Chai property: " + assertionName + '.length. Due to a compatibility issue, "length" cannot directly follow "' + assertionName + '". Use "' + assertionName + '.lengthOf" instead.');
        }
        throw Error("Invalid Chai property: " + assertionName + '.length. See docs for proper usage of "' + assertionName + '".');
      }, "get")
    });
    return fn;
  }
  __name(addLengthGuard, "addLengthGuard");
  function getProperties(object) {
    let result = Object.getOwnPropertyNames(object);
    function addProperty2(property) {
      if (result.indexOf(property) === -1) {
        result.push(property);
      }
    }
    __name(addProperty2, "addProperty");
    let proto = Object.getPrototypeOf(object);
    while (proto !== null) {
      Object.getOwnPropertyNames(proto).forEach(addProperty2);
      proto = Object.getPrototypeOf(proto);
    }
    return result;
  }
  __name(getProperties, "getProperties");
  var builtins = ["__flags", "__methods", "_obj", "assert"];
  function proxify(obj, nonChainableMethodName) {
    if (!isProxyEnabled())
      return obj;
    return new Proxy(obj, {
      get: /* @__PURE__ */ __name(function proxyGetter(target, property) {
        if (typeof property === "string" && config.proxyExcludedKeys.indexOf(property) === -1 && !Reflect.has(target, property)) {
          if (nonChainableMethodName) {
            throw Error("Invalid Chai property: " + nonChainableMethodName + "." + property + '. See docs for proper usage of "' + nonChainableMethodName + '".');
          }
          let suggestion = null;
          let suggestionDistance = 4;
          getProperties(target).forEach(function(prop) {
            if (!Object.prototype.hasOwnProperty(prop) && builtins.indexOf(prop) === -1) {
              let dist = stringDistanceCapped(property, prop, suggestionDistance);
              if (dist < suggestionDistance) {
                suggestion = prop;
                suggestionDistance = dist;
              }
            }
          });
          if (suggestion !== null) {
            throw Error("Invalid Chai property: " + property + '. Did you mean "' + suggestion + '"?');
          } else {
            throw Error("Invalid Chai property: " + property);
          }
        }
        if (builtins.indexOf(property) === -1 && !flag(target, "lockSsfi")) {
          flag(target, "ssfi", proxyGetter);
        }
        return Reflect.get(target, property);
      }, "proxyGetter")
    });
  }
  __name(proxify, "proxify");
  function stringDistanceCapped(strA, strB, cap) {
    if (Math.abs(strA.length - strB.length) >= cap) {
      return cap;
    }
    let memo = [];
    for (let i = 0;i <= strA.length; i++) {
      memo[i] = Array(strB.length + 1).fill(0);
      memo[i][0] = i;
    }
    for (let j = 0;j < strB.length; j++) {
      memo[0][j] = j;
    }
    for (let i = 1;i <= strA.length; i++) {
      let ch = strA.charCodeAt(i - 1);
      for (let j = 1;j <= strB.length; j++) {
        if (Math.abs(i - j) >= cap) {
          memo[i][j] = cap;
          continue;
        }
        memo[i][j] = Math.min(memo[i - 1][j] + 1, memo[i][j - 1] + 1, memo[i - 1][j - 1] + (ch === strB.charCodeAt(j - 1) ? 0 : 1));
      }
    }
    return memo[strA.length][strB.length];
  }
  __name(stringDistanceCapped, "stringDistanceCapped");
  function addMethod(ctx, name, method) {
    let methodWrapper = /* @__PURE__ */ __name(function() {
      if (!flag(this, "lockSsfi")) {
        flag(this, "ssfi", methodWrapper);
      }
      let result = method.apply(this, arguments);
      if (result !== undefined)
        return result;
      let newAssertion = new Assertion;
      transferFlags(this, newAssertion);
      return newAssertion;
    }, "methodWrapper");
    addLengthGuard(methodWrapper, name, false);
    ctx[name] = proxify(methodWrapper, name);
  }
  __name(addMethod, "addMethod");
  function overwriteProperty(ctx, name, getter) {
    let _get = Object.getOwnPropertyDescriptor(ctx, name), _super = /* @__PURE__ */ __name(function() {}, "_super");
    if (_get && typeof _get.get === "function")
      _super = _get.get;
    Object.defineProperty(ctx, name, {
      get: /* @__PURE__ */ __name(function overwritingPropertyGetter() {
        if (!isProxyEnabled() && !flag(this, "lockSsfi")) {
          flag(this, "ssfi", overwritingPropertyGetter);
        }
        let origLockSsfi = flag(this, "lockSsfi");
        flag(this, "lockSsfi", true);
        let result = getter(_super).call(this);
        flag(this, "lockSsfi", origLockSsfi);
        if (result !== undefined) {
          return result;
        }
        let newAssertion = new Assertion;
        transferFlags(this, newAssertion);
        return newAssertion;
      }, "overwritingPropertyGetter"),
      configurable: true
    });
  }
  __name(overwriteProperty, "overwriteProperty");
  function overwriteMethod(ctx, name, method) {
    let _method = ctx[name], _super = /* @__PURE__ */ __name(function() {
      throw new Error(name + " is not a function");
    }, "_super");
    if (_method && typeof _method === "function")
      _super = _method;
    let overwritingMethodWrapper = /* @__PURE__ */ __name(function() {
      if (!flag(this, "lockSsfi")) {
        flag(this, "ssfi", overwritingMethodWrapper);
      }
      let origLockSsfi = flag(this, "lockSsfi");
      flag(this, "lockSsfi", true);
      let result = method(_super).apply(this, arguments);
      flag(this, "lockSsfi", origLockSsfi);
      if (result !== undefined) {
        return result;
      }
      let newAssertion = new Assertion;
      transferFlags(this, newAssertion);
      return newAssertion;
    }, "overwritingMethodWrapper");
    addLengthGuard(overwritingMethodWrapper, name, false);
    ctx[name] = proxify(overwritingMethodWrapper, name);
  }
  __name(overwriteMethod, "overwriteMethod");
  var canSetPrototype = typeof Object.setPrototypeOf === "function";
  var testFn = /* @__PURE__ */ __name(function() {}, "testFn");
  var excludeNames = Object.getOwnPropertyNames(testFn).filter(function(name) {
    let propDesc = Object.getOwnPropertyDescriptor(testFn, name);
    if (typeof propDesc !== "object")
      return true;
    return !propDesc.configurable;
  });
  var call = Function.prototype.call;
  var apply = Function.prototype.apply;
  function addChainableMethod(ctx, name, method, chainingBehavior) {
    if (typeof chainingBehavior !== "function") {
      chainingBehavior = /* @__PURE__ */ __name(function() {}, "chainingBehavior");
    }
    let chainableBehavior = {
      method,
      chainingBehavior
    };
    if (!ctx.__methods) {
      ctx.__methods = {};
    }
    ctx.__methods[name] = chainableBehavior;
    Object.defineProperty(ctx, name, {
      get: /* @__PURE__ */ __name(function chainableMethodGetter() {
        chainableBehavior.chainingBehavior.call(this);
        let chainableMethodWrapper = /* @__PURE__ */ __name(function() {
          if (!flag(this, "lockSsfi")) {
            flag(this, "ssfi", chainableMethodWrapper);
          }
          let result = chainableBehavior.method.apply(this, arguments);
          if (result !== undefined) {
            return result;
          }
          let newAssertion = new Assertion;
          transferFlags(this, newAssertion);
          return newAssertion;
        }, "chainableMethodWrapper");
        addLengthGuard(chainableMethodWrapper, name, true);
        if (canSetPrototype) {
          let prototype = Object.create(this);
          prototype.call = call;
          prototype.apply = apply;
          Object.setPrototypeOf(chainableMethodWrapper, prototype);
        } else {
          let asserterNames = Object.getOwnPropertyNames(ctx);
          asserterNames.forEach(function(asserterName) {
            if (excludeNames.indexOf(asserterName) !== -1) {
              return;
            }
            let pd = Object.getOwnPropertyDescriptor(ctx, asserterName);
            Object.defineProperty(chainableMethodWrapper, asserterName, pd);
          });
        }
        transferFlags(this, chainableMethodWrapper);
        return proxify(chainableMethodWrapper);
      }, "chainableMethodGetter"),
      configurable: true
    });
  }
  __name(addChainableMethod, "addChainableMethod");
  function overwriteChainableMethod(ctx, name, method, chainingBehavior) {
    let chainableBehavior = ctx.__methods[name];
    let _chainingBehavior = chainableBehavior.chainingBehavior;
    chainableBehavior.chainingBehavior = /* @__PURE__ */ __name(function overwritingChainableMethodGetter() {
      let result = chainingBehavior(_chainingBehavior).call(this);
      if (result !== undefined) {
        return result;
      }
      let newAssertion = new Assertion;
      transferFlags(this, newAssertion);
      return newAssertion;
    }, "overwritingChainableMethodGetter");
    let _method = chainableBehavior.method;
    chainableBehavior.method = /* @__PURE__ */ __name(function overwritingChainableMethodWrapper() {
      let result = method(_method).apply(this, arguments);
      if (result !== undefined) {
        return result;
      }
      let newAssertion = new Assertion;
      transferFlags(this, newAssertion);
      return newAssertion;
    }, "overwritingChainableMethodWrapper");
  }
  __name(overwriteChainableMethod, "overwriteChainableMethod");
  function compareByInspect(a, b) {
    return inspect2(a) < inspect2(b) ? -1 : 1;
  }
  __name(compareByInspect, "compareByInspect");
  function getOwnEnumerablePropertySymbols(obj) {
    if (typeof Object.getOwnPropertySymbols !== "function")
      return [];
    return Object.getOwnPropertySymbols(obj).filter(function(sym) {
      return Object.getOwnPropertyDescriptor(obj, sym).enumerable;
    });
  }
  __name(getOwnEnumerablePropertySymbols, "getOwnEnumerablePropertySymbols");
  function getOwnEnumerableProperties(obj) {
    return Object.keys(obj).concat(getOwnEnumerablePropertySymbols(obj));
  }
  __name(getOwnEnumerableProperties, "getOwnEnumerableProperties");
  var isNaN2 = Number.isNaN;
  function isObjectType(obj) {
    let objectType = type(obj);
    let objectTypes = ["Array", "Object", "Function"];
    return objectTypes.indexOf(objectType) !== -1;
  }
  __name(isObjectType, "isObjectType");
  function getOperator(obj, args) {
    let operator = flag(obj, "operator");
    let negate = flag(obj, "negate");
    let expected = args[3];
    let msg = negate ? args[2] : args[1];
    if (operator) {
      return operator;
    }
    if (typeof msg === "function")
      msg = msg();
    msg = msg || "";
    if (!msg) {
      return;
    }
    if (/\shave\s/.test(msg)) {
      return;
    }
    let isObject = isObjectType(expected);
    if (/\snot\s/.test(msg)) {
      return isObject ? "notDeepStrictEqual" : "notStrictEqual";
    }
    return isObject ? "deepStrictEqual" : "strictEqual";
  }
  __name(getOperator, "getOperator");
  function getName(fn) {
    return fn.name;
  }
  __name(getName, "getName");
  function isRegExp2(obj) {
    return Object.prototype.toString.call(obj) === "[object RegExp]";
  }
  __name(isRegExp2, "isRegExp");
  function isNumeric(obj) {
    return ["Number", "BigInt"].includes(type(obj));
  }
  __name(isNumeric, "isNumeric");
  var { flag: flag2 } = utils_exports;
  [
    "to",
    "be",
    "been",
    "is",
    "and",
    "has",
    "have",
    "with",
    "that",
    "which",
    "at",
    "of",
    "same",
    "but",
    "does",
    "still",
    "also"
  ].forEach(function(chain) {
    Assertion.addProperty(chain);
  });
  Assertion.addProperty("not", function() {
    flag2(this, "negate", true);
  });
  Assertion.addProperty("deep", function() {
    flag2(this, "deep", true);
  });
  Assertion.addProperty("nested", function() {
    flag2(this, "nested", true);
  });
  Assertion.addProperty("own", function() {
    flag2(this, "own", true);
  });
  Assertion.addProperty("ordered", function() {
    flag2(this, "ordered", true);
  });
  Assertion.addProperty("any", function() {
    flag2(this, "any", true);
    flag2(this, "all", false);
  });
  Assertion.addProperty("all", function() {
    flag2(this, "all", true);
    flag2(this, "any", false);
  });
  var functionTypes = {
    function: [
      "function",
      "asyncfunction",
      "generatorfunction",
      "asyncgeneratorfunction"
    ],
    asyncfunction: ["asyncfunction", "asyncgeneratorfunction"],
    generatorfunction: ["generatorfunction", "asyncgeneratorfunction"],
    asyncgeneratorfunction: ["asyncgeneratorfunction"]
  };
  function an(type3, msg) {
    if (msg)
      flag2(this, "message", msg);
    type3 = type3.toLowerCase();
    let obj = flag2(this, "object"), article = ~["a", "e", "i", "o", "u"].indexOf(type3.charAt(0)) ? "an " : "a ";
    const detectedType = type(obj).toLowerCase();
    if (functionTypes["function"].includes(type3)) {
      this.assert(functionTypes[type3].includes(detectedType), "expected #{this} to be " + article + type3, "expected #{this} not to be " + article + type3);
    } else {
      this.assert(type3 === detectedType, "expected #{this} to be " + article + type3, "expected #{this} not to be " + article + type3);
    }
  }
  __name(an, "an");
  Assertion.addChainableMethod("an", an);
  Assertion.addChainableMethod("a", an);
  function SameValueZero(a, b) {
    return isNaN2(a) && isNaN2(b) || a === b;
  }
  __name(SameValueZero, "SameValueZero");
  function includeChainingBehavior() {
    flag2(this, "contains", true);
  }
  __name(includeChainingBehavior, "includeChainingBehavior");
  function include(val, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), objType = type(obj).toLowerCase(), flagMsg = flag2(this, "message"), negate = flag2(this, "negate"), ssfi = flag2(this, "ssfi"), isDeep = flag2(this, "deep"), descriptor = isDeep ? "deep " : "", isEql = isDeep ? flag2(this, "eql") : SameValueZero;
    flagMsg = flagMsg ? flagMsg + ": " : "";
    let included = false;
    switch (objType) {
      case "string":
        included = obj.indexOf(val) !== -1;
        break;
      case "weakset":
        if (isDeep) {
          throw new AssertionError(flagMsg + "unable to use .deep.include with WeakSet", undefined, ssfi);
        }
        included = obj.has(val);
        break;
      case "map":
        obj.forEach(function(item) {
          included = included || isEql(item, val);
        });
        break;
      case "set":
        if (isDeep) {
          obj.forEach(function(item) {
            included = included || isEql(item, val);
          });
        } else {
          included = obj.has(val);
        }
        break;
      case "array":
        if (isDeep) {
          included = obj.some(function(item) {
            return isEql(item, val);
          });
        } else {
          included = obj.indexOf(val) !== -1;
        }
        break;
      default: {
        if (val !== Object(val)) {
          throw new AssertionError(flagMsg + "the given combination of arguments (" + objType + " and " + type(val).toLowerCase() + ") is invalid for this assertion. You can use an array, a map, an object, a set, a string, or a weakset instead of a " + type(val).toLowerCase(), undefined, ssfi);
        }
        let props = Object.keys(val);
        let firstErr = null;
        let numErrs = 0;
        props.forEach(function(prop) {
          let propAssertion = new Assertion(obj);
          transferFlags(this, propAssertion, true);
          flag2(propAssertion, "lockSsfi", true);
          if (!negate || props.length === 1) {
            propAssertion.property(prop, val[prop]);
            return;
          }
          try {
            propAssertion.property(prop, val[prop]);
          } catch (err) {
            if (!check_error_exports.compatibleConstructor(err, AssertionError)) {
              throw err;
            }
            if (firstErr === null)
              firstErr = err;
            numErrs++;
          }
        }, this);
        if (negate && props.length > 1 && numErrs === props.length) {
          throw firstErr;
        }
        return;
      }
    }
    this.assert(included, "expected #{this} to " + descriptor + "include " + inspect2(val), "expected #{this} to not " + descriptor + "include " + inspect2(val));
  }
  __name(include, "include");
  Assertion.addChainableMethod("include", include, includeChainingBehavior);
  Assertion.addChainableMethod("contain", include, includeChainingBehavior);
  Assertion.addChainableMethod("contains", include, includeChainingBehavior);
  Assertion.addChainableMethod("includes", include, includeChainingBehavior);
  Assertion.addProperty("ok", function() {
    this.assert(flag2(this, "object"), "expected #{this} to be truthy", "expected #{this} to be falsy");
  });
  Assertion.addProperty("true", function() {
    this.assert(flag2(this, "object") === true, "expected #{this} to be true", "expected #{this} to be false", flag2(this, "negate") ? false : true);
  });
  Assertion.addProperty("numeric", function() {
    const object = flag2(this, "object");
    this.assert(["Number", "BigInt"].includes(type(object)), "expected #{this} to be numeric", "expected #{this} to not be numeric", flag2(this, "negate") ? false : true);
  });
  Assertion.addProperty("callable", function() {
    const val = flag2(this, "object");
    const ssfi = flag2(this, "ssfi");
    const message = flag2(this, "message");
    const msg = message ? `${message}: ` : "";
    const negate = flag2(this, "negate");
    const assertionMessage = negate ? `${msg}expected ${inspect2(val)} not to be a callable function` : `${msg}expected ${inspect2(val)} to be a callable function`;
    const isCallable = [
      "Function",
      "AsyncFunction",
      "GeneratorFunction",
      "AsyncGeneratorFunction"
    ].includes(type(val));
    if (isCallable && negate || !isCallable && !negate) {
      throw new AssertionError(assertionMessage, undefined, ssfi);
    }
  });
  Assertion.addProperty("false", function() {
    this.assert(flag2(this, "object") === false, "expected #{this} to be false", "expected #{this} to be true", flag2(this, "negate") ? true : false);
  });
  Assertion.addProperty("null", function() {
    this.assert(flag2(this, "object") === null, "expected #{this} to be null", "expected #{this} not to be null");
  });
  Assertion.addProperty("undefined", function() {
    this.assert(flag2(this, "object") === undefined, "expected #{this} to be undefined", "expected #{this} not to be undefined");
  });
  Assertion.addProperty("NaN", function() {
    this.assert(isNaN2(flag2(this, "object")), "expected #{this} to be NaN", "expected #{this} not to be NaN");
  });
  function assertExist() {
    let val = flag2(this, "object");
    this.assert(val !== null && val !== undefined, "expected #{this} to exist", "expected #{this} to not exist");
  }
  __name(assertExist, "assertExist");
  Assertion.addProperty("exist", assertExist);
  Assertion.addProperty("exists", assertExist);
  Assertion.addProperty("empty", function() {
    let val = flag2(this, "object"), ssfi = flag2(this, "ssfi"), flagMsg = flag2(this, "message"), itemsCount;
    flagMsg = flagMsg ? flagMsg + ": " : "";
    switch (type(val).toLowerCase()) {
      case "array":
      case "string":
        itemsCount = val.length;
        break;
      case "map":
      case "set":
        itemsCount = val.size;
        break;
      case "weakmap":
      case "weakset":
        throw new AssertionError(flagMsg + ".empty was passed a weak collection", undefined, ssfi);
      case "function": {
        const msg = flagMsg + ".empty was passed a function " + getName(val);
        throw new AssertionError(msg.trim(), undefined, ssfi);
      }
      default:
        if (val !== Object(val)) {
          throw new AssertionError(flagMsg + ".empty was passed non-string primitive " + inspect2(val), undefined, ssfi);
        }
        itemsCount = Object.keys(val).length;
    }
    this.assert(itemsCount === 0, "expected #{this} to be empty", "expected #{this} not to be empty");
  });
  function checkArguments() {
    let obj = flag2(this, "object"), type3 = type(obj);
    this.assert(type3 === "Arguments", "expected #{this} to be arguments but got " + type3, "expected #{this} to not be arguments");
  }
  __name(checkArguments, "checkArguments");
  Assertion.addProperty("arguments", checkArguments);
  Assertion.addProperty("Arguments", checkArguments);
  function assertEqual(val, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object");
    if (flag2(this, "deep")) {
      let prevLockSsfi = flag2(this, "lockSsfi");
      flag2(this, "lockSsfi", true);
      this.eql(val);
      flag2(this, "lockSsfi", prevLockSsfi);
    } else {
      this.assert(val === obj, "expected #{this} to equal #{exp}", "expected #{this} to not equal #{exp}", val, this._obj, true);
    }
  }
  __name(assertEqual, "assertEqual");
  Assertion.addMethod("equal", assertEqual);
  Assertion.addMethod("equals", assertEqual);
  Assertion.addMethod("eq", assertEqual);
  function assertEql(obj, msg) {
    if (msg)
      flag2(this, "message", msg);
    let eql = flag2(this, "eql");
    this.assert(eql(obj, flag2(this, "object")), "expected #{this} to deeply equal #{exp}", "expected #{this} to not deeply equal #{exp}", obj, this._obj, true);
  }
  __name(assertEql, "assertEql");
  Assertion.addMethod("eql", assertEql);
  Assertion.addMethod("eqls", assertEql);
  function assertAbove(n, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), doLength = flag2(this, "doLength"), flagMsg = flag2(this, "message"), msgPrefix = flagMsg ? flagMsg + ": " : "", ssfi = flag2(this, "ssfi"), objType = type(obj).toLowerCase(), nType = type(n).toLowerCase();
    if (doLength && objType !== "map" && objType !== "set") {
      new Assertion(obj, flagMsg, ssfi, true).to.have.property("length");
    }
    if (!doLength && objType === "date" && nType !== "date") {
      throw new AssertionError(msgPrefix + "the argument to above must be a date", undefined, ssfi);
    } else if (!isNumeric(n) && (doLength || isNumeric(obj))) {
      throw new AssertionError(msgPrefix + "the argument to above must be a number", undefined, ssfi);
    } else if (!doLength && objType !== "date" && !isNumeric(obj)) {
      let printObj = objType === "string" ? "'" + obj + "'" : obj;
      throw new AssertionError(msgPrefix + "expected " + printObj + " to be a number or a date", undefined, ssfi);
    }
    if (doLength) {
      let descriptor = "length", itemsCount;
      if (objType === "map" || objType === "set") {
        descriptor = "size";
        itemsCount = obj.size;
      } else {
        itemsCount = obj.length;
      }
      this.assert(itemsCount > n, "expected #{this} to have a " + descriptor + " above #{exp} but got #{act}", "expected #{this} to not have a " + descriptor + " above #{exp}", n, itemsCount);
    } else {
      this.assert(obj > n, "expected #{this} to be above #{exp}", "expected #{this} to be at most #{exp}", n);
    }
  }
  __name(assertAbove, "assertAbove");
  Assertion.addMethod("above", assertAbove);
  Assertion.addMethod("gt", assertAbove);
  Assertion.addMethod("greaterThan", assertAbove);
  function assertLeast(n, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), doLength = flag2(this, "doLength"), flagMsg = flag2(this, "message"), msgPrefix = flagMsg ? flagMsg + ": " : "", ssfi = flag2(this, "ssfi"), objType = type(obj).toLowerCase(), nType = type(n).toLowerCase(), errorMessage, shouldThrow = true;
    if (doLength && objType !== "map" && objType !== "set") {
      new Assertion(obj, flagMsg, ssfi, true).to.have.property("length");
    }
    if (!doLength && objType === "date" && nType !== "date") {
      errorMessage = msgPrefix + "the argument to least must be a date";
    } else if (!isNumeric(n) && (doLength || isNumeric(obj))) {
      errorMessage = msgPrefix + "the argument to least must be a number";
    } else if (!doLength && objType !== "date" && !isNumeric(obj)) {
      let printObj = objType === "string" ? "'" + obj + "'" : obj;
      errorMessage = msgPrefix + "expected " + printObj + " to be a number or a date";
    } else {
      shouldThrow = false;
    }
    if (shouldThrow) {
      throw new AssertionError(errorMessage, undefined, ssfi);
    }
    if (doLength) {
      let descriptor = "length", itemsCount;
      if (objType === "map" || objType === "set") {
        descriptor = "size";
        itemsCount = obj.size;
      } else {
        itemsCount = obj.length;
      }
      this.assert(itemsCount >= n, "expected #{this} to have a " + descriptor + " at least #{exp} but got #{act}", "expected #{this} to have a " + descriptor + " below #{exp}", n, itemsCount);
    } else {
      this.assert(obj >= n, "expected #{this} to be at least #{exp}", "expected #{this} to be below #{exp}", n);
    }
  }
  __name(assertLeast, "assertLeast");
  Assertion.addMethod("least", assertLeast);
  Assertion.addMethod("gte", assertLeast);
  Assertion.addMethod("greaterThanOrEqual", assertLeast);
  function assertBelow(n, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), doLength = flag2(this, "doLength"), flagMsg = flag2(this, "message"), msgPrefix = flagMsg ? flagMsg + ": " : "", ssfi = flag2(this, "ssfi"), objType = type(obj).toLowerCase(), nType = type(n).toLowerCase(), errorMessage, shouldThrow = true;
    if (doLength && objType !== "map" && objType !== "set") {
      new Assertion(obj, flagMsg, ssfi, true).to.have.property("length");
    }
    if (!doLength && objType === "date" && nType !== "date") {
      errorMessage = msgPrefix + "the argument to below must be a date";
    } else if (!isNumeric(n) && (doLength || isNumeric(obj))) {
      errorMessage = msgPrefix + "the argument to below must be a number";
    } else if (!doLength && objType !== "date" && !isNumeric(obj)) {
      let printObj = objType === "string" ? "'" + obj + "'" : obj;
      errorMessage = msgPrefix + "expected " + printObj + " to be a number or a date";
    } else {
      shouldThrow = false;
    }
    if (shouldThrow) {
      throw new AssertionError(errorMessage, undefined, ssfi);
    }
    if (doLength) {
      let descriptor = "length", itemsCount;
      if (objType === "map" || objType === "set") {
        descriptor = "size";
        itemsCount = obj.size;
      } else {
        itemsCount = obj.length;
      }
      this.assert(itemsCount < n, "expected #{this} to have a " + descriptor + " below #{exp} but got #{act}", "expected #{this} to not have a " + descriptor + " below #{exp}", n, itemsCount);
    } else {
      this.assert(obj < n, "expected #{this} to be below #{exp}", "expected #{this} to be at least #{exp}", n);
    }
  }
  __name(assertBelow, "assertBelow");
  Assertion.addMethod("below", assertBelow);
  Assertion.addMethod("lt", assertBelow);
  Assertion.addMethod("lessThan", assertBelow);
  function assertMost(n, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), doLength = flag2(this, "doLength"), flagMsg = flag2(this, "message"), msgPrefix = flagMsg ? flagMsg + ": " : "", ssfi = flag2(this, "ssfi"), objType = type(obj).toLowerCase(), nType = type(n).toLowerCase(), errorMessage, shouldThrow = true;
    if (doLength && objType !== "map" && objType !== "set") {
      new Assertion(obj, flagMsg, ssfi, true).to.have.property("length");
    }
    if (!doLength && objType === "date" && nType !== "date") {
      errorMessage = msgPrefix + "the argument to most must be a date";
    } else if (!isNumeric(n) && (doLength || isNumeric(obj))) {
      errorMessage = msgPrefix + "the argument to most must be a number";
    } else if (!doLength && objType !== "date" && !isNumeric(obj)) {
      let printObj = objType === "string" ? "'" + obj + "'" : obj;
      errorMessage = msgPrefix + "expected " + printObj + " to be a number or a date";
    } else {
      shouldThrow = false;
    }
    if (shouldThrow) {
      throw new AssertionError(errorMessage, undefined, ssfi);
    }
    if (doLength) {
      let descriptor = "length", itemsCount;
      if (objType === "map" || objType === "set") {
        descriptor = "size";
        itemsCount = obj.size;
      } else {
        itemsCount = obj.length;
      }
      this.assert(itemsCount <= n, "expected #{this} to have a " + descriptor + " at most #{exp} but got #{act}", "expected #{this} to have a " + descriptor + " above #{exp}", n, itemsCount);
    } else {
      this.assert(obj <= n, "expected #{this} to be at most #{exp}", "expected #{this} to be above #{exp}", n);
    }
  }
  __name(assertMost, "assertMost");
  Assertion.addMethod("most", assertMost);
  Assertion.addMethod("lte", assertMost);
  Assertion.addMethod("lessThanOrEqual", assertMost);
  Assertion.addMethod("within", function(start, finish, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), doLength = flag2(this, "doLength"), flagMsg = flag2(this, "message"), msgPrefix = flagMsg ? flagMsg + ": " : "", ssfi = flag2(this, "ssfi"), objType = type(obj).toLowerCase(), startType = type(start).toLowerCase(), finishType = type(finish).toLowerCase(), errorMessage, shouldThrow = true, range = startType === "date" && finishType === "date" ? start.toISOString() + ".." + finish.toISOString() : start + ".." + finish;
    if (doLength && objType !== "map" && objType !== "set") {
      new Assertion(obj, flagMsg, ssfi, true).to.have.property("length");
    }
    if (!doLength && objType === "date" && (startType !== "date" || finishType !== "date")) {
      errorMessage = msgPrefix + "the arguments to within must be dates";
    } else if ((!isNumeric(start) || !isNumeric(finish)) && (doLength || isNumeric(obj))) {
      errorMessage = msgPrefix + "the arguments to within must be numbers";
    } else if (!doLength && objType !== "date" && !isNumeric(obj)) {
      let printObj = objType === "string" ? "'" + obj + "'" : obj;
      errorMessage = msgPrefix + "expected " + printObj + " to be a number or a date";
    } else {
      shouldThrow = false;
    }
    if (shouldThrow) {
      throw new AssertionError(errorMessage, undefined, ssfi);
    }
    if (doLength) {
      let descriptor = "length", itemsCount;
      if (objType === "map" || objType === "set") {
        descriptor = "size";
        itemsCount = obj.size;
      } else {
        itemsCount = obj.length;
      }
      this.assert(itemsCount >= start && itemsCount <= finish, "expected #{this} to have a " + descriptor + " within " + range, "expected #{this} to not have a " + descriptor + " within " + range);
    } else {
      this.assert(obj >= start && obj <= finish, "expected #{this} to be within " + range, "expected #{this} to not be within " + range);
    }
  });
  function assertInstanceOf(constructor, msg) {
    if (msg)
      flag2(this, "message", msg);
    let target = flag2(this, "object");
    let ssfi = flag2(this, "ssfi");
    let flagMsg = flag2(this, "message");
    let isInstanceOf;
    try {
      isInstanceOf = target instanceof constructor;
    } catch (err) {
      if (err instanceof TypeError) {
        flagMsg = flagMsg ? flagMsg + ": " : "";
        throw new AssertionError(flagMsg + "The instanceof assertion needs a constructor but " + type(constructor) + " was given.", undefined, ssfi);
      }
      throw err;
    }
    let name = getName(constructor);
    if (name == null) {
      name = "an unnamed constructor";
    }
    this.assert(isInstanceOf, "expected #{this} to be an instance of " + name, "expected #{this} to not be an instance of " + name);
  }
  __name(assertInstanceOf, "assertInstanceOf");
  Assertion.addMethod("instanceof", assertInstanceOf);
  Assertion.addMethod("instanceOf", assertInstanceOf);
  function assertProperty(name, val, msg) {
    if (msg)
      flag2(this, "message", msg);
    let isNested = flag2(this, "nested"), isOwn = flag2(this, "own"), flagMsg = flag2(this, "message"), obj = flag2(this, "object"), ssfi = flag2(this, "ssfi"), nameType = typeof name;
    flagMsg = flagMsg ? flagMsg + ": " : "";
    if (isNested) {
      if (nameType !== "string") {
        throw new AssertionError(flagMsg + "the argument to property must be a string when using nested syntax", undefined, ssfi);
      }
    } else {
      if (nameType !== "string" && nameType !== "number" && nameType !== "symbol") {
        throw new AssertionError(flagMsg + "the argument to property must be a string, number, or symbol", undefined, ssfi);
      }
    }
    if (isNested && isOwn) {
      throw new AssertionError(flagMsg + 'The "nested" and "own" flags cannot be combined.', undefined, ssfi);
    }
    if (obj === null || obj === undefined) {
      throw new AssertionError(flagMsg + "Target cannot be null or undefined.", undefined, ssfi);
    }
    let isDeep = flag2(this, "deep"), negate = flag2(this, "negate"), pathInfo = isNested ? getPathInfo(obj, name) : null, value = isNested ? pathInfo.value : obj[name], isEql = isDeep ? flag2(this, "eql") : (val1, val2) => val1 === val2;
    let descriptor = "";
    if (isDeep)
      descriptor += "deep ";
    if (isOwn)
      descriptor += "own ";
    if (isNested)
      descriptor += "nested ";
    descriptor += "property ";
    let hasProperty2;
    if (isOwn)
      hasProperty2 = Object.prototype.hasOwnProperty.call(obj, name);
    else if (isNested)
      hasProperty2 = pathInfo.exists;
    else
      hasProperty2 = hasProperty(obj, name);
    if (!negate || arguments.length === 1) {
      this.assert(hasProperty2, "expected #{this} to have " + descriptor + inspect2(name), "expected #{this} to not have " + descriptor + inspect2(name));
    }
    if (arguments.length > 1) {
      this.assert(hasProperty2 && isEql(val, value), "expected #{this} to have " + descriptor + inspect2(name) + " of #{exp}, but got #{act}", "expected #{this} to not have " + descriptor + inspect2(name) + " of #{act}", val, value);
    }
    flag2(this, "object", value);
  }
  __name(assertProperty, "assertProperty");
  Assertion.addMethod("property", assertProperty);
  function assertOwnProperty(_name, _value, _msg) {
    flag2(this, "own", true);
    assertProperty.apply(this, arguments);
  }
  __name(assertOwnProperty, "assertOwnProperty");
  Assertion.addMethod("ownProperty", assertOwnProperty);
  Assertion.addMethod("haveOwnProperty", assertOwnProperty);
  function assertOwnPropertyDescriptor(name, descriptor, msg) {
    if (typeof descriptor === "string") {
      msg = descriptor;
      descriptor = null;
    }
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object");
    let actualDescriptor = Object.getOwnPropertyDescriptor(Object(obj), name);
    let eql = flag2(this, "eql");
    if (actualDescriptor && descriptor) {
      this.assert(eql(descriptor, actualDescriptor), "expected the own property descriptor for " + inspect2(name) + " on #{this} to match " + inspect2(descriptor) + ", got " + inspect2(actualDescriptor), "expected the own property descriptor for " + inspect2(name) + " on #{this} to not match " + inspect2(descriptor), descriptor, actualDescriptor, true);
    } else {
      this.assert(actualDescriptor, "expected #{this} to have an own property descriptor for " + inspect2(name), "expected #{this} to not have an own property descriptor for " + inspect2(name));
    }
    flag2(this, "object", actualDescriptor);
  }
  __name(assertOwnPropertyDescriptor, "assertOwnPropertyDescriptor");
  Assertion.addMethod("ownPropertyDescriptor", assertOwnPropertyDescriptor);
  Assertion.addMethod("haveOwnPropertyDescriptor", assertOwnPropertyDescriptor);
  function assertLengthChain() {
    flag2(this, "doLength", true);
  }
  __name(assertLengthChain, "assertLengthChain");
  function assertLength(n, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), objType = type(obj).toLowerCase(), flagMsg = flag2(this, "message"), ssfi = flag2(this, "ssfi"), descriptor = "length", itemsCount;
    switch (objType) {
      case "map":
      case "set":
        descriptor = "size";
        itemsCount = obj.size;
        break;
      default:
        new Assertion(obj, flagMsg, ssfi, true).to.have.property("length");
        itemsCount = obj.length;
    }
    this.assert(itemsCount == n, "expected #{this} to have a " + descriptor + " of #{exp} but got #{act}", "expected #{this} to not have a " + descriptor + " of #{act}", n, itemsCount);
  }
  __name(assertLength, "assertLength");
  Assertion.addChainableMethod("length", assertLength, assertLengthChain);
  Assertion.addChainableMethod("lengthOf", assertLength, assertLengthChain);
  function assertMatch(re, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object");
    this.assert(re.exec(obj), "expected #{this} to match " + re, "expected #{this} not to match " + re);
  }
  __name(assertMatch, "assertMatch");
  Assertion.addMethod("match", assertMatch);
  Assertion.addMethod("matches", assertMatch);
  Assertion.addMethod("string", function(str, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), flagMsg = flag2(this, "message"), ssfi = flag2(this, "ssfi");
    new Assertion(obj, flagMsg, ssfi, true).is.a("string");
    this.assert(~obj.indexOf(str), "expected #{this} to contain " + inspect2(str), "expected #{this} to not contain " + inspect2(str));
  });
  function assertKeys(keys) {
    let obj = flag2(this, "object"), objType = type(obj), keysType = type(keys), ssfi = flag2(this, "ssfi"), isDeep = flag2(this, "deep"), str, deepStr = "", actual, ok = true, flagMsg = flag2(this, "message");
    flagMsg = flagMsg ? flagMsg + ": " : "";
    let mixedArgsMsg = flagMsg + "when testing keys against an object or an array you must give a single Array|Object|String argument or multiple String arguments";
    if (objType === "Map" || objType === "Set") {
      deepStr = isDeep ? "deeply " : "";
      actual = [];
      obj.forEach(function(val, key) {
        actual.push(key);
      });
      if (keysType !== "Array") {
        keys = Array.prototype.slice.call(arguments);
      }
    } else {
      actual = getOwnEnumerableProperties(obj);
      switch (keysType) {
        case "Array":
          if (arguments.length > 1) {
            throw new AssertionError(mixedArgsMsg, undefined, ssfi);
          }
          break;
        case "Object":
          if (arguments.length > 1) {
            throw new AssertionError(mixedArgsMsg, undefined, ssfi);
          }
          keys = Object.keys(keys);
          break;
        default:
          keys = Array.prototype.slice.call(arguments);
      }
      keys = keys.map(function(val) {
        return typeof val === "symbol" ? val : String(val);
      });
    }
    if (!keys.length) {
      throw new AssertionError(flagMsg + "keys required", undefined, ssfi);
    }
    let len = keys.length, any = flag2(this, "any"), all = flag2(this, "all"), expected = keys, isEql = isDeep ? flag2(this, "eql") : (val1, val2) => val1 === val2;
    if (!any && !all) {
      all = true;
    }
    if (any) {
      ok = expected.some(function(expectedKey) {
        return actual.some(function(actualKey) {
          return isEql(expectedKey, actualKey);
        });
      });
    }
    if (all) {
      ok = expected.every(function(expectedKey) {
        return actual.some(function(actualKey) {
          return isEql(expectedKey, actualKey);
        });
      });
      if (!flag2(this, "contains")) {
        ok = ok && keys.length == actual.length;
      }
    }
    if (len > 1) {
      keys = keys.map(function(key) {
        return inspect2(key);
      });
      let last = keys.pop();
      if (all) {
        str = keys.join(", ") + ", and " + last;
      }
      if (any) {
        str = keys.join(", ") + ", or " + last;
      }
    } else {
      str = inspect2(keys[0]);
    }
    str = (len > 1 ? "keys " : "key ") + str;
    str = (flag2(this, "contains") ? "contain " : "have ") + str;
    this.assert(ok, "expected #{this} to " + deepStr + str, "expected #{this} to not " + deepStr + str, expected.slice(0).sort(compareByInspect), actual.sort(compareByInspect), true);
  }
  __name(assertKeys, "assertKeys");
  Assertion.addMethod("keys", assertKeys);
  Assertion.addMethod("key", assertKeys);
  function assertThrows(errorLike, errMsgMatcher, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), ssfi = flag2(this, "ssfi"), flagMsg = flag2(this, "message"), negate = flag2(this, "negate") || false;
    new Assertion(obj, flagMsg, ssfi, true).is.a("function");
    if (isRegExp2(errorLike) || typeof errorLike === "string") {
      errMsgMatcher = errorLike;
      errorLike = null;
    }
    let caughtErr;
    let errorWasThrown = false;
    try {
      obj();
    } catch (err) {
      errorWasThrown = true;
      caughtErr = err;
    }
    let everyArgIsUndefined = errorLike === undefined && errMsgMatcher === undefined;
    let everyArgIsDefined = Boolean(errorLike && errMsgMatcher);
    let errorLikeFail = false;
    let errMsgMatcherFail = false;
    if (everyArgIsUndefined || !everyArgIsUndefined && !negate) {
      let errorLikeString = "an error";
      if (errorLike instanceof Error) {
        errorLikeString = "#{exp}";
      } else if (errorLike) {
        errorLikeString = check_error_exports.getConstructorName(errorLike);
      }
      let actual = caughtErr;
      if (caughtErr instanceof Error) {
        actual = caughtErr.toString();
      } else if (typeof caughtErr === "string") {
        actual = caughtErr;
      } else if (caughtErr && (typeof caughtErr === "object" || typeof caughtErr === "function")) {
        try {
          actual = check_error_exports.getConstructorName(caughtErr);
        } catch (_err) {}
      }
      this.assert(errorWasThrown, "expected #{this} to throw " + errorLikeString, "expected #{this} to not throw an error but #{act} was thrown", errorLike && errorLike.toString(), actual);
    }
    if (errorLike && caughtErr) {
      if (errorLike instanceof Error) {
        let isCompatibleInstance = check_error_exports.compatibleInstance(caughtErr, errorLike);
        if (isCompatibleInstance === negate) {
          if (everyArgIsDefined && negate) {
            errorLikeFail = true;
          } else {
            this.assert(negate, "expected #{this} to throw #{exp} but #{act} was thrown", "expected #{this} to not throw #{exp}" + (caughtErr && !negate ? " but #{act} was thrown" : ""), errorLike.toString(), caughtErr.toString());
          }
        }
      }
      let isCompatibleConstructor = check_error_exports.compatibleConstructor(caughtErr, errorLike);
      if (isCompatibleConstructor === negate) {
        if (everyArgIsDefined && negate) {
          errorLikeFail = true;
        } else {
          this.assert(negate, "expected #{this} to throw #{exp} but #{act} was thrown", "expected #{this} to not throw #{exp}" + (caughtErr ? " but #{act} was thrown" : ""), errorLike instanceof Error ? errorLike.toString() : errorLike && check_error_exports.getConstructorName(errorLike), caughtErr instanceof Error ? caughtErr.toString() : caughtErr && check_error_exports.getConstructorName(caughtErr));
        }
      }
    }
    if (caughtErr && errMsgMatcher !== undefined && errMsgMatcher !== null) {
      let placeholder = "including";
      if (isRegExp2(errMsgMatcher)) {
        placeholder = "matching";
      }
      let isCompatibleMessage = check_error_exports.compatibleMessage(caughtErr, errMsgMatcher);
      if (isCompatibleMessage === negate) {
        if (everyArgIsDefined && negate) {
          errMsgMatcherFail = true;
        } else {
          this.assert(negate, "expected #{this} to throw error " + placeholder + " #{exp} but got #{act}", "expected #{this} to throw error not " + placeholder + " #{exp}", errMsgMatcher, check_error_exports.getMessage(caughtErr));
        }
      }
    }
    if (errorLikeFail && errMsgMatcherFail) {
      this.assert(negate, "expected #{this} to throw #{exp} but #{act} was thrown", "expected #{this} to not throw #{exp}" + (caughtErr ? " but #{act} was thrown" : ""), errorLike instanceof Error ? errorLike.toString() : errorLike && check_error_exports.getConstructorName(errorLike), caughtErr instanceof Error ? caughtErr.toString() : caughtErr && check_error_exports.getConstructorName(caughtErr));
    }
    flag2(this, "object", caughtErr);
  }
  __name(assertThrows, "assertThrows");
  Assertion.addMethod("throw", assertThrows);
  Assertion.addMethod("throws", assertThrows);
  Assertion.addMethod("Throw", assertThrows);
  function respondTo(method, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), itself = flag2(this, "itself"), context = typeof obj === "function" && !itself ? obj.prototype[method] : obj[method];
    this.assert(typeof context === "function", "expected #{this} to respond to " + inspect2(method), "expected #{this} to not respond to " + inspect2(method));
  }
  __name(respondTo, "respondTo");
  Assertion.addMethod("respondTo", respondTo);
  Assertion.addMethod("respondsTo", respondTo);
  Assertion.addProperty("itself", function() {
    flag2(this, "itself", true);
  });
  function satisfy(matcher, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object");
    let result = matcher(obj);
    this.assert(result, "expected #{this} to satisfy " + objDisplay(matcher), "expected #{this} to not satisfy" + objDisplay(matcher), flag2(this, "negate") ? false : true, result);
  }
  __name(satisfy, "satisfy");
  Assertion.addMethod("satisfy", satisfy);
  Assertion.addMethod("satisfies", satisfy);
  function closeTo(expected, delta, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), flagMsg = flag2(this, "message"), ssfi = flag2(this, "ssfi");
    new Assertion(obj, flagMsg, ssfi, true).is.numeric;
    let message = "A `delta` value is required for `closeTo`";
    if (delta == undefined) {
      throw new AssertionError(flagMsg ? `${flagMsg}: ${message}` : message, undefined, ssfi);
    }
    new Assertion(delta, flagMsg, ssfi, true).is.numeric;
    message = "A `expected` value is required for `closeTo`";
    if (expected == undefined) {
      throw new AssertionError(flagMsg ? `${flagMsg}: ${message}` : message, undefined, ssfi);
    }
    new Assertion(expected, flagMsg, ssfi, true).is.numeric;
    const abs = /* @__PURE__ */ __name((x) => x < 0n ? -x : x, "abs");
    const strip = /* @__PURE__ */ __name((number) => parseFloat(parseFloat(number).toPrecision(12)), "strip");
    this.assert(strip(abs(obj - expected)) <= delta, "expected #{this} to be close to " + expected + " +/- " + delta, "expected #{this} not to be close to " + expected + " +/- " + delta);
  }
  __name(closeTo, "closeTo");
  Assertion.addMethod("closeTo", closeTo);
  Assertion.addMethod("approximately", closeTo);
  function isSubsetOf(_subset, _superset, cmp, contains, ordered) {
    let superset = Array.from(_superset);
    let subset = Array.from(_subset);
    if (!contains) {
      if (subset.length !== superset.length)
        return false;
      superset = superset.slice();
    }
    return subset.every(function(elem, idx) {
      if (ordered)
        return cmp ? cmp(elem, superset[idx]) : elem === superset[idx];
      if (!cmp) {
        let matchIdx = superset.indexOf(elem);
        if (matchIdx === -1)
          return false;
        if (!contains)
          superset.splice(matchIdx, 1);
        return true;
      }
      return superset.some(function(elem2, matchIdx) {
        if (!cmp(elem, elem2))
          return false;
        if (!contains)
          superset.splice(matchIdx, 1);
        return true;
      });
    });
  }
  __name(isSubsetOf, "isSubsetOf");
  Assertion.addMethod("members", function(subset, msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object"), flagMsg = flag2(this, "message"), ssfi = flag2(this, "ssfi");
    new Assertion(obj, flagMsg, ssfi, true).to.be.iterable;
    new Assertion(subset, flagMsg, ssfi, true).to.be.iterable;
    let contains = flag2(this, "contains");
    let ordered = flag2(this, "ordered");
    let subject, failMsg, failNegateMsg;
    if (contains) {
      subject = ordered ? "an ordered superset" : "a superset";
      failMsg = "expected #{this} to be " + subject + " of #{exp}";
      failNegateMsg = "expected #{this} to not be " + subject + " of #{exp}";
    } else {
      subject = ordered ? "ordered members" : "members";
      failMsg = "expected #{this} to have the same " + subject + " as #{exp}";
      failNegateMsg = "expected #{this} to not have the same " + subject + " as #{exp}";
    }
    let cmp = flag2(this, "deep") ? flag2(this, "eql") : undefined;
    this.assert(isSubsetOf(subset, obj, cmp, contains, ordered), failMsg, failNegateMsg, subset, obj, true);
  });
  Assertion.addProperty("iterable", function(msg) {
    if (msg)
      flag2(this, "message", msg);
    let obj = flag2(this, "object");
    this.assert(obj != null && obj[Symbol.iterator], "expected #{this} to be an iterable", "expected #{this} to not be an iterable", obj);
  });
  function oneOf(list, msg) {
    if (msg)
      flag2(this, "message", msg);
    let expected = flag2(this, "object"), flagMsg = flag2(this, "message"), ssfi = flag2(this, "ssfi"), contains = flag2(this, "contains"), isDeep = flag2(this, "deep"), eql = flag2(this, "eql");
    new Assertion(list, flagMsg, ssfi, true).to.be.an("array");
    if (contains) {
      this.assert(list.some(function(possibility) {
        return expected.indexOf(possibility) > -1;
      }), "expected #{this} to contain one of #{exp}", "expected #{this} to not contain one of #{exp}", list, expected);
    } else {
      if (isDeep) {
        this.assert(list.some(function(possibility) {
          return eql(expected, possibility);
        }), "expected #{this} to deeply equal one of #{exp}", "expected #{this} to deeply equal one of #{exp}", list, expected);
      } else {
        this.assert(list.indexOf(expected) > -1, "expected #{this} to be one of #{exp}", "expected #{this} to not be one of #{exp}", list, expected);
      }
    }
  }
  __name(oneOf, "oneOf");
  Assertion.addMethod("oneOf", oneOf);
  function assertChanges(subject, prop, msg) {
    if (msg)
      flag2(this, "message", msg);
    let fn = flag2(this, "object"), flagMsg = flag2(this, "message"), ssfi = flag2(this, "ssfi");
    new Assertion(fn, flagMsg, ssfi, true).is.a("function");
    let initial;
    if (!prop) {
      new Assertion(subject, flagMsg, ssfi, true).is.a("function");
      initial = subject();
    } else {
      new Assertion(subject, flagMsg, ssfi, true).to.have.property(prop);
      initial = subject[prop];
    }
    fn();
    let final = prop === undefined || prop === null ? subject() : subject[prop];
    let msgObj = prop === undefined || prop === null ? initial : "." + prop;
    flag2(this, "deltaMsgObj", msgObj);
    flag2(this, "initialDeltaValue", initial);
    flag2(this, "finalDeltaValue", final);
    flag2(this, "deltaBehavior", "change");
    flag2(this, "realDelta", final !== initial);
    this.assert(initial !== final, "expected " + msgObj + " to change", "expected " + msgObj + " to not change");
  }
  __name(assertChanges, "assertChanges");
  Assertion.addMethod("change", assertChanges);
  Assertion.addMethod("changes", assertChanges);
  function assertIncreases(subject, prop, msg) {
    if (msg)
      flag2(this, "message", msg);
    let fn = flag2(this, "object"), flagMsg = flag2(this, "message"), ssfi = flag2(this, "ssfi");
    new Assertion(fn, flagMsg, ssfi, true).is.a("function");
    let initial;
    if (!prop) {
      new Assertion(subject, flagMsg, ssfi, true).is.a("function");
      initial = subject();
    } else {
      new Assertion(subject, flagMsg, ssfi, true).to.have.property(prop);
      initial = subject[prop];
    }
    new Assertion(initial, flagMsg, ssfi, true).is.a("number");
    fn();
    let final = prop === undefined || prop === null ? subject() : subject[prop];
    let msgObj = prop === undefined || prop === null ? initial : "." + prop;
    flag2(this, "deltaMsgObj", msgObj);
    flag2(this, "initialDeltaValue", initial);
    flag2(this, "finalDeltaValue", final);
    flag2(this, "deltaBehavior", "increase");
    flag2(this, "realDelta", final - initial);
    this.assert(final - initial > 0, "expected " + msgObj + " to increase", "expected " + msgObj + " to not increase");
  }
  __name(assertIncreases, "assertIncreases");
  Assertion.addMethod("increase", assertIncreases);
  Assertion.addMethod("increases", assertIncreases);
  function assertDecreases(subject, prop, msg) {
    if (msg)
      flag2(this, "message", msg);
    let fn = flag2(this, "object"), flagMsg = flag2(this, "message"), ssfi = flag2(this, "ssfi");
    new Assertion(fn, flagMsg, ssfi, true).is.a("function");
    let initial;
    if (!prop) {
      new Assertion(subject, flagMsg, ssfi, true).is.a("function");
      initial = subject();
    } else {
      new Assertion(subject, flagMsg, ssfi, true).to.have.property(prop);
      initial = subject[prop];
    }
    new Assertion(initial, flagMsg, ssfi, true).is.a("number");
    fn();
    let final = prop === undefined || prop === null ? subject() : subject[prop];
    let msgObj = prop === undefined || prop === null ? initial : "." + prop;
    flag2(this, "deltaMsgObj", msgObj);
    flag2(this, "initialDeltaValue", initial);
    flag2(this, "finalDeltaValue", final);
    flag2(this, "deltaBehavior", "decrease");
    flag2(this, "realDelta", initial - final);
    this.assert(final - initial < 0, "expected " + msgObj + " to decrease", "expected " + msgObj + " to not decrease");
  }
  __name(assertDecreases, "assertDecreases");
  Assertion.addMethod("decrease", assertDecreases);
  Assertion.addMethod("decreases", assertDecreases);
  function assertDelta(delta, msg) {
    if (msg)
      flag2(this, "message", msg);
    let msgObj = flag2(this, "deltaMsgObj");
    let initial = flag2(this, "initialDeltaValue");
    let final = flag2(this, "finalDeltaValue");
    let behavior = flag2(this, "deltaBehavior");
    let realDelta = flag2(this, "realDelta");
    let expression;
    if (behavior === "change") {
      expression = Math.abs(final - initial) === Math.abs(delta);
    } else {
      expression = realDelta === Math.abs(delta);
    }
    this.assert(expression, "expected " + msgObj + " to " + behavior + " by " + delta, "expected " + msgObj + " to not " + behavior + " by " + delta);
  }
  __name(assertDelta, "assertDelta");
  Assertion.addMethod("by", assertDelta);
  Assertion.addProperty("extensible", function() {
    let obj = flag2(this, "object");
    let isExtensible = obj === Object(obj) && Object.isExtensible(obj);
    this.assert(isExtensible, "expected #{this} to be extensible", "expected #{this} to not be extensible");
  });
  Assertion.addProperty("sealed", function() {
    let obj = flag2(this, "object");
    let isSealed = obj === Object(obj) ? Object.isSealed(obj) : true;
    this.assert(isSealed, "expected #{this} to be sealed", "expected #{this} to not be sealed");
  });
  Assertion.addProperty("frozen", function() {
    let obj = flag2(this, "object");
    let isFrozen = obj === Object(obj) ? Object.isFrozen(obj) : true;
    this.assert(isFrozen, "expected #{this} to be frozen", "expected #{this} to not be frozen");
  });
  Assertion.addProperty("finite", function(_msg) {
    let obj = flag2(this, "object");
    this.assert(typeof obj === "number" && isFinite(obj), "expected #{this} to be a finite number", "expected #{this} to not be a finite number");
  });
  function compareSubset(expected, actual) {
    if (expected === actual) {
      return true;
    }
    if (typeof actual !== typeof expected) {
      return false;
    }
    if (typeof expected !== "object" || expected === null) {
      return expected === actual;
    }
    if (!actual) {
      return false;
    }
    if (Array.isArray(expected)) {
      if (!Array.isArray(actual)) {
        return false;
      }
      return expected.every(function(exp) {
        return actual.some(function(act) {
          return compareSubset(exp, act);
        });
      });
    }
    if (expected instanceof Date) {
      if (actual instanceof Date) {
        return expected.getTime() === actual.getTime();
      } else {
        return false;
      }
    }
    return Object.keys(expected).every(function(key) {
      let expectedValue = expected[key];
      let actualValue = actual[key];
      if (typeof expectedValue === "object" && expectedValue !== null && actualValue !== null) {
        return compareSubset(expectedValue, actualValue);
      }
      if (typeof expectedValue === "function") {
        return expectedValue(actualValue);
      }
      return actualValue === expectedValue;
    });
  }
  __name(compareSubset, "compareSubset");
  Assertion.addMethod("containSubset", function(expected) {
    const actual = flag(this, "object");
    const showDiff = config.showDiff;
    this.assert(compareSubset(expected, actual), "expected #{act} to contain subset #{exp}", "expected #{act} to not contain subset #{exp}", expected, actual, showDiff);
  });
  function expect(val, message) {
    return new Assertion(val, message);
  }
  __name(expect, "expect");
  expect.fail = function(actual, expected, message, operator) {
    if (arguments.length < 2) {
      message = actual;
      actual = undefined;
    }
    message = message || "expect.fail()";
    throw new AssertionError(message, {
      actual,
      expected,
      operator
    }, expect.fail);
  };
  var should_exports = {};
  __export2(should_exports, {
    Should: () => Should,
    should: () => should
  });
  function loadShould() {
    function shouldGetter() {
      if (this instanceof String || this instanceof Number || this instanceof Boolean || typeof Symbol === "function" && this instanceof Symbol || typeof BigInt === "function" && this instanceof BigInt) {
        return new Assertion(this.valueOf(), null, shouldGetter);
      }
      return new Assertion(this, null, shouldGetter);
    }
    __name(shouldGetter, "shouldGetter");
    function shouldSetter(value) {
      Object.defineProperty(this, "should", {
        value,
        enumerable: true,
        configurable: true,
        writable: true
      });
    }
    __name(shouldSetter, "shouldSetter");
    Object.defineProperty(Object.prototype, "should", {
      set: shouldSetter,
      get: shouldGetter,
      configurable: true
    });
    let should2 = {};
    should2.fail = function(actual, expected, message, operator) {
      if (arguments.length < 2) {
        message = actual;
        actual = undefined;
      }
      message = message || "should.fail()";
      throw new AssertionError(message, {
        actual,
        expected,
        operator
      }, should2.fail);
    };
    should2.equal = function(actual, expected, message) {
      new Assertion(actual, message).to.equal(expected);
    };
    should2.Throw = function(fn, errt, errs, msg) {
      new Assertion(fn, msg).to.Throw(errt, errs);
    };
    should2.exist = function(val, msg) {
      new Assertion(val, msg).to.exist;
    };
    should2.not = {};
    should2.not.equal = function(actual, expected, msg) {
      new Assertion(actual, msg).to.not.equal(expected);
    };
    should2.not.Throw = function(fn, errt, errs, msg) {
      new Assertion(fn, msg).to.not.Throw(errt, errs);
    };
    should2.not.exist = function(val, msg) {
      new Assertion(val, msg).to.not.exist;
    };
    should2["throw"] = should2["Throw"];
    should2.not["throw"] = should2.not["Throw"];
    return should2;
  }
  __name(loadShould, "loadShould");
  var should = loadShould;
  var Should = loadShould;
  function assert(express, errmsg) {
    let test2 = new Assertion(null, null, assert, true);
    test2.assert(express, errmsg, "[ negation message unavailable ]");
  }
  __name(assert, "assert");
  assert.fail = function(actual, expected, message, operator) {
    if (arguments.length < 2) {
      message = actual;
      actual = undefined;
    }
    message = message || "assert.fail()";
    throw new AssertionError(message, {
      actual,
      expected,
      operator
    }, assert.fail);
  };
  assert.isOk = function(val, msg) {
    new Assertion(val, msg, assert.isOk, true).is.ok;
  };
  assert.isNotOk = function(val, msg) {
    new Assertion(val, msg, assert.isNotOk, true).is.not.ok;
  };
  assert.equal = function(act, exp, msg) {
    let test2 = new Assertion(act, msg, assert.equal, true);
    test2.assert(exp == flag(test2, "object"), "expected #{this} to equal #{exp}", "expected #{this} to not equal #{act}", exp, act, true);
  };
  assert.notEqual = function(act, exp, msg) {
    let test2 = new Assertion(act, msg, assert.notEqual, true);
    test2.assert(exp != flag(test2, "object"), "expected #{this} to not equal #{exp}", "expected #{this} to equal #{act}", exp, act, true);
  };
  assert.strictEqual = function(act, exp, msg) {
    new Assertion(act, msg, assert.strictEqual, true).to.equal(exp);
  };
  assert.notStrictEqual = function(act, exp, msg) {
    new Assertion(act, msg, assert.notStrictEqual, true).to.not.equal(exp);
  };
  assert.deepEqual = assert.deepStrictEqual = function(act, exp, msg) {
    new Assertion(act, msg, assert.deepEqual, true).to.eql(exp);
  };
  assert.notDeepEqual = function(act, exp, msg) {
    new Assertion(act, msg, assert.notDeepEqual, true).to.not.eql(exp);
  };
  assert.isAbove = function(val, abv, msg) {
    new Assertion(val, msg, assert.isAbove, true).to.be.above(abv);
  };
  assert.isAtLeast = function(val, atlst, msg) {
    new Assertion(val, msg, assert.isAtLeast, true).to.be.least(atlst);
  };
  assert.isBelow = function(val, blw, msg) {
    new Assertion(val, msg, assert.isBelow, true).to.be.below(blw);
  };
  assert.isAtMost = function(val, atmst, msg) {
    new Assertion(val, msg, assert.isAtMost, true).to.be.most(atmst);
  };
  assert.isTrue = function(val, msg) {
    new Assertion(val, msg, assert.isTrue, true).is["true"];
  };
  assert.isNotTrue = function(val, msg) {
    new Assertion(val, msg, assert.isNotTrue, true).to.not.equal(true);
  };
  assert.isFalse = function(val, msg) {
    new Assertion(val, msg, assert.isFalse, true).is["false"];
  };
  assert.isNotFalse = function(val, msg) {
    new Assertion(val, msg, assert.isNotFalse, true).to.not.equal(false);
  };
  assert.isNull = function(val, msg) {
    new Assertion(val, msg, assert.isNull, true).to.equal(null);
  };
  assert.isNotNull = function(val, msg) {
    new Assertion(val, msg, assert.isNotNull, true).to.not.equal(null);
  };
  assert.isNaN = function(val, msg) {
    new Assertion(val, msg, assert.isNaN, true).to.be.NaN;
  };
  assert.isNotNaN = function(value, message) {
    new Assertion(value, message, assert.isNotNaN, true).not.to.be.NaN;
  };
  assert.exists = function(val, msg) {
    new Assertion(val, msg, assert.exists, true).to.exist;
  };
  assert.notExists = function(val, msg) {
    new Assertion(val, msg, assert.notExists, true).to.not.exist;
  };
  assert.isUndefined = function(val, msg) {
    new Assertion(val, msg, assert.isUndefined, true).to.equal(undefined);
  };
  assert.isDefined = function(val, msg) {
    new Assertion(val, msg, assert.isDefined, true).to.not.equal(undefined);
  };
  assert.isCallable = function(value, message) {
    new Assertion(value, message, assert.isCallable, true).is.callable;
  };
  assert.isNotCallable = function(value, message) {
    new Assertion(value, message, assert.isNotCallable, true).is.not.callable;
  };
  assert.isObject = function(val, msg) {
    new Assertion(val, msg, assert.isObject, true).to.be.a("object");
  };
  assert.isNotObject = function(val, msg) {
    new Assertion(val, msg, assert.isNotObject, true).to.not.be.a("object");
  };
  assert.isArray = function(val, msg) {
    new Assertion(val, msg, assert.isArray, true).to.be.an("array");
  };
  assert.isNotArray = function(val, msg) {
    new Assertion(val, msg, assert.isNotArray, true).to.not.be.an("array");
  };
  assert.isString = function(val, msg) {
    new Assertion(val, msg, assert.isString, true).to.be.a("string");
  };
  assert.isNotString = function(val, msg) {
    new Assertion(val, msg, assert.isNotString, true).to.not.be.a("string");
  };
  assert.isNumber = function(val, msg) {
    new Assertion(val, msg, assert.isNumber, true).to.be.a("number");
  };
  assert.isNotNumber = function(val, msg) {
    new Assertion(val, msg, assert.isNotNumber, true).to.not.be.a("number");
  };
  assert.isNumeric = function(val, msg) {
    new Assertion(val, msg, assert.isNumeric, true).is.numeric;
  };
  assert.isNotNumeric = function(val, msg) {
    new Assertion(val, msg, assert.isNotNumeric, true).is.not.numeric;
  };
  assert.isFinite = function(val, msg) {
    new Assertion(val, msg, assert.isFinite, true).to.be.finite;
  };
  assert.isBoolean = function(val, msg) {
    new Assertion(val, msg, assert.isBoolean, true).to.be.a("boolean");
  };
  assert.isNotBoolean = function(val, msg) {
    new Assertion(val, msg, assert.isNotBoolean, true).to.not.be.a("boolean");
  };
  assert.typeOf = function(val, type3, msg) {
    new Assertion(val, msg, assert.typeOf, true).to.be.a(type3);
  };
  assert.notTypeOf = function(value, type3, message) {
    new Assertion(value, message, assert.notTypeOf, true).to.not.be.a(type3);
  };
  assert.instanceOf = function(val, type3, msg) {
    new Assertion(val, msg, assert.instanceOf, true).to.be.instanceOf(type3);
  };
  assert.notInstanceOf = function(val, type3, msg) {
    new Assertion(val, msg, assert.notInstanceOf, true).to.not.be.instanceOf(type3);
  };
  assert.include = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.include, true).include(inc);
  };
  assert.notInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.notInclude, true).not.include(inc);
  };
  assert.deepInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.deepInclude, true).deep.include(inc);
  };
  assert.notDeepInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.notDeepInclude, true).not.deep.include(inc);
  };
  assert.nestedInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.nestedInclude, true).nested.include(inc);
  };
  assert.notNestedInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.notNestedInclude, true).not.nested.include(inc);
  };
  assert.deepNestedInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.deepNestedInclude, true).deep.nested.include(inc);
  };
  assert.notDeepNestedInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.notDeepNestedInclude, true).not.deep.nested.include(inc);
  };
  assert.ownInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.ownInclude, true).own.include(inc);
  };
  assert.notOwnInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.notOwnInclude, true).not.own.include(inc);
  };
  assert.deepOwnInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.deepOwnInclude, true).deep.own.include(inc);
  };
  assert.notDeepOwnInclude = function(exp, inc, msg) {
    new Assertion(exp, msg, assert.notDeepOwnInclude, true).not.deep.own.include(inc);
  };
  assert.match = function(exp, re, msg) {
    new Assertion(exp, msg, assert.match, true).to.match(re);
  };
  assert.notMatch = function(exp, re, msg) {
    new Assertion(exp, msg, assert.notMatch, true).to.not.match(re);
  };
  assert.property = function(obj, prop, msg) {
    new Assertion(obj, msg, assert.property, true).to.have.property(prop);
  };
  assert.notProperty = function(obj, prop, msg) {
    new Assertion(obj, msg, assert.notProperty, true).to.not.have.property(prop);
  };
  assert.propertyVal = function(obj, prop, val, msg) {
    new Assertion(obj, msg, assert.propertyVal, true).to.have.property(prop, val);
  };
  assert.notPropertyVal = function(obj, prop, val, msg) {
    new Assertion(obj, msg, assert.notPropertyVal, true).to.not.have.property(prop, val);
  };
  assert.deepPropertyVal = function(obj, prop, val, msg) {
    new Assertion(obj, msg, assert.deepPropertyVal, true).to.have.deep.property(prop, val);
  };
  assert.notDeepPropertyVal = function(obj, prop, val, msg) {
    new Assertion(obj, msg, assert.notDeepPropertyVal, true).to.not.have.deep.property(prop, val);
  };
  assert.ownProperty = function(obj, prop, msg) {
    new Assertion(obj, msg, assert.ownProperty, true).to.have.own.property(prop);
  };
  assert.notOwnProperty = function(obj, prop, msg) {
    new Assertion(obj, msg, assert.notOwnProperty, true).to.not.have.own.property(prop);
  };
  assert.ownPropertyVal = function(obj, prop, value, msg) {
    new Assertion(obj, msg, assert.ownPropertyVal, true).to.have.own.property(prop, value);
  };
  assert.notOwnPropertyVal = function(obj, prop, value, msg) {
    new Assertion(obj, msg, assert.notOwnPropertyVal, true).to.not.have.own.property(prop, value);
  };
  assert.deepOwnPropertyVal = function(obj, prop, value, msg) {
    new Assertion(obj, msg, assert.deepOwnPropertyVal, true).to.have.deep.own.property(prop, value);
  };
  assert.notDeepOwnPropertyVal = function(obj, prop, value, msg) {
    new Assertion(obj, msg, assert.notDeepOwnPropertyVal, true).to.not.have.deep.own.property(prop, value);
  };
  assert.nestedProperty = function(obj, prop, msg) {
    new Assertion(obj, msg, assert.nestedProperty, true).to.have.nested.property(prop);
  };
  assert.notNestedProperty = function(obj, prop, msg) {
    new Assertion(obj, msg, assert.notNestedProperty, true).to.not.have.nested.property(prop);
  };
  assert.nestedPropertyVal = function(obj, prop, val, msg) {
    new Assertion(obj, msg, assert.nestedPropertyVal, true).to.have.nested.property(prop, val);
  };
  assert.notNestedPropertyVal = function(obj, prop, val, msg) {
    new Assertion(obj, msg, assert.notNestedPropertyVal, true).to.not.have.nested.property(prop, val);
  };
  assert.deepNestedPropertyVal = function(obj, prop, val, msg) {
    new Assertion(obj, msg, assert.deepNestedPropertyVal, true).to.have.deep.nested.property(prop, val);
  };
  assert.notDeepNestedPropertyVal = function(obj, prop, val, msg) {
    new Assertion(obj, msg, assert.notDeepNestedPropertyVal, true).to.not.have.deep.nested.property(prop, val);
  };
  assert.lengthOf = function(exp, len, msg) {
    new Assertion(exp, msg, assert.lengthOf, true).to.have.lengthOf(len);
  };
  assert.hasAnyKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.hasAnyKeys, true).to.have.any.keys(keys);
  };
  assert.hasAllKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.hasAllKeys, true).to.have.all.keys(keys);
  };
  assert.containsAllKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.containsAllKeys, true).to.contain.all.keys(keys);
  };
  assert.doesNotHaveAnyKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.doesNotHaveAnyKeys, true).to.not.have.any.keys(keys);
  };
  assert.doesNotHaveAllKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.doesNotHaveAllKeys, true).to.not.have.all.keys(keys);
  };
  assert.hasAnyDeepKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.hasAnyDeepKeys, true).to.have.any.deep.keys(keys);
  };
  assert.hasAllDeepKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.hasAllDeepKeys, true).to.have.all.deep.keys(keys);
  };
  assert.containsAllDeepKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.containsAllDeepKeys, true).to.contain.all.deep.keys(keys);
  };
  assert.doesNotHaveAnyDeepKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.doesNotHaveAnyDeepKeys, true).to.not.have.any.deep.keys(keys);
  };
  assert.doesNotHaveAllDeepKeys = function(obj, keys, msg) {
    new Assertion(obj, msg, assert.doesNotHaveAllDeepKeys, true).to.not.have.all.deep.keys(keys);
  };
  assert.throws = function(fn, errorLike, errMsgMatcher, msg) {
    if (typeof errorLike === "string" || errorLike instanceof RegExp) {
      errMsgMatcher = errorLike;
      errorLike = null;
    }
    let assertErr = new Assertion(fn, msg, assert.throws, true).to.throw(errorLike, errMsgMatcher);
    return flag(assertErr, "object");
  };
  assert.doesNotThrow = function(fn, errorLike, errMsgMatcher, message) {
    if (typeof errorLike === "string" || errorLike instanceof RegExp) {
      errMsgMatcher = errorLike;
      errorLike = null;
    }
    new Assertion(fn, message, assert.doesNotThrow, true).to.not.throw(errorLike, errMsgMatcher);
  };
  assert.operator = function(val, operator, val2, msg) {
    let ok;
    switch (operator) {
      case "==":
        ok = val == val2;
        break;
      case "===":
        ok = val === val2;
        break;
      case ">":
        ok = val > val2;
        break;
      case ">=":
        ok = val >= val2;
        break;
      case "<":
        ok = val < val2;
        break;
      case "<=":
        ok = val <= val2;
        break;
      case "!=":
        ok = val != val2;
        break;
      case "!==":
        ok = val !== val2;
        break;
      default:
        msg = msg ? msg + ": " : msg;
        throw new AssertionError(msg + 'Invalid operator "' + operator + '"', undefined, assert.operator);
    }
    let test2 = new Assertion(ok, msg, assert.operator, true);
    test2.assert(flag(test2, "object") === true, "expected " + inspect2(val) + " to be " + operator + " " + inspect2(val2), "expected " + inspect2(val) + " to not be " + operator + " " + inspect2(val2));
  };
  assert.closeTo = function(act, exp, delta, msg) {
    new Assertion(act, msg, assert.closeTo, true).to.be.closeTo(exp, delta);
  };
  assert.approximately = function(act, exp, delta, msg) {
    new Assertion(act, msg, assert.approximately, true).to.be.approximately(exp, delta);
  };
  assert.sameMembers = function(set1, set2, msg) {
    new Assertion(set1, msg, assert.sameMembers, true).to.have.same.members(set2);
  };
  assert.notSameMembers = function(set1, set2, msg) {
    new Assertion(set1, msg, assert.notSameMembers, true).to.not.have.same.members(set2);
  };
  assert.sameDeepMembers = function(set1, set2, msg) {
    new Assertion(set1, msg, assert.sameDeepMembers, true).to.have.same.deep.members(set2);
  };
  assert.notSameDeepMembers = function(set1, set2, msg) {
    new Assertion(set1, msg, assert.notSameDeepMembers, true).to.not.have.same.deep.members(set2);
  };
  assert.sameOrderedMembers = function(set1, set2, msg) {
    new Assertion(set1, msg, assert.sameOrderedMembers, true).to.have.same.ordered.members(set2);
  };
  assert.notSameOrderedMembers = function(set1, set2, msg) {
    new Assertion(set1, msg, assert.notSameOrderedMembers, true).to.not.have.same.ordered.members(set2);
  };
  assert.sameDeepOrderedMembers = function(set1, set2, msg) {
    new Assertion(set1, msg, assert.sameDeepOrderedMembers, true).to.have.same.deep.ordered.members(set2);
  };
  assert.notSameDeepOrderedMembers = function(set1, set2, msg) {
    new Assertion(set1, msg, assert.notSameDeepOrderedMembers, true).to.not.have.same.deep.ordered.members(set2);
  };
  assert.includeMembers = function(superset, subset, msg) {
    new Assertion(superset, msg, assert.includeMembers, true).to.include.members(subset);
  };
  assert.notIncludeMembers = function(superset, subset, msg) {
    new Assertion(superset, msg, assert.notIncludeMembers, true).to.not.include.members(subset);
  };
  assert.includeDeepMembers = function(superset, subset, msg) {
    new Assertion(superset, msg, assert.includeDeepMembers, true).to.include.deep.members(subset);
  };
  assert.notIncludeDeepMembers = function(superset, subset, msg) {
    new Assertion(superset, msg, assert.notIncludeDeepMembers, true).to.not.include.deep.members(subset);
  };
  assert.includeOrderedMembers = function(superset, subset, msg) {
    new Assertion(superset, msg, assert.includeOrderedMembers, true).to.include.ordered.members(subset);
  };
  assert.notIncludeOrderedMembers = function(superset, subset, msg) {
    new Assertion(superset, msg, assert.notIncludeOrderedMembers, true).to.not.include.ordered.members(subset);
  };
  assert.includeDeepOrderedMembers = function(superset, subset, msg) {
    new Assertion(superset, msg, assert.includeDeepOrderedMembers, true).to.include.deep.ordered.members(subset);
  };
  assert.notIncludeDeepOrderedMembers = function(superset, subset, msg) {
    new Assertion(superset, msg, assert.notIncludeDeepOrderedMembers, true).to.not.include.deep.ordered.members(subset);
  };
  assert.oneOf = function(inList, list, msg) {
    new Assertion(inList, msg, assert.oneOf, true).to.be.oneOf(list);
  };
  assert.isIterable = function(obj, msg) {
    if (obj == undefined || !obj[Symbol.iterator]) {
      msg = msg ? `${msg} expected ${inspect2(obj)} to be an iterable` : `expected ${inspect2(obj)} to be an iterable`;
      throw new AssertionError(msg, undefined, assert.isIterable);
    }
  };
  assert.changes = function(fn, obj, prop, msg) {
    if (arguments.length === 3 && typeof obj === "function") {
      msg = prop;
      prop = null;
    }
    new Assertion(fn, msg, assert.changes, true).to.change(obj, prop);
  };
  assert.changesBy = function(fn, obj, prop, delta, msg) {
    if (arguments.length === 4 && typeof obj === "function") {
      let tmpMsg = delta;
      delta = prop;
      msg = tmpMsg;
    } else if (arguments.length === 3) {
      delta = prop;
      prop = null;
    }
    new Assertion(fn, msg, assert.changesBy, true).to.change(obj, prop).by(delta);
  };
  assert.doesNotChange = function(fn, obj, prop, msg) {
    if (arguments.length === 3 && typeof obj === "function") {
      msg = prop;
      prop = null;
    }
    return new Assertion(fn, msg, assert.doesNotChange, true).to.not.change(obj, prop);
  };
  assert.changesButNotBy = function(fn, obj, prop, delta, msg) {
    if (arguments.length === 4 && typeof obj === "function") {
      let tmpMsg = delta;
      delta = prop;
      msg = tmpMsg;
    } else if (arguments.length === 3) {
      delta = prop;
      prop = null;
    }
    new Assertion(fn, msg, assert.changesButNotBy, true).to.change(obj, prop).but.not.by(delta);
  };
  assert.increases = function(fn, obj, prop, msg) {
    if (arguments.length === 3 && typeof obj === "function") {
      msg = prop;
      prop = null;
    }
    return new Assertion(fn, msg, assert.increases, true).to.increase(obj, prop);
  };
  assert.increasesBy = function(fn, obj, prop, delta, msg) {
    if (arguments.length === 4 && typeof obj === "function") {
      let tmpMsg = delta;
      delta = prop;
      msg = tmpMsg;
    } else if (arguments.length === 3) {
      delta = prop;
      prop = null;
    }
    new Assertion(fn, msg, assert.increasesBy, true).to.increase(obj, prop).by(delta);
  };
  assert.doesNotIncrease = function(fn, obj, prop, msg) {
    if (arguments.length === 3 && typeof obj === "function") {
      msg = prop;
      prop = null;
    }
    return new Assertion(fn, msg, assert.doesNotIncrease, true).to.not.increase(obj, prop);
  };
  assert.increasesButNotBy = function(fn, obj, prop, delta, msg) {
    if (arguments.length === 4 && typeof obj === "function") {
      let tmpMsg = delta;
      delta = prop;
      msg = tmpMsg;
    } else if (arguments.length === 3) {
      delta = prop;
      prop = null;
    }
    new Assertion(fn, msg, assert.increasesButNotBy, true).to.increase(obj, prop).but.not.by(delta);
  };
  assert.decreases = function(fn, obj, prop, msg) {
    if (arguments.length === 3 && typeof obj === "function") {
      msg = prop;
      prop = null;
    }
    return new Assertion(fn, msg, assert.decreases, true).to.decrease(obj, prop);
  };
  assert.decreasesBy = function(fn, obj, prop, delta, msg) {
    if (arguments.length === 4 && typeof obj === "function") {
      let tmpMsg = delta;
      delta = prop;
      msg = tmpMsg;
    } else if (arguments.length === 3) {
      delta = prop;
      prop = null;
    }
    new Assertion(fn, msg, assert.decreasesBy, true).to.decrease(obj, prop).by(delta);
  };
  assert.doesNotDecrease = function(fn, obj, prop, msg) {
    if (arguments.length === 3 && typeof obj === "function") {
      msg = prop;
      prop = null;
    }
    return new Assertion(fn, msg, assert.doesNotDecrease, true).to.not.decrease(obj, prop);
  };
  assert.doesNotDecreaseBy = function(fn, obj, prop, delta, msg) {
    if (arguments.length === 4 && typeof obj === "function") {
      let tmpMsg = delta;
      delta = prop;
      msg = tmpMsg;
    } else if (arguments.length === 3) {
      delta = prop;
      prop = null;
    }
    return new Assertion(fn, msg, assert.doesNotDecreaseBy, true).to.not.decrease(obj, prop).by(delta);
  };
  assert.decreasesButNotBy = function(fn, obj, prop, delta, msg) {
    if (arguments.length === 4 && typeof obj === "function") {
      let tmpMsg = delta;
      delta = prop;
      msg = tmpMsg;
    } else if (arguments.length === 3) {
      delta = prop;
      prop = null;
    }
    new Assertion(fn, msg, assert.decreasesButNotBy, true).to.decrease(obj, prop).but.not.by(delta);
  };
  assert.ifError = function(val) {
    if (val) {
      throw val;
    }
  };
  assert.isExtensible = function(obj, msg) {
    new Assertion(obj, msg, assert.isExtensible, true).to.be.extensible;
  };
  assert.isNotExtensible = function(obj, msg) {
    new Assertion(obj, msg, assert.isNotExtensible, true).to.not.be.extensible;
  };
  assert.isSealed = function(obj, msg) {
    new Assertion(obj, msg, assert.isSealed, true).to.be.sealed;
  };
  assert.isNotSealed = function(obj, msg) {
    new Assertion(obj, msg, assert.isNotSealed, true).to.not.be.sealed;
  };
  assert.isFrozen = function(obj, msg) {
    new Assertion(obj, msg, assert.isFrozen, true).to.be.frozen;
  };
  assert.isNotFrozen = function(obj, msg) {
    new Assertion(obj, msg, assert.isNotFrozen, true).to.not.be.frozen;
  };
  assert.isEmpty = function(val, msg) {
    new Assertion(val, msg, assert.isEmpty, true).to.be.empty;
  };
  assert.isNotEmpty = function(val, msg) {
    new Assertion(val, msg, assert.isNotEmpty, true).to.not.be.empty;
  };
  assert.containsSubset = function(val, exp, msg) {
    new Assertion(val, msg).to.containSubset(exp);
  };
  assert.doesNotContainSubset = function(val, exp, msg) {
    new Assertion(val, msg).to.not.containSubset(exp);
  };
  var aliases = [
    ["isOk", "ok"],
    ["isNotOk", "notOk"],
    ["throws", "throw"],
    ["throws", "Throw"],
    ["isExtensible", "extensible"],
    ["isNotExtensible", "notExtensible"],
    ["isSealed", "sealed"],
    ["isNotSealed", "notSealed"],
    ["isFrozen", "frozen"],
    ["isNotFrozen", "notFrozen"],
    ["isEmpty", "empty"],
    ["isNotEmpty", "notEmpty"],
    ["isCallable", "isFunction"],
    ["isNotCallable", "isNotFunction"],
    ["containsSubset", "containSubset"]
  ];
  for (const [name, as] of aliases) {
    assert[as] = assert[name];
  }
  var used = [];
  function use(fn) {
    const exports = {
      use,
      AssertionError,
      util: utils_exports,
      config,
      expect,
      assert,
      Assertion,
      ...should_exports
    };
    if (!~used.indexOf(fn)) {
      fn(exports, utils_exports);
      used.push(fn);
    }
    return exports;
  }
  __name(use, "use");
  /*!
   * Chai - flag utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - test utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - expectTypes utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - getActual utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - message composition utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - transferFlags utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * chai
   * http://chaijs.com
   * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - isProxyEnabled helper
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - addProperty utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - addLengthGuard utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - getProperties utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - proxify utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - addMethod utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - overwriteProperty utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - overwriteMethod utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - addChainingMethod utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - overwriteChainableMethod utility
   * Copyright(c) 2012-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - compareByInspect utility
   * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - getOwnEnumerablePropertySymbols utility
   * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - getOwnEnumerableProperties utility
   * Copyright(c) 2011-2016 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * Chai - isNaN utility
   * Copyright(c) 2012-2015 Sakthipriyan Vairamani <thechargingvolcano@gmail.com>
   * MIT Licensed
   */
  /*!
   * chai
   * Copyright(c) 2011 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*!
   * chai
   * Copyright(c) 2011-2014 Jake Luer <jake@alogicalparadox.com>
   * MIT Licensed
   */
  /*! Bundled license information:
  
  deep-eql/index.js:
    (*!
     * deep-eql
     * Copyright(c) 2013 Jake Luer <jake@alogicalparadox.com>
     * MIT Licensed
     *)
    (*!
     * Check to see if the MemoizeMap has recorded a result of the two operands
     *
     * @param {Mixed} leftHandOperand
     * @param {Mixed} rightHandOperand
     * @param {MemoizeMap} memoizeMap
     * @returns {Boolean|null} result
    *)
    (*!
     * Set the result of the equality into the MemoizeMap
     *
     * @param {Mixed} leftHandOperand
     * @param {Mixed} rightHandOperand
     * @param {MemoizeMap} memoizeMap
     * @param {Boolean} result
    *)
    (*!
     * Primary Export
     *)
    (*!
     * The main logic of the `deepEqual` function.
     *
     * @param {Mixed} leftHandOperand
     * @param {Mixed} rightHandOperand
     * @param {Object} [options] (optional) Additional options
     * @param {Array} [options.comparator] (optional) Override default algorithm, determining custom equality.
     * @param {Array} [options.memoize] (optional) Provide a custom memoization object which will cache the results of
        complex objects for a speed boost. By passing `false` you can disable memoization, but this will cause circular
        references to blow the stack.
     * @return {Boolean} equal match
    *)
    (*!
     * Compare two Regular Expressions for equality.
     *
     * @param {RegExp} leftHandOperand
     * @param {RegExp} rightHandOperand
     * @return {Boolean} result
     *)
    (*!
     * Compare two Sets/Maps for equality. Faster than other equality functions.
     *
     * @param {Set} leftHandOperand
     * @param {Set} rightHandOperand
     * @param {Object} [options] (Optional)
     * @return {Boolean} result
     *)
    (*!
     * Simple equality for flat iterable objects such as Arrays, TypedArrays or Node.js buffers.
     *
     * @param {Iterable} leftHandOperand
     * @param {Iterable} rightHandOperand
     * @param {Object} [options] (Optional)
     * @return {Boolean} result
     *)
    (*!
     * Simple equality for generator objects such as those returned by generator functions.
     *
     * @param {Iterable} leftHandOperand
     * @param {Iterable} rightHandOperand
     * @param {Object} [options] (Optional)
     * @return {Boolean} result
     *)
    (*!
     * Determine if the given object has an @@iterator function.
     *
     * @param {Object} target
     * @return {Boolean} `true` if the object has an @@iterator function.
     *)
    (*!
     * Gets all iterator entries from the given Object. If the Object has no @@iterator function, returns an empty array.
     * This will consume the iterator - which could have side effects depending on the @@iterator implementation.
     *
     * @param {Object} target
     * @returns {Array} an array of entries from the @@iterator function
     *)
    (*!
     * Gets all entries from a Generator. This will consume the generator - which could have side effects.
     *
     * @param {Generator} target
     * @returns {Array} an array of entries from the Generator.
     *)
    (*!
     * Gets all own and inherited enumerable keys from a target.
     *
     * @param {Object} target
     * @returns {Array} an array of own and inherited enumerable keys from the target.
     *)
    (*!
     * Determines if two objects have matching values, given a set of keys. Defers to deepEqual for the equality check of
     * each key. If any value of the given key is not equal, the function will return false (early).
     *
     * @param {Mixed} leftHandOperand
     * @param {Mixed} rightHandOperand
     * @param {Array} keys An array of keys to compare the values of leftHandOperand and rightHandOperand against
     * @param {Object} [options] (Optional)
     * @return {Boolean} result
     *)
    (*!
     * Recursively check the equality of two Objects. Once basic sameness has been established it will defer to `deepEqual`
     * for each enumerable key in the object.
     *
     * @param {Mixed} leftHandOperand
     * @param {Mixed} rightHandOperand
     * @param {Object} [options] (Optional)
     * @return {Boolean} result
     *)
    (*!
     * Returns true if the argument is a primitive.
     *
     * This intentionally returns true for all objects that can be compared by reference,
     * including functions and symbols.
     *
     * @param {Mixed} value
     * @return {Boolean} result
     *)
  */

  // js/index.ts
  config.includeStack = true;
  config.truncateThreshold = 0;
  function registerTests(cases) {
    const getTest = (name) => {
      const test2 = Object.hasOwn(cases, name) ? cases[name] : undefined;
      if (typeof test2 !== "function")
        throw new Error(`Unknown Nitro test: ${name}`);
      return test2;
    };
    globalThis.getNitroTestTimeoutMs = (name) => getTest(name).timeoutMs;
    globalThis.runNitroTest = async (name) => {
      await getTest(name)();
    };
  }

  // ../nitro-test/src/index.ts
  var exports_src = {};
  __export(exports_src, {
    WeirdNumbersEnum: () => WeirdNumbersEnum,
    SizeUnit: () => SizeUnit,
    OldEnum: () => OldEnum
  });

  // ../nitro-test/specs/Base.nitro.ts
  var exports_Base_nitro = {};
  __export(exports_Base_nitro, {
    SizeUnit: () => SizeUnit
  });
  __reExport(exports_Base_nitro, __toESM(require_Base(), 1));
  var SizeUnit;
  ((SizeUnit2) => {
    SizeUnit2[SizeUnit2["Points"] = 1] = "Points";
    SizeUnit2[SizeUnit2["Pixels"] = 2] = "Pixels";
  })(SizeUnit ||= {});

  // ../nitro-test/src/index.ts
  __reExport(exports_src, exports_Base_nitro);

  // ../nitro-test/specs/Child.nitro.ts
  var exports_Child_nitro = {};
  __reExport(exports_Child_nitro, __toESM(require_Child(), 1));

  // ../nitro-test/src/index.ts
  __reExport(exports_src, exports_Child_nitro);

  // ../nitro-test/specs/Grandchild.nitro.ts
  var exports_Grandchild_nitro = {};
  __reExport(exports_Grandchild_nitro, __toESM(require_Grandchild(), 1));

  // ../nitro-test/src/index.ts
  __reExport(exports_src, exports_Grandchild_nitro);

  // ../nitro-test/specs/CppBase.nitro.ts
  var exports_CppBase_nitro = {};
  __reExport(exports_CppBase_nitro, __toESM(require_CppBase(), 1));

  // ../nitro-test/src/index.ts
  __reExport(exports_src, exports_CppBase_nitro);

  // ../nitro-test/specs/CppChild.nitro.ts
  var exports_CppChild_nitro = {};
  __reExport(exports_CppChild_nitro, __toESM(require_CppChild(), 1));

  // ../nitro-test/src/index.ts
  __reExport(exports_src, exports_CppChild_nitro);

  // ../nitro-test/specs/CppGrandchild.nitro.ts
  var exports_CppGrandchild_nitro = {};
  __reExport(exports_CppGrandchild_nitro, __toESM(require_CppGrandchild(), 1));

  // ../nitro-test/src/index.ts
  __reExport(exports_src, exports_CppGrandchild_nitro);

  // ../nitro-test/specs/PlatformObject.nitro.ts
  var exports_PlatformObject_nitro = {};
  __reExport(exports_PlatformObject_nitro, __toESM(require_PlatformObject(), 1));

  // ../nitro-test/src/index.ts
  __reExport(exports_src, exports_PlatformObject_nitro);

  // ../nitro-test/specs/SomeExternalObjectChild.nitro.ts
  var exports_SomeExternalObjectChild_nitro = {};
  __reExport(exports_SomeExternalObjectChild_nitro, __toESM(require_SomeExternalObjectChild(), 1));

  // ../nitro-test/src/index.ts
  __reExport(exports_src, exports_SomeExternalObjectChild_nitro);

  // ../nitro-test/specs/TestObject.nitro.ts
  var exports_TestObject_nitro = {};
  __export(exports_TestObject_nitro, {
    WeirdNumbersEnum: () => WeirdNumbersEnum,
    OldEnum: () => OldEnum
  });
  __reExport(exports_TestObject_nitro, __toESM(require_TestObjectCpp(), 1));
  __reExport(exports_TestObject_nitro, __toESM(require_TestObjectSwiftKotlin(), 1));
  var OldEnum;
  ((OldEnum2) => {
    OldEnum2[OldEnum2["FIRST"] = 0] = "FIRST";
    OldEnum2[OldEnum2["SECOND"] = 1] = "SECOND";
    OldEnum2[OldEnum2["THIRD"] = 2] = "THIRD";
  })(OldEnum ||= {});
  var WeirdNumbersEnum;
  ((WeirdNumbersEnum2) => {
    WeirdNumbersEnum2[WeirdNumbersEnum2["A"] = 0] = "A";
    WeirdNumbersEnum2[WeirdNumbersEnum2["B"] = 32] = "B";
    WeirdNumbersEnum2[WeirdNumbersEnum2["C"] = 64] = "C";
  })(WeirdNumbersEnum ||= {});

  // ../nitro-test/src/index.ts
  __reExport(exports_src, exports_TestObject_nitro);

  // ../nitro-test-external/specs/index.ts
  var exports_specs = {};
  __export(exports_specs, {
    SizeUnit: () => SizeUnit2,
    CppOnlyValueKind: () => CppOnlyValueKind
  });

  // ../nitro-test-external/specs/Base.nitro.ts
  var exports_Base_nitro2 = {};
  __export(exports_Base_nitro2, {
    SizeUnit: () => SizeUnit2
  });
  __reExport(exports_Base_nitro2, __toESM(require_Base2(), 1));
  var SizeUnit2;
  ((SizeUnit3) => {
    SizeUnit3[SizeUnit3["Pixels"] = 10] = "Pixels";
    SizeUnit3[SizeUnit3["Normalized"] = 20] = "Normalized";
  })(SizeUnit2 ||= {});

  // ../nitro-test-external/specs/index.ts
  __reExport(exports_specs, exports_Base_nitro2);

  // ../nitro-test-external/specs/CppValueSource.nitro.ts
  var exports_CppValueSource_nitro = {};
  __export(exports_CppValueSource_nitro, {
    CppOnlyValueKind: () => CppOnlyValueKind
  });
  __reExport(exports_CppValueSource_nitro, __toESM(require_CppValueSource(), 1));
  var CppOnlyValueKind;
  ((CppOnlyValueKind2) => {
    CppOnlyValueKind2[CppOnlyValueKind2["First"] = 0] = "First";
    CppOnlyValueKind2[CppOnlyValueKind2["Second"] = 3] = "Second";
  })(CppOnlyValueKind ||= {});

  // ../nitro-test-external/specs/index.ts
  __reExport(exports_specs, exports_CppValueSource_nitro);

  // ../nitro-test-external/specs/SharedSpecializations.nitro.ts
  var exports_SharedSpecializations_nitro = {};
  __reExport(exports_SharedSpecializations_nitro, __toESM(require_SharedSpecializationsCpp(), 1));
  __reExport(exports_SharedSpecializations_nitro, __toESM(require_SharedSpecializations(), 1));

  // ../nitro-test-external/specs/index.ts
  __reExport(exports_specs, exports_SharedSpecializations_nitro);

  // ../nitro-test-external/specs/SomeExternalObject.nitro.ts
  var exports_SomeExternalObject_nitro = {};
  __reExport(exports_SomeExternalObject_nitro, __toESM(require_SomeExternalObject(), 1));

  // ../nitro-test-external/specs/index.ts
  __reExport(exports_specs, exports_SomeExternalObject_nitro);

  // js/utils/suites.ts
  function withTestTimeout(timeoutMs, test2) {
    return Object.assign(test2, { timeoutMs });
  }
  function namedCases(suite, cases) {
    return Object.fromEntries(Object.entries(cases).map(([name, test2]) => [`${suite} / ${name}`, test2]));
  }
  function casesForImplementations(suite, implementations, cases) {
    const result = {};
    for (const [implementation, create] of Object.entries(implementations)) {
      for (const [name, test2] of Object.entries(cases)) {
        result[`${suite} / ${implementation} / ${name}`] = Object.assign(() => test2(create()), { timeoutMs: test2.timeoutMs });
      }
    }
    return result;
  }
  function casesForImplementationPairs(suite, firsts, seconds, cases) {
    const result = {};
    for (const [first, createFirst] of Object.entries(firsts)) {
      for (const [second, createSecond] of Object.entries(seconds)) {
        for (const [name, test2] of Object.entries(cases)) {
          result[`${suite} / ${first} + ${second} / ${name}`] = Object.assign(() => test2(createFirst(), createSecond()), { timeoutMs: test2.timeoutMs });
        }
      }
    }
    return result;
  }

  // js/utils/cases.ts
  var testObjects = {
    TestObjectCpp: () => new exports_src.TestObjectCpp,
    TestObjectSwiftKotlin: () => new exports_src.TestObjectSwiftKotlin
  };
  var sharedSpecializations = {
    SharedSpecializationsCpp: () => new exports_specs.SharedSpecializationsCpp,
    SharedSpecializations: () => new exports_specs.SharedSpecializations
  };
  function casesForTestObjects(suite, cases) {
    return casesForImplementations(suite, testObjects, cases);
  }
  function casesForSharedSpecializations(suite, cases) {
    return casesForImplementationPairs(suite, sharedSpecializations, testObjects, cases);
  }
  function recordCallback(implementation) {
    const calls = [];
    const recorded = (...args) => {
      calls.push(args);
      return implementation?.(...args);
    };
    return Object.assign(recorded, { calls });
  }
  async function delay(ms, value) {
    const timer = new exports_src.TestObjectCpp;
    await timer.wait(ms / 1000);
    return value;
  }
  function yieldToEventLoop() {
    return delay(0);
  }
  async function waitFor(check, options = { timeout: 1000 }) {
    const deadline = Date.now() + options.timeout;
    while (true) {
      try {
        check();
        return;
      } catch (error) {
        if (Date.now() >= deadline)
          throw error;
      }
      await delay(10);
    }
  }
  function withTimeout(promise, ms = 2000) {
    let settled = false;
    const watched = promise.finally(() => {
      settled = true;
    });
    const deadline = Date.now() + ms;
    async function timeout() {
      while (!settled) {
        const remaining = deadline - Date.now();
        if (remaining <= 0)
          throw new Error(`Promise did not settle within ${ms}ms`);
        await delay(Math.min(10, remaining));
      }
      return watched;
    }
    return Promise.race([watched, timeout()]);
  }
  var STILL_PENDING = "still pending";
  function settledWithin(promise, ms = 100) {
    return Promise.race([promise, delay(ms, STILL_PENDING)]);
  }
  async function rejection(promise) {
    try {
      await promise;
    } catch (error) {
      return error;
    }
    throw new Error("Expected the Promise to reject, but it resolved");
  }
  // ../../../packages/nitro-core/js/lib/module/version.js
  var version = "1.0.0-alpha.0";

  // ../../../packages/nitro-core/js/lib/module/NitroModules.js
  var proxy = globalThis.NitroModulesProxy;
  if (proxy == null) {
    throw new Error("Nitro Modules must be installed before importing nitro-core.");
  }
  if (proxy.version !== version) {
    console.warn(`The native Nitro Modules version is ${proxy.version}, but the JS version is ${version}. Keep both versions in sync.`);
  }
  var NitroModules = proxy;

  // ../../../packages/nitro-core/js/lib/module/HybridObject.js
  var NativeHybridObject = NitroModules.getHybridClass("HybridObject");
  // ../../../packages/nitro-core/js/lib/module/NitroModulesProxy.js
  var NativeNitroModulesProxy = NitroModules.getHybridClass("NitroModulesProxy");
  // js/utils/fixtures.ts
  var TEST_PERSON = {
    age: 24,
    name: "Marc"
  };
  var TEST_CAR = {
    year: 2018,
    make: "Lamborghini",
    model: "Huracan Performante",
    power: 640,
    powertrain: "gas",
    driver: undefined,
    passengers: [
      { age: 25, name: "Sebastian" },
      { age: 27, name: "Daniel" }
    ],
    isFast: true,
    favouriteTrack: undefined,
    performanceScores: [100, 0],
    someVariant: undefined
  };
  var TEST_CAR_2 = {
    year: 2006,
    make: "Mitsubishi",
    model: "Evolution IX",
    power: 280,
    powertrain: "gas",
    driver: TEST_PERSON,
    passengers: [
      { age: 18, name: "Lukas" },
      { age: 23, name: "Simon" }
    ],
    isFast: true,
    favouriteTrack: "the road",
    performanceScores: [2, 5],
    someVariant: "hello!"
  };
  var TEST_MAP = {
    someKey: 55,
    some_other_key: 123,
    a_bool: true,
    another_bool: false
  };
  var HARDWARE_BUFFER_FORMATS = [
    { format: "rgb-565", bytesPerPixel: 2 },
    { format: "rgba-8888", bytesPerPixel: 4 },
    { format: "rgba-fp16", bytesPerPixel: 8 }
  ];
  var TEST_MAP_2 = {
    someKey: "someValue",
    anotherKey: "another-value",
    "third-key": "thirdValue"
  };
  var TEST_MAP_3 = {
    first: 14,
    second: 8247
  };
  var TEST_MAP_4 = {
    someKey: 55,
    some_other_key: 123,
    a_bool: true,
    another_bool: false,
    a_string: "hello",
    a_bigint: 1234567890n,
    a_null: null,
    a_array: [1, 2, 3]
  };
  var TEST_WRAPPED_STRUCT = {
    value: {
      value: 55.3,
      onChanged: (_num) => {}
    },
    items: []
  };
  var TEST_OPTIONAL_WRAPPER = {
    optionalArrayBuffer: new ArrayBuffer(1024),
    optionalString: "hello!"
  };
  var TEST_OPTIONAL_ENUM_WRAPPER = {
    count: 7,
    weight: 1.5,
    ttl: 30000,
    jitter: 50,
    retries: 3,
    delayMs: 250,
    timeoutMs: 60000,
    ratio: 0.75,
    threshold: 100,
    enabled: true,
    active: false,
    shouldBuffer: true,
    shouldRetry: false,
    verbose: true,
    tier: "electric",
    region: "gas",
    stage: "hybrid",
    tone: "electric"
  };
  var TEST_CUSTOM_TYPE = "hello world!";
  function sumUpAllPassengers(cars) {
    return cars.flatMap((c) => c.passengers.flatMap((p) => `${p.name} (${p.age.toFixed(0)})`)).join(", ");
  }

  // js/array-buffers.test.ts
  var LARGE_BUFFER_SIZE = 16 * 1024 * 1024;
  var NATIVE_ARRAY_BUFFER_SIZE = 10 * 1024 * 1024;
  var TEST_PATTERN = [0, 255, 17, 42];
  function fillTestPattern(array) {
    array.fill(17);
    array[0] = 0;
    array[73] = 255;
    const last = array.length - 1;
    array[last] = 42;
    return [0, 73, Math.floor(array.length / 2), last];
  }
  function bytesAt(array, indices) {
    return indices.map((index) => array[index]);
  }
  function createCountingBuffer(size) {
    const array = new Uint8Array(size);
    for (let i = 0;i < size; i++) {
      array[i] = i % 256;
    }
    return array.buffer;
  }
  var cases = {
    ...casesForTestObjects("ArrayBuffers", {
      "createArrayBuffer() returns a 10 MiB ArrayBuffer": (testObject) => {
        const buffer = testObject.createArrayBuffer();
        expect(buffer).to.be.instanceOf(ArrayBuffer);
        expect(Object.is(buffer.byteLength, NATIVE_ARRAY_BUFFER_SIZE)).to.equal(true);
      },
      "createArrayBufferFromNativeBuffer(copy) returns an ArrayBuffer": (testObject) => {
        const buffer = testObject.createArrayBufferFromNativeBuffer(true);
        expect(buffer).to.be.instanceOf(ArrayBuffer);
        expect(buffer.byteLength).to.be.greaterThan(0);
      },
      "createArrayBufferFromNativeBuffer(wrap) returns an ArrayBuffer": (testObject) => {
        const buffer = testObject.createArrayBufferFromNativeBuffer(false);
        expect(buffer).to.be.instanceOf(ArrayBuffer);
        expect(buffer.byteLength).to.be.greaterThan(0);
      },
      "getBufferLastItem(...) returns the last byte": (testObject) => {
        const buffer = new Uint8Array([13, 20, 55]);
        expect(Object.is(testObject.getBufferLastItem(buffer.buffer), 55)).to.equal(true);
      },
      "setAllValuesTo(...) fills every byte": (testObject) => {
        const buffer = new Uint8Array(30);
        testObject.setAllValuesTo(buffer.buffer, 55);
        expect(buffer).to.deep.equal(new Uint8Array(30).fill(55));
      },
      "createArrayBufferAsync() resolves to a 10 MiB ArrayBuffer": async (testObject) => {
        const buffer = await testObject.createArrayBufferAsync();
        expect(buffer).to.be.instanceOf(ArrayBuffer);
        expect(Object.is(buffer.byteLength, NATIVE_ARRAY_BUFFER_SIZE)).to.equal(true);
      },
      "copyBuffer(JS) copies bytes into independent memory": (testObject) => {
        const bufferKinds = [
          { name: "JS", create: () => new ArrayBuffer(1024) },
          {
            name: "native allocation",
            create: () => testObject.createArrayBuffer()
          },
          {
            name: "native buffer",
            create: () => testObject.createArrayBufferFromNativeBuffer(false)
          },
          {
            name: "NitroModules.createNativeArrayBuffer",
            create: () => NitroModules.createNativeArrayBuffer(1024)
          }
        ];
        const { name, create } = bufferKinds[0];
        const original = create();
        const originalArray = new Uint8Array(original);
        const indices = fillTestPattern(originalArray);
        const last = originalArray.length - 1;
        const copy = testObject.copyBuffer(original);
        const copyArray = new Uint8Array(copy);
        expect(Object.is(copy, original)).to.equal(false);
        expect(Object.is(copy.byteLength, original.byteLength)).to.equal(true);
        expect(bytesAt(copyArray, indices)).to.deep.equal(TEST_PATTERN);
        originalArray[73] = 11;
        originalArray[last] = 12;
        expect([copyArray[73], testObject.getBufferLastItem(copy)], "copy after writing to the original").to.deep.equal([255, 42]);
        copyArray[73] = 21;
        copyArray[last] = 22;
        expect([originalArray[73], testObject.getBufferLastItem(original)], "original after writing to the copy").to.deep.equal([11, 12]);
        testObject.setAllValuesTo(original, 31);
        expect([copyArray[73], testObject.getBufferLastItem(copy)], "copy after a native write to the original").to.deep.equal([21, 22]);
        testObject.setAllValuesTo(copy, 41);
        expect(bytesAt(originalArray, indices), "original after a native write to the copy").to.deep.equal([31, 31, 31, 31]);
        expect(bytesAt(copyArray, indices), "copy after a native write").to.deep.equal([41, 41, 41, 41]);
      },
      "copyBuffer(native allocation) copies bytes into independent memory": (testObject) => {
        const bufferKinds = [
          { name: "JS", create: () => new ArrayBuffer(1024) },
          {
            name: "native allocation",
            create: () => testObject.createArrayBuffer()
          },
          {
            name: "native buffer",
            create: () => testObject.createArrayBufferFromNativeBuffer(false)
          },
          {
            name: "NitroModules.createNativeArrayBuffer",
            create: () => NitroModules.createNativeArrayBuffer(1024)
          }
        ];
        const { name, create } = bufferKinds[1];
        const original = create();
        const originalArray = new Uint8Array(original);
        const indices = fillTestPattern(originalArray);
        const last = originalArray.length - 1;
        const copy = testObject.copyBuffer(original);
        const copyArray = new Uint8Array(copy);
        expect(Object.is(copy, original)).to.equal(false);
        expect(Object.is(copy.byteLength, original.byteLength)).to.equal(true);
        expect(bytesAt(copyArray, indices)).to.deep.equal(TEST_PATTERN);
        originalArray[73] = 11;
        originalArray[last] = 12;
        expect([copyArray[73], testObject.getBufferLastItem(copy)], "copy after writing to the original").to.deep.equal([255, 42]);
        copyArray[73] = 21;
        copyArray[last] = 22;
        expect([originalArray[73], testObject.getBufferLastItem(original)], "original after writing to the copy").to.deep.equal([11, 12]);
        testObject.setAllValuesTo(original, 31);
        expect([copyArray[73], testObject.getBufferLastItem(copy)], "copy after a native write to the original").to.deep.equal([21, 22]);
        testObject.setAllValuesTo(copy, 41);
        expect(bytesAt(originalArray, indices), "original after a native write to the copy").to.deep.equal([31, 31, 31, 31]);
        expect(bytesAt(copyArray, indices), "copy after a native write").to.deep.equal([41, 41, 41, 41]);
      },
      "copyBuffer(native buffer) copies bytes into independent memory": (testObject) => {
        const bufferKinds = [
          { name: "JS", create: () => new ArrayBuffer(1024) },
          {
            name: "native allocation",
            create: () => testObject.createArrayBuffer()
          },
          {
            name: "native buffer",
            create: () => testObject.createArrayBufferFromNativeBuffer(false)
          },
          {
            name: "NitroModules.createNativeArrayBuffer",
            create: () => NitroModules.createNativeArrayBuffer(1024)
          }
        ];
        const { name, create } = bufferKinds[2];
        const original = create();
        const originalArray = new Uint8Array(original);
        const indices = fillTestPattern(originalArray);
        const last = originalArray.length - 1;
        const copy = testObject.copyBuffer(original);
        const copyArray = new Uint8Array(copy);
        expect(Object.is(copy, original)).to.equal(false);
        expect(Object.is(copy.byteLength, original.byteLength)).to.equal(true);
        expect(bytesAt(copyArray, indices)).to.deep.equal(TEST_PATTERN);
        originalArray[73] = 11;
        originalArray[last] = 12;
        expect([copyArray[73], testObject.getBufferLastItem(copy)], "copy after writing to the original").to.deep.equal([255, 42]);
        copyArray[73] = 21;
        copyArray[last] = 22;
        expect([originalArray[73], testObject.getBufferLastItem(original)], "original after writing to the copy").to.deep.equal([11, 12]);
        testObject.setAllValuesTo(original, 31);
        expect([copyArray[73], testObject.getBufferLastItem(copy)], "copy after a native write to the original").to.deep.equal([21, 22]);
        testObject.setAllValuesTo(copy, 41);
        expect(bytesAt(originalArray, indices), "original after a native write to the copy").to.deep.equal([31, 31, 31, 31]);
        expect(bytesAt(copyArray, indices), "copy after a native write").to.deep.equal([41, 41, 41, 41]);
      },
      "copyBuffer(NitroModules.createNativeArrayBuffer) copies bytes into independent memory": (testObject) => {
        const bufferKinds = [
          { name: "JS", create: () => new ArrayBuffer(1024) },
          {
            name: "native allocation",
            create: () => testObject.createArrayBuffer()
          },
          {
            name: "native buffer",
            create: () => testObject.createArrayBufferFromNativeBuffer(false)
          },
          {
            name: "NitroModules.createNativeArrayBuffer",
            create: () => NitroModules.createNativeArrayBuffer(1024)
          }
        ];
        const { name, create } = bufferKinds[3];
        const original = create();
        const originalArray = new Uint8Array(original);
        const indices = fillTestPattern(originalArray);
        const last = originalArray.length - 1;
        const copy = testObject.copyBuffer(original);
        const copyArray = new Uint8Array(copy);
        expect(Object.is(copy, original)).to.equal(false);
        expect(Object.is(copy.byteLength, original.byteLength)).to.equal(true);
        expect(bytesAt(copyArray, indices)).to.deep.equal(TEST_PATTERN);
        originalArray[73] = 11;
        originalArray[last] = 12;
        expect([copyArray[73], testObject.getBufferLastItem(copy)], "copy after writing to the original").to.deep.equal([255, 42]);
        copyArray[73] = 21;
        copyArray[last] = 22;
        expect([originalArray[73], testObject.getBufferLastItem(original)], "original after writing to the copy").to.deep.equal([11, 12]);
        testObject.setAllValuesTo(original, 31);
        expect([copyArray[73], testObject.getBufferLastItem(copy)], "copy after a native write to the original").to.deep.equal([21, 22]);
        testObject.setAllValuesTo(copy, 41);
        expect(bytesAt(originalArray, indices), "original after a native write to the copy").to.deep.equal([31, 31, 31, 31]);
        expect(bytesAt(copyArray, indices), "copy after a native write").to.deep.equal([41, 41, 41, 41]);
      },
      "bounceArrayBuffer(JS) shares memory across roundtrips": (testObject) => {
        const bufferKinds = [
          { name: "JS", create: () => new ArrayBuffer(1024) },
          {
            name: "native allocation",
            create: () => testObject.createArrayBuffer()
          },
          {
            name: "native buffer",
            create: () => testObject.createArrayBufferFromNativeBuffer(false)
          },
          {
            name: "NitroModules.createNativeArrayBuffer",
            create: () => NitroModules.createNativeArrayBuffer(1024)
          }
        ];
        const { name, create } = bufferKinds[0];
        const original = create();
        const originalArray = new Uint8Array(original);
        const indices = fillTestPattern(originalArray);
        const last = originalArray.length - 1;
        const bounced = testObject.bounceArrayBuffer(original);
        const bouncedAgain = testObject.bounceArrayBuffer(bounced);
        const bouncedArray = new Uint8Array(bounced);
        const bouncedAgainArray = new Uint8Array(bouncedAgain);
        expect(Object.is(bounced.byteLength, original.byteLength)).to.equal(true);
        expect(Object.is(bouncedAgain.byteLength, original.byteLength)).to.equal(true);
        expect(bytesAt(bouncedArray, indices)).to.deep.equal(TEST_PATTERN);
        expect(bytesAt(bouncedAgainArray, indices)).to.deep.equal(TEST_PATTERN);
        originalArray[73] = 11;
        originalArray[last] = 12;
        expect([bouncedArray[73], testObject.getBufferLastItem(bounced), bouncedAgainArray[73], testObject.getBufferLastItem(bouncedAgain)], "aliases after writing to the original").to.deep.equal([11, 12, 11, 12]);
        bouncedAgainArray[73] = 21;
        bouncedAgainArray[last] = 22;
        expect([originalArray[73], testObject.getBufferLastItem(original), bouncedArray[73], testObject.getBufferLastItem(bounced)], "original and first alias after writing to the latest alias").to.deep.equal([21, 22, 21, 22]);
        testObject.setAllValuesTo(bounced, 31);
        expect(bytesAt(originalArray, indices), "original after a native write to the first alias").to.deep.equal([31, 31, 31, 31]);
        expect(bytesAt(bouncedAgainArray, indices), "latest alias after a native write to the first alias").to.deep.equal([31, 31, 31, 31]);
      },
      "bounceArrayBuffer(native allocation) shares memory across roundtrips": (testObject) => {
        const bufferKinds = [
          { name: "JS", create: () => new ArrayBuffer(1024) },
          {
            name: "native allocation",
            create: () => testObject.createArrayBuffer()
          },
          {
            name: "native buffer",
            create: () => testObject.createArrayBufferFromNativeBuffer(false)
          },
          {
            name: "NitroModules.createNativeArrayBuffer",
            create: () => NitroModules.createNativeArrayBuffer(1024)
          }
        ];
        const { name, create } = bufferKinds[1];
        const original = create();
        const originalArray = new Uint8Array(original);
        const indices = fillTestPattern(originalArray);
        const last = originalArray.length - 1;
        const bounced = testObject.bounceArrayBuffer(original);
        const bouncedAgain = testObject.bounceArrayBuffer(bounced);
        const bouncedArray = new Uint8Array(bounced);
        const bouncedAgainArray = new Uint8Array(bouncedAgain);
        expect(Object.is(bounced.byteLength, original.byteLength)).to.equal(true);
        expect(Object.is(bouncedAgain.byteLength, original.byteLength)).to.equal(true);
        expect(bytesAt(bouncedArray, indices)).to.deep.equal(TEST_PATTERN);
        expect(bytesAt(bouncedAgainArray, indices)).to.deep.equal(TEST_PATTERN);
        originalArray[73] = 11;
        originalArray[last] = 12;
        expect([bouncedArray[73], testObject.getBufferLastItem(bounced), bouncedAgainArray[73], testObject.getBufferLastItem(bouncedAgain)], "aliases after writing to the original").to.deep.equal([11, 12, 11, 12]);
        bouncedAgainArray[73] = 21;
        bouncedAgainArray[last] = 22;
        expect([originalArray[73], testObject.getBufferLastItem(original), bouncedArray[73], testObject.getBufferLastItem(bounced)], "original and first alias after writing to the latest alias").to.deep.equal([21, 22, 21, 22]);
        testObject.setAllValuesTo(bounced, 31);
        expect(bytesAt(originalArray, indices), "original after a native write to the first alias").to.deep.equal([31, 31, 31, 31]);
        expect(bytesAt(bouncedAgainArray, indices), "latest alias after a native write to the first alias").to.deep.equal([31, 31, 31, 31]);
      },
      "bounceArrayBuffer(native buffer) shares memory across roundtrips": (testObject) => {
        const bufferKinds = [
          { name: "JS", create: () => new ArrayBuffer(1024) },
          {
            name: "native allocation",
            create: () => testObject.createArrayBuffer()
          },
          {
            name: "native buffer",
            create: () => testObject.createArrayBufferFromNativeBuffer(false)
          },
          {
            name: "NitroModules.createNativeArrayBuffer",
            create: () => NitroModules.createNativeArrayBuffer(1024)
          }
        ];
        const { name, create } = bufferKinds[2];
        const original = create();
        const originalArray = new Uint8Array(original);
        const indices = fillTestPattern(originalArray);
        const last = originalArray.length - 1;
        const bounced = testObject.bounceArrayBuffer(original);
        const bouncedAgain = testObject.bounceArrayBuffer(bounced);
        const bouncedArray = new Uint8Array(bounced);
        const bouncedAgainArray = new Uint8Array(bouncedAgain);
        expect(Object.is(bounced.byteLength, original.byteLength)).to.equal(true);
        expect(Object.is(bouncedAgain.byteLength, original.byteLength)).to.equal(true);
        expect(bytesAt(bouncedArray, indices)).to.deep.equal(TEST_PATTERN);
        expect(bytesAt(bouncedAgainArray, indices)).to.deep.equal(TEST_PATTERN);
        originalArray[73] = 11;
        originalArray[last] = 12;
        expect([bouncedArray[73], testObject.getBufferLastItem(bounced), bouncedAgainArray[73], testObject.getBufferLastItem(bouncedAgain)], "aliases after writing to the original").to.deep.equal([11, 12, 11, 12]);
        bouncedAgainArray[73] = 21;
        bouncedAgainArray[last] = 22;
        expect([originalArray[73], testObject.getBufferLastItem(original), bouncedArray[73], testObject.getBufferLastItem(bounced)], "original and first alias after writing to the latest alias").to.deep.equal([21, 22, 21, 22]);
        testObject.setAllValuesTo(bounced, 31);
        expect(bytesAt(originalArray, indices), "original after a native write to the first alias").to.deep.equal([31, 31, 31, 31]);
        expect(bytesAt(bouncedAgainArray, indices), "latest alias after a native write to the first alias").to.deep.equal([31, 31, 31, 31]);
      },
      "bounceArrayBuffer(NitroModules.createNativeArrayBuffer) shares memory across roundtrips": (testObject) => {
        const bufferKinds = [
          { name: "JS", create: () => new ArrayBuffer(1024) },
          {
            name: "native allocation",
            create: () => testObject.createArrayBuffer()
          },
          {
            name: "native buffer",
            create: () => testObject.createArrayBufferFromNativeBuffer(false)
          },
          {
            name: "NitroModules.createNativeArrayBuffer",
            create: () => NitroModules.createNativeArrayBuffer(1024)
          }
        ];
        const { name, create } = bufferKinds[3];
        const original = create();
        const originalArray = new Uint8Array(original);
        const indices = fillTestPattern(originalArray);
        const last = originalArray.length - 1;
        const bounced = testObject.bounceArrayBuffer(original);
        const bouncedAgain = testObject.bounceArrayBuffer(bounced);
        const bouncedArray = new Uint8Array(bounced);
        const bouncedAgainArray = new Uint8Array(bouncedAgain);
        expect(Object.is(bounced.byteLength, original.byteLength)).to.equal(true);
        expect(Object.is(bouncedAgain.byteLength, original.byteLength)).to.equal(true);
        expect(bytesAt(bouncedArray, indices)).to.deep.equal(TEST_PATTERN);
        expect(bytesAt(bouncedAgainArray, indices)).to.deep.equal(TEST_PATTERN);
        originalArray[73] = 11;
        originalArray[last] = 12;
        expect([bouncedArray[73], testObject.getBufferLastItem(bounced), bouncedAgainArray[73], testObject.getBufferLastItem(bouncedAgain)], "aliases after writing to the original").to.deep.equal([11, 12, 11, 12]);
        bouncedAgainArray[73] = 21;
        bouncedAgainArray[last] = 22;
        expect([originalArray[73], testObject.getBufferLastItem(original), bouncedArray[73], testObject.getBufferLastItem(bounced)], "original and first alias after writing to the latest alias").to.deep.equal([21, 22, 21, 22]);
        testObject.setAllValuesTo(bounced, 31);
        expect(bytesAt(originalArray, indices), "original after a native write to the first alias").to.deep.equal([31, 31, 31, 31]);
        expect(bytesAt(bouncedAgainArray, indices), "latest alias after a native write to the first alias").to.deep.equal([31, 31, 31, 31]);
      },
      "bounceArrayBuffer(js buffer) returns the same ArrayBuffer": (testObject) => {
        const originalArray = new Uint8Array(100);
        originalArray[73] = 4;
        const bounced = testObject.bounceArrayBuffer(originalArray.buffer);
        expect(Object.is(bounced, originalArray.buffer)).to.equal(true);
        expect(Object.is(new Uint8Array(bounced)[73], 4)).to.equal(true);
      }
    }),
    ...casesForTestObjects("HardwareBuffers", {
      "createHardwareBuffer(rgb-565) size is in bytes": (testObject) => {
        const { format, bytesPerPixel } = HARDWARE_BUFFER_FORMATS[0];
        const buffer = testObject.createHardwareBuffer(100, 100, 1, format);
        expect(buffer.byteLength).to.be.at.least(100 * 100 * bytesPerPixel);
      },
      "createHardwareBuffer(rgba-8888) size is in bytes": (testObject) => {
        const { format, bytesPerPixel } = HARDWARE_BUFFER_FORMATS[1];
        const buffer = testObject.createHardwareBuffer(100, 100, 1, format);
        expect(buffer.byteLength).to.be.at.least(100 * 100 * bytesPerPixel);
      },
      "createHardwareBuffer(rgba-fp16) size is in bytes": (testObject) => {
        const { format, bytesPerPixel } = HARDWARE_BUFFER_FORMATS[2];
        const buffer = testObject.createHardwareBuffer(100, 100, 1, format);
        expect(buffer.byteLength).to.be.at.least(100 * 100 * bytesPerPixel);
      },
      "createHardwareBuffer(blob) size is exactly `width` bytes": (testObject) => {
        const buffer = testObject.createHardwareBuffer(12345, 1, 1, "blob");
        expect(Object.is(buffer.byteLength, 12345)).to.equal(true);
      },
      "copyBuffer(createHardwareBuffer(..)) keeps size and data": (testObject) => {
        const original = testObject.createHardwareBuffer(100, 100, 1, "rgba-8888");
        const originalArray = new Uint8Array(original);
        originalArray[originalArray.length - 1] = 42;
        const copy = testObject.copyBuffer(original);
        const copyArray = new Uint8Array(copy);
        expect(Object.is(copy.byteLength, original.byteLength)).to.equal(true);
        expect(Object.is(copyArray[copyArray.length - 1], 42)).to.equal(true);
      }
    }),
    ...casesForTestObjects("ArrayBuffer edge cases", {
      "bounceArrayBuffer(empty buffer) returns the same buffer": (testObject) => {
        const empty = new ArrayBuffer(0);
        expect(Object.is(testObject.bounceArrayBuffer(empty), empty)).to.equal(true);
      },
      "copyBuffer(empty buffer) returns an empty ArrayBuffer": (testObject) => {
        const copy = testObject.copyBuffer(new ArrayBuffer(0));
        expect(copy).to.be.instanceOf(ArrayBuffer);
        expect(Object.is(copy.byteLength, 0)).to.equal(true);
      },
      "getBufferLastItem(1-byte buffer) returns that byte": (testObject) => {
        expect(Object.is(testObject.getBufferLastItem(new Uint8Array([42]).buffer), 42)).to.equal(true);
      },
      "setAllValuesTo(1-byte buffer) sets that byte": (testObject) => {
        const array = new Uint8Array(1);
        testObject.setAllValuesTo(array.buffer, 42);
        expect(Object.is(array[0], 42)).to.equal(true);
      },
      "getBufferLastItem(...) reads 0 as an unsigned byte": (testObject) => {
        const value = [0, 127, 128, 255][0];
        const array = new Uint8Array([1, 2, value]);
        expect(Object.is(testObject.getBufferLastItem(array.buffer), value)).to.equal(true);
      },
      "getBufferLastItem(...) reads 127 as an unsigned byte": (testObject) => {
        const value = [0, 127, 128, 255][1];
        const array = new Uint8Array([1, 2, value]);
        expect(Object.is(testObject.getBufferLastItem(array.buffer), value)).to.equal(true);
      },
      "getBufferLastItem(...) reads 128 as an unsigned byte": (testObject) => {
        const value = [0, 127, 128, 255][2];
        const array = new Uint8Array([1, 2, value]);
        expect(Object.is(testObject.getBufferLastItem(array.buffer), value)).to.equal(true);
      },
      "getBufferLastItem(...) reads 255 as an unsigned byte": (testObject) => {
        const value = [0, 127, 128, 255][3];
        const array = new Uint8Array([1, 2, value]);
        expect(Object.is(testObject.getBufferLastItem(array.buffer), value)).to.equal(true);
      },
      "setAllValuesTo(..., 0) writes 0 to every byte": (testObject) => {
        const value = [0, 128, 255][0];
        const array = new Uint8Array(16).fill(7);
        testObject.setAllValuesTo(array.buffer, value);
        expect(array).to.deep.equal(new Uint8Array(16).fill(value));
      },
      "setAllValuesTo(..., 128) writes 128 to every byte": (testObject) => {
        const value = [0, 128, 255][1];
        const array = new Uint8Array(16).fill(7);
        testObject.setAllValuesTo(array.buffer, value);
        expect(array).to.deep.equal(new Uint8Array(16).fill(value));
      },
      "setAllValuesTo(..., 255) writes 255 to every byte": (testObject) => {
        const value = [0, 128, 255][2];
        const array = new Uint8Array(16).fill(7);
        testObject.setAllValuesTo(array.buffer, value);
        expect(array).to.deep.equal(new Uint8Array(16).fill(value));
      },
      "copyBuffer(...) copies every byte of an odd-sized buffer": (testObject) => {
        const original = createCountingBuffer(4099);
        const copy = testObject.copyBuffer(original);
        expect(Object.is(copy.byteLength, original.byteLength)).to.equal(true);
        expect(new Uint8Array(copy)).to.deep.equal(new Uint8Array(original));
      },
      "copyBuffer(16 MiB buffer) keeps its size and bytes": (testObject) => {
        const original = new Uint8Array(LARGE_BUFFER_SIZE);
        original[0] = 7;
        original[LARGE_BUFFER_SIZE / 2] = 99;
        original[LARGE_BUFFER_SIZE - 1] = 42;
        const copy = new Uint8Array(testObject.copyBuffer(original.buffer));
        expect(Object.is(copy.byteLength, LARGE_BUFFER_SIZE)).to.equal(true);
        expect([copy[0], copy[LARGE_BUFFER_SIZE / 2], copy[LARGE_BUFFER_SIZE - 1]]).to.deep.equal([7, 99, 42]);
      },
      "getBufferLastItem(view.buffer) reads the whole underlying buffer": (testObject) => {
        const view = new Uint8Array([1, 2, 3, 4]).subarray(0, 2);
        expect(Object.is(testObject.getBufferLastItem(view.buffer), 4)).to.equal(true);
      },
      "createArrayBuffer() returns independent memory every call": (testObject) => {
        const a = new Uint8Array(testObject.createArrayBuffer());
        const b = new Uint8Array(testObject.createArrayBuffer());
        a[0] = 1;
        b[0] = 2;
        expect([a[0], b[0]]).to.deep.equal([1, 2]);
      },
      "getBufferLastItem(Uint8Array) throws a TypedArray hint": (testObject) => {
        const typedArray = new Uint8Array([1, 2, 3]);
        const getLastItem = () => testObject.getBufferLastItem(typedArray);
        expect(getLastItem).to.throw(`${testObject.constructor.name}.getBufferLastItem(...)`);
        expect(getLastItem).to.throw('Object "1,2,3" is not an ArrayBuffer! Are you maybe passing a TypedArray (e.g. Uint8Array)? Try to pass its `.buffer` value.');
      },
      'getBufferLastItem({}) throws "is not an ArrayBuffer"': (testObject) => {
        expect(() => testObject.getBufferLastItem({})).to.throw('Object "[object Object]" is not an ArrayBuffer!');
      },
      'getBufferLastItem(number) throws "not even an object"': (testObject) => {
        expect(() => testObject.getBufferLastItem(55)).to.throw(`Value "55" is not an ArrayBuffer - in fact, it's not even an object!`);
      }
    }),
    ...casesForTestObjects("ArrayBuffer identity", {
      "bounceArrayBuffers(...) returns the same JS ArrayBuffers": (testObject) => {
        const a = new ArrayBuffer(8);
        const b = new ArrayBuffer(16);
        const result = testObject.bounceArrayBuffers([a, b, a]);
        expect(result).to.have.length(3);
        expect(Object.is(result[0], a)).to.equal(true);
        expect(Object.is(result[1], b)).to.equal(true);
        expect(Object.is(result[2], a)).to.equal(true);
      },
      "bounceOptionalWrapper(...) keeps the same JS ArrayBuffer": (testObject) => {
        const buffer = new ArrayBuffer(8);
        expect(Object.is(testObject.bounceOptionalWrapper({ optionalArrayBuffer: buffer }).optionalArrayBuffer, buffer)).to.equal(true);
      },
      "bounceComplexVariant(...) returns the same JS ArrayBuffer": (testObject) => {
        const buffer = new ArrayBuffer(8);
        expect(Object.is(testObject.bounceComplexVariant(buffer), buffer)).to.equal(true);
      }
    })
  };

  // js/utils/helpers.ts
  function deferred() {
    let resolve;
    let reject;
    const promise = new Promise((promiseResolve, promiseReject) => {
      resolve = promiseResolve;
      reject = promiseReject;
    });
    return { promise, resolve, reject };
  }
  function debugOnly(string) {
    return NitroModules.buildType === "debug" ? string : "";
  }

  // js/async.test.ts
  var CALLBACK_TIMEOUT = { timeout: 2000 };
  var CREATED_ARRAY_BUFFER_SIZE = 1024 * 1024 * 10;
  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function exactly(text) {
    return new RegExp(`^${escapeRegExp(text)}$`);
  }
  function fibonacci(n) {
    let current = 0n;
    let next = 1n;
    for (let i = 0;i < n; i++) {
      [current, next] = [next, current + next];
    }
    return current;
  }
  function exactNativeMessage(prefix, message) {
    return new RegExp(`^${escapeRegExp(prefix)}(?:[\\w.$]+: )?${escapeRegExp(message)}(?:\\n|$)`);
  }
  function rejectionMessage(message) {
    return exactNativeMessage("", message);
  }
  function nativeErrorMessage(objectName, method, message) {
    return exactNativeMessage(`${objectName}.${method}(...): `, message);
  }
  var cases2 = {
    ...casesForTestObjects("Callbacks", {
      "callInlineCallback(...) runs synchronously exactly once": (testObject) => {
        const order = ["before"];
        testObject.callInlineCallback(() => {
          order.push("callback");
        });
        order.push("after");
        expect(order).to.deep.equal(["before", "callback", "after"]);
      },
      "callInlineCallbackWithValue(...) forwards the argument and returns the result": (testObject) => {
        const values = [];
        const result = testObject.callInlineCallbackWithValue(21, (value) => {
          values.push(value);
          return value * 2;
        });
        expect(values).to.deep.equal([21]);
        expect(result).to.equal(42);
      },
      "callInlineCallback(...) propagates a thrown callback error": (testObject) => {
        expect(() => testObject.callInlineCallback(() => {
          throw new Error("Inline void callback failed");
        })).to.throw("Inline void callback failed");
      },
      "callInlineCallbackWithValue(...) propagates a thrown callback error": (testObject) => {
        expect(() => testObject.callInlineCallbackWithValue(21, () => {
          throw new Error("Inline value callback failed");
        })).to.throw("Inline value callback failed");
      },
      "callCallback(...) calls the callback once without arguments": async (testObject) => {
        const callback = recordCallback();
        testObject.callCallback(callback);
        await waitFor(() => expect(callback.calls).to.have.length(1), CALLBACK_TIMEOUT);
        expect(callback.calls).to.deep.include([]);
      },
      "callWithOptional(undefined) calls back with undefined": async (testObject) => {
        const callback = recordCallback();
        testObject.callWithOptional(undefined, callback);
        await waitFor(() => expect(callback.calls).to.deep.include([undefined]), CALLBACK_TIMEOUT);
      },
      "callWithOptional(433) calls back with 433": async (testObject) => {
        const callback = recordCallback();
        testObject.callWithOptional(433, callback);
        await waitFor(() => expect(callback.calls).to.deep.include([433]), CALLBACK_TIMEOUT);
      },
      "getValueFromJsCallback(...) passes the JS value to the second callback": async (testObject) => {
        const andThenCall = recordCallback();
        await withTimeout(testObject.getValueFromJsCallback(() => "hello", andThenCall));
        await waitFor(() => expect(andThenCall.calls).to.deep.include(["hello"]), CALLBACK_TIMEOUT);
      },
      "callCallbackThatReturnsPromiseVoid(...) awaits the returned Promise": async (testObject) => {
        const callback = recordCallback(() => Promise.resolve());
        await expect(await withTimeout(testObject.callCallbackThatReturnsPromiseVoid(callback))).to.equal(undefined);
        expect(callback.calls).to.have.length(1);
      },
      "getValueFromJSCallbackAndWait(...) awaits a single callback": async (testObject) => {
        await expect(Object.is(await withTimeout(testObject.getValueFromJSCallbackAndWait(() => 73)), 73)).to.equal(true);
      },
      "callAll(...) calls all three callbacks in order": async (testObject) => {
        const calls = [];
        const first = recordCallback(() => {
          calls.push("first");
        });
        const second = recordCallback(() => {
          calls.push("second");
        });
        const third = recordCallback(() => {
          calls.push("third");
        });
        testObject.callAll(first, second, third);
        await waitFor(() => {
          expect(first.calls).to.have.length(1);
          expect(second.calls).to.have.length(1);
          expect(third.calls).to.have.length(1);
        }, CALLBACK_TIMEOUT);
        expect(calls).to.deep.equal(["first", "second", "third"]);
      },
      "callSumUpNTimes(...) calls the callback multiple times": async (testObject) => {
        const callback = recordCallback(() => 7);
        await expect(Object.is(await withTimeout(testObject.callSumUpNTimes(callback, 5)), 7 * 5)).to.equal(true);
        expect(callback.calls).to.have.length(5);
      },
      "callbackAsyncPromise(...) awaits an async callback on native": async (testObject) => {
        await expect(Object.is(await withTimeout(testObject.callbackAsyncPromise(async () => 13)), 13)).to.equal(true);
      },
      "callbackAsyncPromiseBuffer(...) awaits an async ArrayBuffer callback on native": async (testObject) => {
        const result = await withTimeout(testObject.callbackAsyncPromiseBuffer(async () => {
          const buffer = await testObject.createArrayBufferAsync();
          const bytes2 = new Uint8Array(buffer);
          bytes2.set([13, 37]);
          bytes2[bytes2.length - 1] = 42;
          return buffer;
        }));
        expect(result).to.be.instanceOf(ArrayBuffer);
        expect(Object.is(result.byteLength, CREATED_ARRAY_BUFFER_SIZE)).to.equal(true);
        const bytes = new Uint8Array(result);
        expect([bytes[0], bytes[1], bytes[bytes.length - 1]]).to.deep.equal([13, 37, 42]);
      },
      "callbackAsyncPromise(...) rejects when the JS callback throws": async (testObject) => {
        await expect(await rejection(withTimeout(testObject.callbackAsyncPromise(() => {
          throw new Error("throwing in JS!");
        })))).to.be.instanceOf(Error).and.have.property("message").that.include("throwing in JS!");
      },
      "getComplexCallback() returns a native function": (testObject) => {
        const callback = testObject.getComplexCallback();
        expect(callback).to.be.a("function");
        expect(callback(55)).to.equal(undefined);
      },
      "twoOptionalCallbacks(...) calls both callbacks": async (testObject) => {
        const first = recordCallback();
        const second = recordCallback();
        testObject.twoOptionalCallbacks(55, first, second);
        await waitFor(() => {
          expect(first.calls).to.deep.include([55]);
          expect(second.calls.some((args) => args.length === 1 && typeof args[0] === "string" && args[0].includes("Hello"))).to.equal(true);
        }, CALLBACK_TIMEOUT);
      },
      "twoOptionalCallbacks(...) works without callbacks": (testObject) => {
        testObject.twoOptionalCallbacks(55);
      },
      "errorCallback(...) calls back with an Error": async (testObject) => {
        const onError = recordCallback();
        testObject.errorCallback(onError);
        await waitFor(() => expect(onError.calls.some((args) => args.length === 1 && args[0] instanceof Error)).to.equal(true), CALLBACK_TIMEOUT);
        expect(onError.calls[0]?.[0]).to.have.property("message").that.matches(/^(?:[\w.$]+: )?Some Error!(?:\n|$)/);
      },
      "createNativeCallback(...) invokes the wrapped JS callback": async (testObject) => {
        const wrapped = recordCallback();
        const callback = testObject.createNativeCallback(wrapped);
        callback(55);
        await waitFor(() => expect(wrapped.calls).to.deep.include([55]), CALLBACK_TIMEOUT);
      },
      "callCallback(...) calls the callback only after returning": async (testObject) => {
        const callback = recordCallback();
        testObject.callCallback(callback);
        expect(callback.calls).to.have.length(0);
        await waitFor(() => expect(callback.calls).to.have.length(1), CALLBACK_TIMEOUT);
      },
      "callWithOptional(0, ...) calls back with 0 instead of undefined": async (testObject) => {
        const callback = recordCallback();
        testObject.callWithOptional(0, callback);
        await waitFor(() => expect(callback.calls).to.deep.include([0]), CALLBACK_TIMEOUT);
      },
      "twoOptionalCallbacks(...) calls only the first callback without a second one": async (testObject) => {
        const first = recordCallback();
        testObject.twoOptionalCallbacks(55, first);
        await waitFor(() => expect(first.calls).to.deep.include([55]), CALLBACK_TIMEOUT);
      },
      "twoOptionalCallbacks(...) calls the second callback when the first is undefined": async (testObject) => {
        const second = recordCallback();
        testObject.twoOptionalCallbacks(55, undefined, second);
        await waitFor(() => expect(second.calls.some((args) => args.length === 1 && typeof args[0] === "string" && /^Hello/.test(args[0]))).to.equal(true), CALLBACK_TIMEOUT);
      },
      "createNativeCallback(...) forwards every call in order": async (testObject) => {
        const wrapped = recordCallback();
        const callback = testObject.createNativeCallback(wrapped);
        callback(1);
        callback(2);
        callback(3);
        await waitFor(() => expect(wrapped.calls).to.have.length(3), CALLBACK_TIMEOUT);
        expect(wrapped.calls).to.deep.equal([[1], [2], [3]]);
      },
      "getComplexCallback() returns a function with length 1": (testObject) => {
        expect(testObject.getComplexCallback()).to.have.length(1);
      },
      "getComplexCallback() function throws when called without arguments": (testObject) => {
        const callback = testObject.getComplexCallback();
        expect(() => callback()).to.throw(exactly("Callback expected 1 arguments, but received 0!"));
      },
      "getComplexCallback() function throws when called with too many arguments": (testObject) => {
        const callback = testObject.getComplexCallback();
        expect(() => callback(1, 2)).to.throw(exactly("Callback expected 1 arguments, but received 2!"));
      },
      "callSumUpNTimes(..., 0) resolves to 0 without calling back": async (testObject) => {
        const callback = recordCallback(() => 7);
        await expect(Object.is(await withTimeout(testObject.callSumUpNTimes(callback, 0)), 0)).to.equal(true);
        expect(callback.calls).to.have.length(0);
      },
      "callSumUpNTimes(..., 20) sums 20 sequential callback results": async (testObject) => {
        let count = 0;
        const callback = recordCallback(() => ++count);
        await expect(Object.is(await withTimeout(testObject.callSumUpNTimes(callback, 20), 5000), 20 * 21 / 2)).to.equal(true);
        expect(callback.calls).to.have.length(20);
      },
      "callSumUpNTimes(...) rejects when the callback throws": async (testObject) => {
        const callback = () => {
          throw new Error("sum callback failed");
        };
        await expect(await rejection(withTimeout(testObject.callSumUpNTimes(callback, 3)))).to.be.instanceOf(Error).and.have.property("message").that.include("sum callback failed");
      },
      "callSumUpNTimes(...) stops calling back after the callback threw": async (testObject) => {
        let count = 0;
        const callback = recordCallback(() => {
          count++;
          if (count === 2) {
            throw new Error("second call failed");
          }
          return 1;
        });
        await expect(await rejection(withTimeout(testObject.callSumUpNTimes(callback, 5)))).to.be.instanceOf(Error).and.have.property("message").that.include("second call failed");
        expect(callback.calls).to.have.length(2);
      },
      "getValueFromJSCallbackAndWait(...) rejects when getValue throws": async (testObject) => {
        const getValue = () => {
          throw new Error("getValue failed");
        };
        await expect(await rejection(withTimeout(testObject.getValueFromJSCallbackAndWait(getValue)))).to.be.instanceOf(Error).and.have.property("message").that.include("getValue failed");
      },
      "getValueFromJsCallback(...) rejects when the callback throws": async (testObject) => {
        const callback = () => {
          throw new Error("getting the value failed");
        };
        await expect(await rejection(withTimeout(testObject.getValueFromJsCallback(callback, () => {})))).to.be.instanceOf(Error).and.have.property("message").that.include("getting the value failed");
      },
      "getValueFromJsCallback(...) skips andThenCall when the callback throws": async (testObject) => {
        const andThenCall = recordCallback();
        const callback = () => {
          throw new Error("getting the value failed");
        };
        await expect(await rejection(withTimeout(testObject.getValueFromJsCallback(callback, andThenCall)))).to.be.instanceOf(Error);
        expect(andThenCall.calls).to.have.length(0);
      },
      "getValueFromJsCallback(...) passes a non-ASCII string unchanged": async (testObject) => {
        const value = "Grüße, 世界 \uD83D\uDC4B";
        const andThenCall = recordCallback();
        await withTimeout(testObject.getValueFromJsCallback(() => value, andThenCall));
        await waitFor(() => expect(andThenCall.calls).to.deep.include([value]), CALLBACK_TIMEOUT);
      },
      "callbackAsyncPromise(...) awaits a callback that resolves later": async (testObject) => {
        const callback = () => delay(50, 21);
        await expect(Object.is(await withTimeout(testObject.callbackAsyncPromise(callback)), 21)).to.equal(true);
      },
      'callbackAsyncPromise(...) rejects with "<name>: <message>" when the async callback rejects': async (testObject) => {
        const callback = () => Promise.reject(new Error("rejected in an async callback"));
        await expect(await rejection(withTimeout(testObject.callbackAsyncPromise(callback)))).to.be.instanceOf(Error).and.have.property("message").that.include("Error: rejected in an async callback");
      },
      "callCallbackThatReturnsPromiseVoid(...) rejects when the returned Promise rejects": async (testObject) => {
        const callback = () => Promise.reject(new Error("void Promise rejected"));
        await expect(await rejection(withTimeout(testObject.callCallbackThatReturnsPromiseVoid(callback)))).to.be.instanceOf(Error).and.have.property("message").that.include("Error: void Promise rejected");
      },
      "callbackAsyncPromiseBuffer(...) keeps the bytes of a JS ArrayBuffer": async (testObject) => {
        const buffer = new Uint8Array([0, 1, 127, 128, 255]).buffer;
        const result = await withTimeout(testObject.callbackAsyncPromiseBuffer(() => Promise.resolve(buffer)));
        expect(result).to.be.instanceOf(ArrayBuffer);
        expect(new Uint8Array(result)).to.deep.equal(new Uint8Array([0, 1, 127, 128, 255]));
      }
    }),
    ...casesForTestObjects("Sync callbacks", {
      "callbackSync(...) calls the callback synchronously": (testObject) => {
        const callback = recordCallback(() => 55);
        expect(Object.is(testObject.callbackSync(callback), 55)).to.equal(true);
        expect(callback.calls).to.have.length(1);
      },
      "getSyncNumberCallback() returns a callback that returns 55": (testObject) => {
        const callback = testObject.getSyncNumberCallback();
        expect(Object.is(callback(), 55)).to.equal(true);
      },
      "bounceSyncInt64Callback(...) roundtrips -9223372036854775808": (testObject) => {
        const value = [-(2n ** 63n), -1n, 0n, 2n ** 63n - 1n][0];
        const callback = testObject.bounceSyncInt64Callback((input) => input);
        expect(Object.is(callback(value), value)).to.equal(true);
      },
      "bounceSyncInt64Callback(...) roundtrips -1": (testObject) => {
        const value = [-(2n ** 63n), -1n, 0n, 2n ** 63n - 1n][1];
        const callback = testObject.bounceSyncInt64Callback((input) => input);
        expect(Object.is(callback(value), value)).to.equal(true);
      },
      "bounceSyncInt64Callback(...) roundtrips 0": (testObject) => {
        const value = [-(2n ** 63n), -1n, 0n, 2n ** 63n - 1n][2];
        const callback = testObject.bounceSyncInt64Callback((input) => input);
        expect(Object.is(callback(value), value)).to.equal(true);
      },
      "bounceSyncInt64Callback(...) roundtrips 9223372036854775807": (testObject) => {
        const value = [-(2n ** 63n), -1n, 0n, 2n ** 63n - 1n][3];
        const callback = testObject.bounceSyncInt64Callback((input) => input);
        expect(Object.is(callback(value), value)).to.equal(true);
      },
      "callbackSync(...) calls the callback without arguments": (testObject) => {
        const callback = recordCallback(() => 55);
        testObject.callbackSync(callback);
        expect(callback.calls).to.deep.include([]);
      },
      "callbackSync(...) returns a fractional result unchanged": (testObject) => {
        expect(Object.is(testObject.callbackSync(() => -13.37), -13.37)).to.equal(true);
      },
      "callbackSync(...) rethrows the JS error with the method name": (testObject) => {
        const callback = () => {
          throw new Error("sync callback failed");
        };
        expect(() => testObject.callbackSync(callback)).to.throw(new RegExp(`^${escapeRegExp(`${testObject.constructor.name}.callbackSync(...): `)}.*sync callback failed`));
      },
      "getSyncNumberCallback() function throws when called with an argument": (testObject) => {
        const callback = testObject.getSyncNumberCallback();
        expect(() => callback(1)).to.throw(exactly("Callback expected 0 arguments, but received 1!"));
      },
      "bounceSyncInt64Callback(...) returns the result of the JS callback": (testObject) => {
        const callback = testObject.bounceSyncInt64Callback((input) => input * 2n);
        expect(Object.is(callback(21n), 42n)).to.equal(true);
      },
      "bounceSyncInt64Callback(...) calls the JS callback synchronously": (testObject) => {
        const jsCallback = recordCallback((input) => input);
        const callback = testObject.bounceSyncInt64Callback(jsCallback);
        callback(5n);
        expect(jsCallback.calls).to.deep.include([5n]);
      }
    }),
    ...casesForTestObjects("Promises", {
      "wait(0.1) resolves": async (testObject) => {
        await expect(await testObject.wait(0.1)).to.equal(undefined);
      },
      "calculateFibonacciSync(10) returns 55n": (testObject) => {
        expect(Object.is(testObject.calculateFibonacciSync(10), 55n)).to.equal(true);
      },
      "calculateFibonacciAsync(10) resolves to 55n": async (testObject) => {
        await expect(Object.is(await testObject.calculateFibonacciAsync(10), 55n)).to.equal(true);
      },
      "promiseThrows() rejects": async (testObject) => {
        const promise = testObject.promiseThrows();
        expect(promise).to.be.instanceOf(Promise);
        await expect(await rejection(promise)).to.be.instanceOf(Error);
        await expect(await rejection(promise)).to.be.instanceOf(Error).and.have.property("message").that.match(rejectionMessage("Promise throws :)"));
      },
      "promiseReturnsInstantly() resolves to 55": async (testObject) => {
        await expect(Object.is(await testObject.promiseReturnsInstantly(), 55)).to.equal(true);
      },
      "promiseReturnsInstantlyAsync() resolves to 55": async (testObject) => {
        await expect(Object.is(await testObject.promiseReturnsInstantlyAsync(), 55)).to.equal(true);
      },
      "promiseReturnsInstantlyAsync() resolves 100 parallel calls": async (testObject) => {
        const results = await Promise.all(Array.from({ length: 100 }, () => testObject.promiseReturnsInstantlyAsync()));
        expect(results).to.deep.equal(Array(100).fill(55));
      },
      "promiseThatResolvesVoidInstantly() resolves to undefined": async (testObject) => {
        await expect(await testObject.promiseThatResolvesVoidInstantly()).to.equal(undefined);
      },
      "promiseThatResolvesToUndefined() resolves to undefined": async (testObject) => {
        await expect(await testObject.promiseThatResolvesToUndefined()).to.equal(undefined);
      },
      "awaitNullablePromise() resolves to undefined": async (testObject) => {
        await expect(await testObject.awaitNullablePromise()).to.equal(undefined);
      },
      "wait(0.5) twice runs in parallel": async (testObject) => {
        const start = Date.now();
        await Promise.all([testObject.wait(0.5), testObject.wait(0.5)]);
        const duration = Date.now() - start;
        expect(duration, "ms for two parallel wait(0.5) calls").to.be.lessThan(1000);
      },
      "calculateFibonacciAsync(0) resolves to 0n": async (testObject) => {
        await expect(Object.is(await testObject.calculateFibonacciAsync(0), 0n)).to.equal(true);
      },
      "calculateFibonacciAsync(1) resolves to 1n": async (testObject) => {
        await expect(Object.is(await testObject.calculateFibonacciAsync(1), 1n)).to.equal(true);
      },
      "calculateFibonacciAsync(...) resolves 50 parallel calls with their own results": async (testObject) => {
        const inputs = Array.from({ length: 50 }, (_, i) => i % 25);
        const results = await Promise.all(inputs.map((n) => testObject.calculateFibonacciAsync(n)));
        expect(results).to.deep.equal(inputs.map(fibonacci));
      },
      "wait(...) does not block the JS thread": async (testObject) => {
        const waited = testObject.wait(1).then(() => "wait finished");
        await expect(Object.is(await Promise.race([waited, delay(20, "JS timer fired")]), "JS timer fired")).to.equal(true);
      }
    }),
    ...casesForTestObjects("Pending native Promises", {
      "createPendingPromise() stays pending until it is triggered": async (testObject) => {
        const object = testObject.newTestObject();
        const promise = object.createPendingPromise();
        try {
          await expect(Object.is(await settledWithin(promise), STILL_PENDING)).to.equal(true);
        } finally {
          object.resolvePendingPromiseOnWorker();
        }
      },
      "resolvePendingPromiseOnWorker() resolves the pending Promise to 55": async (testObject) => {
        const object = testObject.newTestObject();
        const promise = object.createPendingPromise();
        object.resolvePendingPromiseOnWorker();
        await expect(Object.is(await withTimeout(promise), 55)).to.equal(true);
      },
      "createPendingPromise() throws while another Promise is pending": async (testObject) => {
        const object = testObject.newTestObject();
        const first = object.createPendingPromise();
        try {
          expect(() => object.createPendingPromise()).to.throw(nativeErrorMessage(testObject.constructor.name, "createPendingPromise", "A pending Promise is already waiting for completion."));
        } finally {
          object.resolvePendingPromiseOnWorker();
        }
        await expect(Object.is(await withTimeout(first), 55)).to.equal(true);
      },
      "resolvePendingPromiseOnWorker() throws without a pending Promise": (testObject) => {
        const object = testObject.newTestObject();
        expect(() => object.resolvePendingPromiseOnWorker()).to.throw(nativeErrorMessage(testObject.constructor.name, "resolvePendingPromiseOnWorker", "No pending Promise is waiting for completion."));
      },
      "createPendingPromise() works again after the previous Promise resolved": async (testObject) => {
        const object = testObject.newTestObject();
        const first = object.createPendingPromise();
        object.resolvePendingPromiseOnWorker();
        await expect(Object.is(await withTimeout(first), 55)).to.equal(true);
        const second = object.createPendingPromise();
        object.resolvePendingPromiseOnWorker();
        await expect(Object.is(await withTimeout(second), 55)).to.equal(true);
      },
      "createPendingPromise() has a separate pending slot per TestObject": async (testObject) => {
        const first = testObject.newTestObject();
        const second = testObject.newTestObject();
        const firstPromise = first.createPendingPromise();
        const secondPromise = second.createPendingPromise();
        first.resolvePendingPromiseOnWorker();
        second.resolvePendingPromiseOnWorker();
        await expect(await withTimeout(Promise.all([firstPromise, secondPromise]))).to.deep.equal([55, 55]);
      }
    }),
    ...casesForTestObjects("JS Promises awaited on native", {
      "awaitAndGetPromise(...) resolves to the JS number": async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitAndGetPromise(jsPromise.promise);
        jsPromise.resolve(5);
        await expect(Object.is(await withTimeout(nativePromise), 5)).to.equal(true);
      },
      "awaitAndGetComplexPromise(...) resolves to the JS Car": async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitAndGetComplexPromise(jsPromise.promise);
        jsPromise.resolve(TEST_CAR);
        await expect(await withTimeout(nativePromise)).to.deep.equal(TEST_CAR);
      },
      "awaitPromise(...) resolves when the JS Promise resolves": async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitPromise(jsPromise.promise);
        jsPromise.resolve();
        await expect(await withTimeout(nativePromise)).to.equal(undefined);
      },
      "awaitPromise(...) rejects when the JS Promise rejects": async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitPromise(jsPromise.promise);
        jsPromise.reject(new Error("rejected from JS!"));
        await expect(await rejection(withTimeout(nativePromise))).to.be.instanceOf(Error).and.have.property("message").that.include("rejected from JS!");
      },
      "awaitAndGetPromise(...) stays pending while the JS Promise is pending": async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitAndGetPromise(jsPromise.promise);
        try {
          await expect(Object.is(await settledWithin(nativePromise), STILL_PENDING)).to.equal(true);
        } finally {
          jsPromise.resolve(0);
        }
      },
      "awaitAndGetPromise(...) resolves an already resolved JS Promise": async (testObject) => {
        await expect(Object.is(await withTimeout(testObject.awaitAndGetPromise(Promise.resolve(42))), 42)).to.equal(true);
      },
      'awaitAndGetPromise(...) rejects with "<name>: <message>" of the JS error': async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitAndGetPromise(jsPromise.promise);
        jsPromise.reject(new Error("rejected from JS!"));
        await expect(await rejection(withTimeout(nativePromise))).to.be.instanceOf(Error).and.have.property("message").that.match(rejectionMessage("Error: rejected from JS!"));
      },
      "awaitAndGetComplexPromise(...) rejects when the JS Promise rejects": async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitAndGetComplexPromise(jsPromise.promise);
        jsPromise.reject(new Error("no car from JS!"));
        await expect(await rejection(withTimeout(nativePromise))).to.be.instanceOf(Error).and.have.property("message").that.include("Error: no car from JS!");
      },
      "awaitPromise(...) rejection keeps the name of a TypeError": async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitPromise(jsPromise.promise);
        jsPromise.reject(new TypeError("wrong type from JS!"));
        await expect(await rejection(withTimeout(nativePromise))).to.be.instanceOf(Error).and.have.property("message").that.include("TypeError: wrong type from JS!");
      },
      "awaitAndGetComplexPromise(...) keeps every optional Car field": async (testObject) => {
        await expect(await withTimeout(testObject.awaitAndGetComplexPromise(Promise.resolve(TEST_CAR_2)))).to.deep.equal(TEST_CAR_2);
      },
      "awaitAndGetPromise(...) resolves 50 parallel JS Promises with their own values": async (testObject) => {
        const jsPromises = Array.from({ length: 50 }, () => deferred());
        const nativePromises = jsPromises.map((jsPromise) => testObject.awaitAndGetPromise(jsPromise.promise));
        for (let i = jsPromises.length - 1;i >= 0; i--) {
          jsPromises[i].resolve(i * 1.5);
        }
        await expect(await withTimeout(Promise.all(nativePromises))).to.deep.equal(jsPromises.map((_, i) => i * 1.5));
      },
      "awaitPromise(...) throws synchronously for a non-Promise argument": (testObject) => {
        expect(() => testObject.awaitPromise(5)).to.throw(`${testObject.constructor.name}.awaitPromise(...): `);
      }
    }),
    ...casesForTestObjects("Promises under parallel load", {
      "newTestObjectAsync() resolves HybridObjects under parallel load": async (testObject) => {
        let objects = [];
        for (let round = 0;round < 20; round++) {
          objects = await Promise.all(Array.from({ length: 32 }, () => testObject.newTestObjectAsync()));
        }
        expect(objects).to.have.length(32);
        for (const object of objects) {
          expect(Object.is(NitroModules.isHybridObject(object), true)).to.equal(true);
        }
      }
    })
  };

  // js/callback-conventions.test.ts
  var CALLBACK_TIMEOUT2 = { timeout: 2000 };
  var cases3 = {
    ...casesForTestObjects("Callback conventions", {
      "callSync runs the JS callback before the native method returns": (testObject) => {
        const order = ["before"];
        testObject.callSyncCallback(21, (value) => {
          order.push(`callback(${value})`);
        });
        order.push("after");
        expect(order).to.deep.equal(["before", "callback(21)", "after"]);
      },
      "callSync throws the JS error to the native caller": (testObject) => {
        expect(() => testObject.callSyncCallback(21, () => {
          throw new Error("callSync failed");
        })).to.throw("callSync failed");
      },
      "callAsync runs the JS callback after the native method returns": async (testObject) => {
        const callback = recordCallback((value) => value * 2);
        const promise = testObject.callAsyncCallback(21, callback);
        expect(callback.calls).to.have.length(0);
        const result = await withTimeout(promise);
        expect(result).to.equal(42);
        expect(callback.calls).to.deep.equal([[21]]);
      },
      "callAsync rejects when the JS callback throws": async (testObject) => {
        const promise = testObject.callAsyncCallback(21, () => {
          throw new Error("callAsync failed");
        });
        const error = await rejection(withTimeout(promise));
        expect(error).to.be.instanceOf(Error).and.have.property("message").that.include("callAsync failed");
      },
      "callAsync of a void callback resolves after the JS callback ran": async (testObject) => {
        const callback = recordCallback();
        const promise = testObject.callAsyncVoidCallback(callback);
        expect(callback.calls).to.have.length(0);
        const result = await withTimeout(promise);
        expect(result).to.equal(undefined);
        expect(callback.calls).to.have.length(1);
      },
      "callAsync of a void callback rejects when the JS callback throws": async (testObject) => {
        const promise = testObject.callAsyncVoidCallback(() => {
          throw new Error("void callAsync failed");
        });
        const error = await rejection(withTimeout(promise));
        expect(error).to.be.instanceOf(Error).and.have.property("message").that.include("void callAsync failed");
      },
      "callAsync converts boolean arguments and results": async (testObject) => {
        const callback = recordCallback((value) => !value);
        const promise = testObject.callAsyncBooleanCallback(true, callback);
        expect(callback.calls).to.have.length(0);
        const result = await withTimeout(promise);
        expect(result).to.equal(false);
        expect(callback.calls).to.deep.equal([[true]]);
      },
      "callAsync can be awaited from a native background task": async (testObject) => {
        const callback = recordCallback((value) => value * 2);
        const promise = testObject.awaitAsyncCallback(20, callback);
        expect(callback.calls).to.have.length(0);
        const result = await withTimeout(promise);
        expect(result).to.equal(41);
        expect(callback.calls).to.deep.equal([[20]]);
      },
      "callAsync awaited from a native background task rejects when the JS callback throws": async (testObject) => {
        const promise = testObject.awaitAsyncCallback(20, () => {
          throw new Error("awaited callAsync failed");
        });
        const error = await rejection(withTimeout(promise));
        expect(error).to.be.instanceOf(Error).and.have.property("message").that.include("awaited callAsync failed");
      },
      "callAndForget runs the JS callback after the native method returns": async (testObject) => {
        const callback = recordCallback((value) => value * 2);
        testObject.callAndForgetCallback(21, callback);
        expect(callback.calls).to.have.length(0);
        await waitFor(() => expect(callback.calls).to.deep.equal([[21]]), CALLBACK_TIMEOUT2);
      },
      "callAndForget keeps working after the JS callback throws": async (testObject) => {
        const throwing = recordCallback(() => {
          throw new Error("callAndForget failed");
        });
        expect(() => testObject.callAndForgetCallback(1, throwing)).not.to.throw();
        await waitFor(() => expect(throwing.calls).to.have.length(1), CALLBACK_TIMEOUT2);
        const next = recordCallback((value) => value);
        testObject.callAndForgetCallback(2, next);
        await waitFor(() => expect(next.calls).to.deep.equal([[2]]), CALLBACK_TIMEOUT2);
      },
      "callAsync of a native callback resolves with its result": async (testObject) => {
        const result = await withTimeout(testObject.callNativeCallbackAsync(21));
        expect(result).to.equal(42);
      },
      "callAsync of a throwing native callback rejects": async (testObject) => {
        const promise = testObject.callThrowingNativeCallbackAsync("native callAsync failed");
        const error = await rejection(withTimeout(promise));
        expect(error).to.be.instanceOf(Error).and.have.property("message").that.include("native callAsync failed");
      },
      "callAndForget of a throwing native callback does not throw": (testObject) => {
        expect(() => testObject.callThrowingNativeCallbackAndForget("native callAndForget failed")).not.to.throw();
      },
      "InlineCallback can be called inline and then escaped": async (testObject) => {
        const callback = recordCallback((value) => value + 1);
        const promise = testObject.callInlineCallbackThenEscape(1, callback);
        expect(callback.calls).to.deep.equal([[1]]);
        const result = await withTimeout(promise);
        expect(result).to.equal(3);
        expect(callback.calls).to.deep.equal([[1], [2]]);
      }
    })
  };

  // js/utils/testObjects.ts
  var HybridChild = new exports_src.TestObjectSwiftKotlin().createChild();
  var HybridSomeExternalObject = new exports_specs.Base().createExternalObject();
  function isSwift(testObject) {
    return testObject.constructor.name === "TestObjectSwiftKotlin" && globalThis.__nitroTestPlatform === "apple";
  }
  function isKotlin(testObject) {
    return testObject.constructor.name === "TestObjectSwiftKotlin" && globalThis.__nitroTestPlatform === "android";
  }

  // js/collections.test.ts
  function sampleBytes(buffer) {
    const bytes = new Uint8Array(buffer);
    const middle = Math.floor(bytes.length / 2);
    return {
      byteLength: buffer.byteLength,
      first: bytes.slice(0, 16),
      middle: bytes.slice(middle, middle + 16),
      last: bytes.slice(-16)
    };
  }
  var EMPTY_ARRAY_CALLS = [
    ["bounceNumbers", (testObject) => testObject.bounceNumbers([])],
    ["bounceStrings", (testObject) => testObject.bounceStrings([])],
    ["bounceStructs", (testObject) => testObject.bounceStructs([])],
    ["bounceNestedArray", (testObject) => testObject.bounceNestedArray([])],
    ["bounceEnums", (testObject) => testObject.bounceEnums([])],
    ["bounceHybridObjects", (testObject) => testObject.bounceHybridObjects([])],
    ["bounceFunctions", (testObject) => testObject.bounceFunctions([])],
    ["bounceMaps", (testObject) => testObject.bounceMaps([])],
    ["bouncePromises", (testObject) => testObject.bouncePromises([])],
    ["bounceArrayBuffers", (testObject) => testObject.bounceArrayBuffers([])],
    ["bounceOptionals", (testObject) => testObject.bounceOptionals([], [])],
    ["bounceNulls", (testObject) => testObject.bounceNulls([])],
    ["bounceOptionalNulls", (testObject) => testObject.bounceOptionalNulls([])]
  ];
  function seedPrimitives(testObject) {
    testObject.numberValue = 14;
    testObject.boolValue = true;
    testObject.stringValue = "hello!";
    testObject.int64Value = -7362572367826385n;
  }
  var INT64_MIN = -(2n ** 63n);
  var INT64_MAX = 2n ** 63n - 1n;
  var NESTED_MAP = {
    level1: {
      level2: {
        level3: {
          array: [1, ["two", [true, { deepest: "value", number: 42 }]]]
        },
        empty: {}
      },
      emptyArray: []
    },
    mixed: [1, "two", false, 3, [], {}]
  };
  function createKeys(count) {
    return Array.from({ length: count }, (_, i) => `key_${i}`);
  }
  function getObject(value) {
    if (value == null || typeof value !== "object" || Array.isArray(value)) {
      throw new Error("Expected an AnyJSON object");
    }
    return value;
  }
  var cases4 = {
    ...casesForTestObjects("Arrays", {
      "bounceNumbers(...) returns the same numbers": (testObject) => {
        expect(testObject.bounceNumbers([1, 2, 13, 42])).to.deep.equal([1, 2, 13, 42]);
      },
      "bounceStrings(...) returns the same simple strings": (testObject) => {
        expect(testObject.bounceStrings(["hello", "world", "!"])).to.deep.equal(["hello", "world", "!"]);
      },
      "bounceStrings(...) returns the same unicode/emoji strings": (testObject) => {
        expect(testObject.bounceStrings(["✨", "\uD83D\uDD25", "\uD83E\uDD73\uD83E\uDD77\uD83C\uDFFC\uD83E\uDD73"])).to.deep.equal(["✨", "\uD83D\uDD25", "\uD83E\uDD73\uD83E\uDD77\uD83C\uDFFC\uD83E\uDD73"]);
      },
      "bounceOptionals(...) keeps undefined elements": (testObject) => {
        const result = testObject.bounceOptionals(["hello", undefined, "world"], [new ArrayBuffer(16), undefined]);
        expect(result).to.deep.equal(["hello", undefined, "world"]);
      },
      "bounceNulls(...) keeps null elements": (testObject) => {
        expect(testObject.bounceNulls(["hello", null, "world"])).to.deep.equal(["hello", null, "world"]);
      },
      "bounceOptionalNulls(...) keeps null and undefined elements": (testObject) => {
        expect(testObject.bounceOptionalNulls(["hello", null, undefined])).to.deep.equal(["hello", null, undefined]);
      },
      "bounceEnums(...) returns the same enum values": (testObject) => {
        expect(testObject.bounceEnums(["gas", "hybrid"])).to.deep.equal(["gas", "hybrid"]);
      },
      "bounceStructs(...) returns the same structs": (testObject) => {
        const people = [
          { age: 24, name: "Marc" },
          { age: 5, name: "Ben" }
        ];
        expect(testObject.bounceStructs(people)).to.deep.equal([
          { age: 24, name: "Marc" },
          { age: 5, name: "Ben" }
        ]);
      },
      "bounceNestedArray(...) returns the same nested arrays": (testObject) => {
        const nested = [
          [
            { age: 24, name: "Marc" },
            { age: 5, name: "Ben" }
          ],
          [{ age: 30, name: "Anna" }],
          []
        ];
        expect(testObject.bounceNestedArray(nested)).to.deep.equal([
          [
            { age: 24, name: "Marc" },
            { age: 5, name: "Ben" }
          ],
          [{ age: 30, name: "Anna" }],
          []
        ]);
      }
    }),
    ...casesForTestObjects("Arrays of complex types", {
      "complexEnumCallback(...) calls back with the same enum array": async (testObject) => {
        const callback = recordCallback();
        testObject.complexEnumCallback(["gas", "electric"], callback);
        await waitFor(() => expect(callback.calls).to.have.length(1), {
          timeout: 2000
        });
        expect(callback.calls).to.deep.include([["gas", "electric"]]);
      },
      "bounceHybridObjects(...) returns the same HybridObjects in order": (testObject) => {
        const child = testObject.createChild();
        const bounced = testObject.bounceHybridObjects([HybridChild, child, HybridChild]);
        expect(bounced).to.have.length(3);
        expect(Object.is(bounced[0], HybridChild)).to.equal(true);
        expect(Object.is(bounced[1], child)).to.equal(true);
        expect(Object.is(bounced[2], HybridChild)).to.equal(true);
      },
      "bounceFunctions(...) returns callable functions": async (testObject) => {
        const first = recordCallback();
        const second = recordCallback();
        const bounced = testObject.bounceFunctions([first, second]);
        expect(bounced).to.have.length(2);
        for (const callback of bounced)
          expect(callback).to.be.a("function");
        for (const bouncedFunction of bounced) {
          bouncedFunction();
        }
        await waitFor(() => {
          expect(first.calls).to.have.length(1);
          expect(second.calls).to.have.length(1);
        }, { timeout: 2000 });
      },
      "bounceMaps(...) returns the same maps": (testObject) => {
        expect(testObject.bounceMaps([TEST_MAP, TEST_MAP_2])).to.deep.equal([TEST_MAP, TEST_MAP_2]);
      },
      "bouncePromises(...) returns promises with the same results": async (testObject) => {
        const bounced = testObject.bouncePromises([(async () => 55)(), Promise.resolve(13)]);
        expect(bounced).to.have.length(2);
        for (const promise of bounced)
          expect(promise).to.be.instanceOf(Promise);
        await expect(await Promise.all(bounced)).to.deep.equal([55, 13]);
      },
      "bounceArrayBuffers(...) returns ArrayBuffers with the same bytes": (testObject) => {
        const jsBytes = Uint8Array.from({ length: 50 }, (_, i) => i + 1);
        const buffers = [
          testObject.createArrayBuffer(),
          testObject.createArrayBufferFromNativeBuffer(false),
          testObject.createArrayBufferFromNativeBuffer(true),
          jsBytes.buffer
        ];
        const bounced = testObject.bounceArrayBuffers(buffers);
        expect(bounced).to.have.length(4);
        for (const buffer of bounced)
          expect(buffer).to.be.instanceOf(ArrayBuffer);
        expect(bounced.map(sampleBytes)).to.deep.equal(buffers.map(sampleBytes));
        expect(new Uint8Array(bounced[3])).to.deep.equal(jsBytes);
      }
    }),
    ...casesForTestObjects("Empty arrays", {
      "bounceNumbers(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[0];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceStrings(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[1];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceStructs(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[2];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceNestedArray(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[3];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceEnums(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[4];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceHybridObjects(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[5];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceFunctions(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[6];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceMaps(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[7];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bouncePromises(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[8];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceArrayBuffers(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[9];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceOptionals(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[10];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceNulls(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[11];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceOptionalNulls(...) returns an empty array for []": (testObject) => {
        const [method, call2] = EMPTY_ARRAY_CALLS[12];
        expect(call2(testObject)).to.deep.equal([]);
      },
      "bounceNestedArray(...) keeps empty inner arrays": (testObject) => {
        expect(testObject.bounceNestedArray([[], [], []])).to.deep.equal([[], [], []]);
      },
      "complexEnumCallback(...) calls back with an empty array": async (testObject) => {
        const callback = recordCallback();
        testObject.complexEnumCallback([], callback);
        await waitFor(() => expect(callback.calls).to.have.length(1), {
          timeout: 2000
        });
        expect(callback.calls).to.deep.include([[]]);
      }
    }),
    ...casesForTestObjects("Array values", {
      "bounceNumbers(...) returns a new array": (testObject) => {
        const numbers = [1, 2, 3];
        const result = testObject.bounceNumbers(numbers);
        expect(Object.is(result, numbers)).to.equal(false);
        expect(result).to.deep.equal(numbers);
      },
      "bounceNumbers(...) keeps -0": (testObject) => {
        expect(testObject.bounceNumbers([-0, 0])).to.deep.equal([-0, 0]);
      },
      "bounceNumbers(...) keeps NaN and Infinity": (testObject) => {
        expect(testObject.bounceNumbers([NaN, Infinity, -Infinity])).to.deep.equal([NaN, Infinity, -Infinity]);
      },
      "bounceNumbers(...) keeps extreme doubles": (testObject) => {
        const extremes = [
          Number.MAX_VALUE,
          -Number.MAX_VALUE,
          Number.MIN_VALUE,
          Number.MAX_SAFE_INTEGER,
          Number.MIN_SAFE_INTEGER,
          Number.EPSILON,
          0.1 + 0.2
        ];
        expect(testObject.bounceNumbers(extremes)).to.deep.equal(extremes);
      },
      "bounceNumbers(...) returns all 10,000 numbers": (testObject) => {
        const numbers = Array.from({ length: 1e4 }, (_, i) => i * 1.5 - 500);
        expect(testObject.bounceNumbers(numbers)).to.deep.equal(numbers);
      },
      "bounceStrings(...) returns all 10,000 strings": (testObject) => {
        const strings = Array.from({ length: 1e4 }, (_, i) => `string #${i}`);
        expect(testObject.bounceStrings(strings)).to.deep.equal(strings);
      },
      "bounceStrings(...) keeps empty strings": (testObject) => {
        expect(testObject.bounceStrings(["", "a", ""])).to.deep.equal(["", "a", ""]);
      },
      "bounceStrings(...) keeps NUL characters": (testObject) => {
        expect(testObject.bounceStrings(["a\x00b", "\x00"])).to.deep.equal(["a\x00b", "\x00"]);
      },
      "bounceStrings(...) keeps a 100,000 character string": (testObject) => {
        const long = "nitro\uD83D\uDD25!".repeat(1e5 / 8);
        expect(testObject.bounceStrings([long])).to.deep.equal([long]);
      },
      "bounceStructs(...) returns all 1,000 structs": (testObject) => {
        const people = Array.from({ length: 1000 }, (_, i) => ({
          name: `Person #${i}`,
          age: i
        }));
        expect(testObject.bounceStructs(people)).to.deep.equal(people);
      },
      "bounceStructs(...) drops unknown keys of each element": (testObject) => {
        const person = { name: "Marc", age: 24, nickname: "mrousavy" };
        expect(testObject.bounceStructs([person])).to.deep.equal([{ name: "Marc", age: 24 }]);
      },
      "bounceEnums(...) keeps duplicates and their order": (testObject) => {
        expect(testObject.bounceEnums(["hybrid", "gas", "hybrid", "electric"])).to.deep.equal(["hybrid", "gas", "hybrid", "electric"]);
      },
      "bounceOptionals(...) keeps an array of only undefined": (testObject) => {
        expect(testObject.bounceOptionals([undefined, undefined], [])).to.deep.equal([undefined, undefined]);
      }
    }),
    ...casesForTestObjects("Array conversion errors", {
      "bounceNumbers(...) rejects a number": (testObject) => {
        expect(() => testObject.bounceNumbers(5)).to.throw(`${testObject.constructor.name}.bounceNumbers(...): Value is a number, expected an Object`);
      },
      "bounceNumbers(...) rejects undefined": (testObject) => {
        expect(() => testObject.bounceNumbers(undefined)).to.throw(`${testObject.constructor.name}.bounceNumbers(...): Value is undefined, expected an Object`);
      },
      "bounceNumbers(...) rejects an array-like object": (testObject) => {
        const arrayLike = { length: 2, 0: 1, 1: 2 };
        expect(() => testObject.bounceNumbers(arrayLike)).to.throw(`${testObject.constructor.name}.bounceNumbers(...): Object is an object, expected an array`);
      },
      "bounceNumbers(...) rejects a typed array": (testObject) => {
        const typedArray = new Float64Array([1, 2]);
        expect(() => testObject.bounceNumbers(typedArray)).to.throw(`${testObject.constructor.name}.bounceNumbers(...): Object is an object, expected an array`);
      },
      "bounceNumbers(...) rejects a string element": (testObject) => {
        expect(() => testObject.bounceNumbers([1, "2"])).to.throw(`${testObject.constructor.name}.bounceNumbers(...): Value is a string, expected a number`);
      },
      "bounceNumbers(...) rejects a bigint element": (testObject) => {
        expect(() => testObject.bounceNumbers([1, 2n])).to.throw(`${testObject.constructor.name}.bounceNumbers(...): Value is a bigint, expected a number`);
      },
      "bounceStrings(...) rejects a number element": (testObject) => {
        expect(() => testObject.bounceStrings(["a", 5])).to.throw(`${testObject.constructor.name}.bounceStrings(...): Value is a number, expected a String`);
      },
      "bounceStrings(...) rejects a null element": (testObject) => {
        expect(() => testObject.bounceStrings(["a", null])).to.throw(`${testObject.constructor.name}.bounceStrings(...): Value is null, expected a String`);
      },
      "bounceEnums(...) rejects an unknown enum value": (testObject) => {
        expect(() => testObject.bounceEnums(["gas", "diesel"])).to.throw(`${testObject.constructor.name}.bounceEnums(...): Cannot convert "diesel" to enum Powertrain - invalid value!`);
      },
      "bounceEnums(...) rejects a number element": (testObject) => {
        expect(() => testObject.bounceEnums(["gas", 1])).to.throw(`${testObject.constructor.name}.bounceEnums(...): Value is a number, expected a String`);
      },
      "bounceStructs(...) rejects an element with a missing field": (testObject) => {
        expect(() => testObject.bounceStructs([{ name: "Marc" }])).to.throw(`${testObject.constructor.name}.bounceStructs(...): Value is undefined, expected a number`);
      },
      "bounceStructs(...) rejects a non-object element": (testObject) => {
        expect(() => testObject.bounceStructs(["Marc"])).to.throw(`${testObject.constructor.name}.bounceStructs(...): Value is a string, expected an Object`);
      },
      "bounceNestedArray(...) rejects a struct instead of an inner array": (testObject) => {
        const person = { name: "Marc", age: 24 };
        expect(() => testObject.bounceNestedArray([[person], person])).to.throw(`${testObject.constructor.name}.bounceNestedArray(...): Object is an object, expected an array`);
      },
      "bounceOptionals(...) rejects null elements": (testObject) => {
        expect(() => testObject.bounceOptionals(["a", null], [])).to.throw(`${testObject.constructor.name}.bounceOptionals(...): Value is null, expected a String`);
      },
      "bounceNulls(...) rejects undefined elements": (testObject) => {
        expect(() => testObject.bounceNulls(["a", undefined])).to.throw(`${testObject.constructor.name}.bounceNulls(...): Cannot convert "undefined" to any type in variant<`);
      },
      "bounceOptionalNulls(...) rejects a number element": (testObject) => {
        expect(() => testObject.bounceOptionalNulls(["a", 5])).to.throw(`${testObject.constructor.name}.bounceOptionalNulls(...): Cannot convert "5" to any type in variant<`);
      },
      "bounceFunctions(...) rejects a non-function element": (testObject) => {
        expect(() => testObject.bounceFunctions([() => {}, {}])).to.throw(`${testObject.constructor.name}.bounceFunctions(...): Object is an object, expected a function`);
      }
    }),
    ...casesForTestObjects("AnyJSON", {
      "createMap() contains every value type": (testObject) => {
        seedPrimitives(testObject);
        const result = getObject(testObject.createMap());
        expect(result.array).to.be.instanceOf(Array);
        expect(result.object).to.be.an("object");
        expect(result).to.deep.equal({
          number: 14,
          bool: true,
          string: "hello!",
          int64: Number(-7362572367826385n),
          null: null,
          array: result.array,
          object: result.object
        });
      },
      "createMap().array contains every value type": (testObject) => {
        seedPrimitives(testObject);
        expect(getObject(testObject.createMap()).array).to.deep.equal([
          testObject.numberValue,
          testObject.boolValue,
          testObject.stringValue,
          Number(testObject.int64Value)
        ]);
      },
      "createMap().object contains every value type": (testObject) => {
        seedPrimitives(testObject);
        const values = [testObject.numberValue, testObject.boolValue, testObject.stringValue, Number(testObject.int64Value)];
        expect(getObject(testObject.createMap()).object).to.deep.equal({
          array: [...values, values],
          int64: Number(testObject.int64Value),
          bool: testObject.boolValue,
          string: testObject.stringValue,
          number: testObject.numberValue,
          null: null
        });
      },
      "mapRoundtrip(...) returns an equal map": (testObject) => {
        seedPrimitives(testObject);
        const map = testObject.createMap();
        expect(testObject.mapRoundtrip(map)).to.deep.equal(map);
      },
      "getMapKeys(...) returns all keys": (testObject) => {
        seedPrimitives(testObject);
        const map = testObject.createMap();
        const keys = testObject.getMapKeys(map);
        expect([...keys].sort()).to.deep.equal(Object.keys(getObject(map)).sort());
      },
      "mergeMaps(...) merges both maps": (testObject) => {
        expect(testObject.mergeMaps(TEST_MAP, TEST_MAP_2)).to.deep.equal({
          ...TEST_MAP,
          ...TEST_MAP_2
        });
      },
      "copyAnyMap(...) rejects a map containing bigint": (testObject) => {
        expect(() => testObject.copyAnyMap(TEST_MAP_4)).to.throw();
      }
    }),
    ...casesForTestObjects("Typed maps", {
      "bounceMap(...) returns an equal map": (testObject) => {
        expect(testObject.bounceMap(TEST_MAP)).to.deep.equal(TEST_MAP);
      },
      "bounceSimpleMap(...) returns an equal map": (testObject) => {
        expect(testObject.bounceSimpleMap(TEST_MAP_3)).to.deep.equal(TEST_MAP_3);
      },
      "bounceOptionalMap(...) keeps undefined values": (testObject) => {
        expect(testObject.bounceOptionalMap({ a: "b", c: undefined })).to.deep.equal({ a: "b", c: undefined });
      },
      "bounceNullMap(...) keeps null values": (testObject) => {
        expect(testObject.bounceNullMap({ a: "b", c: null })).to.deep.equal({
          a: "b",
          c: null
        });
      },
      "bounceOptionalNullMap(...) keeps null and undefined values": (testObject) => {
        expect(testObject.bounceOptionalNullMap({ a: "b", b: null, c: undefined })).to.deep.equal({ a: "b", b: null, c: undefined });
      },
      "extractMap(...) returns mapWrapper.map": (testObject) => {
        expect(testObject.extractMap({
          map: TEST_MAP_2,
          secondMap: { second: TEST_MAP_2 }
        })).to.deep.equal(TEST_MAP_2);
      }
    }),
    ...casesForTestObjects("AnyJSON values", {
      "mapRoundtrip(...) keeps a integer number value": (testObject) => {
        const value = 55;
        expect(testObject.mapRoundtrip({ value })).to.deep.equal({
          value
        });
      },
      "mapRoundtrip(...) keeps a fractional number value": (testObject) => {
        const value = -13.37;
        expect(testObject.mapRoundtrip({ value })).to.deep.equal({
          value
        });
      },
      "mapRoundtrip(...) keeps a true value": (testObject) => {
        const value = true;
        expect(testObject.mapRoundtrip({ value })).to.deep.equal({
          value
        });
      },
      "mapRoundtrip(...) keeps a false value": (testObject) => {
        const value = false;
        expect(testObject.mapRoundtrip({ value })).to.deep.equal({
          value
        });
      },
      "mapRoundtrip(...) keeps a string value": (testObject) => {
        const value = "hello";
        expect(testObject.mapRoundtrip({ value })).to.deep.equal({
          value
        });
      },
      "mapRoundtrip(...) keeps a empty string value": (testObject) => {
        const value = "";
        expect(testObject.mapRoundtrip({ value })).to.deep.equal({
          value
        });
      },
      "mapRoundtrip(...) keeps a null value": (testObject) => {
        const value = null;
        expect(testObject.mapRoundtrip({ value })).to.deep.equal({
          value
        });
      },
      "mapRoundtrip(...) rejects a bigint value": (testObject) => {
        const value = 1234567890123n;
        expect(() => testObject.mapRoundtrip({ value })).to.throw();
      },
      "mapRoundtrip(...) rejects a negative bigint value": (testObject) => {
        const value = -55n;
        expect(() => testObject.mapRoundtrip({ value })).to.throw();
      },
      "mapRoundtrip(...) keeps a empty array value": (testObject) => {
        const value = [];
        expect(testObject.mapRoundtrip({ value })).to.deep.equal({
          value
        });
      },
      "mapRoundtrip(...) keeps a empty object value": (testObject) => {
        const value = {};
        expect(testObject.mapRoundtrip({ value })).to.deep.equal({
          value
        });
      },
      "mapRoundtrip(...) rejects the int64 boundaries as bigints": (testObject) => {
        expect(() => testObject.mapRoundtrip({ min: INT64_MIN, max: INT64_MAX })).to.throw();
      },
      "mapRoundtrip(...) keeps numbers beyond 2^53 as numbers": (testObject) => {
        const map = { big: 2 ** 64, max: Number.MAX_VALUE };
        expect(testObject.mapRoundtrip(map)).to.deep.equal(map);
      },
      "mapRoundtrip(...) keeps nested objects and arrays": (testObject) => {
        expect(testObject.mapRoundtrip(NESTED_MAP)).to.deep.equal(NESTED_MAP);
      },
      "mapRoundtrip(...) keeps null inside arrays": (testObject) => {
        const map = { array: [null, 1, null] };
        expect(testObject.mapRoundtrip(map)).to.deep.equal(map);
      },
      "mapRoundtrip(...) keeps null inside objects": (testObject) => {
        const map = { object: { a: null, b: 1 } };
        expect(testObject.mapRoundtrip(map)).to.deep.equal(map);
      },
      "copyAnyMap(...) keeps nested objects and arrays": (testObject) => {
        expect(testObject.copyAnyMap(NESTED_MAP)).to.deep.equal(NESTED_MAP);
      },
      "copyAnyMap(...) keeps null inside arrays": (testObject) => {
        const map = { array: [null, 1, null] };
        expect(testObject.copyAnyMap(map)).to.deep.equal(map);
      },
      "copyAnyMap(...) keeps null inside objects": (testObject) => {
        const map = { object: { a: null, b: 1 } };
        expect(testObject.copyAnyMap(map)).to.deep.equal(map);
      },
      "copyAnyMap(...) rejects the int64 boundaries as bigints": (testObject) => {
        expect(() => testObject.copyAnyMap({ min: INT64_MIN, max: INT64_MAX })).to.throw();
      },
      "mapRoundtrip(...) returns a new object": (testObject) => {
        const map = { a: 1 };
        expect(Object.is(testObject.mapRoundtrip(map), map)).to.equal(false);
      }
    }),
    ...casesForTestObjects("AnyJSON keys", {
      "mapRoundtrip(...) returns {} for an empty map": (testObject) => {
        expect(testObject.mapRoundtrip({})).to.deep.equal({});
      },
      "copyAnyMap(...) returns {} for an empty map": (testObject) => {
        expect(testObject.copyAnyMap({})).to.deep.equal({});
      },
      "getMapKeys(...) returns [] for an empty map": (testObject) => {
        expect(testObject.getMapKeys({})).to.deep.equal([]);
      },
      "mapRoundtrip(...) keeps 1,000 keys": (testObject) => {
        const map = Object.fromEntries(createKeys(1000).map((key, i) => [key, i]));
        expect(testObject.mapRoundtrip(map)).to.deep.equal(map);
      },
      "getMapKeys(...) returns each of 1,000 keys once": (testObject) => {
        const keys = createKeys(1000);
        const map = Object.fromEntries(keys.map((key) => [key, true]));
        expect([...testObject.getMapKeys(map)].sort()).to.deep.equal([...keys].sort());
      },
      "mapRoundtrip(...) keeps unicode keys": (testObject) => {
        const map = { "\uD83D\uDD25": 1, "ключ": "значение", "日本語": true };
        expect(testObject.mapRoundtrip(map)).to.deep.equal(map);
      },
      "mapRoundtrip(...) keeps an empty string key": (testObject) => {
        expect(testObject.mapRoundtrip({ "": "empty" })).to.deep.equal({
          "": "empty"
        });
      },
      "mapRoundtrip(...) keeps numeric keys": (testObject) => {
        const map = { 0: "zero", 42: "answer" };
        expect(testObject.mapRoundtrip(map)).to.deep.equal(map);
      }
    }),
    ...casesForTestObjects("AnyJSON merging", {
      "mergeMaps(...) returns {} for two empty maps": (testObject) => {
        expect(testObject.mergeMaps({}, {})).to.deep.equal({});
      },
      "mergeMaps(...) returns the first map for an empty second map": (testObject) => {
        expect(testObject.mergeMaps({ a: 1, b: "b" }, {})).to.deep.equal({
          a: 1,
          b: "b"
        });
      },
      "mergeMaps(...) returns the second map for an empty first map": (testObject) => {
        expect(testObject.mergeMaps({}, { a: 1, b: "b" })).to.deep.equal({
          a: 1,
          b: "b"
        });
      },
      "mergeMaps(...) prefers values of the second map": (testObject) => {
        expect(testObject.mergeMaps({ a: 1, shared: 2 }, { shared: 3, b: 4 })).to.deep.equal({ a: 1, shared: 3, b: 4 });
      },
      "mergeMaps(...) replaces a value with one of a different type": (testObject) => {
        expect(testObject.mergeMaps({ shared: 1 }, { shared: [1, "one"] })).to.deep.equal({ shared: [1, "one"] });
      },
      "mergeMaps(...) replaces nested objects instead of merging them": (testObject) => {
        expect(testObject.mergeMaps({ nested: { a: 1, b: 2 } }, { nested: { b: 3 } })).to.deep.equal({ nested: { b: 3 } });
      }
    }),
    ...casesForTestObjects("AnyJSON serialization", {
      "mapRoundtrip(...) accepts a number": (testObject) => {
        expect(testObject.mapRoundtrip(5)).to.equal(5);
      },
      "mapRoundtrip(...) omits undefined object properties": (testObject) => {
        const result = testObject.mapRoundtrip({ keep: 1, a: undefined });
        expect(result).to.deep.equal({ keep: 1 });
      },
      "mapRoundtrip(...) converts undefined array elements to null": (testObject) => {
        const result = testObject.mapRoundtrip({ a: [1, undefined] });
        expect(result).to.deep.equal({ a: [1, null] });
      },
      "mapRoundtrip(...) omits function object properties": (testObject) => {
        const result = testObject.mapRoundtrip({ keep: 1, a: () => {} });
        expect(result).to.deep.equal({ keep: 1 });
      },
      "mapRoundtrip(...) omits symbol object properties": (testObject) => {
        const result = testObject.mapRoundtrip({ keep: 1, a: Symbol("a") });
        expect(result).to.deep.equal({ keep: 1 });
      },
      "mapRoundtrip(...) converts functions and symbols in arrays to null": (testObject) => {
        const result = testObject.mapRoundtrip([1, () => {}, Symbol("a")]);
        expect(result).to.deep.equal([1, null, null]);
      },
      "mapRoundtrip(...) converts nonfinite numbers to null": (testObject) => {
        expect(testObject.mapRoundtrip({ a: NaN, b: Infinity, c: -Infinity })).to.deep.equal({ a: null, b: null, c: null });
        expect(testObject.mapRoundtrip([NaN, Infinity, -Infinity])).to.deep.equal([null, null, null]);
        expect(testObject.mapRoundtrip(NaN)).to.equal(null);
      },
      "mapRoundtrip(...) serializes ArrayBuffer values as empty objects": (testObject) => {
        const result = testObject.mapRoundtrip({ a: new ArrayBuffer(8) });
        expect(result).to.deep.equal({ a: {} });
      },
      "mapRoundtrip(...) rejects a bigint beyond int64": (testObject) => {
        expect(() => testObject.mapRoundtrip({ a: INT64_MAX + 1n })).to.throw();
        expect(testObject.mapRoundtrip({ valid: true })).to.deep.equal({
          valid: true
        });
      },
      "mapRoundtrip(...) rejects circular objects": (testObject) => {
        const circular = {};
        circular.self = circular;
        expect(() => testObject.mapRoundtrip(circular)).to.throw();
        expect(testObject.mapRoundtrip({ valid: true })).to.deep.equal({
          valid: true
        });
      },
      "mapRoundtrip(...) rejects circular arrays": (testObject) => {
        const circular = [];
        circular.push(circular);
        expect(() => testObject.mapRoundtrip(circular)).to.throw();
        expect(testObject.mapRoundtrip([])).to.deep.equal([]);
      },
      "mapRoundtrip(...) rejects top-level undefined, functions and symbols": (testObject) => {
        expect(() => testObject.mapRoundtrip(undefined)).to.throw();
        expect(() => testObject.mapRoundtrip(() => {})).to.throw();
        expect(() => testObject.mapRoundtrip(Symbol("a"))).to.throw();
        expect(testObject.mapRoundtrip(null)).to.equal(null);
      }
    }),
    ...casesForTestObjects("Typed map edge cases", {
      "bounceSimpleMap(...) returns {} for an empty map": (testObject) => {
        expect(testObject.bounceSimpleMap({})).to.deep.equal({});
      },
      "bounceSimpleMap(...) keeps 1,000 keys": (testObject) => {
        const map = Object.fromEntries(createKeys(1000).map((key, i) => [key, i]));
        expect(testObject.bounceSimpleMap(map)).to.deep.equal(map);
      },
      "bounceSimpleMap(...) keeps unicode keys": (testObject) => {
        const map = { "\uD83D\uDD25": 1, "ключ": 2, "日本語": 3 };
        expect(testObject.bounceSimpleMap(map)).to.deep.equal(map);
      },
      "bounceMap(...) keeps booleans and numbers apart": (testObject) => {
        const map = { zero: 0, one: 1, no: false, yes: true };
        expect(testObject.bounceMap(map)).to.deep.equal(map);
      },
      "extractMap(...) returns {} for an empty map": (testObject) => {
        expect(testObject.extractMap({ map: {}, secondMap: { second: {} } })).to.deep.equal({});
      },
      "bounceSimpleMap(...) rejects a number": (testObject) => {
        expect(() => testObject.bounceSimpleMap(5)).to.throw(`${testObject.constructor.name}.bounceSimpleMap(...): Value is a number, expected an Object`);
      },
      "bounceSimpleMap(...) rejects a string value": (testObject) => {
        expect(() => testObject.bounceSimpleMap({ a: 1, b: "2" })).to.throw(`${testObject.constructor.name}.bounceSimpleMap(...): Value is a string, expected a number`);
      },
      "bounceMap(...) rejects a string value": (testObject) => {
        expect(() => testObject.bounceMap({ a: "yes" })).to.throw(`${testObject.constructor.name}.bounceMap(...): Cannot convert "yes" to any type in variant<`);
      },
      "bounceOptionalMap(...) rejects null values": (testObject) => {
        expect(() => testObject.bounceOptionalMap({ a: null })).to.throw(`${testObject.constructor.name}.bounceOptionalMap(...): Value is null, expected a String`);
      },
      "bounceNullMap(...) rejects undefined values": (testObject) => {
        expect(() => testObject.bounceNullMap({ a: undefined })).to.throw(`${testObject.constructor.name}.bounceNullMap(...): Cannot convert "undefined" to any type in variant<`);
      },
      "extractMap(...) rejects a missing secondMap": (testObject) => {
        expect(() => testObject.extractMap({ map: {} })).to.throw(`${testObject.constructor.name}.extractMap(...): Value is undefined, expected an Object`);
      }
    }),
    ...casesForTestObjects("Native container callbacks", {
      "callEnumArrayCallback(...) passes native enums to JS and returns the JS array": (testObject) => {
        const received = [];
        const result = testObject.callEnumArrayCallback(["gas", "hybrid"], (array) => {
          received.push(array);
          return ["electric", ...array];
        });
        expect(received).to.deep.equal([["gas", "hybrid"]]);
        expect(result).to.deep.equal(["electric", "gas", "hybrid"]);
      },
      "callEnumArrayCallback(...) accepts an empty returned enum array": (testObject) => {
        const result = testObject.callEnumArrayCallback(["hybrid"], () => []);
        expect(result).to.deep.equal([]);
      },
      "callEnumArrayCallback(...) propagates a thrown JS error": (testObject) => {
        expect(() => testObject.callEnumArrayCallback(["gas"], () => {
          throw new Error("Enum array callback failed");
        })).to.throw("Enum array callback failed");
      },
      "getEnumArrayCallback() returns a native callback callable from JS": (testObject) => {
        const callback = testObject.getEnumArrayCallback();
        expect(callback(["electric", "gas", "electric"])).to.deep.equal(["electric", "gas", "electric"]);
        expect(callback([])).to.deep.equal([]);
      },
      "callNestedStructCallback(...) keeps nested arrays, optional structs and callback results": (testObject) => {
        const input = [[{ name: "Marc", age: 24 }, undefined], [], [undefined, { name: "Ben", age: 5 }]];
        const replacement = [[undefined], [{ name: "Alice", age: 31 }]];
        const received = [];
        const result = testObject.callNestedStructCallback(input, (value) => {
          received.push(value);
          return replacement;
        });
        expect(received).to.deep.equal([input]);
        expect(result).to.deep.equal(replacement);
      }
    }),
    ...casesForTestObjects("Native container promises", {
      "callEnumArrayPromiseCallback(...) awaits the JS callback's enum array Promise": async (testObject) => {
        let calls = 0;
        const result = await withTimeout(testObject.callEnumArrayPromiseCallback(async () => {
          calls += 1;
          await Promise.resolve();
          return ["gas", "electric"];
        }));
        expect(calls).to.equal(1);
        expect(result).to.deep.equal(["gas", "electric"]);
      },
      "callEnumArrayPromiseCallback(...) rejects when the JS Promise rejects": async (testObject) => {
        const result = testObject.callEnumArrayPromiseCallback(() => Promise.reject(new Error("Enum array Promise failed")));
        expect(await rejection(withTimeout(result))).to.have.property("message").that.contains("Enum array Promise failed");
      },
      "callEnumArrayPromiseCallback(...) rejects when the JS callback throws": async (testObject) => {
        const result = testObject.callEnumArrayPromiseCallback(() => {
          throw new Error("Enum array Promise callback failed");
        });
        expect(await rejection(withTimeout(result))).to.have.property("message").that.contains("Enum array Promise callback failed");
      },
      "awaitEnumArrayPromise(...) resolves a pending JS Promise through a native Promise": async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitEnumArrayPromise(jsPromise.promise);
        jsPromise.resolve(["hybrid", "electric", "gas"]);
        expect(await withTimeout(nativePromise)).to.deep.equal(["hybrid", "electric", "gas"]);
      },
      "awaitEnumArrayPromise(...) resolves an already fulfilled empty enum array": async (testObject) => {
        const result = testObject.awaitEnumArrayPromise(Promise.resolve([]));
        expect(await withTimeout(result)).to.deep.equal([]);
      },
      "awaitEnumArrayPromise(...) preserves a rejected JS Promise": async (testObject) => {
        const jsPromise = deferred();
        const nativePromise = testObject.awaitEnumArrayPromise(jsPromise.promise);
        jsPromise.reject(new Error("No enum array from JS"));
        expect(await rejection(withTimeout(nativePromise))).to.have.property("message").that.contains("No enum array from JS");
      }
    })
  };

  // js/data.test.ts
  var UNSIGNED_BOUNDARIES = [0n, 1n, 9223372036854775807n, 9223372036854775808n, 18446744073709551615n];
  var CAR_WITHOUT_DRIVER = {
    make: "Lamborghini",
    year: 2018,
    model: "Huracan Performante",
    power: 640,
    passengers: [],
    powertrain: "gas",
    isFast: true,
    performanceScores: [100, 0]
  };
  var OPTIONAL_WRAPPER_BYTES = Uint8Array.from({ length: 1024 }, (_, i) => i % 256);
  var OPTIONAL_WRAPPER = {
    optionalArrayBuffer: OPTIONAL_WRAPPER_BYTES.buffer,
    optionalString: "hello!"
  };
  var EMPTY_OPTIONAL_ENUM_WRAPPER = Object.fromEntries(Object.keys(TEST_OPTIONAL_ENUM_WRAPPER).map((key) => [key, undefined]));
  function withoutKey(value, key) {
    const copy = { ...value };
    delete copy[key];
    return copy;
  }
  var JSON_TEXT_CASES = [
    { label: "null", json: "null", value: null },
    { label: "true", json: "true", value: true },
    { label: "false", json: "false", value: false },
    { label: "zero", json: "0", value: 0 },
    { label: "negative integer", json: "-42", value: -42 },
    { label: "fraction", json: "-13.37", value: -13.37 },
    { label: "exponent", json: "1.25e3", value: 1250 },
    {
      label: "maximum safe integer",
      json: "9007199254740991",
      value: Number.MAX_SAFE_INTEGER
    },
    { label: "small positive exponent", json: "1e-100", value: 0.0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001 },
    { label: "large positive exponent", json: "1e100", value: 10000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000 },
    {
      label: "whitespace around a scalar",
      json: ` 
	 -12.5 \r
`,
      value: -12.5
    },
    { label: "string", json: '"hello"', value: "hello" },
    { label: "empty string", json: '""', value: "" },
    { label: "empty array", json: "[]", value: [] },
    { label: "empty object", json: "{}", value: {} },
    {
      label: "unicode keys and values",
      json: '{"\uD83D\uDD25":"日本語","ключ":"значение","escaped":"\\uD83D\\uDD25"}',
      value: { "\uD83D\uDD25": "日本語", "ключ": "значение", escaped: "\uD83D\uDD25" }
    },
    {
      label: "lone high surrogate",
      json: '"\\uD800"',
      value: "\uD800"
    },
    {
      label: "lone low surrogate",
      json: '"\\uDFFF"',
      value: "\uDFFF"
    },
    {
      label: "lone surrogates in nested values and object keys",
      json: '{"\\uD800":{"value":"\\uDFFF","items":["\\uD800"]}}',
      value: { "\uD800": { value: "\uDFFF", items: ["\uD800"] } }
    },
    {
      label: "escaped characters",
      json: String.raw`"\"quoted\"\\path\n\r\t\b\f\u0000"`,
      value: `"quoted"\\path
\r	\b\f\x00`
    },
    {
      label: "nested arrays and objects",
      json: '[null,true,1,"two",[],{},[{"nested":[false,{"empty":{},"array":[]}]}]]',
      value: [null, true, 1, "two", [], {}, [{ nested: [false, { empty: {}, array: [] }] }]]
    }
  ];
  var INVALID_JSON = [
    "",
    "{",
    "[1,]",
    '{"missing":}',
    '{"key":1} trailing',
    '"unterminated',
    `"raw
newline"`,
    "undefined",
    "NaN",
    "Infinity"
  ];
  var JSON_PARSE_ERROR = /JSON parse error|SyntaxError|unexpected|unterminated|invalid JSON/i;
  async function expectJSONRejection(promise) {
    const error = await withTimeout(rejection(promise));
    if (!(error instanceof Error)) {
      throw new Error("Expected a JSON parse Error from the native Promise");
    }
    expect(error.message).to.match(JSON_PARSE_ERROR);
  }
  var cases5 = {
    ...casesForTestObjects("Unsigned struct roundtrips", {
      "roundtripUnsignedScalar preserves all 64 bits": (testObject) => {
        for (const unsigned of UNSIGNED_BOUNDARIES) {
          expect(testObject.roundtripUnsignedScalar({ value: unsigned })).to.deep.equal({ value: unsigned });
        }
      },
      "roundtripUnsignedValues preserves values in containers and callbacks": (testObject) => {
        for (const unsigned of UNSIGNED_BOUNDARIES) {
          for (const optionalUnsigned of [undefined, ...UNSIGNED_BOUNDARIES]) {
            const input = {
              unsignedValue: unsigned,
              optionalUnsigned,
              values: UNSIGNED_BOUNDARIES,
              nested: [[], UNSIGNED_BOUNDARIES, [unsigned]],
              record: { missing: undefined, value: unsigned, maximum: UNSIGNED_BOUNDARIES.at(-1) },
              callbacks: [(value) => value]
            };
            const result = testObject.roundtripUnsignedValues(input);
            expect(result.unsignedValue).to.equal(unsigned);
            expect(result.optionalUnsigned).to.equal(optionalUnsigned);
            expect(result.values).to.deep.equal(UNSIGNED_BOUNDARIES);
            expect(result.nested).to.deep.equal(input.nested);
            expect(result.record).to.deep.equal(input.record);
            expect(result.callbacks[0]?.(unsigned)).to.equal(unsigned);
          }
        }
      }
    }),
    ...casesForTestObjects("Unsigned containers", {
      "bounceUnsignedArray(...) preserves all 64 bits": (testObject) => {
        expect(testObject.bounceUnsignedArray(UNSIGNED_BOUNDARIES)).to.deep.equal(UNSIGNED_BOUNDARIES);
        expect(testObject.bounceUnsignedArray([])).to.deep.equal([]);
      },
      "bounceNestedUnsignedArray(...) preserves every level": (testObject) => {
        const nested = [[], UNSIGNED_BOUNDARIES, [18446744073709551615n]];
        expect(testObject.bounceNestedUnsignedArray(nested)).to.deep.equal(nested);
      },
      "bounceOptionalUnsignedArray(...) preserves a missing and a present array": (testObject) => {
        expect(testObject.bounceOptionalUnsignedArray(undefined)).to.equal(undefined);
        expect(testObject.bounceOptionalUnsignedArray(UNSIGNED_BOUNDARIES)).to.deep.equal(UNSIGNED_BOUNDARIES);
      },
      "bounceUnsignedArrayAsync(...) resolves all 64 bits": async (testObject) => {
        const result = await withTimeout(testObject.bounceUnsignedArrayAsync(UNSIGNED_BOUNDARIES));
        expect(result).to.deep.equal(UNSIGNED_BOUNDARIES);
      },
      "callUnsignedArrayCallback(...) passes all 64 bits to JS and back": (testObject) => {
        const received = [];
        const result = testObject.callUnsignedArrayCallback(UNSIGNED_BOUNDARIES, (array) => {
          received.push(array);
          return [...array].reverse();
        });
        expect(received).to.deep.equal([UNSIGNED_BOUNDARIES]);
        expect(result).to.deep.equal([...UNSIGNED_BOUNDARIES].reverse());
      },
      "bounceUnsignedVariant(...) preserves all 64 bits and strings": (testObject) => {
        for (const unsigned of UNSIGNED_BOUNDARIES) {
          expect(testObject.bounceUnsignedVariant(unsigned)).to.equal(unsigned);
        }
        expect(testObject.bounceUnsignedVariant("18446744073709551615")).to.equal("18446744073709551615");
      },
      "bounceUnsignedArrayVariant(...) preserves arrays and strings": (testObject) => {
        expect(testObject.bounceUnsignedArrayVariant(UNSIGNED_BOUNDARIES)).to.deep.equal(UNSIGNED_BOUNDARIES);
        expect(testObject.bounceUnsignedArrayVariant([])).to.deep.equal([]);
        expect(testObject.bounceUnsignedArrayVariant("values")).to.equal("values");
      },
      "bounceUnsignedMap(...) preserves all 64 bits": (testObject) => {
        const map = { zero: 0n, signedMaximum: 9223372036854775807n, unsignedHalf: 9223372036854775808n, maximum: 18446744073709551615n };
        expect(testObject.bounceUnsignedMap(map)).to.deep.equal(map);
        expect(testObject.bounceUnsignedMap({})).to.deep.equal({});
      },
      "bounceUnsignedArrayMap(...) preserves arrays of all 64 bits": (testObject) => {
        const map = { empty: [], boundaries: UNSIGNED_BOUNDARIES };
        expect(testObject.bounceUnsignedArrayMap(map)).to.deep.equal(map);
      },
      "bounceUnsignedAsync(...) resolves all 64 bits": async (testObject) => {
        for (const unsigned of UNSIGNED_BOUNDARIES) {
          expect(await withTimeout(testObject.bounceUnsignedAsync(unsigned))).to.equal(unsigned);
        }
      },
      "callUnsignedCallbackAsync(...) resolves the JS result": async (testObject) => {
        const result = await withTimeout(testObject.callUnsignedCallbackAsync(9223372036854775808n, (value) => value * 2n - 1n));
        expect(result).to.equal(18446744073709551615n);
      },
      "bounceNestedUnsignedArrayAsync(...) resolves every level": async (testObject) => {
        const nested = [[], UNSIGNED_BOUNDARIES, [18446744073709551615n]];
        expect(await withTimeout(testObject.bounceNestedUnsignedArrayAsync(nested))).to.deep.equal(nested);
      },
      "callNestedUnsignedArrayCallback(...) passes every level to JS and back": (testObject) => {
        const nested = [[], UNSIGNED_BOUNDARIES];
        const received = [];
        const result = testObject.callNestedUnsignedArrayCallback(nested, (array) => {
          received.push(array);
          return [...array].reverse();
        });
        expect(received).to.deep.equal([nested]);
        expect(result).to.deep.equal([...nested].reverse());
      },
      "callUnsignedArrayCallbackAsync(...) resolves the JS array": async (testObject) => {
        const result = await withTimeout(testObject.callUnsignedArrayCallbackAsync(UNSIGNED_BOUNDARIES, (array) => [...array].reverse()));
        expect(result).to.deep.equal([...UNSIGNED_BOUNDARIES].reverse());
      }
    }),
    ...casesForTestObjects("Struct roundtrips", {
      "bouncePartialStruct(...) keeps an empty struct": (testObject) => {
        expect(testObject.bouncePartialStruct({ name: undefined, age: undefined })).to.deep.equal({ name: undefined, age: undefined });
      },
      "bouncePartialStruct(...) keeps a struct with 1 key": (testObject) => {
        expect(testObject.bouncePartialStruct({ name: "Marc", age: undefined })).to.deep.equal({ name: "Marc", age: undefined });
      },
      "bouncePartialStruct(...) keeps a struct with all keys": (testObject) => {
        expect(testObject.bouncePartialStruct({ name: "Marc", age: 25 })).to.deep.equal({ name: "Marc", age: 25 });
      },
      "bounceWrappedJsStyleStruct(...) returns the same struct": (testObject) => {
        const result = testObject.bounceWrappedJsStyleStruct(TEST_WRAPPED_STRUCT);
        expect(result.value.onChanged).to.be.a("function");
        expect(result).to.deep.equal({
          value: { value: 55.3, onChanged: result.value.onChanged },
          items: []
        });
      },
      "bounceOptionalWrapper(...) returns the same struct": (testObject) => {
        const result = testObject.bounceOptionalWrapper(OPTIONAL_WRAPPER);
        expect(new Uint8Array(result.optionalArrayBuffer ?? [])).to.deep.equal(OPTIONAL_WRAPPER_BYTES);
        expect(result).to.deep.equal(OPTIONAL_WRAPPER);
      },
      "bounceOptionalEnumStruct(...) returns the same struct": (testObject) => {
        expect(testObject.bounceOptionalEnumStruct(TEST_OPTIONAL_ENUM_WRAPPER)).to.deep.equal(TEST_OPTIONAL_ENUM_WRAPPER);
      },
      "bounceOptionalEnumStruct(...) returns undefined for undefined": (testObject) => {
        expect(testObject.bounceOptionalEnumStruct(undefined)).to.equal(undefined);
      },
      "bounceOptionalCallback(...) returns a callable function": async (testObject) => {
        const callback = recordCallback();
        const bounced = testObject.bounceOptionalCallback({ callback }).callback;
        expect(bounced).to.be.a("function");
        const call2 = bounced;
        call2();
        await waitFor(() => expect(callback.calls).to.have.length(1), {
          timeout: 2000
        });
      },
      "bounceOptionalCallback(...) returns a number": (testObject) => {
        expect(Object.is(testObject.bounceOptionalCallback({ callback: 55 }).callback, 55)).to.equal(true);
      },
      "bounceOptionalCallback(...) returns undefined for a missing callback": (testObject) => {
        expect(testObject.bounceOptionalCallback({}).callback).to.equal(undefined);
      }
    }),
    ...casesForTestObjects("Car and Person structs", {
      "getCar() returns a Car with every key": (testObject) => {
        expect(testObject.getCar()).to.deep.equal({
          year: 2018,
          make: "Lamborghini",
          model: testObject.constructor.name === "TestObjectCpp" ? "Huracan Performante" : "Huracán",
          power: 640,
          powertrain: "gas",
          driver: undefined,
          passengers: [],
          isFast: true,
          favouriteTrack: undefined,
          performanceScores: [100, 10],
          someVariant: undefined
        });
      },
      "sumUpAllPassengers(...) joins all passengers": (testObject) => {
        expect(Object.is(testObject.sumUpAllPassengers([TEST_CAR, TEST_CAR_2]), sumUpAllPassengers([TEST_CAR, TEST_CAR_2]))).to.equal(true);
      },
      "isCarElectric(...) returns false for a gas car": (testObject) => {
        expect(Object.is(testObject.isCarElectric(CAR_WITHOUT_DRIVER), false)).to.equal(true);
      },
      "areCarsEqual(...) returns true for the same car": (testObject) => {
        expect(Object.is(testObject.areCarsEqual(TEST_CAR, TEST_CAR), true)).to.equal(true);
      },
      "areCarsEqual(...) returns false for different cars": (testObject) => {
        expect(Object.is(testObject.areCarsEqual(TEST_CAR, TEST_CAR_2), false)).to.equal(true);
      },
      "getDriver(...) returns undefined without a driver": (testObject) => {
        expect(testObject.getDriver(CAR_WITHOUT_DRIVER)).to.equal(undefined);
      },
      "getDriver(...) returns the driver": (testObject) => {
        expect(testObject.getDriver({
          ...CAR_WITHOUT_DRIVER,
          driver: { age: 24, name: "marc" }
        })).to.deep.equal({ age: 24, name: "marc" });
      },
      "bounceCar(...) returns the same TEST_CAR": (testObject) => {
        expect(testObject.bounceCar(TEST_CAR)).to.deep.equal(TEST_CAR);
      },
      "bounceCar(...) returns the same TEST_CAR_2": (testObject) => {
        expect(testObject.bounceCar(TEST_CAR_2)).to.deep.equal(TEST_CAR_2);
      },
      "jsStyleObjectAsParameters(...) calls onChanged with the value": async (testObject) => {
        const onChanged = recordCallback();
        testObject.jsStyleObjectAsParameters({ value: 55, onChanged });
        await waitFor(() => expect(onChanged.calls).to.have.length(1), {
          timeout: 2000
        });
        expect(onChanged.calls).to.deep.include([55]);
      }
    }),
    ...casesForTestObjects("Struct keys", {
      "bounceCar(...) returns a new object": (testObject) => {
        expect(Object.is(testObject.bounceCar(TEST_CAR), TEST_CAR)).to.equal(false);
      },
      "bounceCar(...) sets omitted optional keys to undefined": (testObject) => {
        expect(testObject.bounceCar(CAR_WITHOUT_DRIVER)).to.deep.equal({
          ...CAR_WITHOUT_DRIVER,
          driver: undefined,
          favouriteTrack: undefined,
          someVariant: undefined
        });
      },
      "bounceCar(...) drops unknown keys": (testObject) => {
        const car = { ...TEST_CAR, color: "red" };
        expect(testObject.bounceCar(car)).to.deep.equal(TEST_CAR);
      },
      "bounceCar(...) drops unknown keys of nested structs": (testObject) => {
        const driver = { ...TEST_PERSON, nickname: "mrousavy" };
        const passenger = { name: "Lukas", age: 18, seat: "back" };
        const car = { ...TEST_CAR_2, driver, passengers: [passenger] };
        expect(testObject.bounceCar(car)).to.deep.equal({
          ...TEST_CAR_2,
          driver: TEST_PERSON,
          passengers: [{ name: "Lukas", age: 18 }]
        });
      },
      "bouncePartialStruct(...) drops unknown keys": (testObject) => {
        const person = { name: "Marc", age: 24, nickname: "mrousavy" };
        expect(testObject.bouncePartialStruct(person)).to.deep.equal({
          name: "Marc",
          age: 24
        });
      },
      "getDriver(...) drops unknown keys of the driver": (testObject) => {
        const driver = { ...TEST_PERSON, nickname: "mrousavy" };
        expect(testObject.getDriver({ ...TEST_CAR, driver })).to.deep.equal(TEST_PERSON);
      },
      "bounceOptionalWrapper(...) sets every key of {} to undefined": (testObject) => {
        expect(testObject.bounceOptionalWrapper({})).to.deep.equal({
          optionalArrayBuffer: undefined,
          optionalString: undefined
        });
      },
      "bounceOptionalEnumStruct(...) sets every key of {} to undefined": (testObject) => {
        expect(testObject.bounceOptionalEnumStruct({})).to.deep.equal(EMPTY_OPTIONAL_ENUM_WRAPPER);
      }
    }),
    ...casesForTestObjects("Struct values", {
      "bounceCar(...) keeps isFast: false": (testObject) => {
        expect(Object.is(testObject.bounceCar({ ...TEST_CAR, isFast: false }).isFast, false)).to.equal(true);
      },
      "bounceCar(...) keeps an empty favouriteTrack": (testObject) => {
        expect(Object.is(testObject.bounceCar({ ...TEST_CAR, favouriteTrack: "" }).favouriteTrack, "")).to.equal(true);
      },
      "bounceCar(...) keeps a number someVariant": (testObject) => {
        expect(Object.is(testObject.bounceCar({ ...TEST_CAR, someVariant: 55 }).someVariant, 55)).to.equal(true);
      },
      "bounceCar(...) keeps a numeric string someVariant as a string": (testObject) => {
        expect(Object.is(testObject.bounceCar({ ...TEST_CAR, someVariant: "55" }).someVariant, "55")).to.equal(true);
      },
      "bounceOptionalEnumStruct(...) keeps falsy values": (testObject) => {
        expect(testObject.bounceOptionalEnumStruct({
          count: 0,
          ratio: 0,
          enabled: false,
          shouldRetry: false
        })).to.deep.equal({
          ...EMPTY_OPTIONAL_ENUM_WRAPPER,
          count: 0,
          ratio: 0,
          enabled: false,
          shouldRetry: false
        });
      },
      "bounceWrappedJsStyleStruct(...) keeps every item": (testObject) => {
        const result = testObject.bounceWrappedJsStyleStruct({
          value: { value: 1, onChanged: () => {} },
          items: [
            { value: 2, onChanged: () => {} },
            { value: 3, onChanged: () => {} }
          ]
        });
        expect(result.items).to.have.length(2);
        for (const [index, item] of result.items.entries()) {
          expect(item.onChanged).to.be.a("function");
          expect(item).to.deep.equal({
            value: index + 2,
            onChanged: item.onChanged
          });
        }
      },
      "isCarElectric(...) returns true for an electric car": (testObject) => {
        expect(Object.is(testObject.isCarElectric({
          ...CAR_WITHOUT_DRIVER,
          powertrain: "electric"
        }), true)).to.equal(true);
      },
      "areCarsEqual(...) returns true for equal copies": (testObject) => {
        const copy = {
          ...TEST_CAR_2,
          driver: { ...TEST_PERSON },
          passengers: TEST_CAR_2.passengers.map((p) => ({ ...p }))
        };
        expect(Object.is(testObject.areCarsEqual(TEST_CAR_2, copy), true)).to.equal(true);
      },
      "areCarsEqual(...) returns false when only a passenger differs": (testObject) => {
        const other = {
          ...TEST_CAR,
          passengers: [TEST_CAR.passengers[0], { name: "Daniel", age: 28 }]
        };
        expect(Object.is(testObject.areCarsEqual(TEST_CAR, other), false)).to.equal(true);
      },
      "areCarsEqual(...) returns false when only the driver is missing": (testObject) => {
        const other = { ...TEST_CAR_2, driver: undefined };
        expect(Object.is(testObject.areCarsEqual(TEST_CAR_2, other), false)).to.equal(true);
      },
      'areCarsEqual(...) returns false for someVariant 1 vs "1"': (testObject) => {
        expect(Object.is(testObject.areCarsEqual({ ...TEST_CAR, someVariant: 1 }, { ...TEST_CAR, someVariant: "1" }), false)).to.equal(true);
      },
      "sumUpAllPassengers(...) returns an empty string for no cars": (testObject) => {
        expect(Object.is(testObject.sumUpAllPassengers([]), "")).to.equal(true);
      },
      "sumUpAllPassengers(...) returns an empty string without passengers": (testObject) => {
        expect(Object.is(testObject.sumUpAllPassengers([CAR_WITHOUT_DRIVER, CAR_WITHOUT_DRIVER]), "")).to.equal(true);
      },
      "sumUpAllPassengers(...) adds no separator for one passenger": (testObject) => {
        expect(Object.is(testObject.sumUpAllPassengers([{ ...CAR_WITHOUT_DRIVER, passengers: [{ name: "Marc", age: 24 }] }]), "Marc (24)")).to.equal(true);
      }
    }),
    ...casesForTestObjects("Struct conversion errors", {
      "bounceCar(...) rejects a number": (testObject) => {
        expect(() => testObject.bounceCar(5)).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is a number, expected an Object`);
      },
      "bounceCar(...) rejects null": (testObject) => {
        expect(() => testObject.bounceCar(null)).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is null, expected an Object`);
      },
      "bounceCar(...) rejects a missing string field": (testObject) => {
        const car = withoutKey(TEST_CAR, "make");
        expect(() => testObject.bounceCar(car)).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is undefined, expected a String`);
      },
      "bounceCar(...) rejects a missing number field": (testObject) => {
        const car = withoutKey(TEST_CAR, "year");
        expect(() => testObject.bounceCar(car)).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is undefined, expected a number`);
      },
      "bounceCar(...) rejects a missing array field": (testObject) => {
        const car = withoutKey(TEST_CAR, "passengers");
        expect(() => testObject.bounceCar(car)).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is undefined, expected an Object`);
      },
      "bounceCar(...) rejects a string number field": (testObject) => {
        expect(() => testObject.bounceCar({ ...TEST_CAR, power: "640" })).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is a string, expected a number`);
      },
      "bounceCar(...) rejects a string optional boolean": (testObject) => {
        expect(() => testObject.bounceCar({ ...TEST_CAR, isFast: "yes" })).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is a string, expected a boolean`);
      },
      "bounceCar(...) rejects an unknown powertrain": (testObject) => {
        expect(() => testObject.bounceCar({ ...TEST_CAR, powertrain: "diesel" })).to.throw(`${testObject.constructor.name}.bounceCar(...): Cannot convert "diesel" to enum Powertrain - invalid value!`);
      },
      "bounceCar(...) rejects a missing powertrain": (testObject) => {
        const car = withoutKey(TEST_CAR, "powertrain");
        expect(() => testObject.bounceCar(car)).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is undefined, expected a String`);
      },
      "bounceCar(...) rejects a null powertrain": (testObject) => {
        expect(() => testObject.bounceCar({ ...TEST_CAR, powertrain: null })).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is null, expected a String`);
      },
      "bounceCar(...) rejects a numeric powertrain": (testObject) => {
        expect(() => testObject.bounceCar({ ...TEST_CAR, powertrain: 55 })).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is a number, expected a String`);
      },
      "bounceCar(...) rejects a null driver": (testObject) => {
        expect(() => testObject.bounceCar({ ...TEST_CAR, driver: null })).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is null, expected an Object`);
      },
      "bounceCar(...) rejects a driver without an age": (testObject) => {
        const driver = withoutKey(TEST_PERSON, "age");
        expect(() => testObject.bounceCar({ ...TEST_CAR, driver })).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is undefined, expected a number`);
      },
      "bounceCar(...) rejects a passenger with a number name": (testObject) => {
        const passengers = [{ name: 5, age: 18 }];
        expect(() => testObject.bounceCar({ ...TEST_CAR, passengers })).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is a number, expected a String`);
      },
      "bounceCar(...) rejects a string performance score": (testObject) => {
        const car = { ...TEST_CAR, performanceScores: [100, "0"] };
        expect(() => testObject.bounceCar(car)).to.throw(`${testObject.constructor.name}.bounceCar(...): Value is a string, expected a number`);
      },
      "bounceCar(...) rejects a boolean someVariant": (testObject) => {
        const car = { ...TEST_CAR, someVariant: true };
        expect(() => testObject.bounceCar(car)).to.throw(`${testObject.constructor.name}.bounceCar(...): Cannot convert "true" to any type in variant<`);
      },
      "bouncePartialStruct(...) rejects a number name": (testObject) => {
        expect(() => testObject.bouncePartialStruct({ name: 5 })).to.throw(`${testObject.constructor.name}.bouncePartialStruct(...): Value is a number, expected a String`);
      },
      "bounceOptionalEnumStruct(...) rejects an unknown enum value": (testObject) => {
        const wrapper = { tier: "diesel" };
        expect(() => testObject.bounceOptionalEnumStruct(wrapper)).to.throw(`${testObject.constructor.name}.bounceOptionalEnumStruct(...): Cannot convert "diesel" to enum Powertrain - invalid value!`);
      },
      "bounceOptionalEnumStruct(...) rejects a null enum field": (testObject) => {
        expect(() => testObject.bounceOptionalEnumStruct({ tier: null })).to.throw(`${testObject.constructor.name}.bounceOptionalEnumStruct(...): Value is null, expected a String`);
      },
      "bounceOptionalEnumStruct(...) rejects a numeric enum field": (testObject) => {
        expect(() => testObject.bounceOptionalEnumStruct({ tier: 55 })).to.throw(`${testObject.constructor.name}.bounceOptionalEnumStruct(...): Value is a number, expected a String`);
      },
      "jsStyleObjectAsParameters(...) rejects a missing onChanged": (testObject) => {
        expect(() => testObject.jsStyleObjectAsParameters({ value: 55 })).to.throw(`${testObject.constructor.name}.jsStyleObjectAsParameters(...): Value is undefined, expected an Object`);
      }
    }),
    ...casesForTestObjects("AnyJSON top-level values", {
      "mapRoundtrip(...) preserves every JSON kind, nesting and escapes": (testObject) => {
        for (const { label, value } of JSON_TEXT_CASES) {
          expect(testObject.mapRoundtrip(value), label).to.deep.equal(value);
        }
      },
      "copyAnyMap(...) preserves every JSON kind, nesting and escapes": (testObject) => {
        for (const { label, value } of JSON_TEXT_CASES) {
          expect(testObject.copyAnyMap(value), label).to.deep.equal(value);
        }
      }
    }),
    ...namedCases("C++ AnyJSON native text", {
      "createJSON(...) parses every JSON kind, nesting and escapes": () => {
        const testObject = new exports_src.TestObjectCpp;
        for (const { label, json, value } of JSON_TEXT_CASES) {
          expect(testObject.createJSON(json), label).to.deep.equal(value);
        }
      },
      "createJSON(...) preserves negative zero from native text": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(Object.is(testObject.createJSON("-0"), -0)).to.equal(true);
        expect(Object.is(testObject.mapRoundtrip(-0), 0)).to.equal(true);
      },
      "createJSONAsync(...) parses every JSON kind, nesting and escapes": async () => {
        const testObject = new exports_src.TestObjectCpp;
        for (const { label, json, value } of JSON_TEXT_CASES) {
          const result = await withTimeout(testObject.createJSONAsync(json));
          expect(result, label).to.deep.equal(value);
        }
      },
      "createResolvedJSON(...) parses every JSON kind, nesting and escapes": async () => {
        const testObject = new exports_src.TestObjectCpp;
        for (const { label, json, value } of JSON_TEXT_CASES) {
          const result = await withTimeout(testObject.createResolvedJSON(json));
          expect(result, label).to.deep.equal(value);
        }
      },
      "pending JSON promises parse every JSON kind, nesting and escapes": async () => {
        const testObject = new exports_src.TestObjectCpp;
        for (const { label, json, value } of JSON_TEXT_CASES) {
          const promise = testObject.createPendingJSON();
          testObject.resolvePendingJSONOnWorker(json);
          expect(await withTimeout(promise), label).to.deep.equal(value);
        }
      },
      "createJSON(...) throws for malformed native JSON and remains usable": () => {
        const testObject = new exports_src.TestObjectCpp;
        for (const json of INVALID_JSON) {
          expect(() => testObject.createJSON(json), json).to.throw(JSON_PARSE_ERROR);
          expect(testObject.createJSON('{"valid":true}')).to.deep.equal({
            valid: true
          });
        }
      },
      "createResolvedJSON(...) rejects malformed native JSON and remains usable": async () => {
        const testObject = new exports_src.TestObjectCpp;
        for (const json of INVALID_JSON) {
          const promise = testObject.createResolvedJSON(json);
          expect(promise).to.be.instanceOf(Promise);
          await expectJSONRejection(promise);
          expect(await withTimeout(testObject.createResolvedJSON('{"valid":true}'))).to.deep.equal({ valid: true });
        }
      },
      "createJSONAsync(...) rejects malformed native JSON and remains usable": async () => {
        const testObject = new exports_src.TestObjectCpp;
        for (const json of INVALID_JSON) {
          const promise = testObject.createJSONAsync(json);
          expect(promise).to.be.instanceOf(Promise);
          await expectJSONRejection(promise);
          expect(await withTimeout(testObject.createJSONAsync('{"valid":true}'))).to.deep.equal({ valid: true });
        }
      },
      "pending JSON promises reject malformed native JSON and remain usable": async () => {
        const testObject = new exports_src.TestObjectCpp;
        for (const json of INVALID_JSON) {
          const promise = testObject.createPendingJSON();
          expect(promise).to.be.instanceOf(Promise);
          testObject.resolvePendingJSONOnWorker(json);
          await expectJSONRejection(promise);
          const validPromise = testObject.createPendingJSON();
          testObject.resolvePendingJSONOnWorker('{"valid":true}');
          expect(await withTimeout(validPromise)).to.deep.equal({
            valid: true
          });
        }
      },
      "getMapKeys(...) rejects nonobjects": () => {
        const testObject = new exports_src.TestObjectCpp;
        const nonobjects = [null, true, 42, "text", []];
        for (const value of nonobjects) {
          expect(() => testObject.getMapKeys(value)).to.throw();
        }
        expect(testObject.getMapKeys({ valid: true })).to.deep.equal(["valid"]);
      },
      "mergeMaps(...) rejects nonobjects in either argument": () => {
        const testObject = new exports_src.TestObjectCpp;
        const nonobjects = [null, false, 42, "text", []];
        for (const value of nonobjects) {
          expect(() => testObject.mergeMaps(value, {})).to.throw();
          expect(() => testObject.mergeMaps({}, value)).to.throw();
        }
        expect(testObject.mergeMaps({ left: 1 }, { right: 2 })).to.deep.equal({
          left: 1,
          right: 2
        });
      },
      "C++ object helpers reject lone surrogates accepted by JavaScript JSON": () => {
        const testObject = new exports_src.TestObjectCpp;
        const objects = [{ value: "\uD800" }, { value: "\uDFFF" }, { "\uD800": { nested: "\uDFFF" } }];
        for (const object of objects) {
          expect(() => testObject.getMapKeys(object)).to.throw(/surrogate/i);
          expect(() => testObject.mergeMaps(object, {})).to.throw(/surrogate/i);
          expect(() => testObject.mergeMaps({}, object)).to.throw(/surrogate/i);
        }
        expect(testObject.getMapKeys({ valid: true })).to.deep.equal(["valid"]);
        expect(testObject.mergeMaps({ left: 1 }, { right: 2 })).to.deep.equal({
          left: 1,
          right: 2
        });
      },
      "mergeMaps(...) replaces collisions with null, arrays and nested objects": () => {
        const testObject = new exports_src.TestObjectCpp;
        const left = {
          keep: true,
          nullable: 1,
          array: [1, 2],
          nested: { old: true }
        };
        const right = {
          nullable: null,
          array: [3],
          nested: { replacement: true }
        };
        expect(testObject.mergeMaps(left, right)).to.deep.equal({
          keep: true,
          nullable: null,
          array: [3],
          nested: { replacement: true }
        });
        expect(left).to.deep.equal({
          keep: true,
          nullable: 1,
          array: [1, 2],
          nested: { old: true }
        });
        expect(right).to.deep.equal({
          nullable: null,
          array: [3],
          nested: { replacement: true }
        });
      }
    })
  };

  // js/interop.test.ts
  var POWERTRAINS = ["electric", "gas", "hybrid"];
  var INT64_MIN2 = -(2n ** 63n);
  var INT64_MAX2 = 2n ** 63n - 1n;
  var UINT64_MAX = 2n ** 64n - 1n;
  var LOCAL_SIZE = {
    width: 640,
    height: 480,
    unit: 2 /* Pixels */
  };
  var EXTERNAL_SIZE = {
    width: 1920,
    height: 1080,
    unit: 10 /* Pixels */,
    scale: 2
  };
  var CALLBACK_TIMEOUT3 = { timeout: 2000 };
  var SIZE = { width: 640, height: 480, unit: 2 /* Pixels */ };
  var cases6 = {
    ...namedCases("C++ only / TestObjectCpp", {
      "getVariantTuple(...) converts Float2": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(testObject.getVariantTuple([10, 20])).to.deep.equal([10, 20]);
      },
      "getVariantTuple(...) converts Float3": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(testObject.getVariantTuple([10, 20, 30])).to.deep.equal([10, 20, 30]);
      },
      "getVariantTuple(...) throws at wrong size (5 items)": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.getVariantTuple([10, 20, 30, 40, 50])).to.throw(`${testObject.constructor.name}.getVariantTuple(...): Cannot convert`);
      },
      "getVariantTuple(...) throws at wrong type (string)": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.getVariantTuple("hello")).to.throw(`${testObject.constructor.name}.getVariantTuple(...): Cannot convert`);
      },
      "getVariantTuple(...) throws at wrong type (string[])": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.getVariantTuple(["hello", "world"])).to.throw(`${testObject.constructor.name}.getVariantTuple(...): Cannot convert`);
      },
      "someTuple roundtrips [55, 'hello']": () => {
        const testObject = new exports_src.TestObjectCpp;
        testObject.someTuple = [55, "hello"];
        expect(testObject.someTuple).to.deep.equal([55, "hello"]);
      },
      "flip([10, 20, 30]) reverses the tuple": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(testObject.flip([10, 20, 30])).to.deep.equal([30, 20, 10]);
      },
      "flip([10, 20]) throws at wrong size": () => {
        const testObject = new exports_src.TestObjectCpp;
        const flipTwoItems = () => testObject.flip([10, 20]);
        expect(flipTwoItems).to.throw(`${testObject.constructor.name}.flip(...): The given JS Array has 2 items, but ${debugOnly("std::tuple<double, double, double>")}`);
        expect(flipTwoItems).to.throw("expects 3 items");
      },
      "passTuple(...) returns the same tuple": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(testObject.passTuple([13, "hello", true])).to.deep.equal([13, "hello", true]);
      },
      "bounceCustomType(...) returns the same value": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(Object.is(testObject.bounceCustomType(TEST_CUSTOM_TYPE), TEST_CUSTOM_TYPE)).to.equal(true);
      },
      "bounceAnyHybrid(...) returns the same object": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(Object.is(testObject.bounceAnyHybrid(HybridSomeExternalObject), HybridSomeExternalObject)).to.equal(true);
      },
      "bounceAnyHybrid(...) result does not equal a different object": () => {
        const testObject = new exports_src.TestObjectCpp;
        const external = testObject.bounceAnyHybrid(HybridSomeExternalObject);
        expect(Object.is(external.equals(testObject), false)).to.equal(true);
      },
      "rawJsiFunc(...) returns its arguments as an array": () => {
        const testObject = new exports_src.TestObjectCpp;
        const rawObject = testObject;
        const result = rawObject.rawJsiFunc(55, false, "hello", { obj: true });
        expect(result).to.deep.equal([55, false, "hello", { obj: true }]);
      },
      "getVariantHybridEnum(...) bounces a HybridObject": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(Object.is(testObject.getVariantHybridEnum(testObject), testObject)).to.equal(true);
      },
      "getVariantHybridEnum(...) bounces every Powertrain": () => {
        const testObject = new exports_src.TestObjectCpp;
        for (const powertrain of POWERTRAINS) {
          expect(Object.is(testObject.getVariantHybridEnum(powertrain), powertrain), powertrain).to.equal(true);
        }
      },
      "getVariantHybridEnum(...) throws for an unknown string": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.getVariantHybridEnum("diesel")).to.throw(`${testObject.constructor.name}.getVariantHybridEnum(...): Cannot convert "diesel" to any type in ${debugOnly("variant<std::shared_ptr<margelo::nitro::test::HybridTestObjectCppSpec>, margelo::nitro::test::Powertrain>!")}`);
      },
      "getVariantHybridEnum(...) throws for a TestObjectSwiftKotlin": () => {
        const testObject = new exports_src.TestObjectCpp;
        const swiftKotlinObject = new exports_src.TestObjectSwiftKotlin;
        expect(() => testObject.getVariantHybridEnum(swiftKotlinObject)).to.throw(`${testObject.constructor.name}.getVariantHybridEnum(...): Cannot convert "${String(swiftKotlinObject)}" to any type in `);
      },
      "getVariantHybridEnum(...) throws for a Person": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.getVariantHybridEnum(TEST_PERSON)).to.throw(`${testObject.constructor.name}.getVariantHybridEnum(...): Cannot convert "[object Object]" to any type in `);
      },
      "getVariantTuple(...) checks every item, not just the first": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.getVariantTuple([10, "twenty"])).to.throw(`${testObject.constructor.name}.getVariantTuple(...): Cannot convert "10,twenty" to any type in `);
      },
      "getVariantTuple(...) throws for an empty array": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.getVariantTuple([])).to.throw(`${testObject.constructor.name}.getVariantTuple(...): Cannot convert "" to any type in `);
      },
      "getVariantTuple(...) keeps NaN and Infinity": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(testObject.getVariantTuple([NaN, Infinity])).to.deep.equal([NaN, Infinity]);
      },
      "someTuple roundtrips NaN and an empty string": () => {
        const testObject = new exports_src.TestObjectCpp;
        testObject.someTuple = [NaN, ""];
        expect(testObject.someTuple).to.deep.equal([NaN, ""]);
      },
      "someTuple throws for 1 item": () => {
        const testObject = new exports_src.TestObjectCpp;
        const setOneItem = () => {
          testObject.someTuple = [55];
        };
        expect(setOneItem).to.throw(`${testObject.constructor.name}.someTuple: The given JS Array has 1 items, but ${debugOnly("std::tuple<double, std::string>")}`);
        expect(setOneItem).to.throw("expects 2 items");
      },
      "someTuple throws for a number in place of the string": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => {
          testObject.someTuple = [55, 66];
        }).to.throw(`${testObject.constructor.name}.someTuple: Value is a number, expected a String`);
      },
      "someTuple keeps its value after a failed set": () => {
        const testObject = new exports_src.TestObjectCpp;
        testObject.someTuple = [13, "before"];
        expect(() => {
          testObject.someTuple = [55, 66];
        }).to.throw(`${testObject.constructor.name}.someTuple: `);
        expect(testObject.someTuple).to.deep.equal([13, "before"]);
      },
      "flip(...) keeps NaN, Infinity and -0": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(testObject.flip([NaN, Infinity, -0])).to.deep.equal([-0, Infinity, NaN]);
      },
      "flip(...) throws for 4 items": () => {
        const testObject = new exports_src.TestObjectCpp;
        const flipFourItems = () => testObject.flip([1, 2, 3, 4]);
        expect(flipFourItems).to.throw(`${testObject.constructor.name}.flip(...): The given JS Array has 4 items, but ${debugOnly("std::tuple<double, double, double>")}`);
        expect(flipFourItems).to.throw("expects 3 items");
      },
      "flip(...) throws for an empty array": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.flip([])).to.throw(`${testObject.constructor.name}.flip(...): The given JS Array has 0 items`);
      },
      "flip(...) throws for a string item": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.flip([1, "two", 3])).to.throw(`${testObject.constructor.name}.flip(...): Value is a string, expected a number`);
      },
      "flip(...) throws for a non-array object": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.flip({ 0: 1, 1: 2, 2: 3, length: 3 })).to.throw(`${testObject.constructor.name}.flip(...): Object is an object, expected an array`);
      },
      "flip(...) throws for a string": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.flip("abc")).to.throw(`${testObject.constructor.name}.flip(...): Value is a string, expected an Object`);
      },
      "passTuple(...) bounces falsy values": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(testObject.passTuple([0, "", false])).to.deep.equal([0, "", false]);
      },
      "passTuple(...) throws for a string in place of the boolean": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.passTuple([13, "hello", "true"])).to.throw(`${testObject.constructor.name}.passTuple(...): Value is a string, expected a boolean`);
      },
      "passTuple(...) throws for a number in place of the string": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.passTuple([13, 42, true])).to.throw(`${testObject.constructor.name}.passTuple(...): Value is a number, expected a String`);
      },
      "passTuple(...) throws for 4 items": () => {
        const testObject = new exports_src.TestObjectCpp;
        const passFourItems = () => testObject.passTuple([13, "hello", true, "extra"]);
        expect(passFourItems).to.throw(`${testObject.constructor.name}.passTuple(...): The given JS Array has 4 items, but ${debugOnly("std::tuple<double, std::string, bool>")}`);
        expect(passFourItems).to.throw("expects 3 items");
      },
      "bounceCustomType(...) bounces an empty string": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(Object.is(testObject.bounceCustomType(""), "")).to.equal(true);
      },
      "bounceCustomType(...) bounces a unicode string": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(Object.is(testObject.bounceCustomType("héllo \uD83D\uDC4B 世界"), "héllo \uD83D\uDC4B 世界")).to.equal(true);
      },
      "bounceCustomType(...) keeps an embedded NUL character": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(Object.is(testObject.bounceCustomType("a\x00b"), "a\x00b")).to.equal(true);
      },
      "bounceCustomType(...) throws for a number": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.bounceCustomType(55)).to.throw(`${testObject.constructor.name}.bounceCustomType(...): Value is a number, expected a String`);
      },
      "bounceAnyHybrid(...) bounces itself": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(Object.is(testObject.bounceAnyHybrid(testObject), testObject)).to.equal(true);
      },
      "bounceAnyHybrid(...) bounces a TestObjectSwiftKotlin": () => {
        const testObject = new exports_src.TestObjectCpp;
        const swiftKotlinObject = new exports_src.TestObjectSwiftKotlin;
        expect(Object.is(testObject.bounceAnyHybrid(swiftKotlinObject), swiftKotlinObject)).to.equal(true);
      },
      "bounceAnyHybrid(...) bounces a Swift Child created from C++": () => {
        const testObject = new exports_src.TestObjectCpp;
        const child = testObject.createChild();
        expect(Object.is(testObject.bounceAnyHybrid(child), child)).to.equal(true);
      },
      "bounceAnyHybrid(...) bounces a Swift/Kotlin Child": () => {
        const testObject = new exports_src.TestObjectCpp;
        const child = new exports_src.TestObjectSwiftKotlin().createChild();
        expect(Object.is(testObject.bounceAnyHybrid(child), child)).to.equal(true);
      },
      "bounceAnyHybrid(...) bounces a Swift/Kotlin Base": () => {
        const testObject = new exports_src.TestObjectCpp;
        const base = new exports_src.TestObjectSwiftKotlin().createBase();
        expect(Object.is(testObject.bounceAnyHybrid(base), base)).to.equal(true);
      },
      "bounceAnyHybrid(...) throws for a plain object": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.bounceAnyHybrid({})).to.throw(`${testObject.constructor.name}.bounceAnyHybrid(...): Cannot convert "[object Object]" to NativeState<${debugOnly("margelo::nitro::HybridObject>! It does not have a NativeState!")}`);
      },
      "bounceAnyHybrid(...) throws for undefined": () => {
        const testObject = new exports_src.TestObjectCpp;
        expect(() => testObject.bounceAnyHybrid(undefined)).to.throw(`${testObject.constructor.name}.bounceAnyHybrid(...): Cannot convert "undefined" to NativeState<margelo::nitro::HybridObject>! It is undefined!`);
      },
      "rawJsiFunc() returns an empty array without arguments": () => {
        const testObject = new exports_src.TestObjectCpp;
        const rawObject = testObject;
        expect(rawObject.rawJsiFunc()).to.deep.equal([]);
      },
      "rawJsiFunc(...) keeps undefined and null arguments": () => {
        const testObject = new exports_src.TestObjectCpp;
        const rawObject = testObject;
        expect(rawObject.rawJsiFunc(undefined, null)).to.deep.equal([undefined, null]);
      },
      "rawJsiFunc(...) passes objects by reference": () => {
        const testObject = new exports_src.TestObjectCpp;
        const rawObject = testObject;
        const object = { some: "object" };
        const [result] = rawObject.rawJsiFunc(object);
        expect(Object.is(result, object)).to.equal(true);
      },
      "rawJsiFunc(...) passes functions by reference": () => {
        const testObject = new exports_src.TestObjectCpp;
        const rawObject = testObject;
        const func = () => {};
        const [result] = rawObject.rawJsiFunc(func);
        expect(Object.is(result, func)).to.equal(true);
      },
      "rawJsiFunc(...) throws for a `this` without NativeState": () => {
        const testObject = new exports_src.TestObjectCpp;
        const rawObject = testObject;
        expect(() => rawObject.rawJsiFunc.call({})).to.throw("Cannot call hybrid function `HybridTestObjectCpp.rawJsiFunc(...)` - `this` does not have a NativeState!");
      },
      "rawJsiFunc(...) throws for a different HybridObject as `this`": () => {
        const testObject = new exports_src.TestObjectCpp;
        const rawObject = testObject;
        expect(() => rawObject.rawJsiFunc.call(HybridSomeExternalObject)).to.throw("Cannot call hybrid function `HybridTestObjectCpp.rawJsiFunc(...)` - `this` has a NativeState, but it's the wrong type!");
      }
    }),
    ...namedCases("Swift values from a C++-only module", {
      "projects the external struct and enum into the consuming Swift module": () => {
        const object = new exports_src.TestObjectSwiftKotlin;
        for (const kind of [0 /* First */, 3 /* Second */]) {
          const value = { label: "external C++ value", kind };
          expect(object.bounceCppOnlyValue(value)).to.deep.equal(value);
        }
      }
    }),
    ...namedCases("Namespaced HybridObjects", {
      "same-named exports identify their own native implementations": () => {
        expect(exports_src.Base).not.to.equal(exports_specs.Base);
        expect(new exports_src.TestObjectSwiftKotlin().createBase().baseValue).to.equal(10);
        expect(new exports_specs.Base().baseValue).to.equal(20);
      },
      "registry lookups return each package's exported constructor": () => {
        expect(NitroModules.getHybridClass("test.Base")).to.equal(exports_src.Base);
        expect(NitroModules.getHybridClass("test.external.Base")).to.equal(exports_specs.Base);
        expect(NitroModules.hasHybridClass("Base")).to.equal(false);
      },
      "same-named classes have independent prototypes": () => {
        const local = new exports_src.TestObjectSwiftKotlin().createBase();
        const external = new exports_specs.Base;
        expect(local).to.be.instanceOf(exports_src.Base);
        expect(local).not.to.be.instanceOf(exports_specs.Base);
        expect(external).to.be.instanceOf(exports_specs.Base);
        expect(external).not.to.be.instanceOf(exports_src.Base);
      },
      "constructor names and object descriptions stay unqualified": () => {
        expect(exports_src.Base.name).to.equal("Base");
        expect(exports_specs.Base.name).to.equal("Base");
        for (const object of [new exports_src.TestObjectSwiftKotlin().createBase(), new exports_specs.Base]) {
          expect(object.constructor.name).to.equal("Base");
          expect(object.toString()).to.equal("[HybridObject Base]");
        }
      }
    }),
    ...namedCases("Namespaced custom types", {
      "same-named structs preserve each module's fields": () => {
        expect(new exports_src.TestObjectSwiftKotlin().createBase().bounceSize(LOCAL_SIZE)).to.deep.equal(LOCAL_SIZE);
        expect(new exports_specs.Base().bounceSize(EXTERNAL_SIZE)).to.deep.equal(EXTERNAL_SIZE);
      },
      "same-named enums preserve each module's members and values": () => {
        const local = new exports_src.TestObjectSwiftKotlin().createBase();
        const external = new exports_specs.Base;
        expect(local.bounceSizeUnit(1 /* Points */)).to.equal(1 /* Points */);
        expect(local.bounceSizeUnit(2 /* Pixels */)).to.equal(2 /* Pixels */);
        expect(external.bounceSizeUnit(10 /* Pixels */)).to.equal(10 /* Pixels */);
        expect(external.bounceSizeUnit(20 /* Normalized */)).to.equal(20 /* Normalized */);
      },
      "callbacks and promises use their module's struct and enum": async () => {
        let localCalls = 0;
        let externalCalls = 0;
        const localResult = {
          width: 320,
          height: 240,
          unit: 1 /* Points */
        };
        const externalResult = {
          width: 1,
          height: 1,
          unit: 20 /* Normalized */,
          scale: 3
        };
        const [local, external] = await Promise.all([
          new exports_src.TestObjectSwiftKotlin().createBase().mapSize(LOCAL_SIZE, (size) => {
            localCalls += 1;
            expect(size).to.deep.equal(LOCAL_SIZE);
            return localResult;
          }),
          new exports_specs.Base().mapSize(EXTERNAL_SIZE, (size) => {
            externalCalls += 1;
            expect(size).to.deep.equal(EXTERNAL_SIZE);
            return externalResult;
          })
        ]);
        expect(localCalls).to.equal(1);
        expect(externalCalls).to.equal(1);
        expect(local).to.deep.equal(localResult);
        expect(external).to.deep.equal(externalResult);
      }
    }),
    ...casesForSharedSpecializations("Promise and Callback specializations shared across modules", {
      "Promises resolve from both modules": async (external, local) => {
        await external.resolveVoid();
        await local.promiseThatResolvesVoidInstantly();
        expect(await external.resolveNumber(13)).to.equal(13);
        expect(await local.promiseReturnsInstantly()).to.equal(55);
        expect(await external.resolveString("external")).to.equal("external");
      },
      "both modules await JS Promises": async (external, local) => {
        await external.awaitVoid(Promise.resolve());
        await local.awaitPromise(Promise.resolve());
        expect(await external.awaitNumber(Promise.resolve(7))).to.equal(7);
        expect(await local.awaitAndGetPromise(Promise.resolve(8))).to.equal(8);
      },
      "both modules forward JS Promise rejections": async (external, local) => {
        const externalError = await rejection(external.awaitNumber(Promise.reject(new Error("external rejection"))));
        expect(externalError).to.be.instanceOf(Error);
        expect(externalError.message).to.include("external rejection");
        const localError = await rejection(local.awaitAndGetPromise(Promise.reject(new Error("local rejection"))));
        expect(localError).to.be.instanceOf(Error);
        expect(localError.message).to.include("local rejection");
      },
      "both modules call JS callbacks": async (external, local) => {
        const voidCallback = recordCallback();
        external.callVoid(voidCallback);
        local.callCallback(voidCallback);
        const numberCallback = recordCallback();
        external.callWithNumber(3, numberCallback);
        const stringCallback = recordCallback();
        external.callWithString("external", stringCallback);
        await waitFor(() => expect(voidCallback.calls).to.have.length(2), CALLBACK_TIMEOUT3);
        await waitFor(() => expect(numberCallback.calls).to.deep.equal([[3]]), CALLBACK_TIMEOUT3);
        await waitFor(() => expect(stringCallback.calls).to.deep.equal([["external"]]), CALLBACK_TIMEOUT3);
      },
      "both modules return native callbacks": async (external, local) => {
        const wrapped = recordCallback();
        external.wrapNumberCallback(wrapped)(1);
        local.createNativeCallback(wrapped)(2);
        await waitFor(() => expect(wrapped.calls).to.have.deep.members([[1], [2]]), CALLBACK_TIMEOUT3);
      },
      "both modules await callbacks with results": async (external, local) => {
        expect(await external.mapNumber(20, (value) => value + 1)).to.equal(21);
        let localCalls = 0;
        await local.callCallbackThatReturnsPromiseVoid(async () => {
          localCalls += 1;
        });
        let externalCalls = 0;
        await external.callVoidPromiseCallback(async () => {
          externalCalls += 1;
        });
        expect(localCalls).to.equal(1);
        expect(externalCalls).to.equal(1);
        expect(await external.callNumberPromiseCallback(async () => 34)).to.equal(34);
        expect(await local.callbackAsyncPromise(async () => 35)).to.equal(35);
      },
      "callback properties keep their value": async (external) => {
        const callback = recordCallback();
        external.numberCallback = callback;
        external.numberCallback(5);
        await waitFor(() => expect(callback.calls).to.deep.equal([[5]]), CALLBACK_TIMEOUT3);
      },
      "callback fields roundtrip through both modules": async (external, local) => {
        const callback = recordCallback();
        const returned = (() => {
          const onChanged = external.wrapNumberCallback(callback);
          const externalStruct = external.bounceCallbackStruct({ value: 55, onChanged });
          const localStruct = local.bounceWrappedJsStyleStruct({ value: externalStruct, items: [] });
          return localStruct.value;
        })();
        gc();
        expect(returned.value).to.equal(55);
        returned.onChanged(7);
        local.jsStyleObjectAsParameters(returned);
        await waitFor(() => expect(callback.calls).to.deep.equal([[7], [55]]), CALLBACK_TIMEOUT3);
      },
      "both modules call inline callbacks": (external, local) => {
        let calls = 0;
        external.callInline(() => {
          calls += 1;
        });
        local.callInlineCallback(() => {
          calls += 1;
        });
        expect(calls).to.equal(2);
        expect(external.callInlineWithNumber(6, (value) => value * 2)).to.equal(12);
        expect(local.callInlineCallbackWithValue(7, (value) => value * 2)).to.equal(14);
      }
    }),
    ...namedCases("Callbacks across modules", {
      "TestObjectCpp returns the JS function set on SharedSpecializationsCpp": () => {
        const shared = new exports_specs.SharedSpecializationsCpp;
        const callback = recordCallback();
        shared.numberCallback = callback;
        expect(Object.is(new exports_src.TestObjectCpp().getSharedNumberCallback(shared), callback)).to.equal(true);
      },
      "TestObjectSwiftKotlin returns the JS function set on SharedSpecializations": () => {
        const shared = new exports_specs.SharedSpecializations;
        const callback = recordCallback();
        shared.numberCallback = callback;
        expect(Object.is(new exports_src.TestObjectSwiftKotlin().getSharedNumberCallback(shared), callback)).to.equal(true);
      }
    }),
    ...namedCases("SomeExternalObject optional primitives", {
      "createOptionalPrimitivesHolder(5) only sets optionalNumber": () => {
        expect(HybridSomeExternalObject.createOptionalPrimitivesHolder(5)).to.deep.equal({
          optionalNumber: 5,
          optionalBoolean: undefined,
          optionalUInt64: undefined,
          optionalInt64: undefined
        });
      },
      "createOptionalPrimitivesHolder(undefined, true) only sets optionalBoolean": () => {
        expect(HybridSomeExternalObject.createOptionalPrimitivesHolder(undefined, true)).to.deep.equal({
          optionalNumber: undefined,
          optionalBoolean: true,
          optionalUInt64: undefined,
          optionalInt64: undefined
        });
      },
      "createOptionalPrimitivesHolder() leaves every field undefined": () => {
        expect(HybridSomeExternalObject.createOptionalPrimitivesHolder()).to.deep.equal({
          optionalNumber: undefined,
          optionalBoolean: undefined,
          optionalUInt64: undefined,
          optionalInt64: undefined
        });
      },
      "createOptionalPrimitivesHolder(5, true, 7n, 13n) sets every field": () => {
        expect(HybridSomeExternalObject.createOptionalPrimitivesHolder(5, true, 7n, 13n)).to.deep.equal({
          optionalNumber: 5,
          optionalBoolean: true,
          optionalUInt64: 7n,
          optionalInt64: 13n
        });
      },
      "createOptionalPrimitivesHolder(0, false, 0n, 0n) keeps falsy values": () => {
        expect(HybridSomeExternalObject.createOptionalPrimitivesHolder(0, false, 0n, 0n)).to.deep.equal({
          optionalNumber: 0,
          optionalBoolean: false,
          optionalUInt64: 0n,
          optionalInt64: 0n
        });
      },
      "createOptionalPrimitivesHolder(...) keeps UInt64 max and Int64 min": () => {
        const holder = HybridSomeExternalObject.createOptionalPrimitivesHolder(undefined, undefined, UINT64_MAX, INT64_MIN2);
        expect(Object.is(holder.optionalUInt64, UINT64_MAX)).to.equal(true);
        expect(Object.is(holder.optionalInt64, INT64_MIN2)).to.equal(true);
      },
      "createOptionalPrimitivesHolder(...) keeps Int64 max": () => {
        expect(Object.is(HybridSomeExternalObject.createOptionalPrimitivesHolder(undefined, undefined, undefined, INT64_MAX2).optionalInt64, INT64_MAX2)).to.equal(true);
      }
    }),
    ...namedCases("SomeExternalObject", {
      'getValue() returns "Hello world!"': () => {
        expect(Object.is(HybridSomeExternalObject.getValue(), "Hello world!")).to.equal(true);
      },
      'name is "SomeExternalObject"': () => {
        expect(Object.is(HybridSomeExternalObject.constructor.name, "SomeExternalObject")).to.equal(true);
      },
      'toString() is "[HybridObject SomeExternalObject]"': () => {
        expect(Object.is(HybridSomeExternalObject.toString(), "[HybridObject SomeExternalObject]")).to.equal(true);
      },
      "numberCallback keeps its value": async () => {
        const external = new exports_specs.Base().createExternalObject();
        const callback = recordCallback();
        external.numberCallback = callback;
        external.numberCallback(4);
        await waitFor(() => expect(callback.calls).to.deep.equal([[4]]), CALLBACK_TIMEOUT3);
      }
    }),
    ...namedCases("Subclasses of external HybridObjects", {
      "read their own and inherited members": () => {
        const child = new exports_src.SomeExternalObjectChild;
        expect(child.childValue).to.equal(42);
        expect(child.getValue()).to.equal("Hello from SomeExternalObjectChild!");
      },
      "extend the other module's JS class": () => {
        const child = new exports_src.SomeExternalObjectChild;
        expect(child).to.be.instanceOf(exports_src.SomeExternalObjectChild);
        expect(child).to.be.instanceOf(exports_specs.SomeExternalObject);
        expect(Object.is(Object.getPrototypeOf(exports_src.SomeExternalObjectChild.prototype), exports_specs.SomeExternalObject.prototype)).to.equal(true);
        expect(child.constructor.name).to.equal("SomeExternalObjectChild");
        expect(child.toString()).to.equal("[HybridObject SomeExternalObjectChild]");
      },
      "inherited methods return the other module's structs": () => {
        expect(new exports_src.SomeExternalObjectChild().createOptionalPrimitivesHolder(1.5, false, 2n, -3n)).to.deep.equal({
          optionalNumber: 1.5,
          optionalBoolean: false,
          optionalUInt64: 2n,
          optionalInt64: -3n
        });
      },
      "inherited callback properties keep their value": async () => {
        const child = new exports_src.SomeExternalObjectChild;
        const callback = recordCallback();
        child.numberCallback = callback;
        child.numberCallback(4);
        await waitFor(() => expect(callback.calls).to.deep.equal([[4]]), CALLBACK_TIMEOUT3);
      },
      "pass through APIs that take the base type": () => {
        const child = new exports_src.SomeExternalObjectChild;
        for (const testObject of [new exports_src.TestObjectCpp, new exports_src.TestObjectSwiftKotlin]) {
          expect(Object.is(testObject.bounceExternalHybrid(child), child)).to.equal(true);
        }
      },
      "C++ adapters dispatch to the subclass": async () => {
        const object = new exports_src.TestObjectCpp;
        const child = new exports_src.SomeExternalObjectChild;
        const callback = recordCallback();
        child.numberCallback = callback;
        expect(object.readExternalValue(child)).to.equal("Hello from SomeExternalObjectChild!");
        expect(object.createExternalOptionalPrimitives(child, 4.5, true, 13n, -7n)).to.deep.equal({
          optionalNumber: 4.5,
          optionalBoolean: true,
          optionalUInt64: 13n,
          optionalInt64: -7n
        });
        object.callExternalNumberCallback(child, 5);
        await waitFor(() => expect(callback.calls).to.deep.equal([[5]]), CALLBACK_TIMEOUT3);
      }
    }),
    ...casesForTestObjects("External HybridObjects", {
      "bounceExternalHybrid(...) returns the same object": (testObject) => {
        expect(Object.is(testObject.bounceExternalHybrid(HybridSomeExternalObject), HybridSomeExternalObject)).to.equal(true);
      },
      "bounceExternalStruct(...) returns the same struct": (testObject) => {
        const result = testObject.bounceExternalStruct({
          someExternal: HybridSomeExternalObject
        });
        expect(Object.keys(result)).to.deep.equal(["someExternal"]);
        expect(Object.is(result.someExternal, HybridSomeExternalObject)).to.equal(true);
      },
      "bounceExternalVariant(...) returns a string": (testObject) => {
        expect(Object.is(testObject.bounceExternalVariant("Hello!"), "Hello!")).to.equal(true);
      },
      "bounceExternalVariant(...) returns an external object": (testObject) => {
        expect(Object.is(testObject.bounceExternalVariant(HybridSomeExternalObject), HybridSomeExternalObject)).to.equal(true);
      },
      "createExternalVariantFromFunc(...) returns the factory result": (testObject) => {
        const factory = () => HybridSomeExternalObject;
        expect(Object.is(testObject.createExternalVariantFromFunc(factory), HybridSomeExternalObject)).to.equal(true);
      },
      "createInternalObject() returns a subclass that overrides getValue()": (testObject) => {
        const object = testObject.createInternalObject();
        expect(Object.is(object, HybridSomeExternalObject)).to.equal(false);
        expect(Object.is(object.getValue(), "This is overridden!")).to.equal(true);
      }
    }),
    ...casesForTestObjects("External HybridObject subclasses", {
      'createInternalObject() is named "SomeExternalObject"': (testObject) => {
        expect(Object.is(testObject.createInternalObject().constructor.name, "SomeExternalObject")).to.equal(true);
      },
      "createInternalObject() returns a new object every call": (testObject) => {
        expect(Object.is(testObject.createInternalObject(), testObject.createInternalObject())).to.equal(false);
      },
      "createInternalObject() implements createOptionalPrimitivesHolder(...)": (testObject) => {
        expect(testObject.createInternalObject().createOptionalPrimitivesHolder(1.5, false, 2n, -3n)).to.deep.equal({
          optionalNumber: 1.5,
          optionalBoolean: false,
          optionalUInt64: 2n,
          optionalInt64: -3n
        });
      },
      "bounceExternalHybrid(createInternalObject()) returns the same object": (testObject) => {
        const internal = testObject.createInternalObject();
        expect(Object.is(testObject.bounceExternalHybrid(internal), internal)).to.equal(true);
      },
      "bounceExternalVariant(createInternalObject()) returns the same object": (testObject) => {
        const internal = testObject.createInternalObject();
        expect(Object.is(testObject.bounceExternalVariant(internal), internal)).to.equal(true);
      },
      "bounceExternalStruct(...) keeps an internal object": (testObject) => {
        const internal = testObject.createInternalObject();
        expect(Object.is(testObject.bounceExternalStruct({ someExternal: internal }).someExternal, internal)).to.equal(true);
      },
      "createExternalVariantFromFunc(...) returns an internal object": (testObject) => {
        const internal = testObject.createInternalObject();
        expect(Object.is(testObject.createExternalVariantFromFunc(() => internal), internal)).to.equal(true);
      }
    }),
    ...casesForTestObjects("External HybridObject conversions", {
      "createExternalVariantFromFunc(...) calls the factory once": (testObject) => {
        const factory = recordCallback(() => HybridSomeExternalObject);
        testObject.createExternalVariantFromFunc(factory);
        expect(factory.calls).to.have.length(1);
      },
      "bounceExternalVariant(number) throws": (testObject) => {
        let nativeObjectType;
        if (isSwift(testObject) || isKotlin(testObject)) {
          nativeObjectType = "std::shared_ptr<margelo::nitro::test::external::HybridSomeExternalObjectSpec>";
        } else {
          nativeObjectType = "margelo::nitro::test::adapters::NitroTestExternal::HybridSomeExternalObjectSpecCxx";
        }
        expect(() => testObject.bounceExternalVariant(55)).to.throw(`${testObject.constructor.name}.bounceExternalVariant(...): Cannot convert "55" to any type in variant<${debugOnly(`${nativeObjectType}, std::string>!`)}`);
      },
      "bounceExternalVariant(another HybridObject type) throws": (testObject) => {
        expect(() => testObject.bounceExternalVariant(testObject)).to.throw(`Cannot convert "[HybridObject ${testObject.constructor.name}]" to any type in variant<`);
      },
      "bounceExternalHybrid(another HybridObject type) throws": (testObject) => {
        expect(() => testObject.bounceExternalHybrid(testObject)).to.throw("Downcasting failed - It has a different NativeState<T>!");
      },
      "bounceExternalHybrid({}) throws because it has no NativeState": (testObject) => {
        const bouncePlainObject = () => testObject.bounceExternalHybrid({});
        expect(bouncePlainObject).to.throw(`${testObject.constructor.name}.bounceExternalHybrid(...)`);
        expect(bouncePlainObject).to.throw("It does not have a NativeState!");
      },
      "bounceExternalStruct({}) throws for the missing object": (testObject) => {
        expect(() => testObject.bounceExternalStruct({})).to.throw("It is undefined!");
      }
    }),
    ...namedCases("C++ consuming Swift HybridObjects", {
      "adapter factories preserve the registered Swift classes": () => {
        const object = new exports_src.TestObjectCpp(new exports_src.PlatformObject);
        const base = object.createBase();
        const child = object.createChild();
        expect(base).to.be.instanceOf(exports_src.Base);
        expect(child).to.be.instanceOf(exports_src.Child);
        expect(child).to.be.instanceOf(exports_src.Base);
        expect(base.constructor).to.equal(exports_src.Base);
        expect(child.constructor).to.equal(exports_src.Child);
      },
      "calls dispatch to the actual Swift implementation": () => {
        const object = new exports_src.TestObjectCpp;
        expect(object.readBaseValue(new exports_src.TestObjectSwiftKotlin().createBase())).to.equal(10);
        expect(object.readBaseValue(new exports_src.TestObjectSwiftKotlin().createChild())).to.equal(20);
        expect(object.readChildBaseValue(new exports_src.TestObjectSwiftKotlin().createChild())).to.equal(20);
      },
      "ancestor adapters dispatch through three Swift inheritance levels": () => {
        const object = new exports_src.TestObjectCpp;
        const grandchild = new exports_src.Grandchild;
        expect(object.readBaseValue(grandchild)).to.equal(20);
        expect(object.readChildBaseValue(grandchild)).to.equal(20);
        expect(object.bounceSizeThroughBase(grandchild, SIZE)).to.deep.equal(SIZE);
        expect(object.bounceVariantThroughChild(grandchild, TEST_CAR)).to.deep.equal(TEST_CAR);
      },
      "multiple Swift implementations share the same class and prototype": () => {
        const object = new exports_src.TestObjectCpp;
        const alternative = object.createAlternativeBase();
        expect(alternative).to.be.instanceOf(exports_src.Base);
        expect(alternative.constructor).to.equal(exports_src.Base);
        expect(Object.is(Object.getPrototypeOf(alternative), exports_src.Base.prototype)).to.equal(true);
        expect(alternative.baseValue).to.equal(11);
        expect(object.readBaseValue(alternative)).to.equal(11);
        expect(object.bounceBase(alternative)).to.equal(alternative);
      },
      "converts structs and enums for a Swift method call": () => {
        const object = new exports_src.TestObjectCpp;
        expect(object.bounceSizeThroughBase(new exports_src.TestObjectSwiftKotlin().createBase(), SIZE)).to.deep.equal(SIZE);
        expect(object.bounceSizeThroughBase(new exports_src.TestObjectSwiftKotlin().createChild(), SIZE)).to.deep.equal(SIZE);
      },
      "converts a callback and Promise around a Swift method call": async () => {
        const object = new exports_src.TestObjectCpp;
        const result = { width: 20, height: 30, unit: 1 /* Points */ };
        let calls = 0;
        const value = await object.mapSizeThroughBase(new exports_src.TestObjectSwiftKotlin().createChild(), SIZE, (size) => {
          calls += 1;
          expect(size).to.deep.equal(SIZE);
          return result;
        });
        expect(calls).to.equal(1);
        expect(value).to.deep.equal(result);
      },
      "converts both members of a Swift variant": () => {
        const object = new exports_src.TestObjectCpp;
        const child = new exports_src.TestObjectSwiftKotlin().createChild();
        expect(object.bounceVariantThroughChild(child, "hello")).to.equal("hello");
        expect(object.bounceVariantThroughChild(child, TEST_CAR)).to.deep.equal(TEST_CAR);
      },
      "retaining and returning an adapter preserves JS identity": () => {
        const object = new exports_src.TestObjectCpp;
        const child = new exports_src.TestObjectSwiftKotlin().createChild();
        expect(object.retainedBase).to.equal(undefined);
        object.retainedBase = child;
        expect(object.retainedBase).to.equal(child);
        expect(object.castBase(object.retainedBase)).to.equal(child);
        object.retainedBase = undefined;
        expect(object.retainedBase).to.equal(undefined);
      },
      "retained adapters keep Swift objects alive across JS garbage collection": () => {
        const object = new exports_src.TestObjectCpp;
        object.retainedBase = new exports_src.TestObjectSwiftKotlin().createChild();
        gc();
        const child = object.retainedBase;
        expect(child).to.be.instanceOf(exports_src.Child);
        expect(child).to.be.instanceOf(exports_src.Base);
        expect(object.readBaseValue(child)).to.equal(20);
        expect(object.castBase(child)).to.equal(child);
        object.retainedBase = undefined;
      },
      "external adapters call the original Swift implementation": () => {
        const object = new exports_src.TestObjectCpp;
        const external = new exports_specs.Base().createExternalObject();
        expect(object.readExternalValue(external)).to.equal("Hello world!");
        expect(object.bounceExternalHybrid(external)).to.equal(external);
      },
      "external adapters read callback properties": async () => {
        const object = new exports_src.TestObjectCpp;
        const external = new exports_specs.Base().createExternalObject();
        const internal = object.createInternalObject();
        const callback = recordCallback();
        external.numberCallback = callback;
        internal.numberCallback = callback;
        object.callExternalNumberCallback(external, 5);
        object.callExternalNumberCallback(internal, 6);
        await waitFor(() => expect(callback.calls).to.have.deep.members([[5], [6]]), CALLBACK_TIMEOUT3);
      },
      "external Swift structs preserve populated optional fields": () => {
        const object = new exports_src.TestObjectCpp;
        const external = new exports_specs.Base().createExternalObject();
        expect(object.createExternalOptionalPrimitives(external, 4.5, true, 13n, -7n)).to.deep.equal({
          optionalNumber: 4.5,
          optionalBoolean: true,
          optionalUInt64: 13n,
          optionalInt64: -7n
        });
      },
      "external Swift structs preserve absent optional fields": () => {
        const object = new exports_src.TestObjectCpp;
        expect(object.createExternalOptionalPrimitives(new exports_specs.Base().createExternalObject())).to.deep.equal({
          optionalNumber: undefined,
          optionalBoolean: undefined,
          optionalUInt64: undefined,
          optionalInt64: undefined
        });
      },
      "external Swift structs preserve false, zero, and integer limits": () => {
        const object = new exports_src.TestObjectCpp;
        const external = object.createInternalObject();
        expect(object.createExternalOptionalPrimitives(external, 0, false, 2n ** 64n - 1n, -(2n ** 63n))).to.deep.equal({
          optionalNumber: 0,
          optionalBoolean: false,
          optionalUInt64: 2n ** 64n - 1n,
          optionalInt64: -(2n ** 63n)
        });
      },
      "external protocol implementations keep their class and dispatch": () => {
        const object = new exports_src.TestObjectCpp;
        const internal = object.createInternalObject();
        expect(internal).to.be.instanceOf(exports_specs.SomeExternalObject);
        expect(internal.constructor).to.equal(exports_specs.SomeExternalObject);
        expect(object.readExternalValue(internal)).to.equal("This is overridden!");
        expect(object.bounceExternalHybrid(internal)).to.equal(internal);
      }
    }),
    ...namedCases("Declared C++ inheritance", {
      "constructors and prototypes follow the declared hierarchy": () => {
        const base = new exports_src.TestObjectCpp().createCppBase();
        const child = new exports_src.TestObjectCpp().createCppChild();
        expect(base).to.be.instanceOf(exports_src.CppBase);
        expect(child).to.be.instanceOf(exports_src.CppChild);
        expect(child).to.be.instanceOf(exports_src.CppBase);
        expect(Object.is(Object.getPrototypeOf(exports_src.CppChild), exports_src.CppBase)).to.equal(true);
        expect(Object.is(Object.getPrototypeOf(exports_src.CppChild.prototype), exports_src.CppBase.prototype)).to.equal(true);
        expect(NitroModules.isHybridObject(child)).to.equal(true);
      },
      "factories reuse the registered C++ class": () => {
        const object = new exports_src.TestObjectCpp;
        expect(object.createCppBase()).to.be.instanceOf(exports_src.CppBase);
        const child = object.createCppChild();
        expect(child.constructor).to.equal(exports_src.CppChild);
        expect(child).to.be.instanceOf(exports_src.CppChild);
        expect(child).to.be.instanceOf(exports_src.CppBase);
        expect(object.createCppBaseActualChild()).to.be.instanceOf(exports_src.CppChild);
      },
      "inherited methods call the C++ implementation": async () => {
        const child = new exports_src.TestObjectCpp().createCppChild();
        expect(new exports_src.TestObjectCpp().createCppBase().baseValue).to.equal(10);
        expect(child.baseValue).to.equal(20);
        expect(child.childValue).to.equal(30);
        expect(child.toString()).to.equal("HybridCppChild custom toString() :)");
        expect(child.bounceSize(SIZE)).to.deep.equal(SIZE);
        expect(child.bounceSizeUnit(2 /* Pixels */)).to.equal(2 /* Pixels */);
        expect(child.bounceVariant(TEST_CAR)).to.deep.equal(TEST_CAR);
        expect(await child.mapSize(SIZE, (size) => size)).to.deep.equal(SIZE);
      },
      "upcasting and downcasting preserve the original object": () => {
        const object = new exports_src.TestObjectCpp;
        const child = new exports_src.TestObjectCpp().createCppChild();
        const base = object.bounceCppBase(child);
        expect(base).to.equal(child);
        expect(object.castCppBase(base)).to.equal(child);
        expect(() => object.castCppBase(new exports_src.TestObjectCpp().createCppBase())).to.throw("Cannot cast CppBase to CppChild!");
      },
      "three-level constructors and prototypes follow the declared C++ hierarchy": () => {
        const object = new exports_src.TestObjectCpp;
        for (const grandchild of [new exports_src.CppGrandchild, object.createCppGrandchild()]) {
          expect(grandchild).to.be.instanceOf(exports_src.CppGrandchild);
          expect(grandchild).to.be.instanceOf(exports_src.CppChild);
          expect(grandchild).to.be.instanceOf(exports_src.CppBase);
          expect(grandchild.constructor).to.equal(exports_src.CppGrandchild);
          expect(NitroModules.isHybridObject(grandchild)).to.equal(true);
        }
        expect(Object.is(Object.getPrototypeOf(exports_src.CppGrandchild), exports_src.CppChild)).to.equal(true);
        expect(Object.is(Object.getPrototypeOf(exports_src.CppGrandchild.prototype), exports_src.CppChild.prototype)).to.equal(true);
      },
      "three-level C++ inheritance dispatches inherited methods and getters": async () => {
        const grandchild = new exports_src.CppGrandchild;
        expect(grandchild.baseValue).to.equal(20);
        expect(grandchild.childValue).to.equal(30);
        expect(grandchild.grandchildValue).to.equal(40);
        expect(grandchild.toString()).to.equal("HybridCppChild custom toString() :)");
        expect(grandchild.bounceSize(SIZE)).to.deep.equal(SIZE);
        expect(grandchild.bounceSizeUnit(1 /* Points */)).to.equal(1 /* Points */);
        expect(grandchild.bounceVariant(TEST_CAR)).to.deep.equal(TEST_CAR);
        expect(await grandchild.mapSize(SIZE, (size) => size)).to.deep.equal(SIZE);
      },
      "three-level C++ upcasts and downcasts preserve the original object": () => {
        const object = new exports_src.TestObjectCpp;
        const grandchild = object.createCppGrandchild();
        const base = object.bounceCppBase(grandchild);
        expect(base).to.equal(grandchild);
        expect(object.castCppBase(base)).to.equal(grandchild);
        expect(base).to.be.instanceOf(exports_src.CppGrandchild);
        expect(base).to.be.instanceOf(exports_src.CppChild);
        expect(base).to.be.instanceOf(exports_src.CppBase);
      },
      "C++ and Swift classes keep distinct identities": () => {
        expect(new exports_src.TestObjectCpp().createCppBase()).not.to.be.instanceOf(exports_src.Base);
        expect(new exports_src.TestObjectSwiftKotlin().createBase()).not.to.be.instanceOf(exports_src.CppBase);
        expect(new exports_src.TestObjectCpp().createCppChild()).not.to.be.instanceOf(exports_src.Child);
        expect(new exports_src.TestObjectSwiftKotlin().createChild()).not.to.be.instanceOf(exports_src.CppChild);
      }
    })
  };

  // js/memory.test.ts
  var MEMORY_LEAK_TEST_ALLOCATION_COUNT = 55000;
  var EXTERNAL_MEMORY_TEST_SIZE = 1024 * 1024;
  var MAX_REMAINING_ALLOCATIONS = MEMORY_LEAK_TEST_ALLOCATION_COUNT * 0.1;
  var GC_BATCH_SIZE = 1000;
  function getHermesInternal() {
    return globalThis.HermesInternal;
  }
  function getHermesExternalMemorySize() {
    const hermesInternal = getHermesInternal();
    if (hermesInternal?.getInstrumentedStats == null) {
      throw new Error("Hermes instrumentation is unavailable!");
    }
    return hermesInternal.getInstrumentedStats().js_externalBytes;
  }
  function createListenedPromise() {
    const listeners = [];
    const promise = new Promise(() => {});
    Object.defineProperty(promise, "then", {
      value: (onResolved, onRejected) => {
        listeners.push(onResolved, onRejected);
      }
    });
    return { promise, listeners };
  }
  var cases7 = {
    ...casesForTestObjects("Memory", {
      "awaitAndGetPromise(...) listeners can be destroyed on another thread while pending": async (testObject) => {
        const { promise, listeners } = createListenedPromise();
        testObject.awaitAndGetPromise(promise).catch(() => {});
        expect(listeners).to.have.length(2);
        for (const listener of listeners)
          destroyOnBackgroundThread(listener);
        await yieldToEventLoop();
      },
      "awaitAndGetPromise(...) listeners can be destroyed on another thread after resolving": async (testObject) => {
        const { promise, listeners } = createListenedPromise();
        const result = testObject.awaitAndGetPromise(promise);
        expect(listeners).to.have.length(2);
        listeners[0]?.(42);
        expect(await result).to.equal(42);
        for (const listener of listeners)
          destroyOnBackgroundThread(listener);
      },
      "createNativeCallback(...) callbacks still work after gc()": async (testObject) => {
        const onCalled = recordCallback();
        const callbacks = [];
        for (let i = 0;i < 1e4; i++) {
          const cb = testObject.createNativeCallback((num) => {
            onCalled(i + num);
          });
          callbacks.push(cb);
        }
        gc();
        callbacks[callbacks.length - 1]?.(1);
        await waitFor(() => expect(onCalled.calls).to.deep.include([1e4]), {
          timeout: 2000
        });
        callbacks.length = 0;
        gc();
      },
      "newTestObject() objects are reclaimed by JS GC": withTestTimeout(150000, async (testObject) => {
        const baselineAllocations = NitroModules.debug_getTotalAllocatedHybridObjects();
        const objects = [];
        for (let i = 0;i < MEMORY_LEAK_TEST_ALLOCATION_COUNT; i++) {
          const object = testObject.newTestObject();
          object.numberValue = i;
          objects.push(object);
          if (objects.length >= GC_BATCH_SIZE) {
            objects.length = 0;
            gc();
            await yieldToEventLoop();
          }
        }
        objects.length = 0;
        gc();
        gc();
        gc();
        const currentAllocations = NitroModules.debug_getTotalAllocatedHybridObjects();
        expect(currentAllocations - baselineAllocations, `HybridObjects still alive (baseline: ${baselineAllocations}, current: ${currentAllocations})`).to.be.lessThan(MAX_REMAINING_ALLOCATIONS);
      }),
      "newTestObject() objects are released by manual dispose()": withTestTimeout(150000, async (testObject) => {
        const baselineAllocations = NitroModules.debug_getTotalAllocatedHybridObjects();
        for (let i = 0;i < MEMORY_LEAK_TEST_ALLOCATION_COUNT; i++) {
          const object = testObject.newTestObject();
          object.dispose();
          if ((i + 1) % GC_BATCH_SIZE === 0) {
            gc();
            await yieldToEventLoop();
          }
        }
        gc();
        const currentAllocations = NitroModules.debug_getTotalAllocatedHybridObjects();
        expect(currentAllocations - baselineAllocations, `HybridObjects still alive (baseline: ${baselineAllocations}, current: ${currentAllocations})`).to.be.lessThan(MAX_REMAINING_ALLOCATIONS);
      }),
      "dispose() calls optionalCallback one last time": async (testObject) => {
        const hybridObject = testObject.newTestObject();
        const optionalCallback = recordCallback();
        hybridObject.optionalCallback = optionalCallback;
        hybridObject.dispose();
        await waitFor(() => expect(optionalCallback.calls).to.deep.include([13]), {
          timeout: 2000
        });
      },
      "NitroModules.updateMemorySize(obj) updates external memory pressure": (testObject) => {
        const originalString = testObject.stringValue;
        try {
          testObject.stringValue = "";
          NitroModules.updateMemorySize(testObject);
          testObject.stringValue = "x".repeat(EXTERNAL_MEMORY_TEST_SIZE);
          gc();
          const externalBytesBefore = getHermesExternalMemorySize();
          NitroModules.updateMemorySize(testObject);
          const externalBytesAfter = getHermesExternalMemorySize();
          expect(Object.is(externalBytesAfter - externalBytesBefore, EXTERNAL_MEMORY_TEST_SIZE)).to.equal(true);
        } finally {
          testObject.stringValue = originalString;
          NitroModules.updateMemorySize(testObject);
        }
      }
    }),
    ...namedCases("NitroModules memory", {
      "NitroModules.createNativeArrayBuffer(...) reports external memory pressure": () => {
        const size = EXTERNAL_MEMORY_TEST_SIZE;
        gc();
        const externalBytesBefore = getHermesExternalMemorySize();
        const buffer = NitroModules.createNativeArrayBuffer(size);
        const externalBytesAfter = getHermesExternalMemorySize();
        expect(Object.is(buffer.byteLength, size)).to.equal(true);
        expect(Object.is(externalBytesAfter - externalBytesBefore, size)).to.equal(true);
      }
    }),
    ...namedCases("Memory budgets", {
      "only the four allocation stress cases receive a longer budget": () => {
        const overrides = Object.entries(cases7).filter(([, test2]) => test2.timeoutMs !== undefined);
        expect(overrides.map(([name]) => name).sort()).to.deep.equal([
          "Memory / TestObjectCpp / newTestObject() objects are reclaimed by JS GC",
          "Memory / TestObjectCpp / newTestObject() objects are released by manual dispose()",
          "Memory / TestObjectSwiftKotlin / newTestObject() objects are reclaimed by JS GC",
          "Memory / TestObjectSwiftKotlin / newTestObject() objects are released by manual dispose()"
        ]);
        for (const [, test2] of overrides) {
          expect(test2.timeoutMs).to.equal(150000);
        }
      }
    })
  };
  // ../../../packages/nitro-core/package.json
  var package_default = {
    name: "nitro-core",
    version: "1.0.0-alpha.0",
    description: "Nitro's shared native runtime, JavaScript API, and TypeScript definitions.",
    main: "./js/lib/commonjs/index.js",
    module: "./js/lib/module/index.js",
    types: "./js/lib/typescript/commonjs/index.d.ts",
    "react-native": "./js/lib/module/index.js",
    source: "./js/src/index.ts",
    exports: {
      ".": {
        "react-native": {
          types: "./js/lib/typescript/module/index.d.ts",
          default: "./js/lib/module/index.js"
        },
        import: {
          types: "./js/lib/typescript/module/index.d.ts",
          default: "./js/lib/module/index.js"
        },
        require: {
          types: "./js/lib/typescript/commonjs/index.d.ts",
          default: "./js/lib/commonjs/index.js"
        }
      },
      "./package.json": "./package.json"
    },
    files: [
      "native/cpp",
      "native/apple",
      "native/android/src",
      "js/src",
      "js/lib/commonjs",
      "js/lib/module",
      "js/lib/typescript/commonjs",
      "js/lib/typescript/module",
      "README.md",
      "LICENSE"
    ],
    keywords: [
      "nitro",
      "native",
      "modules",
      "ios",
      "android",
      "visionOS",
      "tvOS",
      "macOS",
      "cpp",
      "framework",
      "swift",
      "fast",
      "jsi",
      "turbo",
      "interop",
      "ffi",
      "language"
    ],
    repository: {
      type: "git",
      url: "git+https://github.com/margelo/nitro.git",
      directory: "packages/nitro-core"
    },
    author: "Marc Rousavy <me@mrousavy.com> (https://github.com/mrousavy)",
    license: "MIT",
    bugs: {
      url: "https://github.com/margelo/nitro/issues"
    },
    homepage: "https://nitro.margelo.com",
    publishConfig: {
      registry: "https://registry.npmjs.org/"
    },
    scripts: {
      build: "bun js/build.mjs",
      typecheck: "tsc -p js/tsconfig.json",
      lint: 'eslint --config ../../config/eslint.config.mjs "js/src/**/*.ts" --fix',
      "lint-ci": 'eslint --config ../../config/eslint.config.mjs "js/src/**/*.ts" -f @jamesacarr/github-actions --max-warnings 0',
      prepack: "bun --filter @nitro/scripts check-versions 1>&2 && bun run build 1>&2",
      clean: "rm -rf js/lib"
    }
  };

  // js/nitro-modules.test.ts
  var UNKNOWN_NAME = "SomeUnregisteredHybridObject";
  var REGISTERED_NAMES = [
    "test.TestObjectCpp",
    "test.TestObjectSwiftKotlin",
    "test.Base",
    "test.Child",
    "test.PlatformObject",
    "test.external.SomeExternalObject",
    "test.external.Base"
  ];
  var PRIMITIVES = [
    { label: "undefined", value: undefined },
    { label: "null", value: null },
    { label: "42", value: 42 },
    { label: "'TestObjectCpp'", value: "TestObjectCpp" }
  ];
  var cases8 = {
    ...namedCases("PlatformObject", {
      "getOSVersion() returns a nonempty OS version string": () => {
        const platform = new exports_src.PlatformObject;
        expect(platform.getOSVersion()).to.be.a("string").and.not.be.empty;
      }
    }),
    ...namedCases("NitroModules", {
      "createNativeArrayBuffer(...) returns a writable ArrayBuffer": () => {
        const buffer = NitroModules.createNativeArrayBuffer(1024);
        expect(buffer).to.be.instanceOf(ArrayBuffer);
        expect(Object.is(buffer.byteLength, 1024)).to.equal(true);
        const array = new Uint8Array(buffer);
        array[0] = 13;
        expect(Object.is(array[0], 13)).to.equal(true);
      },
      "buildType is debug or release": () => {
        expect(NitroModules.buildType).to.be.oneOf(["debug", "release"]);
      },
      "version is a semver string": () => {
        expect(NitroModules.version).to.be.a("string");
        expect(NitroModules.version).to.match(/^\d+\.\d+\.\d+/);
      },
      "getAllHybridClassNames() returns every autolinked HybridObject": () => {
        const names = NitroModules.getAllHybridClassNames();
        expect(names).to.be.instanceOf(Array);
        expect(names).to.include.members(REGISTERED_NAMES);
      },
      "version matches the nitro-core JS package": () => {
        expect(Object.is(NitroModules.version, package_default.version)).to.equal(true);
      },
      'name is "NitroModulesProxy"': () => {
        expect(Object.is(NitroModules.constructor.name, "NitroModulesProxy")).to.equal(true);
      },
      'toString() is "[HybridObject NitroModulesProxy]"': () => {
        expect(Object.is(NitroModules.toString(), "[HybridObject NitroModulesProxy]")).to.equal(true);
      },
      "isHybridObject(NitroModules) is true": () => {
        expect(Object.is(NitroModules.isHybridObject(NitroModules), true)).to.equal(true);
      },
      "createNativeArrayBuffer(0) has a byteLength of 0": () => {
        const size = [0, 1, 4097, 16 * 1024 * 1024][0];
        expect(Object.is(NitroModules.createNativeArrayBuffer(size).byteLength, size)).to.equal(true);
      },
      "createNativeArrayBuffer(1) has a byteLength of 1": () => {
        const size = [0, 1, 4097, 16 * 1024 * 1024][1];
        expect(Object.is(NitroModules.createNativeArrayBuffer(size).byteLength, size)).to.equal(true);
      },
      "createNativeArrayBuffer(4097) has a byteLength of 4097": () => {
        const size = [0, 1, 4097, 16 * 1024 * 1024][2];
        expect(Object.is(NitroModules.createNativeArrayBuffer(size).byteLength, size)).to.equal(true);
      },
      "createNativeArrayBuffer(16777216) has a byteLength of 16777216": () => {
        const size = [0, 1, 4097, 16 * 1024 * 1024][3];
        expect(Object.is(NitroModules.createNativeArrayBuffer(size).byteLength, size)).to.equal(true);
      },
      "createNativeArrayBuffer(...) returns independent memory every call": () => {
        const a = new Uint8Array(NitroModules.createNativeArrayBuffer(8));
        const b = new Uint8Array(NitroModules.createNativeArrayBuffer(8));
        a[0] = 1;
        b[0] = 2;
        expect([a[0], b[0]]).to.deep.equal([1, 2]);
      }
    }),
    ...namedCases("NitroModules registry", {
      "hasHybridClass(unknown name) is false": () => {
        expect(Object.is(NitroModules.hasHybridClass(UNKNOWN_NAME), false)).to.equal(true);
      },
      "hasHybridClass(...) is case-sensitive": () => {
        expect(Object.is(NitroModules.hasHybridClass("test.testobjectcpp"), false)).to.equal(true);
      },
      "getAllHybridClassNames() has no duplicates": () => {
        const names = NitroModules.getAllHybridClassNames();
        expect(names).to.deep.equal([...new Set(names)]);
      },
      "hasHybridClass(...) is true for every getAllHybridClassNames() entry": () => {
        const missing = NitroModules.getAllHybridClassNames().filter((name) => !NitroModules.hasHybridClass(name));
        expect(missing).to.deep.equal([]);
      },
      "getHybridClass(unknown name) throws a not-registered error": () => {
        const create = () => NitroModules.getHybridClass(UNKNOWN_NAME);
        expect(create).to.throw(`HybridClass "${UNKNOWN_NAME}" is not registered.`);
      },
      "getHybridClass(unknown name) error asks to regenerate bindings": () => {
        expect(() => NitroModules.getHybridClass(UNKNOWN_NAME)).to.throw("Regenerate Nitrogen bindings and rebuild the native app.");
      },
      "getHybridClass('test.TestObjectCpp') returns an object named \"TestObjectCpp\"": () => {
        const name = "test.TestObjectCpp";
        const object = new (NitroModules.getHybridClass(name));
        expect(Object.is(NitroModules.isHybridObject(object), true)).to.equal(true);
        expect(Object.is(object.constructor.name, "TestObjectCpp")).to.equal(true);
      },
      "getHybridClass('test.TestObjectSwiftKotlin') returns an object named \"TestObjectSwiftKotlin\"": () => {
        const name = "test.TestObjectSwiftKotlin";
        const object = new (NitroModules.getHybridClass(name));
        expect(Object.is(NitroModules.isHybridObject(object), true)).to.equal(true);
        expect(Object.is(object.constructor.name, "TestObjectSwiftKotlin")).to.equal(true);
      },
      "getHybridClass('test.Base') returns an object named \"Base\"": () => {
        const name = "test.Base";
        const hybridClass = NitroModules.getHybridClass(name);
        const object = new exports_src.TestObjectSwiftKotlin().createBase();
        expect(Object.is(NitroModules.isHybridObject(object), true)).to.equal(true);
        expect(Object.is(object.constructor.name, "Base")).to.equal(true);
        expect(object).to.be.instanceOf(hybridClass);
        expect(() => Reflect.construct(hybridClass, [])).to.throw("has no public constructor.");
      },
      "getHybridClass('test.Child') returns an object named \"Child\"": () => {
        const name = "test.Child";
        const hybridClass = NitroModules.getHybridClass(name);
        const object = new exports_src.TestObjectSwiftKotlin().createChild();
        expect(Object.is(NitroModules.isHybridObject(object), true)).to.equal(true);
        expect(Object.is(object.constructor.name, "Child")).to.equal(true);
        expect(object).to.be.instanceOf(hybridClass);
        expect(() => Reflect.construct(hybridClass, [])).to.throw("has no public constructor.");
      },
      "getHybridClass('test.PlatformObject') returns an object named \"PlatformObject\"": () => {
        const name = "test.PlatformObject";
        const object = new (NitroModules.getHybridClass(name));
        expect(Object.is(NitroModules.isHybridObject(object), true)).to.equal(true);
        expect(Object.is(object.constructor.name, "PlatformObject")).to.equal(true);
      },
      "getHybridClass('test.external.SomeExternalObject') returns an object named \"SomeExternalObject\"": () => {
        const name = "test.external.SomeExternalObject";
        const hybridClass = NitroModules.getHybridClass(name);
        const object = new exports_specs.Base().createExternalObject();
        expect(Object.is(NitroModules.isHybridObject(object), true)).to.equal(true);
        expect(Object.is(object.constructor.name, "SomeExternalObject")).to.equal(true);
        expect(object).to.be.instanceOf(hybridClass);
        expect(() => Reflect.construct(hybridClass, [])).to.throw("has no public constructor.");
      },
      "getHybridClass(...) returns a class that creates independent instances": () => {
        const hybridClass = NitroModules.getHybridClass("test.TestObjectSwiftKotlin");
        const a = new hybridClass;
        const b = new hybridClass;
        expect(Object.is(a, b)).to.equal(false);
        expect(Object.is(a.equals(b), false)).to.equal(true);
      }
    }),
    ...namedCases("NitroModules type checks", {
      "isHybridObject(...) is false for primitives": () => {
        const results = Object.fromEntries(PRIMITIVES.map(({ label, value }) => [label, NitroModules.isHybridObject(value)]));
        expect(results).to.deep.equal({
          undefined: false,
          null: false,
          "42": false,
          "'TestObjectCpp'": false
        });
      },
      "hasNativeState(...) is false for primitives": () => {
        const results = Object.fromEntries(PRIMITIVES.map(({ label, value }) => [label, NitroModules.hasNativeState(value)]));
        expect(results).to.deep.equal({
          undefined: false,
          null: false,
          "42": false,
          "'TestObjectCpp'": false
        });
      },
      "isHybridObject({}) is false": () => {
        expect(Object.is(NitroModules.isHybridObject({}), false)).to.equal(true);
      },
      "hasNativeState({}) is false": () => {
        expect(Object.is(NitroModules.hasNativeState({}), false)).to.equal(true);
      },
      "isHybridObject(a HybridObject prototype) is false": () => {
        expect(Object.is(NitroModules.isHybridObject(Object.getPrototypeOf(HybridSomeExternalObject)), false)).to.equal(true);
      },
      "hasNativeState(a JS ArrayBuffer) is false": () => {
        expect(Object.is(NitroModules.hasNativeState(new ArrayBuffer(8)), false)).to.equal(true);
      },
      "hasNativeState(a native ArrayBuffer) is false": () => {
        const buffer = NitroModules.createNativeArrayBuffer(8);
        expect(buffer).to.be.instanceOf(ArrayBuffer);
        expect(buffer.byteLength).to.equal(8);
        expect(NitroModules.hasNativeState(buffer)).to.equal(false);
      },
      "isHybridObject(a native ArrayBuffer) is false": () => {
        expect(Object.is(NitroModules.isHybridObject(NitroModules.createNativeArrayBuffer(8)), false)).to.equal(true);
      }
    }),
    ...casesForTestObjects("NitroModules with a HybridObject", {
      "box(testObject) returns a boxed object": (testObject) => {
        const boxed = NitroModules.box(testObject);
        expect(boxed).to.be.a("object");
        expect(boxed.unbox).to.be.a("function");
      },
      "box(testObject).unbox() returns the same object": (testObject) => {
        const boxed = NitroModules.box(testObject);
        expect(Object.is(boxed.unbox(), testObject)).to.equal(true);
      },
      "hasHybridClass(namespace + constructor.name) is true": (testObject) => {
        expect(Object.is(NitroModules.hasHybridClass(`test.${testObject.constructor.name}`), true)).to.equal(true);
      },
      "isHybridObject(testObject) is true": (testObject) => {
        expect(Object.is(NitroModules.isHybridObject(testObject), true)).to.equal(true);
      },
      "hasNativeState(testObject) is true": (testObject) => {
        expect(Object.is(NitroModules.hasNativeState(testObject), true)).to.equal(true);
      },
      "box(testObject) only exposes unbox": (testObject) => {
        expect(Object.keys(NitroModules.box(testObject))).to.deep.equal(["unbox"]);
      },
      "box(testObject) is not a HybridObject itself": (testObject) => {
        expect(Object.is(NitroModules.isHybridObject(NitroModules.box(testObject)), false)).to.equal(true);
      },
      "box(newTestObject()).unbox() returns that new object": (testObject) => {
        const other = testObject.newTestObject();
        expect(Object.is(NitroModules.box(other).unbox(), other)).to.equal(true);
      },
      "box({}) throws because it has no NativeState": (testObject) => {
        const boxPlainObject = () => NitroModules.box({});
        expect(boxPlainObject).to.throw("NitroModulesProxy.box(...)");
        expect(boxPlainObject).to.throw("It does not have a NativeState!");
      },
      "updateMemorySize(testObject) returns the same object": (testObject) => {
        expect(Object.is(NitroModules.updateMemorySize(testObject), testObject)).to.equal(true);
      }
    }),
    ...casesForTestObjects("getHybridClass instanceof", {
      "createBase() is an instance of registered Base": (testObject) => {
        const HybridBase = NitroModules.getHybridClass("test.Base");
        expect(testObject.createBase()).to.be.instanceOf(HybridBase);
      },
      "createBase() is not an instance of Child": (testObject) => {
        const HybridChild2 = NitroModules.getHybridClass("test.Child");
        expect(testObject.createBase()).not.to.be.instanceOf(HybridChild2);
      },
      "createChild() is an instance of registered Child": (testObject) => {
        const HybridChild2 = NitroModules.getHybridClass("test.Child");
        expect(testObject.createChild()).to.be.instanceOf(HybridChild2);
      },
      "createChild() is an instance of registered Base": (testObject) => {
        const HybridBase = NitroModules.getHybridClass("test.Base");
        expect(testObject.createChild()).to.be.instanceOf(HybridBase);
      },
      "createBaseActualChild() is an instance of registered Child": (testObject) => {
        const HybridChild2 = NitroModules.getHybridClass("test.Child");
        expect(testObject.createBaseActualChild()).to.be.instanceOf(HybridChild2);
      },
      "testObject is not an instance of Base": (testObject) => {
        const HybridBase = NitroModules.getHybridClass("test.Base");
        expect(testObject).not.to.be.instanceOf(HybridBase);
      }
    }),
    ...namedCases("getHybridClass", {
      "new T() creates a HybridObject": () => {
        const HybridTestObjectCpp = NitroModules.getHybridClass("test.TestObjectCpp");
        const instance = new HybridTestObjectCpp;
        expect(Object.is(NitroModules.isHybridObject(instance), true)).to.equal(true);
        expect(Object.is(instance.constructor.name, "TestObjectCpp")).to.equal(true);
        expect(instance).to.have.property("boolValue");
      },
      "new T() is an instance of T": () => {
        const HybridTestObjectCpp = NitroModules.getHybridClass("test.TestObjectCpp");
        expect(new HybridTestObjectCpp).to.be.instanceOf(HybridTestObjectCpp);
      },
      "{} is not an instance of T": () => {
        const HybridTestObjectCpp = NitroModules.getHybridClass("test.TestObjectCpp");
        expect({}).not.to.be.instanceOf(HybridTestObjectCpp);
      },
      "new T() creates a new instance every time": () => {
        const HybridTestObjectCpp = NitroModules.getHybridClass("test.TestObjectCpp");
        const a = new HybridTestObjectCpp;
        const b = new HybridTestObjectCpp;
        expect(Object.is(a, b)).to.equal(false);
      },
      "new T().equals(itself) is true": () => {
        const HybridTestObjectCpp = NitroModules.getHybridClass("test.TestObjectCpp");
        const a = new HybridTestObjectCpp;
        expect(Object.is(a.equals(a), true)).to.equal(true);
      },
      "returns the same constructor for the same name": () => {
        const HybridTestObjectCpp = NitroModules.getHybridClass("test.TestObjectCpp");
        expect(Object.is(NitroModules.getHybridClass("test.TestObjectCpp"), HybridTestObjectCpp)).to.equal(true);
      },
      "a different HybridObject type is not an instance of T": () => {
        const HybridTestObjectCpp = NitroModules.getHybridClass("test.TestObjectCpp");
        const HybridTestObjectSwiftKotlin = NitroModules.getHybridClass("test.TestObjectSwiftKotlin");
        expect(new HybridTestObjectSwiftKotlin).not.to.be.instanceOf(HybridTestObjectCpp);
      },
      "an existing instance is an instance of T": () => {
        expect(HybridSomeExternalObject).to.be.instanceOf(NitroModules.getHybridClass("test.external.SomeExternalObject"));
      },
      "getHybridClass throws for an unregistered name": () => {
        expect(() => NitroModules.getHybridClass(UNKNOWN_NAME)).to.throw(`HybridClass "${UNKNOWN_NAME}" is not registered.`);
      }
    })
  };

  // js/objects.test.ts
  function getEnumerableKeys2(object) {
    const keys = [];
    for (const key in object) {
      keys.push(key);
    }
    return keys;
  }
  function findRootPrototype(object) {
    let prototype = object;
    while (prototype != null && !(Object.hasOwn(prototype, "toString") && Object.hasOwn(prototype, "equals") && Object.hasOwn(prototype, "dispose"))) {
      prototype = Object.getPrototypeOf(prototype);
    }
    return prototype ?? undefined;
  }
  function findPropertyDescriptor(object, key) {
    let current = object;
    while (current != null) {
      const descriptor = Object.getOwnPropertyDescriptor(current, key);
      if (descriptor != null)
        return descriptor;
      current = Object.getPrototypeOf(current);
    }
    return;
  }
  var TEST_OBJECT_PROPERTIES = ["int64Value", "uint64Value", "boolValue", "stringValue"];
  var CHILD_TO_STRING = "HybridChild custom toString() :)";
  function getPrototypeTypes(object) {
    const types = [];
    let prototype = Object.getPrototypeOf(object);
    while (prototype != null && Object.hasOwn(prototype, "__type")) {
      types.push(Object.getOwnPropertyDescriptor(prototype, "__type")?.value);
      prototype = Object.getPrototypeOf(prototype);
    }
    return types;
  }
  function isSamePrototype(a, b) {
    return a === b;
  }
  function registeredGrandchildConstructor() {
    const grandchild = new exports_src.Grandchild;
    const testObject = new exports_src.TestObjectSwiftKotlin;
    expect(grandchild.grandchildValue).to.equal(40);
    expect(grandchild).to.be.instanceOf(exports_src.Grandchild);
    expect(grandchild).to.be.instanceOf(exports_src.Child);
    expect(grandchild).to.be.instanceOf(exports_src.Base);
    expect(isSamePrototype(Object.getPrototypeOf(grandchild), Object.getPrototypeOf(testObject.createGrandchild()))).to.equal(true);
    expect(Object.is(testObject.bounceGrandchild(grandchild), grandchild)).to.equal(true);
  }
  function staticMethodCases(Constructor) {
    return {
      "numbers and booleans round-trip": () => {
        expect(Constructor.staticAdd(1.5, 2.25)).to.equal(3.75);
        expect(Constructor.staticAdd(-1, 1)).to.equal(0);
        expect(Constructor.staticAdd(Number.MAX_SAFE_INTEGER, 1)).to.equal(Number.MAX_SAFE_INTEGER + 1);
        expect(Number.isNaN(Constructor.staticAdd(Number.NaN, 1))).to.equal(true);
        expect(Constructor.staticNegate(true)).to.equal(false);
        expect(Constructor.staticNegate(false)).to.equal(true);
      },
      "strings keep every character": () => {
        expect(Constructor.staticConcat("hello ", "world")).to.equal("hello world");
        expect(Constructor.staticConcat("", "")).to.equal("");
        expect(Constructor.staticConcat("héllo ", "wörld \uD83D\uDE00")).to.equal("héllo wörld \uD83D\uDE00");
        expect(Constructor.staticConcat("a\x00b", "c")).to.equal("a\x00bc");
      },
      "long and runtime-built strings round-trip": () => {
        const long = "a".repeat(300);
        expect(Constructor.staticConcat(long, "b".repeat(300))).to.equal(long + "b".repeat(300));
        const accented = "é".repeat(40);
        expect(Constructor.staticConcat(accented, "x")).to.equal(accented + "x");
        const pieces = ["x", "y", "z"].join("-") + String(Math.random() >= 0);
        expect(Constructor.staticConcat(pieces, "q")).to.equal(pieces + "q");
      },
      "structs round-trip": () => {
        expect(Constructor.staticBouncePoint({ x: 1.5, y: -2, visible: true })).to.deep.equal({ x: 1.5, y: -2, visible: true });
        const withGetter = {
          get x() {
            return 3;
          },
          y: 4,
          visible: false,
          extra: "ignored"
        };
        expect(Constructor.staticBouncePoint(withGetter)).to.deep.equal({ x: 3, y: 4, visible: false });
      },
      "functions work detached and from JavaScript subclasses": () => {
        const add = Constructor.staticAdd;
        expect(add(2, 3)).to.equal(5);
        expect(add.call(undefined, 4, 5)).to.equal(9);

        class Subclass extends Constructor {
        }
        expect(Subclass.staticAdd(1, 2)).to.equal(3);
      },
      "functions report their name and arity": () => {
        expect(Constructor.staticAdd.name).to.equal("staticAdd");
        expect(Constructor.staticAdd.length).to.equal(2);
        expect(Constructor.staticBouncePoint.length).to.equal(1);
      },
      "invalid arguments throw": () => {
        expect(() => Constructor.staticAdd("1", 2)).to.throw("staticAdd: ");
        expect(() => Constructor.staticAdd(1, 2, 3)).to.throw("arguments");
        expect(() => Constructor.staticAdd(1)).to.throw("arguments");
        expect(() => Constructor.staticNegate(1)).to.throw("staticNegate: ");
        expect(() => Constructor.staticConcat(1, "b")).to.throw("staticConcat: ");
        expect(() => Constructor.staticBouncePoint({ x: 1, y: "a", visible: true })).to.throw("staticBouncePoint: ");
        expect(() => Constructor.staticBouncePoint(undefined)).to.throw("staticBouncePoint: ");
      },
      "native errors carry the method name and message": () => {
        expect(() => Constructor.staticThrow("Static methods can throw.")).to.throw("staticThrow: ");
        expect(() => Constructor.staticThrow("Static methods can throw.")).to.throw("Static methods can throw.");
      }
    };
  }
  function staticPropertyCases(Constructor) {
    return {
      "readonlyNumber cannot be changed": () => {
        expect(Constructor.readonlyNumber).to.equal(42);
        expect(Reflect.set(Constructor, "readonlyNumber", 1)).to.equal(false);
        try {
          Constructor.readonlyNumber = 1;
        } catch (error) {
          expect(error).to.be.instanceOf(TypeError);
        }
        expect(Constructor.readonlyNumber).to.equal(42);
      },
      "properties are non-enumerable, non-configurable accessors": () => {
        const readonly = Object.getOwnPropertyDescriptor(Constructor, "readonlyNumber");
        const writable = Object.getOwnPropertyDescriptor(Constructor, "sharedNumber");
        for (const descriptor of [readonly, writable]) {
          expect(descriptor).not.to.equal(undefined);
          expect(descriptor?.enumerable).to.equal(false);
          expect(descriptor?.configurable).to.equal(false);
          expect(descriptor?.get).to.be.a("function");
          expect(descriptor?.get?.length).to.equal(0);
          expect(descriptor).not.to.have.property("value");
        }
        expect(readonly?.set).to.equal(undefined);
        expect(writable?.set).to.be.a("function");
        expect(writable?.set?.length).to.equal(1);
      },
      "separate instances share the constructor's property": () => {
        const original = Constructor.sharedNumber;
        try {
          const first = new Constructor;
          const second = new Constructor;
          const firstConstructor = first.constructor;
          const secondConstructor = second.constructor;
          expect(Object.is(first, second)).to.equal(false);
          expect("sharedNumber" in first).to.equal(false);
          expect("readonlyNumber" in second).to.equal(false);
          Constructor.sharedNumber = 13;
          expect(firstConstructor.sharedNumber).to.equal(13);
          expect(secondConstructor.sharedNumber).to.equal(13);
          firstConstructor.sharedNumber = 29;
          expect(Constructor.sharedNumber).to.equal(29);
          expect(secondConstructor.sharedNumber).to.equal(29);
        } finally {
          Constructor.sharedNumber = original;
        }
      },
      "JavaScript subclasses inherit the same static storage": () => {

        class Subclass extends Constructor {
        }
        const original = Constructor.sharedNumber;
        try {
          expect(Subclass.readonlyNumber).to.equal(42);
          Subclass.sharedNumber = 17;
          expect(Constructor.sharedNumber).to.equal(17);
          Constructor.sharedNumber = 31;
          expect(Subclass.sharedNumber).to.equal(31);
          expect(Object.hasOwn(Subclass, "sharedNumber")).to.equal(false);
        } finally {
          Constructor.sharedNumber = original;
        }
      },
      "invalid values leave the writable property unchanged": () => {
        const original = Constructor.sharedNumber;
        try {
          Constructor.sharedNumber = 23;
          expect(() => {
            Constructor.sharedNumber = "invalid";
          }).to.throw();
          expect(Constructor.sharedNumber).to.equal(23);
        } finally {
          Constructor.sharedNumber = original;
        }
      }
    };
  }
  var cases9 = {
    ...casesForTestObjects("HybridObject prototype", {
      "prototype has simpleFunc": (testObject) => {
        const prototype = Object.getPrototypeOf(testObject);
        expect(getEnumerableKeys2(prototype)).to.include("simpleFunc");
      },
      "prototype of the prototype has toString and equals": (testObject) => {
        const prototype = Object.getPrototypeOf(Object.getPrototypeOf(testObject));
        expect(getEnumerableKeys2(prototype)).to.include.members(["toString", "equals"]);
      },
      "prototype has no NativeState, only the instance has one": (testObject) => {
        expect(Object.is(NitroModules.hasNativeState(testObject), true)).to.equal(true);
        expect(Object.is(NitroModules.hasNativeState(Object.getPrototypeOf(testObject)), false)).to.equal(true);
      },
      "prototype inherits the shared HybridObject root toString": (testObject) => {
        const root = findRootPrototype(NitroModules);
        expect(root, "HybridObject root prototype").to.not.equal(undefined);
        expect(Object.is(Object.getPrototypeOf(testObject).toString === root?.toString, true), "prototype.toString === HybridObject root toString").to.equal(true);
      }
    }),
    ...casesForTestObjects("HybridObject identity", {
      "thisObject returns the same JS object every time": (testObject) => {
        expect(Object.is(testObject.thisObject, testObject.thisObject)).to.equal(true);
      },
      "thisObject returns the instance itself": (testObject) => {
        expect(Object.is(testObject.thisObject, testObject)).to.equal(true);
      },
      "thisObject.equals(thisObject) is true": (testObject) => {
        expect(Object.is(testObject.thisObject.equals(testObject.thisObject), true)).to.equal(true);
      },
      "newTestObject() returns a different JS object every time": (testObject) => {
        expect(Object.is(testObject.newTestObject(), testObject.newTestObject())).to.equal(false);
      },
      "newTestObject().equals(newTestObject()) is false": (testObject) => {
        expect(Object.is(testObject.newTestObject().equals(testObject.newTestObject()), false)).to.equal(true);
      },
      "different instances share the same prototype": (testObject) => {
        const objA = testObject.newTestObject();
        const objB = testObject.newTestObject();
        expect(Object.is(Object.getPrototypeOf(objA) === Object.getPrototypeOf(objB), true), "Object.getPrototypeOf(objA) === Object.getPrototypeOf(objB)").to.equal(true);
      }
    }),
    ...casesForTestObjects("HybridObject-returning members", {
      "thisObject returns a HybridObject of the same type": (testObject) => {
        const self = testObject.thisObject;
        expect(Object.is(NitroModules.isHybridObject(self), true)).to.equal(true);
        expect(Object.is(self.constructor.name, testObject.constructor.name)).to.equal(true);
        for (const property of TEST_OBJECT_PROPERTIES) {
          expect(self).to.have.property(property).that.is.not.oneOf([null, undefined]);
        }
      },
      "newTestObject() returns a HybridObject of the same type": (testObject) => {
        const newObject = testObject.newTestObject();
        expect(Object.is(NitroModules.isHybridObject(newObject), true)).to.equal(true);
        expect(Object.is(newObject.constructor.name, testObject.constructor.name)).to.equal(true);
        for (const property of TEST_OBJECT_PROPERTIES) {
          expect(newObject).to.have.property(property).that.is.not.oneOf([null, undefined]);
        }
      }
    }),
    ...casesForTestObjects("HybridObject base members", {
      'toString() returns "[HybridObject <name>]"': (testObject) => {
        expect(Object.is(testObject.toString(), `[HybridObject ${testObject.constructor.name}]`)).to.equal(true);
      },
      "namespace and name identify a registered HybridObject": (testObject) => {
        expect(NitroModules.getAllHybridClassNames()).to.include(`test.${testObject.constructor.name}`);
      },
      "equals(itself) is true": (testObject) => {
        expect(Object.is(testObject.equals(testObject), true)).to.equal(true);
      },
      "equals(thisObject) is true": (testObject) => {
        expect(Object.is(testObject.equals(testObject.thisObject), true)).to.equal(true);
      },
      "equals(newTestObject()) is false": (testObject) => {
        expect(Object.is(testObject.equals(testObject.newTestObject()), false)).to.equal(true);
      },
      "Object.keys(...) only lists the debug __type key": (testObject) => {
        expect(Object.keys(testObject)).to.deep.equal(NitroModules.buildType === "debug" ? ["__type"] : []);
      }
    }),
    ...casesForTestObjects("HybridObject members", {
      "addNumbers.length is its parameter count": (testObject) => {
        expect(Object.is(testObject.addNumbers.length, 2)).to.equal(true);
      },
      "addNumbers.name is the method name": (testObject) => {
        expect(Object.is(testObject.addNumbers.name, "addNumbers")).to.equal(true);
      },
      "methods are enumerable, read-only and not configurable": (testObject) => {
        const descriptor = findPropertyDescriptor(testObject, "addNumbers");
        expect(descriptor?.value).to.be.a("function");
        expect(descriptor).to.deep.include({
          value: descriptor?.value,
          enumerable: true,
          writable: false,
          configurable: false
        });
      },
      "readonly properties only have a getter": (testObject) => {
        const descriptor = findPropertyDescriptor(testObject, "thisObject");
        expect(descriptor?.get).to.be.a("function");
        expect(descriptor).to.deep.include({
          get: descriptor?.get,
          set: undefined,
          enumerable: true,
          configurable: false
        });
      },
      "writable properties have a getter and a setter": (testObject) => {
        const descriptor = findPropertyDescriptor(testObject, "numberValue");
        expect(descriptor?.get).to.be.a("function");
        expect(descriptor?.set).to.be.a("function");
        expect(descriptor).to.deep.include({
          get: descriptor?.get,
          set: descriptor?.set,
          enumerable: true,
          configurable: false
        });
      },
      "property getters read the instance bound to `this`": (testObject) => {
        const other = testObject.newTestObject();
        other.numberValue = 42;
        testObject.numberValue = 13;
        const getter = findPropertyDescriptor(testObject, "numberValue")?.get;
        expect(Object.is(getter?.call(other), 42)).to.equal(true);
      },
      '__type is "HybridObject<name>" in debug': (testObject) => {
        expect(Object.is(testObject.__type, `HybridObject<${testObject.constructor.name}>`)).to.equal(true);
      },
      "prototype is frozen in debug": (testObject) => {
        expect(Object.is(Object.isFrozen(Object.getPrototypeOf(testObject)), true)).to.equal(true);
      }
    }),
    ...casesForTestObjects("HybridObject `this` binding", {
      "a destructured method throws because `this` is unbound": (testObject) => {
        const { addNumbers } = testObject;
        expect(() => addNumbers(2, 3)).to.throw("`this` is not bound!");
      },
      "a method called on the prototype throws": (testObject) => {
        const prototype = Object.getPrototypeOf(testObject);
        expect(() => prototype.addNumbers(2, 3)).to.throw("`this` does not have a NativeState!");
      },
      "a method called on another HybridObject type throws": (testObject) => {
        const base = testObject.createBase();
        expect(() => testObject.addNumbers.call(base, 2, 3)).to.throw("`this` has a NativeState, but it's the wrong type!");
      }
    }),
    ...casesForTestObjects("HybridObject equals()", {
      "equals(a HybridObject of another type) is false": (testObject) => {
        expect(Object.is(testObject.equals(testObject.createBase()), false)).to.equal(true);
      },
      "equals({}) throws because it has no NativeState": (testObject) => {
        const equalsPlainObject = () => testObject.equals({});
        expect(equalsPlainObject).to.throw(`${testObject.constructor.name}.equals(...)`);
        expect(equalsPlainObject).to.throw("It does not have a NativeState!");
      },
      "equals(undefined) throws": (testObject) => {
        expect(() => testObject.equals(undefined)).to.throw("It is undefined!");
      }
    }),
    ...casesForTestObjects("HybridObject dispose()", {
      "dispose() returns undefined": (testObject) => {
        expect(testObject.newTestObject().dispose()).to.equal(undefined);
      },
      "dispose() makes isHybridObject(...) false": (testObject) => {
        const object = testObject.newTestObject();
        object.dispose();
        expect(Object.is(NitroModules.isHybridObject(object), false)).to.equal(true);
      },
      "dispose() leaves other instances usable": (testObject) => {
        const object = testObject.newTestObject();
        const other = testObject.newTestObject();
        object.dispose();
        expect(Object.is(other.addNumbers(2, 3), 5)).to.equal(true);
      },
      "a method call after dispose() throws": (testObject) => {
        const object = testObject.newTestObject();
        object.dispose();
        const addNumbers = () => object.addNumbers(2, 3);
        expect(addNumbers).to.throw(/Cannot call hybrid function `\w+\.addNumbers\(\.\.\.\)`/);
        expect(addNumbers).to.throw("dispose()");
      },
      "a property read after dispose() throws": (testObject) => {
        const object = testObject.newTestObject();
        object.dispose();
        const getNumberValue = () => object.numberValue;
        expect(getNumberValue).to.throw(/Cannot get hybrid property `\w+\.numberValue`/);
        expect(getNumberValue).to.throw("dispose()");
      },
      "a property write after dispose() throws": (testObject) => {
        const object = testObject.newTestObject();
        object.dispose();
        const setNumberValue = () => {
          object.numberValue = 5;
        };
        expect(setNumberValue).to.throw(/Cannot set hybrid property `\w+\.numberValue`/);
        expect(setNumberValue).to.throw("dispose()");
      },
      "constructor and class name remain available after dispose()": (testObject) => {
        const object = testObject.newTestObject();
        const constructor = object.constructor;
        object.dispose();
        expect(object.constructor).to.equal(constructor);
        expect(object.constructor.name).to.equal(testObject.constructor.name);
      },
      "toString() after dispose() throws": (testObject) => {
        const object = testObject.newTestObject();
        object.dispose();
        expect(() => object.toString()).to.throw("Cannot call hybrid function `HybridObject.toString(...)`");
      },
      "dispose() twice throws": (testObject) => {
        const object = testObject.newTestObject();
        object.dispose();
        expect(() => object.dispose()).to.throw("Cannot call hybrid function `HybridObject.dispose(...)`");
      },
      "a native reference re-wraps a disposed object in a new JS object": (testObject) => {
        const holder = testObject.newTestObject();
        const object = testObject.newTestObject();
        object.numberValue = 42;
        holder.optionalHybrid = object;
        object.dispose();
        const rewrapped = holder.optionalHybrid;
        expect(Object.is(rewrapped, object)).to.equal(false);
        expect(Object.is(rewrapped?.numberValue, 42)).to.equal(true);
      }
    }),
    ...casesForTestObjects("HybridObject identity in containers", {
      "bounceHybridObjects(...) keeps the JS identity of every element": (testObject) => {
        const childA = testObject.createChild();
        const childB = testObject.createChild();
        const result = testObject.bounceHybridObjects([childA, childB, childA]);
        expect(result).to.have.length(3);
        expect(Object.is(result[0], childA)).to.equal(true);
        expect(Object.is(result[1], childB)).to.equal(true);
        expect(Object.is(result[2], childA)).to.equal(true);
      }
    }),
    ...namedCases("Three-level Swift inheritance", {
      "constructors and prototypes preserve every declared level": () => {
        const grandchild = new exports_src.Grandchild;
        expect(Object.is(grandchild.constructor, exports_src.Grandchild)).to.equal(true);
        expect(Object.is(Object.getPrototypeOf(grandchild), exports_src.Grandchild.prototype)).to.equal(true);
        expect(Object.is(Object.getPrototypeOf(exports_src.Grandchild.prototype), exports_src.Child.prototype)).to.equal(true);
        expect(Object.is(Object.getPrototypeOf(exports_src.Child.prototype), exports_src.Base.prototype)).to.equal(true);
        expect(Object.is(Object.getPrototypeOf(exports_src.Grandchild), exports_src.Child)).to.equal(true);
        expect(Object.is(Object.getPrototypeOf(exports_src.Child), exports_src.Base)).to.equal(true);
      },
      "borrowed ancestor getters dispatch to the Grandchild implementation": () => {
        const grandchild = new exports_src.Grandchild;
        const getBaseValue = Object.getOwnPropertyDescriptor(exports_src.Base.prototype, "baseValue")?.get;
        const getChildValue = Object.getOwnPropertyDescriptor(exports_src.Child.prototype, "childValue")?.get;
        expect(getBaseValue).to.be.a("function");
        expect(getChildValue).to.be.a("function");
        expect(getBaseValue.call(grandchild)).to.equal(20);
        expect(getChildValue.call(grandchild)).to.equal(30);
      },
      "borrowed ancestor methods accept Grandchild receivers": async () => {
        const grandchild = new exports_src.Grandchild;
        const size = { width: 20, height: 30, unit: 1 /* Points */ };
        expect(exports_src.Base.prototype.bounceSize.call(grandchild, size)).to.deep.equal(size);
        expect(exports_src.Child.prototype.bounceVariant.call(grandchild, TEST_CAR)).to.deep.equal(TEST_CAR);
        let calls = 0;
        expect(await exports_src.Base.prototype.mapSize.call(grandchild, size, (value) => {
          calls += 1;
          return value;
        })).to.deep.equal(size);
        expect(calls).to.equal(1);
      }
    }),
    ...casesForTestObjects("Inheritance", {
      "createBase() returns a Base": (testObject) => {
        const base = testObject.createBase();
        expect(Object.is(NitroModules.isHybridObject(base), true)).to.equal(true);
        expect(base).to.have.property("baseValue", 10);
        expect(base).not.to.have.property("childValue");
      },
      "createChild() returns a Child with Base members": (testObject) => {
        const child = testObject.createChild();
        expect(Object.is(NitroModules.isHybridObject(child), true)).to.equal(true);
        expect(child).to.have.property("childValue", 30);
        expect(child).to.have.property("baseValue", 20);
      },
      "createGrandchild() returns a Grandchild with Child and Base members": (testObject) => {
        const grandchild = testObject.createGrandchild();
        expect(NitroModules.isHybridObject(grandchild)).to.equal(true);
        expect(grandchild.constructor.name).to.equal("Grandchild");
        expect(grandchild.grandchildValue).to.equal(40);
        expect(grandchild.childValue).to.equal(30);
        expect(grandchild.baseValue).to.equal(20);
      },
      "createChildActualGrandchild() preserves the Grandchild type": (testObject) => {
        const child = testObject.createChildActualGrandchild();
        expect(child.constructor.name).to.equal("Grandchild");
        expect(child).to.have.property("grandchildValue", 40);
        expect(Object.is(testObject.bounceGrandchild(child), child)).to.equal(true);
      },
      "createBaseActualGrandchild() preserves the Grandchild type": (testObject) => {
        const base = testObject.createBaseActualGrandchild();
        expect(base.constructor.name).to.equal("Grandchild");
        expect(base).to.have.property("grandchildValue", 40);
        expect(base).to.have.property("childValue", 30);
        expect(Object.is(testObject.bounceGrandchild(base), base)).to.equal(true);
      },
      'createBase() has name "Base"': (testObject) => {
        expect(Object.is(testObject.createBase().constructor.name, "Base")).to.equal(true);
      },
      'createChild() has name "Child"': (testObject) => {
        expect(Object.is(testObject.createChild().constructor.name, "Child")).to.equal(true);
      },
      "createChild() has overridden toString()": (testObject) => {
        expect(Object.is(testObject.createChild().toString(), CHILD_TO_STRING)).to.equal(true);
      },
      "createBaseActualChild() has overridden toString()": (testObject) => {
        expect(Object.is(testObject.createBaseActualChild().toString(), CHILD_TO_STRING)).to.equal(true);
      },
      'createBaseActualChild() has name "Child"': (testObject) => {
        expect(Object.is(testObject.createBaseActualChild().constructor.name, "Child")).to.equal(true);
      },
      "createBaseActualChild() returns a Base": (testObject) => {
        const base = testObject.createBaseActualChild();
        expect(Object.is(NitroModules.isHybridObject(base), true)).to.equal(true);
        expect(base).to.have.property("baseValue", 20);
      },
      "createBaseActualChild() is actually a Child": (testObject) => {
        const base = testObject.createBaseActualChild();
        expect(base).to.have.property("childValue", 30);
        expect(base).to.have.property("baseValue", 20);
      }
    }),
    ...casesForTestObjects("Inheritance casts", {
      "bounceChild(Child) returns the same Child": (testObject) => {
        const child = testObject.createChild();
        expect(Object.is(testObject.bounceChild(child), child)).to.equal(true);
      },
      "bounceBase(Base) returns the same Base": (testObject) => {
        const base = testObject.createBase();
        expect(Object.is(testObject.bounceBase(base), base)).to.equal(true);
      },
      "bounceBase(Child) returns the same Child": (testObject) => {
        const child = testObject.createChild();
        expect(Object.is(testObject.bounceBase(child), child)).to.equal(true);
      },
      "Grandchild roundtrips through Grandchild, Child and Base": (testObject) => {
        const grandchild = testObject.createGrandchild();
        expect(Object.is(testObject.bounceGrandchild(grandchild), grandchild)).to.equal(true);
        expect(Object.is(testObject.bounceChild(grandchild), grandchild)).to.equal(true);
        expect(Object.is(testObject.bounceBase(grandchild), grandchild)).to.equal(true);
        expect(Object.is(testObject.bounceChildBase(grandchild), grandchild)).to.equal(true);
        expect(Object.is(testObject.castBase(grandchild), grandchild)).to.equal(true);
      },
      "bounceChild(Base) throws": (testObject) => {
        const base = testObject.createBase();
        const bounceBaseAsChild = () => testObject.bounceChild(base);
        expect(bounceBaseAsChild).to.throw(`${testObject.constructor.name}.bounceChild(...)`);
        expect(bounceBaseAsChild).to.throw("Downcasting failed - It has a different NativeState<T>!");
      },
      "bounceChildBase(Child) returns the same Child": (testObject) => {
        const child = testObject.createChild();
        expect(Object.is(testObject.bounceChildBase(child), child)).to.equal(true);
      },
      "castBase(Child) returns the same Child": (testObject) => {
        const child = testObject.createChild();
        expect(Object.is(testObject.castBase(child), child)).to.equal(true);
      },
      "castBase(createBaseActualChild()) returns the same object": (testObject) => {
        const base = testObject.createBaseActualChild();
        expect(Object.is(testObject.castBase(base), base)).to.equal(true);
      },
      "castBase(registered Child) returns the same object": (testObject) => {
        expect(Object.is(testObject.castBase(HybridChild), HybridChild)).to.equal(true);
      },
      "bounceBase(createBaseActualChild()) returns the same object": (testObject) => {
        const base = testObject.createBaseActualChild();
        expect(Object.is(testObject.bounceBase(base), base)).to.equal(true);
      },
      "bounceChild(createBaseActualChild()) accepts the actual Child": (testObject) => {
        const base = testObject.createBaseActualChild();
        expect(Object.is(testObject.bounceChild(base), base)).to.equal(true);
      },
      "bounceChildBase(Base) throws": (testObject) => {
        const base = testObject.createBase();
        const bounceBaseAsChild = () => testObject.bounceChildBase(base);
        expect(bounceBaseAsChild).to.throw(`${testObject.constructor.name}.bounceChildBase(...)`);
        expect(bounceBaseAsChild).to.throw("Downcasting failed - It has a different NativeState<T>!");
      },
      "bounceBase(another HybridObject type) throws": (testObject) => {
        expect(() => testObject.bounceBase(testObject)).to.throw("Downcasting failed - It has a different NativeState<T>!");
      },
      "bounceBase({}) throws because it has no NativeState": (testObject) => {
        expect(() => testObject.bounceBase({})).to.throw("It does not have a NativeState!");
      }
    }),
    ...casesForTestObjects("Inheritance members", {
      "createBase() has the default toString()": (testObject) => {
        expect(Object.is(testObject.createBase().toString(), "[HybridObject Base]")).to.equal(true);
      },
      "createBase() does not have Child methods": (testObject) => {
        expect(testObject.createBase()).not.to.have.property("bounceVariant");
      },
      "createChild() is not equal to another Child": (testObject) => {
        expect(Object.is(testObject.createChild().equals(testObject.createChild()), false)).to.equal(true);
      },
      "createGrandchild() inherits Child and Base methods": async (testObject) => {
        const grandchild = testObject.createGrandchild();
        const size = { width: 12, height: 34, unit: 1 /* Points */ };
        expect(grandchild.toString()).to.equal(CHILD_TO_STRING);
        expect(grandchild.bounceVariant("grandchild")).to.equal("grandchild");
        expect(grandchild.bounceSize(size)).to.deep.equal(size);
        expect(grandchild.bounceSizeUnit(2 /* Pixels */)).to.equal(2 /* Pixels */);
        expect(await grandchild.mapSize(size, (value) => ({ ...value, width: value.width * 2 }))).to.deep.equal({
          ...size,
          width: 24
        });
      },
      "Base and Child do not have Grandchild members": (testObject) => {
        expect(testObject.createBase()).not.to.have.property("grandchildValue");
        expect(testObject.createChild()).not.to.have.property("grandchildValue");
      }
    }),
    ...casesForTestObjects("Inheritance prototypes", {
      "createGrandchild() prototype extends Child and Base": (testObject) => {
        const grandchild = testObject.createGrandchild();
        const child = testObject.createChild();
        const base = testObject.createBase();
        const grandchildPrototype = Object.getPrototypeOf(grandchild);
        const childPrototype = Object.getPrototypeOf(child);
        const basePrototype = Object.getPrototypeOf(base);
        expect(isSamePrototype(Object.getPrototypeOf(grandchildPrototype), childPrototype)).to.equal(true);
        expect(isSamePrototype(Object.getPrototypeOf(childPrototype), basePrototype)).to.equal(true);
        expect(grandchild).to.be.instanceOf(grandchild.constructor);
        expect(grandchild).to.be.instanceOf(child.constructor);
        expect(grandchild).to.be.instanceOf(base.constructor);
        expect(isSamePrototype(grandchildPrototype, Object.getPrototypeOf(testObject.createGrandchild()))).to.equal(true);
        expect(isSamePrototype(grandchildPrototype, Object.getPrototypeOf(testObject.createChildActualGrandchild()))).to.equal(true);
        expect(isSamePrototype(grandchildPrototype, Object.getPrototypeOf(testObject.createBaseActualGrandchild()))).to.equal(true);
      },
      "createChild() prototype extends the createBase() prototype": (testObject) => {
        const childPrototype = Object.getPrototypeOf(testObject.createChild());
        const basePrototype = Object.getPrototypeOf(testObject.createBase());
        expect(Object.is(isSamePrototype(Object.getPrototypeOf(childPrototype), basePrototype), true), "Object.getPrototypeOf(childPrototype) === basePrototype").to.equal(true);
      },
      "createBaseActualChild() has the Child prototype": (testObject) => {
        expect(Object.is(isSamePrototype(Object.getPrototypeOf(testObject.createBaseActualChild()), Object.getPrototypeOf(testObject.createChild())), true), "Object.getPrototypeOf(actualChild) === Object.getPrototypeOf(child)").to.equal(true);
      },
      "createChild() reuses its implementation's constructor and prototype": (testObject) => {
        const child = testObject.createChild();
        const anotherChild = testObject.createChild();
        const base = testObject.createBase();
        expect(child.constructor).to.equal(anotherChild.constructor);
        expect(isSamePrototype(Object.getPrototypeOf(child), Object.getPrototypeOf(anotherChild))).to.equal(true);
        expect(child).to.be.instanceOf(child.constructor);
        expect(child).to.be.instanceOf(base.constructor);
      },
      "createChild() shares the registered Child prototype": (testObject) => {
        expect(isSamePrototype(Object.getPrototypeOf(testObject.createChild()), Object.getPrototypeOf(HybridChild)), "Object.getPrototypeOf(child) === Object.getPrototypeOf(HybridChild)").to.equal(true);
      },
      "createChild() prototype chain is Child, Base, HybridObject": (testObject) => {
        expect(getPrototypeTypes(testObject.createChild())).to.deep.equal(["Prototype<Child>", "Prototype<Base>", "Prototype<HybridObject>"]);
      },
      "createBase() prototype chain is Base, HybridObject": (testObject) => {
        expect(getPrototypeTypes(testObject.createBase())).to.deep.equal(["Prototype<Base>", "Prototype<HybridObject>"]);
      }
    }),
    ...namedCases("Static properties / TestObjectCpp", staticPropertyCases(exports_src.TestObjectCpp)),
    ...namedCases("Static properties / TestObjectSwiftKotlin", staticPropertyCases(exports_src.TestObjectSwiftKotlin)),
    ...namedCases("Static methods / TestObjectCpp", staticMethodCases(exports_src.TestObjectCpp)),
    ...namedCases("Static methods / TestObjectSwiftKotlin", staticMethodCases(exports_src.TestObjectSwiftKotlin))
  };

  // js/runtime.test.ts
  async function microtasksDrainInOrder() {
    const completed = [];
    let chain = Promise.resolve();
    for (let index = 0;index < 300; index++) {
      chain = chain.then(() => {
        expect(completed.length).to.equal(index);
        completed.push(index);
      });
    }
    await chain;
    expect(completed.length).to.equal(300);
  }
  async function concurrentNativePromises() {
    const object = new exports_src.TestObjectSwiftKotlin;
    const results = await Promise.all(Array.from({ length: 16 }, () => object.calculateFibonacciAsync(10)));
    expect(results).to.deep.equal(Array(16).fill(55n));
    expect(object.addNumbers(1, 2)).to.equal(3);
    expect(await object.calculateFibonacciAsync(1)).to.equal(1n);
  }
  function escapeRegExp2(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function exactly2(text) {
    return new RegExp(`^${escapeRegExp2(text)}$`);
  }
  function firstLine(text) {
    return new RegExp(`^${escapeRegExp2(text)}(?:\\n|$)`);
  }
  function nativeErrorMessage2(objectName, method, message) {
    const prefix = escapeRegExp2(`${objectName}.${method}(...): `);
    return new RegExp(`^${prefix}(?:[\\w.$]+: )?${escapeRegExp2(message)}(?:\\n|$)`);
  }
  var cases10 = {
    ...casesForTestObjects("Errors", {
      "funcThatThrows() throws with the method name and message": (testObject) => {
        expect(() => testObject.funcThatThrows()).to.throw(`${testObject.constructor.name}.funcThatThrows(...):`);
        expect(() => testObject.funcThatThrows()).to.throw("This function will only work after sacrificing seven lambs!");
      },
      "funcThatThrowsBeforePromise() throws before creating a Promise": (testObject) => {
        expect(() => testObject.funcThatThrowsBeforePromise()).to.throw(`${testObject.constructor.name}.funcThatThrowsBeforePromise(...):`);
        expect(() => testObject.funcThatThrowsBeforePromise()).to.throw("This function will only work after sacrificing eight lambs!");
      },
      "throwError(error) rethrows the JS error message": (testObject) => {
        const error = new Error("rethrowing a JS error from native!");
        expect(() => testObject.throwError(error)).to.throw(`${testObject.constructor.name}.throwError(...):`);
        expect(() => testObject.throwError(error)).to.throw("Error: rethrowing a JS error from native!");
      },
      'funcThatThrows(...) error message is "<name>.funcThatThrows(...): <native message>"': (testObject) => {
        const nativeErrors = [
          {
            method: "funcThatThrows",
            call: () => testObject.funcThatThrows(),
            message: "This function will only work after sacrificing seven lambs!"
          },
          {
            method: "funcThatThrowsBeforePromise",
            call: () => testObject.funcThatThrowsBeforePromise(),
            message: "This function will only work after sacrificing eight lambs!"
          },
          {
            method: "throwError",
            call: () => testObject.throwError(new Error("rethrowing a JS error from native!")),
            message: "Error: rethrowing a JS error from native!"
          },
          {
            method: "castBase",
            call: () => testObject.castBase(testObject.createBase()),
            message: "Cannot cast Base to Child!"
          }
        ];
        const { method, call: call2, message } = nativeErrors[0];
        expect(call2).to.throw(nativeErrorMessage2(testObject.constructor.name, method, message));
      },
      'funcThatThrowsBeforePromise(...) error message is "<name>.funcThatThrowsBeforePromise(...): <native message>"': (testObject) => {
        const nativeErrors = [
          {
            method: "funcThatThrows",
            call: () => testObject.funcThatThrows(),
            message: "This function will only work after sacrificing seven lambs!"
          },
          {
            method: "funcThatThrowsBeforePromise",
            call: () => testObject.funcThatThrowsBeforePromise(),
            message: "This function will only work after sacrificing eight lambs!"
          },
          {
            method: "throwError",
            call: () => testObject.throwError(new Error("rethrowing a JS error from native!")),
            message: "Error: rethrowing a JS error from native!"
          },
          {
            method: "castBase",
            call: () => testObject.castBase(testObject.createBase()),
            message: "Cannot cast Base to Child!"
          }
        ];
        const { method, call: call2, message } = nativeErrors[1];
        expect(call2).to.throw(nativeErrorMessage2(testObject.constructor.name, method, message));
      },
      'throwError(...) error message is "<name>.throwError(...): <native message>"': (testObject) => {
        const nativeErrors = [
          {
            method: "funcThatThrows",
            call: () => testObject.funcThatThrows(),
            message: "This function will only work after sacrificing seven lambs!"
          },
          {
            method: "funcThatThrowsBeforePromise",
            call: () => testObject.funcThatThrowsBeforePromise(),
            message: "This function will only work after sacrificing eight lambs!"
          },
          {
            method: "throwError",
            call: () => testObject.throwError(new Error("rethrowing a JS error from native!")),
            message: "Error: rethrowing a JS error from native!"
          },
          {
            method: "castBase",
            call: () => testObject.castBase(testObject.createBase()),
            message: "Cannot cast Base to Child!"
          }
        ];
        const { method, call: call2, message } = nativeErrors[2];
        expect(call2).to.throw(nativeErrorMessage2(testObject.constructor.name, method, message));
      },
      'castBase(...) error message is "<name>.castBase(...): <native message>"': (testObject) => {
        const nativeErrors = [
          {
            method: "funcThatThrows",
            call: () => testObject.funcThatThrows(),
            message: "This function will only work after sacrificing seven lambs!"
          },
          {
            method: "funcThatThrowsBeforePromise",
            call: () => testObject.funcThatThrowsBeforePromise(),
            message: "This function will only work after sacrificing eight lambs!"
          },
          {
            method: "throwError",
            call: () => testObject.throwError(new Error("rethrowing a JS error from native!")),
            message: "Error: rethrowing a JS error from native!"
          },
          {
            method: "castBase",
            call: () => testObject.castBase(testObject.createBase()),
            message: "Cannot cast Base to Child!"
          }
        ];
        const { method, call: call2, message } = nativeErrors[3];
        expect(call2).to.throw(nativeErrorMessage2(testObject.constructor.name, method, message));
      },
      "funcThatThrows() throws an Error instance": (testObject) => {
        expect(() => testObject.funcThatThrows()).to.throw(Error);
      },
      "throwError(...) keeps the name of a TypeError": (testObject) => {
        expect(() => testObject.throwError(new TypeError("wrong type from JS"))).to.throw("TypeError: wrong type from JS");
      },
      "throwError(...) keeps a custom error name": (testObject) => {
        const error = new Error("invalid input from JS");
        error.name = "ValidationError";
        expect(() => testObject.throwError(error)).to.throw("ValidationError: invalid input from JS");
      },
      "throwError(...) throws a conversion error for a non-Error argument": (testObject) => {
        expect(() => testObject.throwError("not an error")).to.throw(firstLine(`${testObject.constructor.name}.throwError(...): Value is a string, expected an Object`));
      },
      "throwError() without an argument throws an argument count error": (testObject) => {
        expect(() => testObject.throwError()).to.throw(exactly2(`\`${testObject.constructor.name}.throwError(...)\` expected 1 arguments, but received 0!`));
      },
      "funcThatThrows(1) throws an argument count error": (testObject) => {
        expect(() => testObject.funcThatThrows(1)).to.throw(exactly2(`\`${testObject.constructor.name}.funcThatThrows(...)\` expected 0 arguments, but received 1!`));
      },
      "addNumbers(...) still works after funcThatThrows() threw": (testObject) => {
        expect(() => testObject.funcThatThrows()).to.throw();
        expect(Object.is(testObject.addNumbers(2, 3), 5)).to.equal(true);
      }
    })
  };

  // js/values.test.ts
  var INT64_MAX3 = 9223372036854775807n;
  var INT64_MIN3 = -9223372036854775808n;
  var UINT64_MAX2 = 18446744073709551615n;
  var ONE_MIB = 1024 * 1024;
  var TRUCK_POWERTRAINS = ["electric", "gas", "hybrid", "diesel", "2stroke"];
  var BASE = new exports_src.TestObjectSwiftKotlin().createBase();
  var POWERTRAINS2 = ["electric", "gas", "hybrid"];
  var WEIRD_NUMBERS = [0 /* A */, 32 /* B */, 64 /* C */];
  var MINIMAL_CAR = {
    year: 2020,
    make: "Tesla",
    model: "Model 3",
    power: 283,
    powertrain: "electric",
    passengers: [],
    performanceScores: []
  };
  function definedProperties(value) {
    return Object.fromEntries(Object.entries(value).filter(([, property]) => property !== undefined));
  }
  var cases11 = {
    ...casesForTestObjects("Primitive properties", {
      "computedValue uses native getters and setters": (testObject) => {
        testObject.computedValue = 20;
        expect(testObject.computedValue).to.equal(42);
      },
      "numberValue roundtrips": (testObject) => {
        testObject.numberValue = 13;
        expect(Object.is(testObject.numberValue, 13)).to.equal(true);
        testObject.numberValue = 14;
        expect(Object.is(testObject.numberValue, 14)).to.equal(true);
      },
      "boolValue roundtrips": (testObject) => {
        testObject.boolValue = false;
        expect(Object.is(testObject.boolValue, false)).to.equal(true);
        testObject.boolValue = true;
        expect(Object.is(testObject.boolValue, true)).to.equal(true);
      },
      "stringValue roundtrips": (testObject) => {
        testObject.stringValue = "hello!";
        expect(Object.is(testObject.stringValue, "hello!")).to.equal(true);
      },
      "int64Value roundtrips a positive BigInt": (testObject) => {
        testObject.int64Value = 7362572367826385n;
        expect(Object.is(testObject.int64Value, 7362572367826385n)).to.equal(true);
      },
      "int64Value roundtrips a negative BigInt": (testObject) => {
        testObject.int64Value = -7362572367826385n;
        expect(Object.is(testObject.int64Value, -7362572367826385n)).to.equal(true);
      },
      "uint64Value roundtrips a positive BigInt": (testObject) => {
        testObject.uint64Value = 7362572367826385n;
        expect(Object.is(testObject.uint64Value, 7362572367826385n)).to.equal(true);
      },
      "uint64Value setter throws for a negative BigInt": (testObject) => {
        expect(() => {
          testObject.uint64Value = -7362572367826385n;
        }).to.throw(`${testObject.constructor.name}.uint64Value: Lossy truncation in BigInt64::asUint64`);
      }
    }),
    ...casesForTestObjects("is*/has* accessor naming", {
      "hasBoolean is false": (testObject) => {
        expect(Object.is(testObject.hasBoolean, false)).to.equal(true);
      },
      "hasBooleanWritable roundtrips": (testObject) => {
        testObject.hasBooleanWritable = true;
        expect(Object.is(testObject.hasBooleanWritable, true)).to.equal(true);
      },
      "isBoolean is false": (testObject) => {
        expect(Object.is(testObject.isBoolean, false)).to.equal(true);
      },
      "isBooleanWritable roundtrips": (testObject) => {
        testObject.isBooleanWritable = true;
        expect(Object.is(testObject.isBooleanWritable, true)).to.equal(true);
      },
      "isolatedBoolean roundtrips": (testObject) => {
        testObject.isolatedBoolean = true;
        expect(Object.is(testObject.isolatedBoolean, true)).to.equal(true);
      },
      "isTextValue roundtrips": (testObject) => {
        testObject.isTextValue = "hello";
        expect(Object.is(testObject.isTextValue, "hello")).to.equal(true);
      }
    }),
    ...casesForTestObjects("Basic functions", {
      "addNumbers(5, 13) returns 18": (testObject) => {
        expect(Object.is(testObject.addNumbers(5, 13), 18)).to.equal(true);
      },
      'addStrings("hello ", "world") returns "hello world"': (testObject) => {
        expect(Object.is(testObject.addStrings("hello ", "world"), "hello world")).to.equal(true);
      },
      "simpleFunc() returns undefined": (testObject) => {
        expect(testObject.simpleFunc()).to.equal(undefined);
      },
      "multipleArguments(...) returns undefined": (testObject) => {
        expect(testObject.multipleArguments(13, "hello!", true)).to.equal(undefined);
      },
      "bounceNull(null) returns null": (testObject) => {
        expect(testObject.bounceNull(null)).to.equal(null);
      },
      "bounceNull(undefined) throws": (testObject) => {
        expect(() => testObject.bounceNull(undefined)).to.throw(`${testObject.constructor.name}.bounceNull(...)`);
      }
    }),
    ...casesForTestObjects("Number edge cases", {
      "numberValue roundtrips NaN": (testObject) => {
        testObject.numberValue = NaN;
        expect(testObject.numberValue).to.be.NaN;
      },
      "numberValue roundtrips Infinity": (testObject) => {
        testObject.numberValue = Infinity;
        expect(Object.is(testObject.numberValue, Infinity)).to.equal(true);
      },
      "numberValue roundtrips -Infinity": (testObject) => {
        testObject.numberValue = -Infinity;
        expect(Object.is(testObject.numberValue, -Infinity)).to.equal(true);
      },
      "numberValue keeps the sign of -0": (testObject) => {
        testObject.numberValue = -0;
        expect(Object.is(testObject.numberValue, -0)).to.equal(true);
      },
      "numberValue roundtrips Number.MAX_VALUE": (testObject) => {
        testObject.numberValue = Number.MAX_VALUE;
        expect(Object.is(testObject.numberValue, Number.MAX_VALUE)).to.equal(true);
      },
      "numberValue roundtrips the subnormal Number.MIN_VALUE": (testObject) => {
        testObject.numberValue = Number.MIN_VALUE;
        expect(Object.is(testObject.numberValue, Number.MIN_VALUE)).to.equal(true);
      },
      "numberValue roundtrips Number.MAX_SAFE_INTEGER": (testObject) => {
        testObject.numberValue = Number.MAX_SAFE_INTEGER;
        expect(Object.is(testObject.numberValue, Number.MAX_SAFE_INTEGER)).to.equal(true);
      },
      "numberValue roundtrips 2^64 without integer truncation": (testObject) => {
        testObject.numberValue = 2 ** 64;
        expect(Object.is(testObject.numberValue, 2 ** 64)).to.equal(true);
      },
      "numberValue keeps full double precision": (testObject) => {
        testObject.numberValue = 1 / 3;
        expect(Object.is(testObject.numberValue, 1 / 3)).to.equal(true);
      },
      "addNumbers(0.1, 0.2) matches JS double addition": (testObject) => {
        expect(Object.is(testObject.addNumbers(0.1, 0.2), 0.1 + 0.2)).to.equal(true);
      },
      "addNumbers(-0, -0) returns -0": (testObject) => {
        expect(Object.is(testObject.addNumbers(-0, -0), -0)).to.equal(true);
      },
      "addNumbers(Infinity, -Infinity) returns NaN": (testObject) => {
        expect(testObject.addNumbers(Infinity, -Infinity)).to.be.NaN;
      },
      "addNumbers(NaN, 1) returns NaN": (testObject) => {
        expect(testObject.addNumbers(NaN, 1)).to.be.NaN;
      },
      "addNumbers(MAX_VALUE, MAX_VALUE) overflows to Infinity": (testObject) => {
        expect(Object.is(testObject.addNumbers(Number.MAX_VALUE, Number.MAX_VALUE), Infinity)).to.equal(true);
      },
      "addNumbers(MIN_VALUE, MIN_VALUE) does not flush subnormals to 0": (testObject) => {
        expect(Object.is(testObject.addNumbers(Number.MIN_VALUE, Number.MIN_VALUE), Number.MIN_VALUE * 2)).to.equal(true);
      },
      "addNumbers(MAX_SAFE_INTEGER, 2) rounds to 2^53": (testObject) => {
        expect(Object.is(testObject.addNumbers(Number.MAX_SAFE_INTEGER, 2), 2 ** 53)).to.equal(true);
      }
    }),
    ...casesForTestObjects("String edge cases", {
      "stringValue roundtrips an empty string": (testObject) => {
        testObject.stringValue = "hello!";
        testObject.stringValue = "";
        expect(Object.is(testObject.stringValue, "")).to.equal(true);
      },
      "stringValue roundtrips emoji (surrogate pairs and ZWJ sequences)": (testObject) => {
        testObject.stringValue = "\uD83D\uDC4B\uD83C\uDFFD \uD83C\uDDE6\uD83C\uDDF9 \uD83D\uDC68‍\uD83D\uDC69‍\uD83D\uDC67";
        expect(Object.is(testObject.stringValue, "\uD83D\uDC4B\uD83C\uDFFD \uD83C\uDDE6\uD83C\uDDF9 \uD83D\uDC68‍\uD83D\uDC69‍\uD83D\uDC67")).to.equal(true);
      },
      "stringValue roundtrips multi-byte UTF-8 text": (testObject) => {
        testObject.stringValue = "Grüße, 日本語, עברית";
        expect(Object.is(testObject.stringValue, "Grüße, 日本語, עברית")).to.equal(true);
      },
      "stringValue keeps combining characters unnormalized": (testObject) => {
        testObject.stringValue = "é";
        expect(Object.is(testObject.stringValue, "é")).to.equal(true);
      },
      "stringValue roundtrips newlines and tabs": (testObject) => {
        testObject.stringValue = `line 1
line 2\r
	indented`;
        expect(Object.is(testObject.stringValue, `line 1
line 2\r
	indented`)).to.equal(true);
      },
      "stringValue roundtrips an embedded NUL character": (testObject) => {
        testObject.stringValue = "before\x00after";
        expect(Object.is(testObject.stringValue, "before\x00after")).to.equal(true);
      },
      "stringValue roundtrips a 1 MiB string": (testObject) => {
        const largeString = "x".repeat(ONE_MIB);
        testObject.stringValue = largeString;
        const result = testObject.stringValue;
        expect(Object.is(result.length, ONE_MIB)).to.equal(true);
        expect(Object.is(result, largeString)).to.equal(true);
      },
      "addStrings(...) concatenates emoji": (testObject) => {
        expect(Object.is(testObject.addStrings("\uD83D\uDC4B\uD83C\uDFFD", "\uD83C\uDDE6\uD83C\uDDF9"), "\uD83D\uDC4B\uD83C\uDFFD\uD83C\uDDE6\uD83C\uDDF9")).to.equal(true);
      },
      'addStrings("", "") returns an empty string': (testObject) => {
        expect(Object.is(testObject.addStrings("", ""), "")).to.equal(true);
      },
      "addStrings(...) keeps NUL characters": (testObject) => {
        expect(Object.is(testObject.addStrings("a\x00", "\x00b"), "a\x00\x00b")).to.equal(true);
      }
    }),
    ...casesForTestObjects("BigInt boundaries", {
      "int64Value roundtrips INT64_MAX": (testObject) => {
        testObject.int64Value = INT64_MAX3;
        expect(Object.is(testObject.int64Value, INT64_MAX3)).to.equal(true);
      },
      "int64Value roundtrips INT64_MIN": (testObject) => {
        testObject.int64Value = INT64_MIN3;
        expect(Object.is(testObject.int64Value, INT64_MIN3)).to.equal(true);
      },
      "int64Value roundtrips 0n": (testObject) => {
        testObject.int64Value = 5n;
        testObject.int64Value = 0n;
        expect(Object.is(testObject.int64Value, 0n)).to.equal(true);
      },
      "int64Value setter throws for INT64_MAX + 1n": (testObject) => {
        expect(() => {
          testObject.int64Value = INT64_MAX3 + 1n;
        }).to.throw(`${testObject.constructor.name}.int64Value: Lossy truncation in BigInt64::asInt64`);
      },
      "int64Value setter throws for INT64_MIN - 1n": (testObject) => {
        expect(() => {
          testObject.int64Value = INT64_MIN3 - 1n;
        }).to.throw(`${testObject.constructor.name}.int64Value: Lossy truncation in BigInt64::asInt64`);
      },
      "int64Value keeps its value when the setter throws": (testObject) => {
        testObject.int64Value = 42n;
        expect(() => {
          testObject.int64Value = INT64_MAX3 + 1n;
        }).to.throw();
        expect(Object.is(testObject.int64Value, 42n)).to.equal(true);
      },
      "uint64Value roundtrips UINT64_MAX": (testObject) => {
        testObject.uint64Value = UINT64_MAX2;
        expect(Object.is(testObject.uint64Value, UINT64_MAX2)).to.equal(true);
      },
      "uint64Value roundtrips values above INT64_MAX": (testObject) => {
        testObject.uint64Value = INT64_MAX3 + 1n;
        expect(Object.is(testObject.uint64Value, INT64_MAX3 + 1n)).to.equal(true);
      },
      "uint64Value roundtrips 0n": (testObject) => {
        testObject.uint64Value = 5n;
        testObject.uint64Value = 0n;
        expect(Object.is(testObject.uint64Value, 0n)).to.equal(true);
      },
      "uint64Value setter throws for UINT64_MAX + 1n": (testObject) => {
        expect(() => {
          testObject.uint64Value = UINT64_MAX2 + 1n;
        }).to.throw(`${testObject.constructor.name}.uint64Value: Lossy truncation in BigInt64::asUint64`);
      }
    }),
    ...casesForTestObjects("Argument type validation", {
      "addNumbers(...) throws for a numeric string": (testObject) => {
        expect(() => testObject.addNumbers("1", 2)).to.throw(`${testObject.constructor.name}.addNumbers(...): Value is a string, expected a number`);
      },
      "addNumbers(...) throws for a BigInt": (testObject) => {
        expect(() => testObject.addNumbers(1, 2n)).to.throw(`${testObject.constructor.name}.addNumbers(...): Value is a bigint, expected a number`);
      },
      "addNumbers(...) throws for an explicit undefined": (testObject) => {
        expect(() => testObject.addNumbers(1, undefined)).to.throw(`${testObject.constructor.name}.addNumbers(...): Value is undefined, expected a number`);
      },
      "addStrings(...) throws for a number": (testObject) => {
        expect(() => testObject.addStrings("a", 1)).to.throw(`${testObject.constructor.name}.addStrings(...): Value is a number, expected a String`);
      },
      "multipleArguments(...) throws for a number instead of a boolean": (testObject) => {
        expect(() => testObject.multipleArguments(13, "hello!", 1)).to.throw(`${testObject.constructor.name}.multipleArguments(...): Value is a number, expected a boolean`);
      },
      "bounceNull(...) throws for a falsy non-null value": (testObject) => {
        expect(() => testObject.bounceNull(0)).to.throw(`${testObject.constructor.name}.bounceNull(...): Cannot convert non-null value to NullType!`);
      },
      "numberValue setter throws for a numeric string": (testObject) => {
        expect(() => {
          testObject.numberValue = "13";
        }).to.throw(`${testObject.constructor.name}.numberValue: Value is a string, expected a number`);
      },
      "numberValue setter throws for a BigInt": (testObject) => {
        expect(() => {
          testObject.numberValue = 13n;
        }).to.throw(`${testObject.constructor.name}.numberValue: Value is a bigint, expected a number`);
      },
      "boolValue setter throws for a number instead of coercing it": (testObject) => {
        expect(() => {
          testObject.boolValue = 1;
        }).to.throw(`${testObject.constructor.name}.boolValue: Value is a number, expected a boolean`);
      },
      "stringValue setter throws for a number": (testObject) => {
        expect(() => {
          testObject.stringValue = 13;
        }).to.throw(`${testObject.constructor.name}.stringValue: Value is a number, expected a String`);
      },
      "int64Value setter throws for a number": (testObject) => {
        expect(() => {
          testObject.int64Value = 13;
        }).to.throw(`${testObject.constructor.name}.int64Value: Value is a number, expected a BigInt`);
      },
      "uint64Value setter throws for a number": (testObject) => {
        expect(() => {
          testObject.uint64Value = 13;
        }).to.throw(`${testObject.constructor.name}.uint64Value: Value is a number, expected a BigInt`);
      }
    }),
    ...casesForTestObjects("Argument count validation", {
      "addNumbers(...) throws for one argument": (testObject) => {
        expect(() => testObject.addNumbers(1)).to.throw(`\`${testObject.constructor.name}.addNumbers(...)\` expected 2 arguments, but received 1!`);
      },
      "addNumbers(...) throws for three arguments": (testObject) => {
        expect(() => testObject.addNumbers(1, 2, 3)).to.throw(`\`${testObject.constructor.name}.addNumbers(...)\` expected 2 arguments, but received 3!`);
      },
      "addNumbers() throws for no arguments": (testObject) => {
        expect(() => testObject.addNumbers()).to.throw(`\`${testObject.constructor.name}.addNumbers(...)\` expected 2 arguments, but received 0!`);
      },
      "addNumbers(...) checks the argument count before the types": (testObject) => {
        expect(() => testObject.addNumbers("a")).to.throw(`\`${testObject.constructor.name}.addNumbers(...)\` expected 2 arguments, but received 1!`);
      },
      "simpleFunc(...) throws for an unexpected argument": (testObject) => {
        expect(() => testObject.simpleFunc(1)).to.throw(`\`${testObject.constructor.name}.simpleFunc(...)\` expected 0 arguments, but received 1!`);
      },
      "multipleArguments(...) throws for a missing argument": (testObject) => {
        expect(() => testObject.multipleArguments(13, "hello!")).to.throw(`\`${testObject.constructor.name}.multipleArguments(...)\` expected 3 arguments, but received 2!`);
      }
    }),
    ...casesForTestObjects("Nullability & optional properties", {
      "stringOrUndefined roundtrips a string and undefined": (testObject) => {
        testObject.stringOrUndefined = "hello";
        expect(Object.is(testObject.stringOrUndefined, "hello")).to.equal(true);
        testObject.stringOrUndefined = undefined;
        expect(testObject.stringOrUndefined).to.equal(undefined);
      },
      "stringOrUndefined setter throws for null": (testObject) => {
        expect(() => {
          testObject.stringOrUndefined = null;
        }).to.throw(`${testObject.constructor.name}.stringOrUndefined`);
      },
      "optionalString roundtrips a string and undefined": (testObject) => {
        testObject.optionalString = "hello";
        expect(Object.is(testObject.optionalString, "hello")).to.equal(true);
        testObject.optionalString = undefined;
        expect(testObject.optionalString).to.equal(undefined);
      },
      "nullValue roundtrips null": (testObject) => {
        expect(testObject.nullValue).to.equal(null);
        testObject.nullValue = null;
        expect(testObject.nullValue).to.equal(null);
      },
      "nullValue setter throws for undefined": (testObject) => {
        expect(() => {
          testObject.nullValue = undefined;
        }).to.throw(`${testObject.constructor.name}.nullValue`);
      },
      "nullValue setter throws for a number": (testObject) => {
        expect(() => {
          testObject.nullValue = 19;
        }).to.throw(`${testObject.constructor.name}.nullValue`);
      },
      "stringOrNull roundtrips a string and null": (testObject) => {
        testObject.stringOrNull = "hello";
        expect(Object.is(testObject.stringOrNull, "hello")).to.equal(true);
        testObject.stringOrNull = null;
        expect(testObject.stringOrNull).to.equal(null);
      },
      "optionalArray roundtrips undefined": (testObject) => {
        testObject.optionalArray = undefined;
        expect(testObject.optionalArray).to.equal(undefined);
      },
      "optionalArray roundtrips an array": (testObject) => {
        testObject.optionalArray = ["hello", "world"];
        expect(testObject.optionalArray).to.deep.equal(["hello", "world"]);
      },
      "optionalHybrid roundtrips undefined": (testObject) => {
        testObject.optionalHybrid = undefined;
        expect(testObject.optionalHybrid).to.equal(undefined);
      },
      "optionalHybrid roundtrips the same HybridObject": (testObject) => {
        try {
          testObject.optionalHybrid = testObject;
          expect(Object.is(testObject.optionalHybrid, testObject)).to.equal(true);
        } finally {
          testObject.optionalHybrid = undefined;
        }
      },
      "optionalEnum roundtrips undefined": (testObject) => {
        testObject.optionalEnum = undefined;
        expect(testObject.optionalEnum).to.equal(undefined);
      },
      "optionalEnum roundtrips a value": (testObject) => {
        testObject.optionalEnum = "gas";
        expect(Object.is(testObject.optionalEnum, "gas")).to.equal(true);
      },
      "optionalOldEnum roundtrips undefined": (testObject) => {
        testObject.optionalOldEnum = undefined;
        expect(testObject.optionalOldEnum).to.equal(undefined);
      },
      "optionalOldEnum roundtrips a value": (testObject) => {
        testObject.optionalOldEnum = 1 /* SECOND */;
        expect(Object.is(testObject.optionalOldEnum, 1 /* SECOND */)).to.equal(true);
      },
      "optionalOldEnum rejects an unknown integer": (testObject) => {
        expect(() => {
          testObject.optionalOldEnum = 9999;
        }).to.throw(`${testObject.constructor.name}.optionalOldEnum: Cannot convert 9999 to enum OldEnum - invalid value!`);
      },
      "optionalOldEnum rejects fractional and out-of-range numbers": (testObject) => {
        for (const value of [1.5, 2147483648]) {
          expect(() => {
            testObject.optionalOldEnum = value;
          }).to.throw(`${testObject.constructor.name}.optionalOldEnum: Cannot convert ${value.toFixed(6)} to int - expected an integer within the int range!`);
        }
      },
      "optionalOldEnum rejects a string": (testObject) => {
        expect(() => {
          testObject.optionalOldEnum = "1";
        }).to.throw(`${testObject.constructor.name}.optionalOldEnum: Value is a string, expected a number`);
      },
      "optionalCallback roundtrips a function and undefined": (testObject) => {
        testObject.optionalCallback = () => {};
        expect(testObject.optionalCallback).to.be.a("function");
        testObject.optionalCallback = undefined;
        expect(testObject.optionalCallback).to.equal(undefined);
      }
    }),
    ...casesForTestObjects("Optional parameters & argument-count validation", {
      "tryOptionalParams(...) with the optional param omitted": (testObject) => {
        expect(Object.is(testObject.tryOptionalParams(13, true), "value omitted!")).to.equal(true);
      },
      "tryOptionalParams(...) with the optional param provided": (testObject) => {
        expect(Object.is(testObject.tryOptionalParams(13, true, "hello"), "hello")).to.equal(true);
      },
      "tryOptionalParams(...) throws for one argument too many": (testObject) => {
        expect(() => testObject.tryOptionalParams(13, true, "hello", "too many args!")).to.throw(`\`${testObject.constructor.name}.tryOptionalParams(...)\` expected between 2 and 3 arguments, but received 4!`);
      },
      "tryOptionalParams(...) throws for one argument too few": (testObject) => {
        expect(() => testObject.tryOptionalParams(13)).to.throw(`\`${testObject.constructor.name}.tryOptionalParams(...)\` expected between 2 and 3 arguments, but received 1!`);
      },
      "tryMiddleParam(...) with undefined in the middle": (testObject) => {
        expect(Object.is(testObject.tryMiddleParam(13, undefined, "hello!"), "hello!")).to.equal(true);
      },
      "tryMiddleParam(...) with true in the middle": (testObject) => {
        expect(Object.is(testObject.tryMiddleParam(13, true, "passed"), "passed")).to.equal(true);
      },
      "tryOptionalEnum(...) with a value": (testObject) => {
        expect(Object.is(testObject.tryOptionalEnum("gas"), "gas")).to.equal(true);
      },
      "tryOptionalEnum(...) with undefined": (testObject) => {
        expect(testObject.tryOptionalEnum(undefined)).to.equal(undefined);
      },
      "tryTrailingOptional(...) with false": (testObject) => {
        expect(Object.is(testObject.tryTrailingOptional(0, "", false), false)).to.equal(true);
      },
      "tryTrailingOptional(...) with true": (testObject) => {
        expect(Object.is(testObject.tryTrailingOptional(0, "", true), true)).to.equal(true);
      },
      "tryOptionalParams(...) treats an explicit undefined as omitted": (testObject) => {
        expect(Object.is(testObject.tryOptionalParams(13, true, undefined), "value omitted!")).to.equal(true);
      },
      "tryOptionalParams(...) keeps an empty string": (testObject) => {
        expect(Object.is(testObject.tryOptionalParams(13, true, ""), "")).to.equal(true);
      },
      "tryOptionalParams(...) throws for null as the optional param": (testObject) => {
        expect(() => testObject.tryOptionalParams(13, true, null)).to.throw(`${testObject.constructor.name}.tryOptionalParams(...): Value is null, expected a String`);
      },
      "tryMiddleParam(...) throws when the last param is omitted": (testObject) => {
        expect(() => testObject.tryMiddleParam(13, undefined)).to.throw(`\`${testObject.constructor.name}.tryMiddleParam(...)\` expected 3 arguments, but received 2!`);
      },
      "tryOptionalEnum() with no arguments returns undefined": (testObject) => {
        expect(testObject.tryOptionalEnum()).to.equal(undefined);
      },
      "tryOptionalEnum(...) throws for an invalid enum value": (testObject) => {
        expect(() => testObject.tryOptionalEnum("diesel")).to.throw(`${testObject.constructor.name}.tryOptionalEnum(...): Cannot convert "diesel" to enum Powertrain - invalid value!`);
      },
      "tryOptionalEnum(...) throws for two arguments": (testObject) => {
        expect(() => testObject.tryOptionalEnum("gas", "gas")).to.throw(`\`${testObject.constructor.name}.tryOptionalEnum(...)\` expected between 0 and 1 arguments, but received 2!`);
      },
      "tryTrailingOptional(...) returns false with the optional param omitted": (testObject) => {
        expect(Object.is(testObject.tryTrailingOptional(0, ""), false)).to.equal(true);
      },
      "tryTrailingOptional(...) throws for one argument": (testObject) => {
        expect(() => testObject.tryTrailingOptional(0)).to.throw(`\`${testObject.constructor.name}.tryTrailingOptional(...)\` expected between 2 and 3 arguments, but received 1!`);
      }
    }),
    ...casesForTestObjects("optionalEnumPlusOne", {
      "optionalEnumPlusOne roundtrips 'electric'": (testObject) => {
        const value = TRUCK_POWERTRAINS[0];
        testObject.optionalEnumPlusOne = value;
        expect(Object.is(testObject.optionalEnumPlusOne, value)).to.equal(true);
      },
      "optionalEnumPlusOne roundtrips 'gas'": (testObject) => {
        const value = TRUCK_POWERTRAINS[1];
        testObject.optionalEnumPlusOne = value;
        expect(Object.is(testObject.optionalEnumPlusOne, value)).to.equal(true);
      },
      "optionalEnumPlusOne roundtrips 'hybrid'": (testObject) => {
        const value = TRUCK_POWERTRAINS[2];
        testObject.optionalEnumPlusOne = value;
        expect(Object.is(testObject.optionalEnumPlusOne, value)).to.equal(true);
      },
      "optionalEnumPlusOne roundtrips 'diesel'": (testObject) => {
        const value = TRUCK_POWERTRAINS[3];
        testObject.optionalEnumPlusOne = value;
        expect(Object.is(testObject.optionalEnumPlusOne, value)).to.equal(true);
      },
      "optionalEnumPlusOne roundtrips '2stroke'": (testObject) => {
        const value = TRUCK_POWERTRAINS[4];
        testObject.optionalEnumPlusOne = value;
        expect(Object.is(testObject.optionalEnumPlusOne, value)).to.equal(true);
      },
      "optionalEnumPlusOne roundtrips undefined": (testObject) => {
        testObject.optionalEnumPlusOne = "diesel";
        testObject.optionalEnumPlusOne = undefined;
        expect(testObject.optionalEnumPlusOne).to.equal(undefined);
      },
      "optionalEnumPlusOne setter throws for a value outside the union": (testObject) => {
        expect(() => {
          testObject.optionalEnumPlusOne = "petrol";
        }).to.throw(`${testObject.constructor.name}.optionalEnumPlusOne: Cannot convert "petrol" to enum TruckPowertrain - invalid value!`);
      },
      "optionalEnumPlusOne setter is case-sensitive": (testObject) => {
        expect(() => {
          testObject.optionalEnumPlusOne = "Diesel";
        }).to.throw(`${testObject.constructor.name}.optionalEnumPlusOne: Cannot convert "Diesel" to enum TruckPowertrain - invalid value!`);
      },
      "optionalEnum setter throws for the TruckPowertrain-only value": (testObject) => {
        expect(() => {
          testObject.optionalEnum = "diesel";
        }).to.throw(`${testObject.constructor.name}.optionalEnum: Cannot convert "diesel" to enum Powertrain - invalid value!`);
      },
      "optionalEnumPlusOne setter throws for the native case name of '2stroke'": (testObject) => {
        expect(() => {
          testObject.optionalEnumPlusOne = "_2stroke";
        }).to.throw(`${testObject.constructor.name}.optionalEnumPlusOne: Cannot convert "_2stroke" to enum TruckPowertrain - invalid value!`);
      }
    }),
    ...namedCases("Generated enum string helpers", {
      "parseTruckPowertrain(...) parses every member": () => {
        const testObject = new exports_src.TestObjectSwiftKotlin;
        for (const powertrain of TRUCK_POWERTRAINS) {
          expect(Object.is(testObject.parseTruckPowertrain(powertrain), powertrain), powertrain).to.equal(true);
        }
      },
      "parseTruckPowertrain(...) returns undefined for the native case name": () => {
        const testObject = new exports_src.TestObjectSwiftKotlin;
        expect(testObject.parseTruckPowertrain("_2stroke")).to.equal(undefined);
      },
      "stringifyTruckPowertrain(...) returns the JS value of every member": () => {
        const testObject = new exports_src.TestObjectSwiftKotlin;
        for (const powertrain of TRUCK_POWERTRAINS) {
          expect(Object.is(testObject.stringifyTruckPowertrain(powertrain), powertrain), powertrain).to.equal(true);
        }
      }
    }),
    ...namedCases("String-union enum or null", {
      "bouncePowertrainOrNull(...) bounces null": () => {
        const testObject = new exports_src.TestObjectSwiftKotlin;
        expect(testObject.bouncePowertrainOrNull(null)).to.equal(null);
      },
      "bouncePowertrainOrNull(...) bounces every member": () => {
        const testObject = new exports_src.TestObjectSwiftKotlin;
        const powertrains = ["electric", "gas", "hybrid"];
        for (const powertrain of powertrains) {
          expect(testObject.bouncePowertrainOrNull(powertrain), powertrain).to.equal(powertrain);
        }
      }
    }),
    ...casesForTestObjects("Optional properties reject null", {
      "optionalString setter throws for null": (testObject) => {
        expect(() => {
          testObject.optionalString = null;
        }).to.throw(`${testObject.constructor.name}.optionalString: Value is null, expected a String`);
      },
      "optionalString keeps its value when the setter throws": (testObject) => {
        testObject.optionalString = "hello";
        expect(() => {
          testObject.optionalString = null;
        }).to.throw();
        expect(Object.is(testObject.optionalString, "hello")).to.equal(true);
      },
      "optionalArray setter throws for null": (testObject) => {
        expect(() => {
          testObject.optionalArray = null;
        }).to.throw(`${testObject.constructor.name}.optionalArray: Value is null, expected an Object`);
      },
      "optionalEnum setter throws for null": (testObject) => {
        expect(() => {
          testObject.optionalEnum = null;
        }).to.throw(`${testObject.constructor.name}.optionalEnum: Value is null, expected a String`);
      },
      "optionalEnumPlusOne setter throws for null": (testObject) => {
        expect(() => {
          testObject.optionalEnumPlusOne = null;
        }).to.throw(`${testObject.constructor.name}.optionalEnumPlusOne: Value is null, expected a String`);
      },
      "optionalOldEnum setter throws for null": (testObject) => {
        expect(() => {
          testObject.optionalOldEnum = null;
        }).to.throw(`${testObject.constructor.name}.optionalOldEnum: Value is null, expected a number`);
      },
      "optionalCallback setter throws for null": (testObject) => {
        expect(() => {
          testObject.optionalCallback = null;
        }).to.throw(`${testObject.constructor.name}.optionalCallback: Value is null, expected an Object`);
      },
      "optionalHybrid setter throws for null": (testObject) => {
        expect(() => {
          testObject.optionalHybrid = null;
        }).to.throw(`${testObject.constructor.name}.optionalHybrid: ${debugOnly('Cannot convert "null" to NativeState<')}`);
      },
      "stringOrNull setter throws for undefined": (testObject) => {
        expect(() => {
          testObject.stringOrNull = undefined;
        }).to.throw(`${testObject.constructor.name}.stringOrNull: Cannot convert "undefined" to any type in variant<`);
      }
    }),
    ...casesForTestObjects("Optional properties keep falsy values", {
      "optionalString keeps an empty string": (testObject) => {
        testObject.optionalString = "";
        expect(Object.is(testObject.optionalString, "")).to.equal(true);
      },
      "stringOrUndefined keeps an empty string": (testObject) => {
        testObject.stringOrUndefined = "";
        expect(Object.is(testObject.stringOrUndefined, "")).to.equal(true);
      },
      "stringOrNull keeps an empty string": (testObject) => {
        testObject.stringOrNull = "";
        expect(Object.is(testObject.stringOrNull, "")).to.equal(true);
      },
      "optionalArray keeps an empty array": (testObject) => {
        testObject.optionalArray = [];
        expect(testObject.optionalArray).to.deep.equal([]);
      },
      "optionalOldEnum keeps OldEnum.FIRST (0)": (testObject) => {
        testObject.optionalOldEnum = 0 /* FIRST */;
        expect(Object.is(testObject.optionalOldEnum, 0 /* FIRST */)).to.equal(true);
      }
    }),
    ...casesForTestObjects("optionalCallback getter", {
      "optionalCallback getter returns a function that calls the JS callback": async (testObject) => {
        const callback = recordCallback();
        try {
          testObject.optionalCallback = callback;
          const forward = testObject.optionalCallback;
          expect(forward).to.be.a("function");
          forward?.(55);
          await waitFor(() => expect(callback.calls).to.deep.include([55]), {
            timeout: 2000
          });
        } finally {
          testObject.optionalCallback = undefined;
        }
      },
      "optionalCallback getter preserves the original JS function": (testObject) => {
        const callback = recordCallback();
        try {
          testObject.optionalCallback = callback;
          const forward = testObject.optionalCallback;
          expect(forward).to.equal(callback);
          forward?.();
          forward?.(55, 89);
          expect(callback.calls).to.deep.equal([[], [55, 89]]);
        } finally {
          testObject.optionalCallback = undefined;
        }
      }
    }),
    ...casesForTestObjects("Variants", {
      "someVariant roundtrips a number": (testObject) => {
        testObject.someVariant = 55;
        expect(Object.is(testObject.someVariant, 55)).to.equal(true);
      },
      "someVariant roundtrips a string": (testObject) => {
        testObject.someVariant = "some-string";
        expect(Object.is(testObject.someVariant, "some-string")).to.equal(true);
      },
      "someVariant throws when set to a boolean": (testObject) => {
        expect(() => {
          testObject.someVariant = false;
        }).to.throw(`${testObject.constructor.name}.someVariant: Cannot convert "false" to any type in ${debugOnly("variant<double, std::string>!")}`);
      },
      "passVariant(...) returns a fallback for an array": (testObject) => {
        expect(Object.is(testObject.passVariant([1, 2, 3]), "holds something else!")).to.equal(true);
      },
      "passVariant(...) bounces a string": (testObject) => {
        expect(Object.is(testObject.passVariant("hello!"), "hello!")).to.equal(true);
      },
      "passVariant(...) bounces a number": (testObject) => {
        expect(Object.is(testObject.passVariant(5), 5)).to.equal(true);
      },
      "passVariant(...) throws for an object": (testObject) => {
        expect(() => testObject.passVariant({})).to.throw(`${testObject.constructor.name}.passVariant(...): Cannot convert "[object Object]" to any type in `);
      },
      "passAllEmptyObjectVariant(...) bounces an empty object": (testObject) => {
        expect(testObject.passAllEmptyObjectVariant({})).to.deep.equal({
          optionalArrayBuffer: undefined,
          optionalString: undefined
        });
      },
      "passAllEmptyObjectVariant(...) bounces an OptionalWrapper": (testObject) => {
        expect(definedProperties(testObject.passAllEmptyObjectVariant({
          optionalString: "optional string!"
        }))).to.deep.equal({ optionalString: "optional string!" });
      },
      "passAllEmptyObjectVariant(...) bounces a Base": (testObject) => {
        expect(Object.is(testObject.passAllEmptyObjectVariant(BASE), BASE)).to.equal(true);
      },
      "bounceComplexVariant(...) bounces an ArrayBuffer": (testObject) => {
        const buffer = testObject.createArrayBuffer();
        const bytes = new Uint8Array(buffer);
        bytes.set([13, 37]);
        bytes[bytes.length - 1] = 42;
        const result = testObject.bounceComplexVariant(buffer);
        expect(result).to.be.instanceOf(ArrayBuffer);
        const resultBytes = new Uint8Array(result);
        expect(Object.is(resultBytes.byteLength, buffer.byteLength)).to.equal(true);
        expect([resultBytes[0], resultBytes[1], resultBytes[resultBytes.length - 1]]).to.deep.equal([13, 37, 42]);
      },
      "bounceComplexVariant(...) bounces a Promise": async (testObject) => {
        const { promise, resolve } = deferred();
        const result = testObject.bounceComplexVariant(promise);
        expect(result).to.be.instanceOf(Promise);
        resolve(55);
        await expect(Object.is(await result, 55)).to.equal(true);
      },
      "bounceComplexVariant(...) bounces a callback": async (testObject) => {
        const callback = recordCallback();
        const result = testObject.bounceComplexVariant(callback);
        expect(result).to.be.a("function");
        const bounced = result;
        bounced(5);
        await waitFor(() => expect(callback.calls).to.deep.include([5]), {
          timeout: 2000
        });
      },
      "bounceComplexVariant(...) bounces a struct": (testObject) => {
        const result = testObject.bounceComplexVariant({
          items: [],
          value: { onChanged: () => {}, value: 55 }
        });
        expect(result.value.onChanged).to.be.a("function");
        expect(result).to.deep.equal({
          items: [],
          value: { onChanged: result.value.onChanged, value: 55 }
        });
      },
      "bounceComplexVariant(...) bounces an AnyJSON": (testObject) => {
        expect(testObject.bounceComplexVariant({ whateverValue: 55 })).to.deep.equal({
          whateverValue: 55
        });
      },
      "createChild().bounceVariant(...) bounces a string": (testObject) => {
        expect(Object.is(testObject.createChild().bounceVariant("hello!"), "hello!")).to.equal(true);
      },
      "getVariantEnum(...) bounces an enum": (testObject) => {
        expect(Object.is(testObject.getVariantEnum(2 /* THIRD */), 2 /* THIRD */)).to.equal(true);
      },
      "getVariantEnum(...) bounces a boolean": (testObject) => {
        expect(Object.is(testObject.getVariantEnum(true), true)).to.equal(true);
      },
      "getVariantEnum(...) throws for a string": (testObject) => {
        expect(() => testObject.getVariantEnum("string")).to.throw(`${testObject.constructor.name}.getVariantEnum(...): Cannot convert "string" to any type in ${debugOnly("variant<margelo::nitro::test::OldEnum, bool>!")}`);
      },
      "getVariantEnum(...) throws for an out-of-range number": (testObject) => {
        expect(() => testObject.getVariantEnum(9999)).to.throw(`${testObject.constructor.name}.getVariantEnum(...): Cannot convert "9999" to any type in ${debugOnly("variant<margelo::nitro::test::OldEnum, bool>!")}`);
      },
      "bounceVariantUnionEnum(...) bounces a Car": (testObject) => {
        expect(testObject.bounceVariantUnionEnum(TEST_CAR)).to.deep.equal(TEST_CAR);
      },
      "bounceVariantUnionEnum(...) throws for an unknown string": (testObject) => {
        expect(() => testObject.bounceVariantUnionEnum("diesel")).to.throw(`${testObject.constructor.name}.bounceVariantUnionEnum(...): Cannot convert "diesel" to any type in `);
      },
      "bounceVariantUnionEnum(...) throws for a wrong object": (testObject) => {
        expect(() => testObject.bounceVariantUnionEnum({})).to.throw(`${testObject.constructor.name}.bounceVariantUnionEnum(...): Cannot convert "[object Object]" to any type in `);
      },
      "bounceVariantUnionEnum(...) throws for a boolean": (testObject) => {
        expect(() => testObject.bounceVariantUnionEnum(true)).to.throw(`${testObject.constructor.name}.bounceVariantUnionEnum(...): Cannot convert "true" to any type in `);
      },
      "getVariantWeirdNumbersEnum(...) bounces a boolean": (testObject) => {
        expect(Object.is(testObject.getVariantWeirdNumbersEnum(true), true)).to.equal(true);
      },
      "getVariantWeirdNumbersEnum(...) throws for a string": (testObject) => {
        expect(() => testObject.getVariantWeirdNumbersEnum("string")).to.throw(`${testObject.constructor.name}.getVariantWeirdNumbersEnum(...): Cannot convert "string" to any type in ${debugOnly("variant<margelo::nitro::test::WeirdNumbersEnum, bool>!")}`);
      },
      "getVariantWeirdNumbersEnum(...) throws for an out-of-range number": (testObject) => {
        expect(() => testObject.getVariantWeirdNumbersEnum(99999)).to.throw(`${testObject.constructor.name}.getVariantWeirdNumbersEnum(...): Cannot convert "99999" to any type in ${debugOnly("variant<margelo::nitro::test::WeirdNumbersEnum, bool>!")}`);
      },
      "getVariantObjects(...) bounces a Person": (testObject) => {
        expect(testObject.getVariantObjects(TEST_PERSON)).to.deep.equal(TEST_PERSON);
      },
      "getVariantObjects(...) bounces a Car": (testObject) => {
        expect(testObject.getVariantObjects(TEST_CAR)).to.deep.equal(TEST_CAR);
      },
      "getVariantObjects(...) bounces a Car with a driver": (testObject) => {
        const car = { ...TEST_CAR, driver: TEST_PERSON };
        expect(testObject.getVariantObjects(car)).to.deep.equal(car);
      },
      "getVariantObjects(...) throws for a string": (testObject) => {
        expect(() => testObject.getVariantObjects("some-string")).to.throw(`${testObject.constructor.name}.getVariantObjects(...): Cannot convert "some-string" to any type in ${debugOnly(`variant<margelo::nitro::test::Person, margelo::nitro::test::Car>!`)}`);
      },
      "getVariantObjects(...) throws for a wrong object": (testObject) => {
        expect(() => testObject.getVariantObjects({ someValue: 55 })).to.throw(`${testObject.constructor.name}.getVariantObjects(...): Cannot convert "[object Object]" to any type in ${debugOnly(`variant<margelo::nitro::test::Person, margelo::nitro::test::Car>!`)}`);
      },
      "getVariantHybrid(...) bounces a HybridObject": (testObject) => {
        const result = testObject.getVariantHybrid(testObject);
        expect(Object.is(result, testObject)).to.equal(true);
      },
      "getVariantHybrid(...) bounces a Person": (testObject) => {
        expect(testObject.getVariantHybrid(TEST_PERSON)).to.deep.equal(TEST_PERSON);
      },
      "getVariantHybrid(...) throws for a string": (testObject) => {
        expect(() => testObject.getVariantHybrid("some-string")).to.throw(`${testObject.constructor.name}.getVariantHybrid(...): Cannot convert "some-string" to any type in `);
      },
      "getVariantHybrid(...) throws for a wrong object": (testObject) => {
        expect(() => testObject.getVariantHybrid({ someValue: 55 })).to.throw(`${testObject.constructor.name}.getVariantHybrid(...): Cannot convert "[object Object]" to any type in `);
      },
      "passNamedVariant(...) bounces a string": (testObject) => {
        expect(Object.is(testObject.passNamedVariant("Hello world!"), "Hello world!")).to.equal(true);
      }
    }),
    ...casesForTestObjects("Variant edge cases", {
      "someVariant switches from a string back to a number": (testObject) => {
        testObject.someVariant = "some-string";
        testObject.someVariant = 55;
        expect(Object.is(testObject.someVariant, 55)).to.equal(true);
      },
      "someVariant keeps a numeric string a string": (testObject) => {
        testObject.someVariant = "55";
        expect(Object.is(testObject.someVariant, "55")).to.equal(true);
      },
      "someVariant roundtrips -0": (testObject) => {
        testObject.someVariant = -0;
        expect(Object.is(testObject.someVariant, -0)).to.equal(true);
      },
      "someVariant throws when set to null": (testObject) => {
        expect(() => {
          testObject.someVariant = null;
        }).to.throw(`${testObject.constructor.name}.someVariant: Cannot convert "null" to any type in ${debugOnly("variant<double, std::string>!")}`);
      },
      "someVariant throws when set to undefined": (testObject) => {
        expect(() => {
          testObject.someVariant = undefined;
        }).to.throw(`${testObject.constructor.name}.someVariant: Cannot convert "undefined" to any type in ${debugOnly("variant<double, std::string>!")}`);
      },
      "someVariant keeps its value after a failed set": (testObject) => {
        testObject.someVariant = "before";
        expect(() => {
          testObject.someVariant = false;
        }).to.throw(`${testObject.constructor.name}.someVariant: Cannot convert "false"`);
        expect(Object.is(testObject.someVariant, "before")).to.equal(true);
      },
      "passVariant(...) bounces 0 as a number": (testObject) => {
        expect(Object.is(testObject.passVariant(0), 0)).to.equal(true);
      },
      "passVariant(...) bounces NaN": (testObject) => {
        expect(testObject.passVariant(NaN)).to.be.NaN;
      },
      "passVariant(...) bounces an empty string": (testObject) => {
        expect(Object.is(testObject.passVariant(""), "")).to.equal(true);
      },
      "passVariant(...) keeps a numeric string a string": (testObject) => {
        expect(Object.is(testObject.passVariant("5"), "5")).to.equal(true);
      },
      "passVariant(...) returns a fallback for false": (testObject) => {
        expect(Object.is(testObject.passVariant(false), "holds something else!")).to.equal(true);
      },
      "passVariant(...) returns a fallback for an empty array": (testObject) => {
        expect(Object.is(testObject.passVariant([]), "holds something else!")).to.equal(true);
      },
      "passVariant(...) returns a fallback for a string array": (testObject) => {
        expect(Object.is(testObject.passVariant(["a", "b"]), "holds something else!")).to.equal(true);
      },
      "passVariant(...) throws for null with every accepted type": (testObject) => {
        expect(() => testObject.passVariant(null)).to.throw(`${testObject.constructor.name}.passVariant(...): Cannot convert "null" to any type in ${debugOnly("variant<bool, std::vector<double>, std::vector<std::string>, double, std::string>!")}`);
      },
      "passVariant(...) throws for a bigint": (testObject) => {
        expect(() => testObject.passVariant(5n)).to.throw(`${testObject.constructor.name}.passVariant(...): Cannot convert "5" to any type in `);
      },
      "passVariant(...) throws for nested arrays": (testObject) => {
        expect(() => testObject.passVariant([[1, 2], [3]])).to.throw(`${testObject.constructor.name}.passVariant(...): Cannot convert "1,2,3" to any type in `);
      },
      "passVariant(...) throws for a mixed number/string array": (testObject) => {
        expect(() => testObject.passVariant([1, "two"])).to.throw(`${testObject.constructor.name}.passVariant(...): `);
      },
      "getVariantEnum(...) bounces OldEnum.FIRST (0)": (testObject) => {
        expect(Object.is(testObject.getVariantEnum(0 /* FIRST */), 0 /* FIRST */)).to.equal(true);
      },
      "getVariantEnum(...) bounces false": (testObject) => {
        expect(Object.is(testObject.getVariantEnum(false), false)).to.equal(true);
      },
      "getVariantEnum(...) throws one past the last enum value": (testObject) => {
        expect(() => testObject.getVariantEnum(3)).to.throw(`${testObject.constructor.name}.getVariantEnum(...): Cannot convert "3" to any type in `);
      },
      "getVariantEnum(...) throws for a negative number": (testObject) => {
        expect(() => testObject.getVariantEnum(-1)).to.throw(`${testObject.constructor.name}.getVariantEnum(...): Cannot convert "-1" to any type in `);
      },
      "getVariantEnum(...) throws for a fractional number": (testObject) => {
        expect(() => testObject.getVariantEnum(1.5)).to.throw(`${testObject.constructor.name}.getVariantEnum(...): Cannot convert "1.5" to any type in `);
      },
      "getVariantWeirdNumbersEnum(...) bounces every enum value": (testObject) => {
        for (const value of WEIRD_NUMBERS) {
          expect(Object.is(testObject.getVariantWeirdNumbersEnum(value), value), `${value}`).to.equal(true);
        }
      },
      "getVariantWeirdNumbersEnum(...) bounces false": (testObject) => {
        expect(Object.is(testObject.getVariantWeirdNumbersEnum(false), false)).to.equal(true);
      },
      "getVariantWeirdNumbersEnum(...) throws between two enum values": (testObject) => {
        expect(() => testObject.getVariantWeirdNumbersEnum(33)).to.throw(`${testObject.constructor.name}.getVariantWeirdNumbersEnum(...): Cannot convert "33" to any type in `);
      },
      "bounceVariantUnionEnum(...) bounces every Powertrain": (testObject) => {
        for (const powertrain of POWERTRAINS2) {
          expect(Object.is(testObject.bounceVariantUnionEnum(powertrain), powertrain), powertrain).to.equal(true);
        }
      },
      "bounceVariantUnionEnum(...) throws for a differently cased Powertrain": (testObject) => {
        expect(() => testObject.bounceVariantUnionEnum("GAS")).to.throw(`${testObject.constructor.name}.bounceVariantUnionEnum(...): Cannot convert "GAS" to any type in ${debugOnly(`variant<margelo::nitro::test::Powertrain, margelo::nitro::test::Car>!`)}`);
      },
      "bounceVariantUnionEnum(...) throws for a Car with an unknown powertrain": (testObject) => {
        expect(() => testObject.bounceVariantUnionEnum({
          ...TEST_CAR,
          powertrain: "diesel"
        })).to.throw(`${testObject.constructor.name}.bounceVariantUnionEnum(...): Cannot convert "[object Object]" to any type in `);
      },
      "getVariantObjects(...) resolves an object matching Person and Car to Person": (testObject) => {
        const personAndCar = { ...TEST_CAR, ...TEST_PERSON };
        expect(testObject.getVariantObjects(personAndCar)).to.deep.equal(TEST_PERSON);
      },
      "getVariantObjects(...) drops unknown keys from a Person": (testObject) => {
        const person = { ...TEST_PERSON, nickname: "mrousavy" };
        expect(testObject.getVariantObjects(person)).to.deep.equal(TEST_PERSON);
      },
      "getVariantObjects(...) bounces a Car without optional keys": (testObject) => {
        expect(definedProperties(testObject.getVariantObjects(MINIMAL_CAR))).to.deep.equal(MINIMAL_CAR);
      },
      "getVariantObjects(...) throws for a Person without age": (testObject) => {
        expect(() => testObject.getVariantObjects({ name: "Marc" })).to.throw(`${testObject.constructor.name}.getVariantObjects(...): Cannot convert "[object Object]" to any type in `);
      },
      "getVariantObjects(...) throws for a Car without passengers": (testObject) => {
        expect(() => testObject.getVariantObjects({ ...TEST_CAR, passengers: undefined })).to.throw(`${testObject.constructor.name}.getVariantObjects(...): Cannot convert "[object Object]" to any type in `);
      },
      "getVariantObjects(...) throws for an array of Persons": (testObject) => {
        expect(() => testObject.getVariantObjects([TEST_PERSON])).to.throw(`${testObject.constructor.name}.getVariantObjects(...): Cannot convert "[object Object]" to any type in `);
      },
      "getVariantHybrid(...) bounces another instance of the same type": (testObject) => {
        const other = testObject.newTestObject();
        expect(Object.is(testObject.getVariantHybrid(other), other)).to.equal(true);
      },
      "getVariantHybrid(...) throws for the other TestObject implementation": (testObject) => {
        const otherName = testObject.constructor.name === "TestObjectCpp" ? "test.TestObjectSwiftKotlin" : "test.TestObjectCpp";
        const other = new (NitroModules.getHybridClass(otherName));
        expect(() => testObject.getVariantHybrid(other)).to.throw(`${testObject.constructor.name}.getVariantHybrid(...): Cannot convert "${String(other)}" to any type in `);
      },
      "passNamedVariant(...) bounces a Car": (testObject) => {
        expect(testObject.passNamedVariant(TEST_CAR_2)).to.deep.equal(TEST_CAR_2);
      },
      "passNamedVariant(...) throws for a number": (testObject) => {
        expect(() => testObject.passNamedVariant(55)).to.throw(`${testObject.constructor.name}.passNamedVariant(...): Cannot convert "55" to any type in ${debugOnly(`variant<std::string, margelo::nitro::test::Car>!`)}`);
      },
      "createChild().bounceVariant(...) bounces a Car": (testObject) => {
        expect(testObject.createChild().bounceVariant(TEST_CAR_2)).to.deep.equal(TEST_CAR_2);
      },
      "createChild().bounceVariant(...) throws for a number": (testObject) => {
        const child = testObject.createChild();
        expect(() => child.bounceVariant(55)).to.throw(`${child.constructor.name}.bounceVariant(...): Cannot convert "55" to any type in `);
      },
      "passAllEmptyObjectVariant(...) bounces a Child as the same object": (testObject) => {
        const child = testObject.createChild();
        expect(Object.is(testObject.passAllEmptyObjectVariant(child), child)).to.equal(true);
      },
      "passAllEmptyObjectVariant(...) throws for a non-Base HybridObject": (testObject) => {
        expect(() => testObject.passAllEmptyObjectVariant(testObject)).to.throw(`${testObject.constructor.name}.passAllEmptyObjectVariant(...): Cannot convert "${String(testObject)}" to any type in `);
      },
      "passAllEmptyObjectVariant(...) throws for a wrongly typed OptionalWrapper": (testObject) => {
        expect(() => testObject.passAllEmptyObjectVariant({ optionalString: 55 })).to.throw(`${testObject.constructor.name}.passAllEmptyObjectVariant(...): Cannot convert "[object Object]" to any type in `);
      },
      "bounceComplexVariant(...) falls back to an AnyJSON for a mismatching struct": (testObject) => {
        const map = { value: 55, items: "not-an-array" };
        expect(testObject.bounceComplexVariant(map)).to.deep.equal(map);
      },
      "bounceComplexVariant(...) accepts a number through AnyJSON": (testObject) => {
        expect(testObject.bounceComplexVariant(55)).to.equal(55);
      }
    })
  };

  // build/runtime-entry.ts
  registerTests({
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / bounceArrayBuffer(empty buffer) returns the same buffer": cases["ArrayBuffer edge cases / TestObjectCpp / bounceArrayBuffer(empty buffer) returns the same buffer"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / copyBuffer(...) copies every byte of an odd-sized buffer": cases["ArrayBuffer edge cases / TestObjectCpp / copyBuffer(...) copies every byte of an odd-sized buffer"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / copyBuffer(16 MiB buffer) keeps its size and bytes": cases["ArrayBuffer edge cases / TestObjectCpp / copyBuffer(16 MiB buffer) keeps its size and bytes"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / copyBuffer(empty buffer) returns an empty ArrayBuffer": cases["ArrayBuffer edge cases / TestObjectCpp / copyBuffer(empty buffer) returns an empty ArrayBuffer"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / createArrayBuffer() returns independent memory every call": cases["ArrayBuffer edge cases / TestObjectCpp / createArrayBuffer() returns independent memory every call"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(...) reads 0 as an unsigned byte": cases["ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(...) reads 0 as an unsigned byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(...) reads 127 as an unsigned byte": cases["ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(...) reads 127 as an unsigned byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(...) reads 128 as an unsigned byte": cases["ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(...) reads 128 as an unsigned byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(...) reads 255 as an unsigned byte": cases["ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(...) reads 255 as an unsigned byte"],
    'array-buffers.ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem({}) throws "is not an ArrayBuffer"': cases['ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem({}) throws "is not an ArrayBuffer"'],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(1-byte buffer) returns that byte": cases["ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(1-byte buffer) returns that byte"],
    'array-buffers.ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(number) throws "not even an object"': cases['ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(number) throws "not even an object"'],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(Uint8Array) throws a TypedArray hint": cases["ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(Uint8Array) throws a TypedArray hint"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(view.buffer) reads the whole underlying buffer": cases["ArrayBuffer edge cases / TestObjectCpp / getBufferLastItem(view.buffer) reads the whole underlying buffer"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / setAllValuesTo(..., 0) writes 0 to every byte": cases["ArrayBuffer edge cases / TestObjectCpp / setAllValuesTo(..., 0) writes 0 to every byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / setAllValuesTo(..., 128) writes 128 to every byte": cases["ArrayBuffer edge cases / TestObjectCpp / setAllValuesTo(..., 128) writes 128 to every byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / setAllValuesTo(..., 255) writes 255 to every byte": cases["ArrayBuffer edge cases / TestObjectCpp / setAllValuesTo(..., 255) writes 255 to every byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectCpp / setAllValuesTo(1-byte buffer) sets that byte": cases["ArrayBuffer edge cases / TestObjectCpp / setAllValuesTo(1-byte buffer) sets that byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / bounceArrayBuffer(empty buffer) returns the same buffer": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / bounceArrayBuffer(empty buffer) returns the same buffer"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / copyBuffer(...) copies every byte of an odd-sized buffer": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / copyBuffer(...) copies every byte of an odd-sized buffer"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / copyBuffer(16 MiB buffer) keeps its size and bytes": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / copyBuffer(16 MiB buffer) keeps its size and bytes"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / copyBuffer(empty buffer) returns an empty ArrayBuffer": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / copyBuffer(empty buffer) returns an empty ArrayBuffer"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / createArrayBuffer() returns independent memory every call": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / createArrayBuffer() returns independent memory every call"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(...) reads 0 as an unsigned byte": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(...) reads 0 as an unsigned byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(...) reads 127 as an unsigned byte": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(...) reads 127 as an unsigned byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(...) reads 128 as an unsigned byte": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(...) reads 128 as an unsigned byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(...) reads 255 as an unsigned byte": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(...) reads 255 as an unsigned byte"],
    'array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem({}) throws "is not an ArrayBuffer"': cases['ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem({}) throws "is not an ArrayBuffer"'],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(1-byte buffer) returns that byte": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(1-byte buffer) returns that byte"],
    'array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(number) throws "not even an object"': cases['ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(number) throws "not even an object"'],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(Uint8Array) throws a TypedArray hint": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(Uint8Array) throws a TypedArray hint"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(view.buffer) reads the whole underlying buffer": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / getBufferLastItem(view.buffer) reads the whole underlying buffer"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / setAllValuesTo(..., 0) writes 0 to every byte": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / setAllValuesTo(..., 0) writes 0 to every byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / setAllValuesTo(..., 128) writes 128 to every byte": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / setAllValuesTo(..., 128) writes 128 to every byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / setAllValuesTo(..., 255) writes 255 to every byte": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / setAllValuesTo(..., 255) writes 255 to every byte"],
    "array-buffers.ArrayBuffer edge cases / TestObjectSwiftKotlin / setAllValuesTo(1-byte buffer) sets that byte": cases["ArrayBuffer edge cases / TestObjectSwiftKotlin / setAllValuesTo(1-byte buffer) sets that byte"],
    "array-buffers.ArrayBuffer identity / TestObjectCpp / bounceArrayBuffers(...) returns the same JS ArrayBuffers": cases["ArrayBuffer identity / TestObjectCpp / bounceArrayBuffers(...) returns the same JS ArrayBuffers"],
    "array-buffers.ArrayBuffer identity / TestObjectCpp / bounceComplexVariant(...) returns the same JS ArrayBuffer": cases["ArrayBuffer identity / TestObjectCpp / bounceComplexVariant(...) returns the same JS ArrayBuffer"],
    "array-buffers.ArrayBuffer identity / TestObjectCpp / bounceOptionalWrapper(...) keeps the same JS ArrayBuffer": cases["ArrayBuffer identity / TestObjectCpp / bounceOptionalWrapper(...) keeps the same JS ArrayBuffer"],
    "array-buffers.ArrayBuffer identity / TestObjectSwiftKotlin / bounceArrayBuffers(...) returns the same JS ArrayBuffers": cases["ArrayBuffer identity / TestObjectSwiftKotlin / bounceArrayBuffers(...) returns the same JS ArrayBuffers"],
    "array-buffers.ArrayBuffer identity / TestObjectSwiftKotlin / bounceComplexVariant(...) returns the same JS ArrayBuffer": cases["ArrayBuffer identity / TestObjectSwiftKotlin / bounceComplexVariant(...) returns the same JS ArrayBuffer"],
    "array-buffers.ArrayBuffer identity / TestObjectSwiftKotlin / bounceOptionalWrapper(...) keeps the same JS ArrayBuffer": cases["ArrayBuffer identity / TestObjectSwiftKotlin / bounceOptionalWrapper(...) keeps the same JS ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectCpp / bounceArrayBuffer(js buffer) returns the same ArrayBuffer": cases["ArrayBuffers / TestObjectCpp / bounceArrayBuffer(js buffer) returns the same ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectCpp / bounceArrayBuffer(JS) shares memory across roundtrips": cases["ArrayBuffers / TestObjectCpp / bounceArrayBuffer(JS) shares memory across roundtrips"],
    "array-buffers.ArrayBuffers / TestObjectCpp / bounceArrayBuffer(native allocation) shares memory across roundtrips": cases["ArrayBuffers / TestObjectCpp / bounceArrayBuffer(native allocation) shares memory across roundtrips"],
    "array-buffers.ArrayBuffers / TestObjectCpp / bounceArrayBuffer(native buffer) shares memory across roundtrips": cases["ArrayBuffers / TestObjectCpp / bounceArrayBuffer(native buffer) shares memory across roundtrips"],
    "array-buffers.ArrayBuffers / TestObjectCpp / bounceArrayBuffer(NitroModules.createNativeArrayBuffer) shares memory across roundtrips": cases["ArrayBuffers / TestObjectCpp / bounceArrayBuffer(NitroModules.createNativeArrayBuffer) shares memory across roundtrips"],
    "array-buffers.ArrayBuffers / TestObjectCpp / copyBuffer(JS) copies bytes into independent memory": cases["ArrayBuffers / TestObjectCpp / copyBuffer(JS) copies bytes into independent memory"],
    "array-buffers.ArrayBuffers / TestObjectCpp / copyBuffer(native allocation) copies bytes into independent memory": cases["ArrayBuffers / TestObjectCpp / copyBuffer(native allocation) copies bytes into independent memory"],
    "array-buffers.ArrayBuffers / TestObjectCpp / copyBuffer(native buffer) copies bytes into independent memory": cases["ArrayBuffers / TestObjectCpp / copyBuffer(native buffer) copies bytes into independent memory"],
    "array-buffers.ArrayBuffers / TestObjectCpp / copyBuffer(NitroModules.createNativeArrayBuffer) copies bytes into independent memory": cases["ArrayBuffers / TestObjectCpp / copyBuffer(NitroModules.createNativeArrayBuffer) copies bytes into independent memory"],
    "array-buffers.ArrayBuffers / TestObjectCpp / createArrayBuffer() returns a 10 MiB ArrayBuffer": cases["ArrayBuffers / TestObjectCpp / createArrayBuffer() returns a 10 MiB ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectCpp / createArrayBufferAsync() resolves to a 10 MiB ArrayBuffer": cases["ArrayBuffers / TestObjectCpp / createArrayBufferAsync() resolves to a 10 MiB ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectCpp / createArrayBufferFromNativeBuffer(copy) returns an ArrayBuffer": cases["ArrayBuffers / TestObjectCpp / createArrayBufferFromNativeBuffer(copy) returns an ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectCpp / createArrayBufferFromNativeBuffer(wrap) returns an ArrayBuffer": cases["ArrayBuffers / TestObjectCpp / createArrayBufferFromNativeBuffer(wrap) returns an ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectCpp / getBufferLastItem(...) returns the last byte": cases["ArrayBuffers / TestObjectCpp / getBufferLastItem(...) returns the last byte"],
    "array-buffers.ArrayBuffers / TestObjectCpp / setAllValuesTo(...) fills every byte": cases["ArrayBuffers / TestObjectCpp / setAllValuesTo(...) fills every byte"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(js buffer) returns the same ArrayBuffer": cases["ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(js buffer) returns the same ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(JS) shares memory across roundtrips": cases["ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(JS) shares memory across roundtrips"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(native allocation) shares memory across roundtrips": cases["ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(native allocation) shares memory across roundtrips"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(native buffer) shares memory across roundtrips": cases["ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(native buffer) shares memory across roundtrips"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(NitroModules.createNativeArrayBuffer) shares memory across roundtrips": cases["ArrayBuffers / TestObjectSwiftKotlin / bounceArrayBuffer(NitroModules.createNativeArrayBuffer) shares memory across roundtrips"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / copyBuffer(JS) copies bytes into independent memory": cases["ArrayBuffers / TestObjectSwiftKotlin / copyBuffer(JS) copies bytes into independent memory"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / copyBuffer(native allocation) copies bytes into independent memory": cases["ArrayBuffers / TestObjectSwiftKotlin / copyBuffer(native allocation) copies bytes into independent memory"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / copyBuffer(native buffer) copies bytes into independent memory": cases["ArrayBuffers / TestObjectSwiftKotlin / copyBuffer(native buffer) copies bytes into independent memory"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / copyBuffer(NitroModules.createNativeArrayBuffer) copies bytes into independent memory": cases["ArrayBuffers / TestObjectSwiftKotlin / copyBuffer(NitroModules.createNativeArrayBuffer) copies bytes into independent memory"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / createArrayBuffer() returns a 10 MiB ArrayBuffer": cases["ArrayBuffers / TestObjectSwiftKotlin / createArrayBuffer() returns a 10 MiB ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / createArrayBufferAsync() resolves to a 10 MiB ArrayBuffer": cases["ArrayBuffers / TestObjectSwiftKotlin / createArrayBufferAsync() resolves to a 10 MiB ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / createArrayBufferFromNativeBuffer(copy) returns an ArrayBuffer": cases["ArrayBuffers / TestObjectSwiftKotlin / createArrayBufferFromNativeBuffer(copy) returns an ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / createArrayBufferFromNativeBuffer(wrap) returns an ArrayBuffer": cases["ArrayBuffers / TestObjectSwiftKotlin / createArrayBufferFromNativeBuffer(wrap) returns an ArrayBuffer"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / getBufferLastItem(...) returns the last byte": cases["ArrayBuffers / TestObjectSwiftKotlin / getBufferLastItem(...) returns the last byte"],
    "array-buffers.ArrayBuffers / TestObjectSwiftKotlin / setAllValuesTo(...) fills every byte": cases["ArrayBuffers / TestObjectSwiftKotlin / setAllValuesTo(...) fills every byte"],
    "array-buffers.HardwareBuffers / TestObjectCpp / copyBuffer(createHardwareBuffer(..)) keeps size and data": cases["HardwareBuffers / TestObjectCpp / copyBuffer(createHardwareBuffer(..)) keeps size and data"],
    "array-buffers.HardwareBuffers / TestObjectCpp / createHardwareBuffer(blob) size is exactly `width` bytes": cases["HardwareBuffers / TestObjectCpp / createHardwareBuffer(blob) size is exactly `width` bytes"],
    "array-buffers.HardwareBuffers / TestObjectCpp / createHardwareBuffer(rgb-565) size is in bytes": cases["HardwareBuffers / TestObjectCpp / createHardwareBuffer(rgb-565) size is in bytes"],
    "array-buffers.HardwareBuffers / TestObjectCpp / createHardwareBuffer(rgba-8888) size is in bytes": cases["HardwareBuffers / TestObjectCpp / createHardwareBuffer(rgba-8888) size is in bytes"],
    "array-buffers.HardwareBuffers / TestObjectCpp / createHardwareBuffer(rgba-fp16) size is in bytes": cases["HardwareBuffers / TestObjectCpp / createHardwareBuffer(rgba-fp16) size is in bytes"],
    "array-buffers.HardwareBuffers / TestObjectSwiftKotlin / copyBuffer(createHardwareBuffer(..)) keeps size and data": cases["HardwareBuffers / TestObjectSwiftKotlin / copyBuffer(createHardwareBuffer(..)) keeps size and data"],
    "array-buffers.HardwareBuffers / TestObjectSwiftKotlin / createHardwareBuffer(blob) size is exactly `width` bytes": cases["HardwareBuffers / TestObjectSwiftKotlin / createHardwareBuffer(blob) size is exactly `width` bytes"],
    "array-buffers.HardwareBuffers / TestObjectSwiftKotlin / createHardwareBuffer(rgb-565) size is in bytes": cases["HardwareBuffers / TestObjectSwiftKotlin / createHardwareBuffer(rgb-565) size is in bytes"],
    "array-buffers.HardwareBuffers / TestObjectSwiftKotlin / createHardwareBuffer(rgba-8888) size is in bytes": cases["HardwareBuffers / TestObjectSwiftKotlin / createHardwareBuffer(rgba-8888) size is in bytes"],
    "array-buffers.HardwareBuffers / TestObjectSwiftKotlin / createHardwareBuffer(rgba-fp16) size is in bytes": cases["HardwareBuffers / TestObjectSwiftKotlin / createHardwareBuffer(rgba-fp16) size is in bytes"],
    "async.Callbacks / TestObjectCpp / callAll(...) calls all three callbacks in order": cases2["Callbacks / TestObjectCpp / callAll(...) calls all three callbacks in order"],
    "async.Callbacks / TestObjectCpp / callbackAsyncPromise(...) awaits a callback that resolves later": cases2["Callbacks / TestObjectCpp / callbackAsyncPromise(...) awaits a callback that resolves later"],
    "async.Callbacks / TestObjectCpp / callbackAsyncPromise(...) awaits an async callback on native": cases2["Callbacks / TestObjectCpp / callbackAsyncPromise(...) awaits an async callback on native"],
    "async.Callbacks / TestObjectCpp / callbackAsyncPromise(...) rejects when the JS callback throws": cases2["Callbacks / TestObjectCpp / callbackAsyncPromise(...) rejects when the JS callback throws"],
    'async.Callbacks / TestObjectCpp / callbackAsyncPromise(...) rejects with "<name>: <message>" when the async callback rejects': cases2['Callbacks / TestObjectCpp / callbackAsyncPromise(...) rejects with "<name>: <message>" when the async callback rejects'],
    "async.Callbacks / TestObjectCpp / callbackAsyncPromiseBuffer(...) awaits an async ArrayBuffer callback on native": cases2["Callbacks / TestObjectCpp / callbackAsyncPromiseBuffer(...) awaits an async ArrayBuffer callback on native"],
    "async.Callbacks / TestObjectCpp / callbackAsyncPromiseBuffer(...) keeps the bytes of a JS ArrayBuffer": cases2["Callbacks / TestObjectCpp / callbackAsyncPromiseBuffer(...) keeps the bytes of a JS ArrayBuffer"],
    "async.Callbacks / TestObjectCpp / callCallback(...) calls the callback once without arguments": cases2["Callbacks / TestObjectCpp / callCallback(...) calls the callback once without arguments"],
    "async.Callbacks / TestObjectCpp / callCallback(...) calls the callback only after returning": cases2["Callbacks / TestObjectCpp / callCallback(...) calls the callback only after returning"],
    "async.Callbacks / TestObjectCpp / callCallbackThatReturnsPromiseVoid(...) awaits the returned Promise": cases2["Callbacks / TestObjectCpp / callCallbackThatReturnsPromiseVoid(...) awaits the returned Promise"],
    "async.Callbacks / TestObjectCpp / callCallbackThatReturnsPromiseVoid(...) rejects when the returned Promise rejects": cases2["Callbacks / TestObjectCpp / callCallbackThatReturnsPromiseVoid(...) rejects when the returned Promise rejects"],
    "async.Callbacks / TestObjectCpp / callInlineCallback(...) propagates a thrown callback error": cases2["Callbacks / TestObjectCpp / callInlineCallback(...) propagates a thrown callback error"],
    "async.Callbacks / TestObjectCpp / callInlineCallback(...) runs synchronously exactly once": cases2["Callbacks / TestObjectCpp / callInlineCallback(...) runs synchronously exactly once"],
    "async.Callbacks / TestObjectCpp / callInlineCallbackWithValue(...) forwards the argument and returns the result": cases2["Callbacks / TestObjectCpp / callInlineCallbackWithValue(...) forwards the argument and returns the result"],
    "async.Callbacks / TestObjectCpp / callInlineCallbackWithValue(...) propagates a thrown callback error": cases2["Callbacks / TestObjectCpp / callInlineCallbackWithValue(...) propagates a thrown callback error"],
    "async.Callbacks / TestObjectCpp / callSumUpNTimes(..., 0) resolves to 0 without calling back": cases2["Callbacks / TestObjectCpp / callSumUpNTimes(..., 0) resolves to 0 without calling back"],
    "async.Callbacks / TestObjectCpp / callSumUpNTimes(..., 20) sums 20 sequential callback results": cases2["Callbacks / TestObjectCpp / callSumUpNTimes(..., 20) sums 20 sequential callback results"],
    "async.Callbacks / TestObjectCpp / callSumUpNTimes(...) calls the callback multiple times": cases2["Callbacks / TestObjectCpp / callSumUpNTimes(...) calls the callback multiple times"],
    "async.Callbacks / TestObjectCpp / callSumUpNTimes(...) rejects when the callback throws": cases2["Callbacks / TestObjectCpp / callSumUpNTimes(...) rejects when the callback throws"],
    "async.Callbacks / TestObjectCpp / callSumUpNTimes(...) stops calling back after the callback threw": cases2["Callbacks / TestObjectCpp / callSumUpNTimes(...) stops calling back after the callback threw"],
    "async.Callbacks / TestObjectCpp / callWithOptional(0, ...) calls back with 0 instead of undefined": cases2["Callbacks / TestObjectCpp / callWithOptional(0, ...) calls back with 0 instead of undefined"],
    "async.Callbacks / TestObjectCpp / callWithOptional(433) calls back with 433": cases2["Callbacks / TestObjectCpp / callWithOptional(433) calls back with 433"],
    "async.Callbacks / TestObjectCpp / callWithOptional(undefined) calls back with undefined": cases2["Callbacks / TestObjectCpp / callWithOptional(undefined) calls back with undefined"],
    "async.Callbacks / TestObjectCpp / createNativeCallback(...) forwards every call in order": cases2["Callbacks / TestObjectCpp / createNativeCallback(...) forwards every call in order"],
    "async.Callbacks / TestObjectCpp / createNativeCallback(...) invokes the wrapped JS callback": cases2["Callbacks / TestObjectCpp / createNativeCallback(...) invokes the wrapped JS callback"],
    "async.Callbacks / TestObjectCpp / errorCallback(...) calls back with an Error": cases2["Callbacks / TestObjectCpp / errorCallback(...) calls back with an Error"],
    "async.Callbacks / TestObjectCpp / getComplexCallback() function throws when called with too many arguments": cases2["Callbacks / TestObjectCpp / getComplexCallback() function throws when called with too many arguments"],
    "async.Callbacks / TestObjectCpp / getComplexCallback() function throws when called without arguments": cases2["Callbacks / TestObjectCpp / getComplexCallback() function throws when called without arguments"],
    "async.Callbacks / TestObjectCpp / getComplexCallback() returns a function with length 1": cases2["Callbacks / TestObjectCpp / getComplexCallback() returns a function with length 1"],
    "async.Callbacks / TestObjectCpp / getComplexCallback() returns a native function": cases2["Callbacks / TestObjectCpp / getComplexCallback() returns a native function"],
    "async.Callbacks / TestObjectCpp / getValueFromJsCallback(...) passes a non-ASCII string unchanged": cases2["Callbacks / TestObjectCpp / getValueFromJsCallback(...) passes a non-ASCII string unchanged"],
    "async.Callbacks / TestObjectCpp / getValueFromJsCallback(...) passes the JS value to the second callback": cases2["Callbacks / TestObjectCpp / getValueFromJsCallback(...) passes the JS value to the second callback"],
    "async.Callbacks / TestObjectCpp / getValueFromJsCallback(...) rejects when the callback throws": cases2["Callbacks / TestObjectCpp / getValueFromJsCallback(...) rejects when the callback throws"],
    "async.Callbacks / TestObjectCpp / getValueFromJsCallback(...) skips andThenCall when the callback throws": cases2["Callbacks / TestObjectCpp / getValueFromJsCallback(...) skips andThenCall when the callback throws"],
    "async.Callbacks / TestObjectCpp / getValueFromJSCallbackAndWait(...) awaits a single callback": cases2["Callbacks / TestObjectCpp / getValueFromJSCallbackAndWait(...) awaits a single callback"],
    "async.Callbacks / TestObjectCpp / getValueFromJSCallbackAndWait(...) rejects when getValue throws": cases2["Callbacks / TestObjectCpp / getValueFromJSCallbackAndWait(...) rejects when getValue throws"],
    "async.Callbacks / TestObjectCpp / twoOptionalCallbacks(...) calls both callbacks": cases2["Callbacks / TestObjectCpp / twoOptionalCallbacks(...) calls both callbacks"],
    "async.Callbacks / TestObjectCpp / twoOptionalCallbacks(...) calls only the first callback without a second one": cases2["Callbacks / TestObjectCpp / twoOptionalCallbacks(...) calls only the first callback without a second one"],
    "async.Callbacks / TestObjectCpp / twoOptionalCallbacks(...) calls the second callback when the first is undefined": cases2["Callbacks / TestObjectCpp / twoOptionalCallbacks(...) calls the second callback when the first is undefined"],
    "async.Callbacks / TestObjectCpp / twoOptionalCallbacks(...) works without callbacks": cases2["Callbacks / TestObjectCpp / twoOptionalCallbacks(...) works without callbacks"],
    "async.Callbacks / TestObjectSwiftKotlin / callAll(...) calls all three callbacks in order": cases2["Callbacks / TestObjectSwiftKotlin / callAll(...) calls all three callbacks in order"],
    "async.Callbacks / TestObjectSwiftKotlin / callbackAsyncPromise(...) awaits a callback that resolves later": cases2["Callbacks / TestObjectSwiftKotlin / callbackAsyncPromise(...) awaits a callback that resolves later"],
    "async.Callbacks / TestObjectSwiftKotlin / callbackAsyncPromise(...) awaits an async callback on native": cases2["Callbacks / TestObjectSwiftKotlin / callbackAsyncPromise(...) awaits an async callback on native"],
    "async.Callbacks / TestObjectSwiftKotlin / callbackAsyncPromise(...) rejects when the JS callback throws": cases2["Callbacks / TestObjectSwiftKotlin / callbackAsyncPromise(...) rejects when the JS callback throws"],
    'async.Callbacks / TestObjectSwiftKotlin / callbackAsyncPromise(...) rejects with "<name>: <message>" when the async callback rejects': cases2['Callbacks / TestObjectSwiftKotlin / callbackAsyncPromise(...) rejects with "<name>: <message>" when the async callback rejects'],
    "async.Callbacks / TestObjectSwiftKotlin / callbackAsyncPromiseBuffer(...) awaits an async ArrayBuffer callback on native": cases2["Callbacks / TestObjectSwiftKotlin / callbackAsyncPromiseBuffer(...) awaits an async ArrayBuffer callback on native"],
    "async.Callbacks / TestObjectSwiftKotlin / callbackAsyncPromiseBuffer(...) keeps the bytes of a JS ArrayBuffer": cases2["Callbacks / TestObjectSwiftKotlin / callbackAsyncPromiseBuffer(...) keeps the bytes of a JS ArrayBuffer"],
    "async.Callbacks / TestObjectSwiftKotlin / callCallback(...) calls the callback once without arguments": cases2["Callbacks / TestObjectSwiftKotlin / callCallback(...) calls the callback once without arguments"],
    "async.Callbacks / TestObjectSwiftKotlin / callCallback(...) calls the callback only after returning": cases2["Callbacks / TestObjectSwiftKotlin / callCallback(...) calls the callback only after returning"],
    "async.Callbacks / TestObjectSwiftKotlin / callCallbackThatReturnsPromiseVoid(...) awaits the returned Promise": cases2["Callbacks / TestObjectSwiftKotlin / callCallbackThatReturnsPromiseVoid(...) awaits the returned Promise"],
    "async.Callbacks / TestObjectSwiftKotlin / callCallbackThatReturnsPromiseVoid(...) rejects when the returned Promise rejects": cases2["Callbacks / TestObjectSwiftKotlin / callCallbackThatReturnsPromiseVoid(...) rejects when the returned Promise rejects"],
    "async.Callbacks / TestObjectSwiftKotlin / callInlineCallback(...) propagates a thrown callback error": cases2["Callbacks / TestObjectSwiftKotlin / callInlineCallback(...) propagates a thrown callback error"],
    "async.Callbacks / TestObjectSwiftKotlin / callInlineCallback(...) runs synchronously exactly once": cases2["Callbacks / TestObjectSwiftKotlin / callInlineCallback(...) runs synchronously exactly once"],
    "async.Callbacks / TestObjectSwiftKotlin / callInlineCallbackWithValue(...) forwards the argument and returns the result": cases2["Callbacks / TestObjectSwiftKotlin / callInlineCallbackWithValue(...) forwards the argument and returns the result"],
    "async.Callbacks / TestObjectSwiftKotlin / callInlineCallbackWithValue(...) propagates a thrown callback error": cases2["Callbacks / TestObjectSwiftKotlin / callInlineCallbackWithValue(...) propagates a thrown callback error"],
    "async.Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(..., 0) resolves to 0 without calling back": cases2["Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(..., 0) resolves to 0 without calling back"],
    "async.Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(..., 20) sums 20 sequential callback results": cases2["Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(..., 20) sums 20 sequential callback results"],
    "async.Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(...) calls the callback multiple times": cases2["Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(...) calls the callback multiple times"],
    "async.Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(...) rejects when the callback throws": cases2["Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(...) rejects when the callback throws"],
    "async.Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(...) stops calling back after the callback threw": cases2["Callbacks / TestObjectSwiftKotlin / callSumUpNTimes(...) stops calling back after the callback threw"],
    "async.Callbacks / TestObjectSwiftKotlin / callWithOptional(0, ...) calls back with 0 instead of undefined": cases2["Callbacks / TestObjectSwiftKotlin / callWithOptional(0, ...) calls back with 0 instead of undefined"],
    "async.Callbacks / TestObjectSwiftKotlin / callWithOptional(433) calls back with 433": cases2["Callbacks / TestObjectSwiftKotlin / callWithOptional(433) calls back with 433"],
    "async.Callbacks / TestObjectSwiftKotlin / callWithOptional(undefined) calls back with undefined": cases2["Callbacks / TestObjectSwiftKotlin / callWithOptional(undefined) calls back with undefined"],
    "async.Callbacks / TestObjectSwiftKotlin / createNativeCallback(...) forwards every call in order": cases2["Callbacks / TestObjectSwiftKotlin / createNativeCallback(...) forwards every call in order"],
    "async.Callbacks / TestObjectSwiftKotlin / createNativeCallback(...) invokes the wrapped JS callback": cases2["Callbacks / TestObjectSwiftKotlin / createNativeCallback(...) invokes the wrapped JS callback"],
    "async.Callbacks / TestObjectSwiftKotlin / errorCallback(...) calls back with an Error": cases2["Callbacks / TestObjectSwiftKotlin / errorCallback(...) calls back with an Error"],
    "async.Callbacks / TestObjectSwiftKotlin / getComplexCallback() function throws when called with too many arguments": cases2["Callbacks / TestObjectSwiftKotlin / getComplexCallback() function throws when called with too many arguments"],
    "async.Callbacks / TestObjectSwiftKotlin / getComplexCallback() function throws when called without arguments": cases2["Callbacks / TestObjectSwiftKotlin / getComplexCallback() function throws when called without arguments"],
    "async.Callbacks / TestObjectSwiftKotlin / getComplexCallback() returns a function with length 1": cases2["Callbacks / TestObjectSwiftKotlin / getComplexCallback() returns a function with length 1"],
    "async.Callbacks / TestObjectSwiftKotlin / getComplexCallback() returns a native function": cases2["Callbacks / TestObjectSwiftKotlin / getComplexCallback() returns a native function"],
    "async.Callbacks / TestObjectSwiftKotlin / getValueFromJsCallback(...) passes a non-ASCII string unchanged": cases2["Callbacks / TestObjectSwiftKotlin / getValueFromJsCallback(...) passes a non-ASCII string unchanged"],
    "async.Callbacks / TestObjectSwiftKotlin / getValueFromJsCallback(...) passes the JS value to the second callback": cases2["Callbacks / TestObjectSwiftKotlin / getValueFromJsCallback(...) passes the JS value to the second callback"],
    "async.Callbacks / TestObjectSwiftKotlin / getValueFromJsCallback(...) rejects when the callback throws": cases2["Callbacks / TestObjectSwiftKotlin / getValueFromJsCallback(...) rejects when the callback throws"],
    "async.Callbacks / TestObjectSwiftKotlin / getValueFromJsCallback(...) skips andThenCall when the callback throws": cases2["Callbacks / TestObjectSwiftKotlin / getValueFromJsCallback(...) skips andThenCall when the callback throws"],
    "async.Callbacks / TestObjectSwiftKotlin / getValueFromJSCallbackAndWait(...) awaits a single callback": cases2["Callbacks / TestObjectSwiftKotlin / getValueFromJSCallbackAndWait(...) awaits a single callback"],
    "async.Callbacks / TestObjectSwiftKotlin / getValueFromJSCallbackAndWait(...) rejects when getValue throws": cases2["Callbacks / TestObjectSwiftKotlin / getValueFromJSCallbackAndWait(...) rejects when getValue throws"],
    "async.Callbacks / TestObjectSwiftKotlin / twoOptionalCallbacks(...) calls both callbacks": cases2["Callbacks / TestObjectSwiftKotlin / twoOptionalCallbacks(...) calls both callbacks"],
    "async.Callbacks / TestObjectSwiftKotlin / twoOptionalCallbacks(...) calls only the first callback without a second one": cases2["Callbacks / TestObjectSwiftKotlin / twoOptionalCallbacks(...) calls only the first callback without a second one"],
    "async.Callbacks / TestObjectSwiftKotlin / twoOptionalCallbacks(...) calls the second callback when the first is undefined": cases2["Callbacks / TestObjectSwiftKotlin / twoOptionalCallbacks(...) calls the second callback when the first is undefined"],
    "async.Callbacks / TestObjectSwiftKotlin / twoOptionalCallbacks(...) works without callbacks": cases2["Callbacks / TestObjectSwiftKotlin / twoOptionalCallbacks(...) works without callbacks"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitAndGetComplexPromise(...) keeps every optional Car field": cases2["JS Promises awaited on native / TestObjectCpp / awaitAndGetComplexPromise(...) keeps every optional Car field"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitAndGetComplexPromise(...) rejects when the JS Promise rejects": cases2["JS Promises awaited on native / TestObjectCpp / awaitAndGetComplexPromise(...) rejects when the JS Promise rejects"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitAndGetComplexPromise(...) resolves to the JS Car": cases2["JS Promises awaited on native / TestObjectCpp / awaitAndGetComplexPromise(...) resolves to the JS Car"],
    'async.JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) rejects with "<name>: <message>" of the JS error': cases2['JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) rejects with "<name>: <message>" of the JS error'],
    "async.JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) resolves 50 parallel JS Promises with their own values": cases2["JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) resolves 50 parallel JS Promises with their own values"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) resolves an already resolved JS Promise": cases2["JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) resolves an already resolved JS Promise"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) resolves to the JS number": cases2["JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) resolves to the JS number"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) stays pending while the JS Promise is pending": cases2["JS Promises awaited on native / TestObjectCpp / awaitAndGetPromise(...) stays pending while the JS Promise is pending"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitPromise(...) rejection keeps the name of a TypeError": cases2["JS Promises awaited on native / TestObjectCpp / awaitPromise(...) rejection keeps the name of a TypeError"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitPromise(...) rejects when the JS Promise rejects": cases2["JS Promises awaited on native / TestObjectCpp / awaitPromise(...) rejects when the JS Promise rejects"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitPromise(...) resolves when the JS Promise resolves": cases2["JS Promises awaited on native / TestObjectCpp / awaitPromise(...) resolves when the JS Promise resolves"],
    "async.JS Promises awaited on native / TestObjectCpp / awaitPromise(...) throws synchronously for a non-Promise argument": cases2["JS Promises awaited on native / TestObjectCpp / awaitPromise(...) throws synchronously for a non-Promise argument"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetComplexPromise(...) keeps every optional Car field": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetComplexPromise(...) keeps every optional Car field"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetComplexPromise(...) rejects when the JS Promise rejects": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetComplexPromise(...) rejects when the JS Promise rejects"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetComplexPromise(...) resolves to the JS Car": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetComplexPromise(...) resolves to the JS Car"],
    'async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) rejects with "<name>: <message>" of the JS error': cases2['JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) rejects with "<name>: <message>" of the JS error'],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) resolves 50 parallel JS Promises with their own values": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) resolves 50 parallel JS Promises with their own values"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) resolves an already resolved JS Promise": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) resolves an already resolved JS Promise"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) resolves to the JS number": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) resolves to the JS number"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) stays pending while the JS Promise is pending": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitAndGetPromise(...) stays pending while the JS Promise is pending"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitPromise(...) rejection keeps the name of a TypeError": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitPromise(...) rejection keeps the name of a TypeError"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitPromise(...) rejects when the JS Promise rejects": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitPromise(...) rejects when the JS Promise rejects"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitPromise(...) resolves when the JS Promise resolves": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitPromise(...) resolves when the JS Promise resolves"],
    "async.JS Promises awaited on native / TestObjectSwiftKotlin / awaitPromise(...) throws synchronously for a non-Promise argument": cases2["JS Promises awaited on native / TestObjectSwiftKotlin / awaitPromise(...) throws synchronously for a non-Promise argument"],
    "async.Pending native Promises / TestObjectCpp / createPendingPromise() has a separate pending slot per TestObject": cases2["Pending native Promises / TestObjectCpp / createPendingPromise() has a separate pending slot per TestObject"],
    "async.Pending native Promises / TestObjectCpp / createPendingPromise() stays pending until it is triggered": cases2["Pending native Promises / TestObjectCpp / createPendingPromise() stays pending until it is triggered"],
    "async.Pending native Promises / TestObjectCpp / createPendingPromise() throws while another Promise is pending": cases2["Pending native Promises / TestObjectCpp / createPendingPromise() throws while another Promise is pending"],
    "async.Pending native Promises / TestObjectCpp / createPendingPromise() works again after the previous Promise resolved": cases2["Pending native Promises / TestObjectCpp / createPendingPromise() works again after the previous Promise resolved"],
    "async.Pending native Promises / TestObjectCpp / resolvePendingPromiseOnWorker() resolves the pending Promise to 55": cases2["Pending native Promises / TestObjectCpp / resolvePendingPromiseOnWorker() resolves the pending Promise to 55"],
    "async.Pending native Promises / TestObjectCpp / resolvePendingPromiseOnWorker() throws without a pending Promise": cases2["Pending native Promises / TestObjectCpp / resolvePendingPromiseOnWorker() throws without a pending Promise"],
    "async.Pending native Promises / TestObjectSwiftKotlin / createPendingPromise() has a separate pending slot per TestObject": cases2["Pending native Promises / TestObjectSwiftKotlin / createPendingPromise() has a separate pending slot per TestObject"],
    "async.Pending native Promises / TestObjectSwiftKotlin / createPendingPromise() stays pending until it is triggered": cases2["Pending native Promises / TestObjectSwiftKotlin / createPendingPromise() stays pending until it is triggered"],
    "async.Pending native Promises / TestObjectSwiftKotlin / createPendingPromise() throws while another Promise is pending": cases2["Pending native Promises / TestObjectSwiftKotlin / createPendingPromise() throws while another Promise is pending"],
    "async.Pending native Promises / TestObjectSwiftKotlin / createPendingPromise() works again after the previous Promise resolved": cases2["Pending native Promises / TestObjectSwiftKotlin / createPendingPromise() works again after the previous Promise resolved"],
    "async.Pending native Promises / TestObjectSwiftKotlin / resolvePendingPromiseOnWorker() resolves the pending Promise to 55": cases2["Pending native Promises / TestObjectSwiftKotlin / resolvePendingPromiseOnWorker() resolves the pending Promise to 55"],
    "async.Pending native Promises / TestObjectSwiftKotlin / resolvePendingPromiseOnWorker() throws without a pending Promise": cases2["Pending native Promises / TestObjectSwiftKotlin / resolvePendingPromiseOnWorker() throws without a pending Promise"],
    "async.Promises / TestObjectCpp / awaitNullablePromise() resolves to undefined": cases2["Promises / TestObjectCpp / awaitNullablePromise() resolves to undefined"],
    "async.Promises / TestObjectCpp / calculateFibonacciAsync(...) resolves 50 parallel calls with their own results": cases2["Promises / TestObjectCpp / calculateFibonacciAsync(...) resolves 50 parallel calls with their own results"],
    "async.Promises / TestObjectCpp / calculateFibonacciAsync(0) resolves to 0n": cases2["Promises / TestObjectCpp / calculateFibonacciAsync(0) resolves to 0n"],
    "async.Promises / TestObjectCpp / calculateFibonacciAsync(1) resolves to 1n": cases2["Promises / TestObjectCpp / calculateFibonacciAsync(1) resolves to 1n"],
    "async.Promises / TestObjectCpp / calculateFibonacciAsync(10) resolves to 55n": cases2["Promises / TestObjectCpp / calculateFibonacciAsync(10) resolves to 55n"],
    "async.Promises / TestObjectCpp / calculateFibonacciSync(10) returns 55n": cases2["Promises / TestObjectCpp / calculateFibonacciSync(10) returns 55n"],
    "async.Promises / TestObjectCpp / promiseReturnsInstantly() resolves to 55": cases2["Promises / TestObjectCpp / promiseReturnsInstantly() resolves to 55"],
    "async.Promises / TestObjectCpp / promiseReturnsInstantlyAsync() resolves 100 parallel calls": cases2["Promises / TestObjectCpp / promiseReturnsInstantlyAsync() resolves 100 parallel calls"],
    "async.Promises / TestObjectCpp / promiseReturnsInstantlyAsync() resolves to 55": cases2["Promises / TestObjectCpp / promiseReturnsInstantlyAsync() resolves to 55"],
    "async.Promises / TestObjectCpp / promiseThatResolvesToUndefined() resolves to undefined": cases2["Promises / TestObjectCpp / promiseThatResolvesToUndefined() resolves to undefined"],
    "async.Promises / TestObjectCpp / promiseThatResolvesVoidInstantly() resolves to undefined": cases2["Promises / TestObjectCpp / promiseThatResolvesVoidInstantly() resolves to undefined"],
    "async.Promises / TestObjectCpp / promiseThrows() rejects": cases2["Promises / TestObjectCpp / promiseThrows() rejects"],
    "async.Promises / TestObjectCpp / wait(...) does not block the JS thread": cases2["Promises / TestObjectCpp / wait(...) does not block the JS thread"],
    "async.Promises / TestObjectCpp / wait(0.1) resolves": cases2["Promises / TestObjectCpp / wait(0.1) resolves"],
    "async.Promises / TestObjectCpp / wait(0.5) twice runs in parallel": cases2["Promises / TestObjectCpp / wait(0.5) twice runs in parallel"],
    "async.Promises / TestObjectSwiftKotlin / awaitNullablePromise() resolves to undefined": cases2["Promises / TestObjectSwiftKotlin / awaitNullablePromise() resolves to undefined"],
    "async.Promises / TestObjectSwiftKotlin / calculateFibonacciAsync(...) resolves 50 parallel calls with their own results": cases2["Promises / TestObjectSwiftKotlin / calculateFibonacciAsync(...) resolves 50 parallel calls with their own results"],
    "async.Promises / TestObjectSwiftKotlin / calculateFibonacciAsync(0) resolves to 0n": cases2["Promises / TestObjectSwiftKotlin / calculateFibonacciAsync(0) resolves to 0n"],
    "async.Promises / TestObjectSwiftKotlin / calculateFibonacciAsync(1) resolves to 1n": cases2["Promises / TestObjectSwiftKotlin / calculateFibonacciAsync(1) resolves to 1n"],
    "async.Promises / TestObjectSwiftKotlin / calculateFibonacciAsync(10) resolves to 55n": cases2["Promises / TestObjectSwiftKotlin / calculateFibonacciAsync(10) resolves to 55n"],
    "async.Promises / TestObjectSwiftKotlin / calculateFibonacciSync(10) returns 55n": cases2["Promises / TestObjectSwiftKotlin / calculateFibonacciSync(10) returns 55n"],
    "async.Promises / TestObjectSwiftKotlin / promiseReturnsInstantly() resolves to 55": cases2["Promises / TestObjectSwiftKotlin / promiseReturnsInstantly() resolves to 55"],
    "async.Promises / TestObjectSwiftKotlin / promiseReturnsInstantlyAsync() resolves 100 parallel calls": cases2["Promises / TestObjectSwiftKotlin / promiseReturnsInstantlyAsync() resolves 100 parallel calls"],
    "async.Promises / TestObjectSwiftKotlin / promiseReturnsInstantlyAsync() resolves to 55": cases2["Promises / TestObjectSwiftKotlin / promiseReturnsInstantlyAsync() resolves to 55"],
    "async.Promises / TestObjectSwiftKotlin / promiseThatResolvesToUndefined() resolves to undefined": cases2["Promises / TestObjectSwiftKotlin / promiseThatResolvesToUndefined() resolves to undefined"],
    "async.Promises / TestObjectSwiftKotlin / promiseThatResolvesVoidInstantly() resolves to undefined": cases2["Promises / TestObjectSwiftKotlin / promiseThatResolvesVoidInstantly() resolves to undefined"],
    "async.Promises / TestObjectSwiftKotlin / promiseThrows() rejects": cases2["Promises / TestObjectSwiftKotlin / promiseThrows() rejects"],
    "async.Promises / TestObjectSwiftKotlin / wait(...) does not block the JS thread": cases2["Promises / TestObjectSwiftKotlin / wait(...) does not block the JS thread"],
    "async.Promises / TestObjectSwiftKotlin / wait(0.1) resolves": cases2["Promises / TestObjectSwiftKotlin / wait(0.1) resolves"],
    "async.Promises / TestObjectSwiftKotlin / wait(0.5) twice runs in parallel": cases2["Promises / TestObjectSwiftKotlin / wait(0.5) twice runs in parallel"],
    "async.Promises under parallel load / TestObjectCpp / newTestObjectAsync() resolves HybridObjects under parallel load": cases2["Promises under parallel load / TestObjectCpp / newTestObjectAsync() resolves HybridObjects under parallel load"],
    "async.Promises under parallel load / TestObjectSwiftKotlin / newTestObjectAsync() resolves HybridObjects under parallel load": cases2["Promises under parallel load / TestObjectSwiftKotlin / newTestObjectAsync() resolves HybridObjects under parallel load"],
    "async.Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) calls the JS callback synchronously": cases2["Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) calls the JS callback synchronously"],
    "async.Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) returns the result of the JS callback": cases2["Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) returns the result of the JS callback"],
    "async.Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) roundtrips -1": cases2["Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) roundtrips -1"],
    "async.Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) roundtrips -9223372036854775808": cases2["Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) roundtrips -9223372036854775808"],
    "async.Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) roundtrips 0": cases2["Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) roundtrips 0"],
    "async.Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) roundtrips 9223372036854775807": cases2["Sync callbacks / TestObjectCpp / bounceSyncInt64Callback(...) roundtrips 9223372036854775807"],
    "async.Sync callbacks / TestObjectCpp / callbackSync(...) calls the callback synchronously": cases2["Sync callbacks / TestObjectCpp / callbackSync(...) calls the callback synchronously"],
    "async.Sync callbacks / TestObjectCpp / callbackSync(...) calls the callback without arguments": cases2["Sync callbacks / TestObjectCpp / callbackSync(...) calls the callback without arguments"],
    "async.Sync callbacks / TestObjectCpp / callbackSync(...) rethrows the JS error with the method name": cases2["Sync callbacks / TestObjectCpp / callbackSync(...) rethrows the JS error with the method name"],
    "async.Sync callbacks / TestObjectCpp / callbackSync(...) returns a fractional result unchanged": cases2["Sync callbacks / TestObjectCpp / callbackSync(...) returns a fractional result unchanged"],
    "async.Sync callbacks / TestObjectCpp / getSyncNumberCallback() function throws when called with an argument": cases2["Sync callbacks / TestObjectCpp / getSyncNumberCallback() function throws when called with an argument"],
    "async.Sync callbacks / TestObjectCpp / getSyncNumberCallback() returns a callback that returns 55": cases2["Sync callbacks / TestObjectCpp / getSyncNumberCallback() returns a callback that returns 55"],
    "async.Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) calls the JS callback synchronously": cases2["Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) calls the JS callback synchronously"],
    "async.Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) returns the result of the JS callback": cases2["Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) returns the result of the JS callback"],
    "async.Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) roundtrips -1": cases2["Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) roundtrips -1"],
    "async.Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) roundtrips -9223372036854775808": cases2["Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) roundtrips -9223372036854775808"],
    "async.Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) roundtrips 0": cases2["Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) roundtrips 0"],
    "async.Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) roundtrips 9223372036854775807": cases2["Sync callbacks / TestObjectSwiftKotlin / bounceSyncInt64Callback(...) roundtrips 9223372036854775807"],
    "async.Sync callbacks / TestObjectSwiftKotlin / callbackSync(...) calls the callback synchronously": cases2["Sync callbacks / TestObjectSwiftKotlin / callbackSync(...) calls the callback synchronously"],
    "async.Sync callbacks / TestObjectSwiftKotlin / callbackSync(...) calls the callback without arguments": cases2["Sync callbacks / TestObjectSwiftKotlin / callbackSync(...) calls the callback without arguments"],
    "async.Sync callbacks / TestObjectSwiftKotlin / callbackSync(...) rethrows the JS error with the method name": cases2["Sync callbacks / TestObjectSwiftKotlin / callbackSync(...) rethrows the JS error with the method name"],
    "async.Sync callbacks / TestObjectSwiftKotlin / callbackSync(...) returns a fractional result unchanged": cases2["Sync callbacks / TestObjectSwiftKotlin / callbackSync(...) returns a fractional result unchanged"],
    "async.Sync callbacks / TestObjectSwiftKotlin / getSyncNumberCallback() function throws when called with an argument": cases2["Sync callbacks / TestObjectSwiftKotlin / getSyncNumberCallback() function throws when called with an argument"],
    "async.Sync callbacks / TestObjectSwiftKotlin / getSyncNumberCallback() returns a callback that returns 55": cases2["Sync callbacks / TestObjectSwiftKotlin / getSyncNumberCallback() returns a callback that returns 55"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAndForget keeps working after the JS callback throws": cases3["Callback conventions / TestObjectCpp / callAndForget keeps working after the JS callback throws"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAndForget of a throwing native callback does not throw": cases3["Callback conventions / TestObjectCpp / callAndForget of a throwing native callback does not throw"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAndForget runs the JS callback after the native method returns": cases3["Callback conventions / TestObjectCpp / callAndForget runs the JS callback after the native method returns"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAsync awaited from a native background task rejects when the JS callback throws": cases3["Callback conventions / TestObjectCpp / callAsync awaited from a native background task rejects when the JS callback throws"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAsync can be awaited from a native background task": cases3["Callback conventions / TestObjectCpp / callAsync can be awaited from a native background task"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAsync converts boolean arguments and results": cases3["Callback conventions / TestObjectCpp / callAsync converts boolean arguments and results"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAsync of a native callback resolves with its result": cases3["Callback conventions / TestObjectCpp / callAsync of a native callback resolves with its result"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAsync of a throwing native callback rejects": cases3["Callback conventions / TestObjectCpp / callAsync of a throwing native callback rejects"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAsync of a void callback rejects when the JS callback throws": cases3["Callback conventions / TestObjectCpp / callAsync of a void callback rejects when the JS callback throws"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAsync of a void callback resolves after the JS callback ran": cases3["Callback conventions / TestObjectCpp / callAsync of a void callback resolves after the JS callback ran"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAsync rejects when the JS callback throws": cases3["Callback conventions / TestObjectCpp / callAsync rejects when the JS callback throws"],
    "callback-conventions.Callback conventions / TestObjectCpp / callAsync runs the JS callback after the native method returns": cases3["Callback conventions / TestObjectCpp / callAsync runs the JS callback after the native method returns"],
    "callback-conventions.Callback conventions / TestObjectCpp / callSync runs the JS callback before the native method returns": cases3["Callback conventions / TestObjectCpp / callSync runs the JS callback before the native method returns"],
    "callback-conventions.Callback conventions / TestObjectCpp / callSync throws the JS error to the native caller": cases3["Callback conventions / TestObjectCpp / callSync throws the JS error to the native caller"],
    "callback-conventions.Callback conventions / TestObjectCpp / InlineCallback can be called inline and then escaped": cases3["Callback conventions / TestObjectCpp / InlineCallback can be called inline and then escaped"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAndForget keeps working after the JS callback throws": cases3["Callback conventions / TestObjectSwiftKotlin / callAndForget keeps working after the JS callback throws"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAndForget of a throwing native callback does not throw": cases3["Callback conventions / TestObjectSwiftKotlin / callAndForget of a throwing native callback does not throw"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAndForget runs the JS callback after the native method returns": cases3["Callback conventions / TestObjectSwiftKotlin / callAndForget runs the JS callback after the native method returns"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAsync awaited from a native background task rejects when the JS callback throws": cases3["Callback conventions / TestObjectSwiftKotlin / callAsync awaited from a native background task rejects when the JS callback throws"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAsync can be awaited from a native background task": cases3["Callback conventions / TestObjectSwiftKotlin / callAsync can be awaited from a native background task"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAsync converts boolean arguments and results": cases3["Callback conventions / TestObjectSwiftKotlin / callAsync converts boolean arguments and results"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAsync of a native callback resolves with its result": cases3["Callback conventions / TestObjectSwiftKotlin / callAsync of a native callback resolves with its result"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAsync of a throwing native callback rejects": cases3["Callback conventions / TestObjectSwiftKotlin / callAsync of a throwing native callback rejects"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAsync of a void callback rejects when the JS callback throws": cases3["Callback conventions / TestObjectSwiftKotlin / callAsync of a void callback rejects when the JS callback throws"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAsync of a void callback resolves after the JS callback ran": cases3["Callback conventions / TestObjectSwiftKotlin / callAsync of a void callback resolves after the JS callback ran"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAsync rejects when the JS callback throws": cases3["Callback conventions / TestObjectSwiftKotlin / callAsync rejects when the JS callback throws"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callAsync runs the JS callback after the native method returns": cases3["Callback conventions / TestObjectSwiftKotlin / callAsync runs the JS callback after the native method returns"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callSync runs the JS callback before the native method returns": cases3["Callback conventions / TestObjectSwiftKotlin / callSync runs the JS callback before the native method returns"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / callSync throws the JS error to the native caller": cases3["Callback conventions / TestObjectSwiftKotlin / callSync throws the JS error to the native caller"],
    "callback-conventions.Callback conventions / TestObjectSwiftKotlin / InlineCallback can be called inline and then escaped": cases3["Callback conventions / TestObjectSwiftKotlin / InlineCallback can be called inline and then escaped"],
    "collections.AnyJSON / TestObjectCpp / copyAnyMap(...) rejects a map containing bigint": cases4["AnyJSON / TestObjectCpp / copyAnyMap(...) rejects a map containing bigint"],
    "collections.AnyJSON / TestObjectCpp / createMap() contains every value type": cases4["AnyJSON / TestObjectCpp / createMap() contains every value type"],
    "collections.AnyJSON / TestObjectCpp / createMap().array contains every value type": cases4["AnyJSON / TestObjectCpp / createMap().array contains every value type"],
    "collections.AnyJSON / TestObjectCpp / createMap().object contains every value type": cases4["AnyJSON / TestObjectCpp / createMap().object contains every value type"],
    "collections.AnyJSON / TestObjectCpp / getMapKeys(...) returns all keys": cases4["AnyJSON / TestObjectCpp / getMapKeys(...) returns all keys"],
    "collections.AnyJSON / TestObjectCpp / mapRoundtrip(...) returns an equal map": cases4["AnyJSON / TestObjectCpp / mapRoundtrip(...) returns an equal map"],
    "collections.AnyJSON / TestObjectCpp / mergeMaps(...) merges both maps": cases4["AnyJSON / TestObjectCpp / mergeMaps(...) merges both maps"],
    "collections.AnyJSON / TestObjectSwiftKotlin / copyAnyMap(...) rejects a map containing bigint": cases4["AnyJSON / TestObjectSwiftKotlin / copyAnyMap(...) rejects a map containing bigint"],
    "collections.AnyJSON / TestObjectSwiftKotlin / createMap() contains every value type": cases4["AnyJSON / TestObjectSwiftKotlin / createMap() contains every value type"],
    "collections.AnyJSON / TestObjectSwiftKotlin / createMap().array contains every value type": cases4["AnyJSON / TestObjectSwiftKotlin / createMap().array contains every value type"],
    "collections.AnyJSON / TestObjectSwiftKotlin / createMap().object contains every value type": cases4["AnyJSON / TestObjectSwiftKotlin / createMap().object contains every value type"],
    "collections.AnyJSON / TestObjectSwiftKotlin / getMapKeys(...) returns all keys": cases4["AnyJSON / TestObjectSwiftKotlin / getMapKeys(...) returns all keys"],
    "collections.AnyJSON / TestObjectSwiftKotlin / mapRoundtrip(...) returns an equal map": cases4["AnyJSON / TestObjectSwiftKotlin / mapRoundtrip(...) returns an equal map"],
    "collections.AnyJSON / TestObjectSwiftKotlin / mergeMaps(...) merges both maps": cases4["AnyJSON / TestObjectSwiftKotlin / mergeMaps(...) merges both maps"],
    "collections.AnyJSON keys / TestObjectCpp / copyAnyMap(...) returns {} for an empty map": cases4["AnyJSON keys / TestObjectCpp / copyAnyMap(...) returns {} for an empty map"],
    "collections.AnyJSON keys / TestObjectCpp / getMapKeys(...) returns [] for an empty map": cases4["AnyJSON keys / TestObjectCpp / getMapKeys(...) returns [] for an empty map"],
    "collections.AnyJSON keys / TestObjectCpp / getMapKeys(...) returns each of 1,000 keys once": cases4["AnyJSON keys / TestObjectCpp / getMapKeys(...) returns each of 1,000 keys once"],
    "collections.AnyJSON keys / TestObjectCpp / mapRoundtrip(...) keeps 1,000 keys": cases4["AnyJSON keys / TestObjectCpp / mapRoundtrip(...) keeps 1,000 keys"],
    "collections.AnyJSON keys / TestObjectCpp / mapRoundtrip(...) keeps an empty string key": cases4["AnyJSON keys / TestObjectCpp / mapRoundtrip(...) keeps an empty string key"],
    "collections.AnyJSON keys / TestObjectCpp / mapRoundtrip(...) keeps numeric keys": cases4["AnyJSON keys / TestObjectCpp / mapRoundtrip(...) keeps numeric keys"],
    "collections.AnyJSON keys / TestObjectCpp / mapRoundtrip(...) keeps unicode keys": cases4["AnyJSON keys / TestObjectCpp / mapRoundtrip(...) keeps unicode keys"],
    "collections.AnyJSON keys / TestObjectCpp / mapRoundtrip(...) returns {} for an empty map": cases4["AnyJSON keys / TestObjectCpp / mapRoundtrip(...) returns {} for an empty map"],
    "collections.AnyJSON keys / TestObjectSwiftKotlin / copyAnyMap(...) returns {} for an empty map": cases4["AnyJSON keys / TestObjectSwiftKotlin / copyAnyMap(...) returns {} for an empty map"],
    "collections.AnyJSON keys / TestObjectSwiftKotlin / getMapKeys(...) returns [] for an empty map": cases4["AnyJSON keys / TestObjectSwiftKotlin / getMapKeys(...) returns [] for an empty map"],
    "collections.AnyJSON keys / TestObjectSwiftKotlin / getMapKeys(...) returns each of 1,000 keys once": cases4["AnyJSON keys / TestObjectSwiftKotlin / getMapKeys(...) returns each of 1,000 keys once"],
    "collections.AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) keeps 1,000 keys": cases4["AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) keeps 1,000 keys"],
    "collections.AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) keeps an empty string key": cases4["AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) keeps an empty string key"],
    "collections.AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) keeps numeric keys": cases4["AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) keeps numeric keys"],
    "collections.AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) keeps unicode keys": cases4["AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) keeps unicode keys"],
    "collections.AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) returns {} for an empty map": cases4["AnyJSON keys / TestObjectSwiftKotlin / mapRoundtrip(...) returns {} for an empty map"],
    "collections.AnyJSON merging / TestObjectCpp / mergeMaps(...) prefers values of the second map": cases4["AnyJSON merging / TestObjectCpp / mergeMaps(...) prefers values of the second map"],
    "collections.AnyJSON merging / TestObjectCpp / mergeMaps(...) replaces a value with one of a different type": cases4["AnyJSON merging / TestObjectCpp / mergeMaps(...) replaces a value with one of a different type"],
    "collections.AnyJSON merging / TestObjectCpp / mergeMaps(...) replaces nested objects instead of merging them": cases4["AnyJSON merging / TestObjectCpp / mergeMaps(...) replaces nested objects instead of merging them"],
    "collections.AnyJSON merging / TestObjectCpp / mergeMaps(...) returns {} for two empty maps": cases4["AnyJSON merging / TestObjectCpp / mergeMaps(...) returns {} for two empty maps"],
    "collections.AnyJSON merging / TestObjectCpp / mergeMaps(...) returns the first map for an empty second map": cases4["AnyJSON merging / TestObjectCpp / mergeMaps(...) returns the first map for an empty second map"],
    "collections.AnyJSON merging / TestObjectCpp / mergeMaps(...) returns the second map for an empty first map": cases4["AnyJSON merging / TestObjectCpp / mergeMaps(...) returns the second map for an empty first map"],
    "collections.AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) prefers values of the second map": cases4["AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) prefers values of the second map"],
    "collections.AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) replaces a value with one of a different type": cases4["AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) replaces a value with one of a different type"],
    "collections.AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) replaces nested objects instead of merging them": cases4["AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) replaces nested objects instead of merging them"],
    "collections.AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) returns {} for two empty maps": cases4["AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) returns {} for two empty maps"],
    "collections.AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) returns the first map for an empty second map": cases4["AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) returns the first map for an empty second map"],
    "collections.AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) returns the second map for an empty first map": cases4["AnyJSON merging / TestObjectSwiftKotlin / mergeMaps(...) returns the second map for an empty first map"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) accepts a number": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) accepts a number"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) converts functions and symbols in arrays to null": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) converts functions and symbols in arrays to null"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) converts nonfinite numbers to null": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) converts nonfinite numbers to null"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) converts undefined array elements to null": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) converts undefined array elements to null"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) omits function object properties": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) omits function object properties"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) omits symbol object properties": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) omits symbol object properties"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) omits undefined object properties": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) omits undefined object properties"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) rejects a bigint beyond int64": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) rejects a bigint beyond int64"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) rejects circular arrays": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) rejects circular arrays"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) rejects circular objects": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) rejects circular objects"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) rejects top-level undefined, functions and symbols": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) rejects top-level undefined, functions and symbols"],
    "collections.AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) serializes ArrayBuffer values as empty objects": cases4["AnyJSON serialization / TestObjectCpp / mapRoundtrip(...) serializes ArrayBuffer values as empty objects"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) accepts a number": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) accepts a number"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) converts functions and symbols in arrays to null": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) converts functions and symbols in arrays to null"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) converts nonfinite numbers to null": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) converts nonfinite numbers to null"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) converts undefined array elements to null": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) converts undefined array elements to null"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) omits function object properties": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) omits function object properties"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) omits symbol object properties": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) omits symbol object properties"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) omits undefined object properties": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) omits undefined object properties"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) rejects a bigint beyond int64": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) rejects a bigint beyond int64"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) rejects circular arrays": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) rejects circular arrays"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) rejects circular objects": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) rejects circular objects"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) rejects top-level undefined, functions and symbols": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) rejects top-level undefined, functions and symbols"],
    "collections.AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) serializes ArrayBuffer values as empty objects": cases4["AnyJSON serialization / TestObjectSwiftKotlin / mapRoundtrip(...) serializes ArrayBuffer values as empty objects"],
    "collections.AnyJSON values / TestObjectCpp / copyAnyMap(...) keeps nested objects and arrays": cases4["AnyJSON values / TestObjectCpp / copyAnyMap(...) keeps nested objects and arrays"],
    "collections.AnyJSON values / TestObjectCpp / copyAnyMap(...) keeps null inside arrays": cases4["AnyJSON values / TestObjectCpp / copyAnyMap(...) keeps null inside arrays"],
    "collections.AnyJSON values / TestObjectCpp / copyAnyMap(...) keeps null inside objects": cases4["AnyJSON values / TestObjectCpp / copyAnyMap(...) keeps null inside objects"],
    "collections.AnyJSON values / TestObjectCpp / copyAnyMap(...) rejects the int64 boundaries as bigints": cases4["AnyJSON values / TestObjectCpp / copyAnyMap(...) rejects the int64 boundaries as bigints"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a empty array value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a empty array value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a empty object value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a empty object value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a empty string value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a empty string value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a false value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a false value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a fractional number value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a fractional number value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a integer number value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a integer number value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a null value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a null value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a string value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a string value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a true value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps a true value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps nested objects and arrays": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps nested objects and arrays"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps null inside arrays": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps null inside arrays"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps null inside objects": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps null inside objects"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps numbers beyond 2^53 as numbers": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) keeps numbers beyond 2^53 as numbers"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) rejects a bigint value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) rejects a bigint value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) rejects a negative bigint value": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) rejects a negative bigint value"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) rejects the int64 boundaries as bigints": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) rejects the int64 boundaries as bigints"],
    "collections.AnyJSON values / TestObjectCpp / mapRoundtrip(...) returns a new object": cases4["AnyJSON values / TestObjectCpp / mapRoundtrip(...) returns a new object"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / copyAnyMap(...) keeps nested objects and arrays": cases4["AnyJSON values / TestObjectSwiftKotlin / copyAnyMap(...) keeps nested objects and arrays"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / copyAnyMap(...) keeps null inside arrays": cases4["AnyJSON values / TestObjectSwiftKotlin / copyAnyMap(...) keeps null inside arrays"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / copyAnyMap(...) keeps null inside objects": cases4["AnyJSON values / TestObjectSwiftKotlin / copyAnyMap(...) keeps null inside objects"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / copyAnyMap(...) rejects the int64 boundaries as bigints": cases4["AnyJSON values / TestObjectSwiftKotlin / copyAnyMap(...) rejects the int64 boundaries as bigints"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a empty array value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a empty array value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a empty object value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a empty object value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a empty string value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a empty string value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a false value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a false value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a fractional number value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a fractional number value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a integer number value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a integer number value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a null value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a null value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a string value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a string value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a true value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps a true value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps nested objects and arrays": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps nested objects and arrays"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps null inside arrays": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps null inside arrays"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps null inside objects": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps null inside objects"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps numbers beyond 2^53 as numbers": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) keeps numbers beyond 2^53 as numbers"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) rejects a bigint value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) rejects a bigint value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) rejects a negative bigint value": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) rejects a negative bigint value"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) rejects the int64 boundaries as bigints": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) rejects the int64 boundaries as bigints"],
    "collections.AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) returns a new object": cases4["AnyJSON values / TestObjectSwiftKotlin / mapRoundtrip(...) returns a new object"],
    "collections.Array conversion errors / TestObjectCpp / bounceEnums(...) rejects a number element": cases4["Array conversion errors / TestObjectCpp / bounceEnums(...) rejects a number element"],
    "collections.Array conversion errors / TestObjectCpp / bounceEnums(...) rejects an unknown enum value": cases4["Array conversion errors / TestObjectCpp / bounceEnums(...) rejects an unknown enum value"],
    "collections.Array conversion errors / TestObjectCpp / bounceFunctions(...) rejects a non-function element": cases4["Array conversion errors / TestObjectCpp / bounceFunctions(...) rejects a non-function element"],
    "collections.Array conversion errors / TestObjectCpp / bounceNestedArray(...) rejects a struct instead of an inner array": cases4["Array conversion errors / TestObjectCpp / bounceNestedArray(...) rejects a struct instead of an inner array"],
    "collections.Array conversion errors / TestObjectCpp / bounceNulls(...) rejects undefined elements": cases4["Array conversion errors / TestObjectCpp / bounceNulls(...) rejects undefined elements"],
    "collections.Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects a bigint element": cases4["Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects a bigint element"],
    "collections.Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects a number": cases4["Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects a number"],
    "collections.Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects a string element": cases4["Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects a string element"],
    "collections.Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects a typed array": cases4["Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects a typed array"],
    "collections.Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects an array-like object": cases4["Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects an array-like object"],
    "collections.Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects undefined": cases4["Array conversion errors / TestObjectCpp / bounceNumbers(...) rejects undefined"],
    "collections.Array conversion errors / TestObjectCpp / bounceOptionalNulls(...) rejects a number element": cases4["Array conversion errors / TestObjectCpp / bounceOptionalNulls(...) rejects a number element"],
    "collections.Array conversion errors / TestObjectCpp / bounceOptionals(...) rejects null elements": cases4["Array conversion errors / TestObjectCpp / bounceOptionals(...) rejects null elements"],
    "collections.Array conversion errors / TestObjectCpp / bounceStrings(...) rejects a null element": cases4["Array conversion errors / TestObjectCpp / bounceStrings(...) rejects a null element"],
    "collections.Array conversion errors / TestObjectCpp / bounceStrings(...) rejects a number element": cases4["Array conversion errors / TestObjectCpp / bounceStrings(...) rejects a number element"],
    "collections.Array conversion errors / TestObjectCpp / bounceStructs(...) rejects a non-object element": cases4["Array conversion errors / TestObjectCpp / bounceStructs(...) rejects a non-object element"],
    "collections.Array conversion errors / TestObjectCpp / bounceStructs(...) rejects an element with a missing field": cases4["Array conversion errors / TestObjectCpp / bounceStructs(...) rejects an element with a missing field"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceEnums(...) rejects a number element": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceEnums(...) rejects a number element"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceEnums(...) rejects an unknown enum value": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceEnums(...) rejects an unknown enum value"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceFunctions(...) rejects a non-function element": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceFunctions(...) rejects a non-function element"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceNestedArray(...) rejects a struct instead of an inner array": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceNestedArray(...) rejects a struct instead of an inner array"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceNulls(...) rejects undefined elements": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceNulls(...) rejects undefined elements"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects a bigint element": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects a bigint element"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects a number": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects a number"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects a string element": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects a string element"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects a typed array": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects a typed array"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects an array-like object": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects an array-like object"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects undefined": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceNumbers(...) rejects undefined"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceOptionalNulls(...) rejects a number element": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceOptionalNulls(...) rejects a number element"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceOptionals(...) rejects null elements": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceOptionals(...) rejects null elements"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceStrings(...) rejects a null element": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceStrings(...) rejects a null element"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceStrings(...) rejects a number element": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceStrings(...) rejects a number element"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceStructs(...) rejects a non-object element": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceStructs(...) rejects a non-object element"],
    "collections.Array conversion errors / TestObjectSwiftKotlin / bounceStructs(...) rejects an element with a missing field": cases4["Array conversion errors / TestObjectSwiftKotlin / bounceStructs(...) rejects an element with a missing field"],
    "collections.Array values / TestObjectCpp / bounceEnums(...) keeps duplicates and their order": cases4["Array values / TestObjectCpp / bounceEnums(...) keeps duplicates and their order"],
    "collections.Array values / TestObjectCpp / bounceNumbers(...) keeps -0": cases4["Array values / TestObjectCpp / bounceNumbers(...) keeps -0"],
    "collections.Array values / TestObjectCpp / bounceNumbers(...) keeps extreme doubles": cases4["Array values / TestObjectCpp / bounceNumbers(...) keeps extreme doubles"],
    "collections.Array values / TestObjectCpp / bounceNumbers(...) keeps NaN and Infinity": cases4["Array values / TestObjectCpp / bounceNumbers(...) keeps NaN and Infinity"],
    "collections.Array values / TestObjectCpp / bounceNumbers(...) returns a new array": cases4["Array values / TestObjectCpp / bounceNumbers(...) returns a new array"],
    "collections.Array values / TestObjectCpp / bounceNumbers(...) returns all 10,000 numbers": cases4["Array values / TestObjectCpp / bounceNumbers(...) returns all 10,000 numbers"],
    "collections.Array values / TestObjectCpp / bounceOptionals(...) keeps an array of only undefined": cases4["Array values / TestObjectCpp / bounceOptionals(...) keeps an array of only undefined"],
    "collections.Array values / TestObjectCpp / bounceStrings(...) keeps a 100,000 character string": cases4["Array values / TestObjectCpp / bounceStrings(...) keeps a 100,000 character string"],
    "collections.Array values / TestObjectCpp / bounceStrings(...) keeps empty strings": cases4["Array values / TestObjectCpp / bounceStrings(...) keeps empty strings"],
    "collections.Array values / TestObjectCpp / bounceStrings(...) keeps NUL characters": cases4["Array values / TestObjectCpp / bounceStrings(...) keeps NUL characters"],
    "collections.Array values / TestObjectCpp / bounceStrings(...) returns all 10,000 strings": cases4["Array values / TestObjectCpp / bounceStrings(...) returns all 10,000 strings"],
    "collections.Array values / TestObjectCpp / bounceStructs(...) drops unknown keys of each element": cases4["Array values / TestObjectCpp / bounceStructs(...) drops unknown keys of each element"],
    "collections.Array values / TestObjectCpp / bounceStructs(...) returns all 1,000 structs": cases4["Array values / TestObjectCpp / bounceStructs(...) returns all 1,000 structs"],
    "collections.Array values / TestObjectSwiftKotlin / bounceEnums(...) keeps duplicates and their order": cases4["Array values / TestObjectSwiftKotlin / bounceEnums(...) keeps duplicates and their order"],
    "collections.Array values / TestObjectSwiftKotlin / bounceNumbers(...) keeps -0": cases4["Array values / TestObjectSwiftKotlin / bounceNumbers(...) keeps -0"],
    "collections.Array values / TestObjectSwiftKotlin / bounceNumbers(...) keeps extreme doubles": cases4["Array values / TestObjectSwiftKotlin / bounceNumbers(...) keeps extreme doubles"],
    "collections.Array values / TestObjectSwiftKotlin / bounceNumbers(...) keeps NaN and Infinity": cases4["Array values / TestObjectSwiftKotlin / bounceNumbers(...) keeps NaN and Infinity"],
    "collections.Array values / TestObjectSwiftKotlin / bounceNumbers(...) returns a new array": cases4["Array values / TestObjectSwiftKotlin / bounceNumbers(...) returns a new array"],
    "collections.Array values / TestObjectSwiftKotlin / bounceNumbers(...) returns all 10,000 numbers": cases4["Array values / TestObjectSwiftKotlin / bounceNumbers(...) returns all 10,000 numbers"],
    "collections.Array values / TestObjectSwiftKotlin / bounceOptionals(...) keeps an array of only undefined": cases4["Array values / TestObjectSwiftKotlin / bounceOptionals(...) keeps an array of only undefined"],
    "collections.Array values / TestObjectSwiftKotlin / bounceStrings(...) keeps a 100,000 character string": cases4["Array values / TestObjectSwiftKotlin / bounceStrings(...) keeps a 100,000 character string"],
    "collections.Array values / TestObjectSwiftKotlin / bounceStrings(...) keeps empty strings": cases4["Array values / TestObjectSwiftKotlin / bounceStrings(...) keeps empty strings"],
    "collections.Array values / TestObjectSwiftKotlin / bounceStrings(...) keeps NUL characters": cases4["Array values / TestObjectSwiftKotlin / bounceStrings(...) keeps NUL characters"],
    "collections.Array values / TestObjectSwiftKotlin / bounceStrings(...) returns all 10,000 strings": cases4["Array values / TestObjectSwiftKotlin / bounceStrings(...) returns all 10,000 strings"],
    "collections.Array values / TestObjectSwiftKotlin / bounceStructs(...) drops unknown keys of each element": cases4["Array values / TestObjectSwiftKotlin / bounceStructs(...) drops unknown keys of each element"],
    "collections.Array values / TestObjectSwiftKotlin / bounceStructs(...) returns all 1,000 structs": cases4["Array values / TestObjectSwiftKotlin / bounceStructs(...) returns all 1,000 structs"],
    "collections.Arrays / TestObjectCpp / bounceEnums(...) returns the same enum values": cases4["Arrays / TestObjectCpp / bounceEnums(...) returns the same enum values"],
    "collections.Arrays / TestObjectCpp / bounceNestedArray(...) returns the same nested arrays": cases4["Arrays / TestObjectCpp / bounceNestedArray(...) returns the same nested arrays"],
    "collections.Arrays / TestObjectCpp / bounceNulls(...) keeps null elements": cases4["Arrays / TestObjectCpp / bounceNulls(...) keeps null elements"],
    "collections.Arrays / TestObjectCpp / bounceNumbers(...) returns the same numbers": cases4["Arrays / TestObjectCpp / bounceNumbers(...) returns the same numbers"],
    "collections.Arrays / TestObjectCpp / bounceOptionalNulls(...) keeps null and undefined elements": cases4["Arrays / TestObjectCpp / bounceOptionalNulls(...) keeps null and undefined elements"],
    "collections.Arrays / TestObjectCpp / bounceOptionals(...) keeps undefined elements": cases4["Arrays / TestObjectCpp / bounceOptionals(...) keeps undefined elements"],
    "collections.Arrays / TestObjectCpp / bounceStrings(...) returns the same simple strings": cases4["Arrays / TestObjectCpp / bounceStrings(...) returns the same simple strings"],
    "collections.Arrays / TestObjectCpp / bounceStrings(...) returns the same unicode/emoji strings": cases4["Arrays / TestObjectCpp / bounceStrings(...) returns the same unicode/emoji strings"],
    "collections.Arrays / TestObjectCpp / bounceStructs(...) returns the same structs": cases4["Arrays / TestObjectCpp / bounceStructs(...) returns the same structs"],
    "collections.Arrays / TestObjectSwiftKotlin / bounceEnums(...) returns the same enum values": cases4["Arrays / TestObjectSwiftKotlin / bounceEnums(...) returns the same enum values"],
    "collections.Arrays / TestObjectSwiftKotlin / bounceNestedArray(...) returns the same nested arrays": cases4["Arrays / TestObjectSwiftKotlin / bounceNestedArray(...) returns the same nested arrays"],
    "collections.Arrays / TestObjectSwiftKotlin / bounceNulls(...) keeps null elements": cases4["Arrays / TestObjectSwiftKotlin / bounceNulls(...) keeps null elements"],
    "collections.Arrays / TestObjectSwiftKotlin / bounceNumbers(...) returns the same numbers": cases4["Arrays / TestObjectSwiftKotlin / bounceNumbers(...) returns the same numbers"],
    "collections.Arrays / TestObjectSwiftKotlin / bounceOptionalNulls(...) keeps null and undefined elements": cases4["Arrays / TestObjectSwiftKotlin / bounceOptionalNulls(...) keeps null and undefined elements"],
    "collections.Arrays / TestObjectSwiftKotlin / bounceOptionals(...) keeps undefined elements": cases4["Arrays / TestObjectSwiftKotlin / bounceOptionals(...) keeps undefined elements"],
    "collections.Arrays / TestObjectSwiftKotlin / bounceStrings(...) returns the same simple strings": cases4["Arrays / TestObjectSwiftKotlin / bounceStrings(...) returns the same simple strings"],
    "collections.Arrays / TestObjectSwiftKotlin / bounceStrings(...) returns the same unicode/emoji strings": cases4["Arrays / TestObjectSwiftKotlin / bounceStrings(...) returns the same unicode/emoji strings"],
    "collections.Arrays / TestObjectSwiftKotlin / bounceStructs(...) returns the same structs": cases4["Arrays / TestObjectSwiftKotlin / bounceStructs(...) returns the same structs"],
    "collections.Arrays of complex types / TestObjectCpp / bounceArrayBuffers(...) returns ArrayBuffers with the same bytes": cases4["Arrays of complex types / TestObjectCpp / bounceArrayBuffers(...) returns ArrayBuffers with the same bytes"],
    "collections.Arrays of complex types / TestObjectCpp / bounceFunctions(...) returns callable functions": cases4["Arrays of complex types / TestObjectCpp / bounceFunctions(...) returns callable functions"],
    "collections.Arrays of complex types / TestObjectCpp / bounceHybridObjects(...) returns the same HybridObjects in order": cases4["Arrays of complex types / TestObjectCpp / bounceHybridObjects(...) returns the same HybridObjects in order"],
    "collections.Arrays of complex types / TestObjectCpp / bounceMaps(...) returns the same maps": cases4["Arrays of complex types / TestObjectCpp / bounceMaps(...) returns the same maps"],
    "collections.Arrays of complex types / TestObjectCpp / bouncePromises(...) returns promises with the same results": cases4["Arrays of complex types / TestObjectCpp / bouncePromises(...) returns promises with the same results"],
    "collections.Arrays of complex types / TestObjectCpp / complexEnumCallback(...) calls back with the same enum array": cases4["Arrays of complex types / TestObjectCpp / complexEnumCallback(...) calls back with the same enum array"],
    "collections.Arrays of complex types / TestObjectSwiftKotlin / bounceArrayBuffers(...) returns ArrayBuffers with the same bytes": cases4["Arrays of complex types / TestObjectSwiftKotlin / bounceArrayBuffers(...) returns ArrayBuffers with the same bytes"],
    "collections.Arrays of complex types / TestObjectSwiftKotlin / bounceFunctions(...) returns callable functions": cases4["Arrays of complex types / TestObjectSwiftKotlin / bounceFunctions(...) returns callable functions"],
    "collections.Arrays of complex types / TestObjectSwiftKotlin / bounceHybridObjects(...) returns the same HybridObjects in order": cases4["Arrays of complex types / TestObjectSwiftKotlin / bounceHybridObjects(...) returns the same HybridObjects in order"],
    "collections.Arrays of complex types / TestObjectSwiftKotlin / bounceMaps(...) returns the same maps": cases4["Arrays of complex types / TestObjectSwiftKotlin / bounceMaps(...) returns the same maps"],
    "collections.Arrays of complex types / TestObjectSwiftKotlin / bouncePromises(...) returns promises with the same results": cases4["Arrays of complex types / TestObjectSwiftKotlin / bouncePromises(...) returns promises with the same results"],
    "collections.Arrays of complex types / TestObjectSwiftKotlin / complexEnumCallback(...) calls back with the same enum array": cases4["Arrays of complex types / TestObjectSwiftKotlin / complexEnumCallback(...) calls back with the same enum array"],
    "collections.Empty arrays / TestObjectCpp / bounceArrayBuffers(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceArrayBuffers(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceEnums(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceEnums(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceFunctions(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceFunctions(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceHybridObjects(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceHybridObjects(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceMaps(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceMaps(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceNestedArray(...) keeps empty inner arrays": cases4["Empty arrays / TestObjectCpp / bounceNestedArray(...) keeps empty inner arrays"],
    "collections.Empty arrays / TestObjectCpp / bounceNestedArray(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceNestedArray(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceNulls(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceNulls(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceNumbers(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceNumbers(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceOptionalNulls(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceOptionalNulls(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceOptionals(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceOptionals(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bouncePromises(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bouncePromises(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceStrings(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceStrings(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / bounceStructs(...) returns an empty array for []": cases4["Empty arrays / TestObjectCpp / bounceStructs(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectCpp / complexEnumCallback(...) calls back with an empty array": cases4["Empty arrays / TestObjectCpp / complexEnumCallback(...) calls back with an empty array"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceArrayBuffers(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceArrayBuffers(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceEnums(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceEnums(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceFunctions(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceFunctions(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceHybridObjects(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceHybridObjects(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceMaps(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceMaps(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceNestedArray(...) keeps empty inner arrays": cases4["Empty arrays / TestObjectSwiftKotlin / bounceNestedArray(...) keeps empty inner arrays"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceNestedArray(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceNestedArray(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceNulls(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceNulls(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceNumbers(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceNumbers(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceOptionalNulls(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceOptionalNulls(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceOptionals(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceOptionals(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bouncePromises(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bouncePromises(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceStrings(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceStrings(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / bounceStructs(...) returns an empty array for []": cases4["Empty arrays / TestObjectSwiftKotlin / bounceStructs(...) returns an empty array for []"],
    "collections.Empty arrays / TestObjectSwiftKotlin / complexEnumCallback(...) calls back with an empty array": cases4["Empty arrays / TestObjectSwiftKotlin / complexEnumCallback(...) calls back with an empty array"],
    "collections.Native container callbacks / TestObjectCpp / callEnumArrayCallback(...) accepts an empty returned enum array": cases4["Native container callbacks / TestObjectCpp / callEnumArrayCallback(...) accepts an empty returned enum array"],
    "collections.Native container callbacks / TestObjectCpp / callEnumArrayCallback(...) passes native enums to JS and returns the JS array": cases4["Native container callbacks / TestObjectCpp / callEnumArrayCallback(...) passes native enums to JS and returns the JS array"],
    "collections.Native container callbacks / TestObjectCpp / callEnumArrayCallback(...) propagates a thrown JS error": cases4["Native container callbacks / TestObjectCpp / callEnumArrayCallback(...) propagates a thrown JS error"],
    "collections.Native container callbacks / TestObjectCpp / callNestedStructCallback(...) keeps nested arrays, optional structs and callback results": cases4["Native container callbacks / TestObjectCpp / callNestedStructCallback(...) keeps nested arrays, optional structs and callback results"],
    "collections.Native container callbacks / TestObjectCpp / getEnumArrayCallback() returns a native callback callable from JS": cases4["Native container callbacks / TestObjectCpp / getEnumArrayCallback() returns a native callback callable from JS"],
    "collections.Native container callbacks / TestObjectSwiftKotlin / callEnumArrayCallback(...) accepts an empty returned enum array": cases4["Native container callbacks / TestObjectSwiftKotlin / callEnumArrayCallback(...) accepts an empty returned enum array"],
    "collections.Native container callbacks / TestObjectSwiftKotlin / callEnumArrayCallback(...) passes native enums to JS and returns the JS array": cases4["Native container callbacks / TestObjectSwiftKotlin / callEnumArrayCallback(...) passes native enums to JS and returns the JS array"],
    "collections.Native container callbacks / TestObjectSwiftKotlin / callEnumArrayCallback(...) propagates a thrown JS error": cases4["Native container callbacks / TestObjectSwiftKotlin / callEnumArrayCallback(...) propagates a thrown JS error"],
    "collections.Native container callbacks / TestObjectSwiftKotlin / callNestedStructCallback(...) keeps nested arrays, optional structs and callback results": cases4["Native container callbacks / TestObjectSwiftKotlin / callNestedStructCallback(...) keeps nested arrays, optional structs and callback results"],
    "collections.Native container callbacks / TestObjectSwiftKotlin / getEnumArrayCallback() returns a native callback callable from JS": cases4["Native container callbacks / TestObjectSwiftKotlin / getEnumArrayCallback() returns a native callback callable from JS"],
    "collections.Native container promises / TestObjectCpp / awaitEnumArrayPromise(...) preserves a rejected JS Promise": cases4["Native container promises / TestObjectCpp / awaitEnumArrayPromise(...) preserves a rejected JS Promise"],
    "collections.Native container promises / TestObjectCpp / awaitEnumArrayPromise(...) resolves a pending JS Promise through a native Promise": cases4["Native container promises / TestObjectCpp / awaitEnumArrayPromise(...) resolves a pending JS Promise through a native Promise"],
    "collections.Native container promises / TestObjectCpp / awaitEnumArrayPromise(...) resolves an already fulfilled empty enum array": cases4["Native container promises / TestObjectCpp / awaitEnumArrayPromise(...) resolves an already fulfilled empty enum array"],
    "collections.Native container promises / TestObjectCpp / callEnumArrayPromiseCallback(...) awaits the JS callback's enum array Promise": cases4["Native container promises / TestObjectCpp / callEnumArrayPromiseCallback(...) awaits the JS callback's enum array Promise"],
    "collections.Native container promises / TestObjectCpp / callEnumArrayPromiseCallback(...) rejects when the JS callback throws": cases4["Native container promises / TestObjectCpp / callEnumArrayPromiseCallback(...) rejects when the JS callback throws"],
    "collections.Native container promises / TestObjectCpp / callEnumArrayPromiseCallback(...) rejects when the JS Promise rejects": cases4["Native container promises / TestObjectCpp / callEnumArrayPromiseCallback(...) rejects when the JS Promise rejects"],
    "collections.Native container promises / TestObjectSwiftKotlin / awaitEnumArrayPromise(...) preserves a rejected JS Promise": cases4["Native container promises / TestObjectSwiftKotlin / awaitEnumArrayPromise(...) preserves a rejected JS Promise"],
    "collections.Native container promises / TestObjectSwiftKotlin / awaitEnumArrayPromise(...) resolves a pending JS Promise through a native Promise": cases4["Native container promises / TestObjectSwiftKotlin / awaitEnumArrayPromise(...) resolves a pending JS Promise through a native Promise"],
    "collections.Native container promises / TestObjectSwiftKotlin / awaitEnumArrayPromise(...) resolves an already fulfilled empty enum array": cases4["Native container promises / TestObjectSwiftKotlin / awaitEnumArrayPromise(...) resolves an already fulfilled empty enum array"],
    "collections.Native container promises / TestObjectSwiftKotlin / callEnumArrayPromiseCallback(...) awaits the JS callback's enum array Promise": cases4["Native container promises / TestObjectSwiftKotlin / callEnumArrayPromiseCallback(...) awaits the JS callback's enum array Promise"],
    "collections.Native container promises / TestObjectSwiftKotlin / callEnumArrayPromiseCallback(...) rejects when the JS callback throws": cases4["Native container promises / TestObjectSwiftKotlin / callEnumArrayPromiseCallback(...) rejects when the JS callback throws"],
    "collections.Native container promises / TestObjectSwiftKotlin / callEnumArrayPromiseCallback(...) rejects when the JS Promise rejects": cases4["Native container promises / TestObjectSwiftKotlin / callEnumArrayPromiseCallback(...) rejects when the JS Promise rejects"],
    "collections.Typed map edge cases / TestObjectCpp / bounceMap(...) keeps booleans and numbers apart": cases4["Typed map edge cases / TestObjectCpp / bounceMap(...) keeps booleans and numbers apart"],
    "collections.Typed map edge cases / TestObjectCpp / bounceMap(...) rejects a string value": cases4["Typed map edge cases / TestObjectCpp / bounceMap(...) rejects a string value"],
    "collections.Typed map edge cases / TestObjectCpp / bounceNullMap(...) rejects undefined values": cases4["Typed map edge cases / TestObjectCpp / bounceNullMap(...) rejects undefined values"],
    "collections.Typed map edge cases / TestObjectCpp / bounceOptionalMap(...) rejects null values": cases4["Typed map edge cases / TestObjectCpp / bounceOptionalMap(...) rejects null values"],
    "collections.Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) keeps 1,000 keys": cases4["Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) keeps 1,000 keys"],
    "collections.Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) keeps unicode keys": cases4["Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) keeps unicode keys"],
    "collections.Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) rejects a number": cases4["Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) rejects a number"],
    "collections.Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) rejects a string value": cases4["Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) rejects a string value"],
    "collections.Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) returns {} for an empty map": cases4["Typed map edge cases / TestObjectCpp / bounceSimpleMap(...) returns {} for an empty map"],
    "collections.Typed map edge cases / TestObjectCpp / extractMap(...) rejects a missing secondMap": cases4["Typed map edge cases / TestObjectCpp / extractMap(...) rejects a missing secondMap"],
    "collections.Typed map edge cases / TestObjectCpp / extractMap(...) returns {} for an empty map": cases4["Typed map edge cases / TestObjectCpp / extractMap(...) returns {} for an empty map"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / bounceMap(...) keeps booleans and numbers apart": cases4["Typed map edge cases / TestObjectSwiftKotlin / bounceMap(...) keeps booleans and numbers apart"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / bounceMap(...) rejects a string value": cases4["Typed map edge cases / TestObjectSwiftKotlin / bounceMap(...) rejects a string value"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / bounceNullMap(...) rejects undefined values": cases4["Typed map edge cases / TestObjectSwiftKotlin / bounceNullMap(...) rejects undefined values"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / bounceOptionalMap(...) rejects null values": cases4["Typed map edge cases / TestObjectSwiftKotlin / bounceOptionalMap(...) rejects null values"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) keeps 1,000 keys": cases4["Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) keeps 1,000 keys"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) keeps unicode keys": cases4["Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) keeps unicode keys"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) rejects a number": cases4["Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) rejects a number"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) rejects a string value": cases4["Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) rejects a string value"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) returns {} for an empty map": cases4["Typed map edge cases / TestObjectSwiftKotlin / bounceSimpleMap(...) returns {} for an empty map"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / extractMap(...) rejects a missing secondMap": cases4["Typed map edge cases / TestObjectSwiftKotlin / extractMap(...) rejects a missing secondMap"],
    "collections.Typed map edge cases / TestObjectSwiftKotlin / extractMap(...) returns {} for an empty map": cases4["Typed map edge cases / TestObjectSwiftKotlin / extractMap(...) returns {} for an empty map"],
    "collections.Typed maps / TestObjectCpp / bounceMap(...) returns an equal map": cases4["Typed maps / TestObjectCpp / bounceMap(...) returns an equal map"],
    "collections.Typed maps / TestObjectCpp / bounceNullMap(...) keeps null values": cases4["Typed maps / TestObjectCpp / bounceNullMap(...) keeps null values"],
    "collections.Typed maps / TestObjectCpp / bounceOptionalMap(...) keeps undefined values": cases4["Typed maps / TestObjectCpp / bounceOptionalMap(...) keeps undefined values"],
    "collections.Typed maps / TestObjectCpp / bounceOptionalNullMap(...) keeps null and undefined values": cases4["Typed maps / TestObjectCpp / bounceOptionalNullMap(...) keeps null and undefined values"],
    "collections.Typed maps / TestObjectCpp / bounceSimpleMap(...) returns an equal map": cases4["Typed maps / TestObjectCpp / bounceSimpleMap(...) returns an equal map"],
    "collections.Typed maps / TestObjectCpp / extractMap(...) returns mapWrapper.map": cases4["Typed maps / TestObjectCpp / extractMap(...) returns mapWrapper.map"],
    "collections.Typed maps / TestObjectSwiftKotlin / bounceMap(...) returns an equal map": cases4["Typed maps / TestObjectSwiftKotlin / bounceMap(...) returns an equal map"],
    "collections.Typed maps / TestObjectSwiftKotlin / bounceNullMap(...) keeps null values": cases4["Typed maps / TestObjectSwiftKotlin / bounceNullMap(...) keeps null values"],
    "collections.Typed maps / TestObjectSwiftKotlin / bounceOptionalMap(...) keeps undefined values": cases4["Typed maps / TestObjectSwiftKotlin / bounceOptionalMap(...) keeps undefined values"],
    "collections.Typed maps / TestObjectSwiftKotlin / bounceOptionalNullMap(...) keeps null and undefined values": cases4["Typed maps / TestObjectSwiftKotlin / bounceOptionalNullMap(...) keeps null and undefined values"],
    "collections.Typed maps / TestObjectSwiftKotlin / bounceSimpleMap(...) returns an equal map": cases4["Typed maps / TestObjectSwiftKotlin / bounceSimpleMap(...) returns an equal map"],
    "collections.Typed maps / TestObjectSwiftKotlin / extractMap(...) returns mapWrapper.map": cases4["Typed maps / TestObjectSwiftKotlin / extractMap(...) returns mapWrapper.map"],
    "data.AnyJSON top-level values / TestObjectCpp / copyAnyMap(...) preserves every JSON kind, nesting and escapes": cases5["AnyJSON top-level values / TestObjectCpp / copyAnyMap(...) preserves every JSON kind, nesting and escapes"],
    "data.AnyJSON top-level values / TestObjectCpp / mapRoundtrip(...) preserves every JSON kind, nesting and escapes": cases5["AnyJSON top-level values / TestObjectCpp / mapRoundtrip(...) preserves every JSON kind, nesting and escapes"],
    "data.AnyJSON top-level values / TestObjectSwiftKotlin / copyAnyMap(...) preserves every JSON kind, nesting and escapes": cases5["AnyJSON top-level values / TestObjectSwiftKotlin / copyAnyMap(...) preserves every JSON kind, nesting and escapes"],
    "data.AnyJSON top-level values / TestObjectSwiftKotlin / mapRoundtrip(...) preserves every JSON kind, nesting and escapes": cases5["AnyJSON top-level values / TestObjectSwiftKotlin / mapRoundtrip(...) preserves every JSON kind, nesting and escapes"],
    "data.C++ AnyJSON native text / C++ object helpers reject lone surrogates accepted by JavaScript JSON": cases5["C++ AnyJSON native text / C++ object helpers reject lone surrogates accepted by JavaScript JSON"],
    "data.C++ AnyJSON native text / createJSON(...) parses every JSON kind, nesting and escapes": cases5["C++ AnyJSON native text / createJSON(...) parses every JSON kind, nesting and escapes"],
    "data.C++ AnyJSON native text / createJSON(...) preserves negative zero from native text": cases5["C++ AnyJSON native text / createJSON(...) preserves negative zero from native text"],
    "data.C++ AnyJSON native text / createJSON(...) throws for malformed native JSON and remains usable": cases5["C++ AnyJSON native text / createJSON(...) throws for malformed native JSON and remains usable"],
    "data.C++ AnyJSON native text / createJSONAsync(...) parses every JSON kind, nesting and escapes": cases5["C++ AnyJSON native text / createJSONAsync(...) parses every JSON kind, nesting and escapes"],
    "data.C++ AnyJSON native text / createJSONAsync(...) rejects malformed native JSON and remains usable": cases5["C++ AnyJSON native text / createJSONAsync(...) rejects malformed native JSON and remains usable"],
    "data.C++ AnyJSON native text / createResolvedJSON(...) parses every JSON kind, nesting and escapes": cases5["C++ AnyJSON native text / createResolvedJSON(...) parses every JSON kind, nesting and escapes"],
    "data.C++ AnyJSON native text / createResolvedJSON(...) rejects malformed native JSON and remains usable": cases5["C++ AnyJSON native text / createResolvedJSON(...) rejects malformed native JSON and remains usable"],
    "data.C++ AnyJSON native text / getMapKeys(...) rejects nonobjects": cases5["C++ AnyJSON native text / getMapKeys(...) rejects nonobjects"],
    "data.C++ AnyJSON native text / mergeMaps(...) rejects nonobjects in either argument": cases5["C++ AnyJSON native text / mergeMaps(...) rejects nonobjects in either argument"],
    "data.C++ AnyJSON native text / mergeMaps(...) replaces collisions with null, arrays and nested objects": cases5["C++ AnyJSON native text / mergeMaps(...) replaces collisions with null, arrays and nested objects"],
    "data.C++ AnyJSON native text / pending JSON promises parse every JSON kind, nesting and escapes": cases5["C++ AnyJSON native text / pending JSON promises parse every JSON kind, nesting and escapes"],
    "data.C++ AnyJSON native text / pending JSON promises reject malformed native JSON and remain usable": cases5["C++ AnyJSON native text / pending JSON promises reject malformed native JSON and remain usable"],
    "data.Car and Person structs / TestObjectCpp / areCarsEqual(...) returns false for different cars": cases5["Car and Person structs / TestObjectCpp / areCarsEqual(...) returns false for different cars"],
    "data.Car and Person structs / TestObjectCpp / areCarsEqual(...) returns true for the same car": cases5["Car and Person structs / TestObjectCpp / areCarsEqual(...) returns true for the same car"],
    "data.Car and Person structs / TestObjectCpp / bounceCar(...) returns the same TEST_CAR": cases5["Car and Person structs / TestObjectCpp / bounceCar(...) returns the same TEST_CAR"],
    "data.Car and Person structs / TestObjectCpp / bounceCar(...) returns the same TEST_CAR_2": cases5["Car and Person structs / TestObjectCpp / bounceCar(...) returns the same TEST_CAR_2"],
    "data.Car and Person structs / TestObjectCpp / getCar() returns a Car with every key": cases5["Car and Person structs / TestObjectCpp / getCar() returns a Car with every key"],
    "data.Car and Person structs / TestObjectCpp / getDriver(...) returns the driver": cases5["Car and Person structs / TestObjectCpp / getDriver(...) returns the driver"],
    "data.Car and Person structs / TestObjectCpp / getDriver(...) returns undefined without a driver": cases5["Car and Person structs / TestObjectCpp / getDriver(...) returns undefined without a driver"],
    "data.Car and Person structs / TestObjectCpp / isCarElectric(...) returns false for a gas car": cases5["Car and Person structs / TestObjectCpp / isCarElectric(...) returns false for a gas car"],
    "data.Car and Person structs / TestObjectCpp / jsStyleObjectAsParameters(...) calls onChanged with the value": cases5["Car and Person structs / TestObjectCpp / jsStyleObjectAsParameters(...) calls onChanged with the value"],
    "data.Car and Person structs / TestObjectCpp / sumUpAllPassengers(...) joins all passengers": cases5["Car and Person structs / TestObjectCpp / sumUpAllPassengers(...) joins all passengers"],
    "data.Car and Person structs / TestObjectSwiftKotlin / areCarsEqual(...) returns false for different cars": cases5["Car and Person structs / TestObjectSwiftKotlin / areCarsEqual(...) returns false for different cars"],
    "data.Car and Person structs / TestObjectSwiftKotlin / areCarsEqual(...) returns true for the same car": cases5["Car and Person structs / TestObjectSwiftKotlin / areCarsEqual(...) returns true for the same car"],
    "data.Car and Person structs / TestObjectSwiftKotlin / bounceCar(...) returns the same TEST_CAR": cases5["Car and Person structs / TestObjectSwiftKotlin / bounceCar(...) returns the same TEST_CAR"],
    "data.Car and Person structs / TestObjectSwiftKotlin / bounceCar(...) returns the same TEST_CAR_2": cases5["Car and Person structs / TestObjectSwiftKotlin / bounceCar(...) returns the same TEST_CAR_2"],
    "data.Car and Person structs / TestObjectSwiftKotlin / getCar() returns a Car with every key": cases5["Car and Person structs / TestObjectSwiftKotlin / getCar() returns a Car with every key"],
    "data.Car and Person structs / TestObjectSwiftKotlin / getDriver(...) returns the driver": cases5["Car and Person structs / TestObjectSwiftKotlin / getDriver(...) returns the driver"],
    "data.Car and Person structs / TestObjectSwiftKotlin / getDriver(...) returns undefined without a driver": cases5["Car and Person structs / TestObjectSwiftKotlin / getDriver(...) returns undefined without a driver"],
    "data.Car and Person structs / TestObjectSwiftKotlin / isCarElectric(...) returns false for a gas car": cases5["Car and Person structs / TestObjectSwiftKotlin / isCarElectric(...) returns false for a gas car"],
    "data.Car and Person structs / TestObjectSwiftKotlin / jsStyleObjectAsParameters(...) calls onChanged with the value": cases5["Car and Person structs / TestObjectSwiftKotlin / jsStyleObjectAsParameters(...) calls onChanged with the value"],
    "data.Car and Person structs / TestObjectSwiftKotlin / sumUpAllPassengers(...) joins all passengers": cases5["Car and Person structs / TestObjectSwiftKotlin / sumUpAllPassengers(...) joins all passengers"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a boolean someVariant": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a boolean someVariant"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a driver without an age": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a driver without an age"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a missing array field": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a missing array field"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a missing number field": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a missing number field"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a missing powertrain": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a missing powertrain"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a missing string field": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a missing string field"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a null driver": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a null driver"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a null powertrain": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a null powertrain"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a number": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a number"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a numeric powertrain": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a numeric powertrain"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a passenger with a number name": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a passenger with a number name"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a string number field": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a string number field"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a string optional boolean": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a string optional boolean"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a string performance score": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects a string performance score"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects an unknown powertrain": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects an unknown powertrain"],
    "data.Struct conversion errors / TestObjectCpp / bounceCar(...) rejects null": cases5["Struct conversion errors / TestObjectCpp / bounceCar(...) rejects null"],
    "data.Struct conversion errors / TestObjectCpp / bounceOptionalEnumStruct(...) rejects a null enum field": cases5["Struct conversion errors / TestObjectCpp / bounceOptionalEnumStruct(...) rejects a null enum field"],
    "data.Struct conversion errors / TestObjectCpp / bounceOptionalEnumStruct(...) rejects a numeric enum field": cases5["Struct conversion errors / TestObjectCpp / bounceOptionalEnumStruct(...) rejects a numeric enum field"],
    "data.Struct conversion errors / TestObjectCpp / bounceOptionalEnumStruct(...) rejects an unknown enum value": cases5["Struct conversion errors / TestObjectCpp / bounceOptionalEnumStruct(...) rejects an unknown enum value"],
    "data.Struct conversion errors / TestObjectCpp / bouncePartialStruct(...) rejects a number name": cases5["Struct conversion errors / TestObjectCpp / bouncePartialStruct(...) rejects a number name"],
    "data.Struct conversion errors / TestObjectCpp / jsStyleObjectAsParameters(...) rejects a missing onChanged": cases5["Struct conversion errors / TestObjectCpp / jsStyleObjectAsParameters(...) rejects a missing onChanged"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a boolean someVariant": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a boolean someVariant"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a driver without an age": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a driver without an age"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a missing array field": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a missing array field"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a missing number field": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a missing number field"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a missing powertrain": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a missing powertrain"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a missing string field": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a missing string field"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a null driver": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a null driver"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a null powertrain": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a null powertrain"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a number": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a number"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a numeric powertrain": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a numeric powertrain"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a passenger with a number name": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a passenger with a number name"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a string number field": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a string number field"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a string optional boolean": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a string optional boolean"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a string performance score": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects a string performance score"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects an unknown powertrain": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects an unknown powertrain"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects null": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceCar(...) rejects null"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) rejects a null enum field": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) rejects a null enum field"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) rejects a numeric enum field": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) rejects a numeric enum field"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) rejects an unknown enum value": cases5["Struct conversion errors / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) rejects an unknown enum value"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / bouncePartialStruct(...) rejects a number name": cases5["Struct conversion errors / TestObjectSwiftKotlin / bouncePartialStruct(...) rejects a number name"],
    "data.Struct conversion errors / TestObjectSwiftKotlin / jsStyleObjectAsParameters(...) rejects a missing onChanged": cases5["Struct conversion errors / TestObjectSwiftKotlin / jsStyleObjectAsParameters(...) rejects a missing onChanged"],
    "data.Struct keys / TestObjectCpp / bounceCar(...) drops unknown keys": cases5["Struct keys / TestObjectCpp / bounceCar(...) drops unknown keys"],
    "data.Struct keys / TestObjectCpp / bounceCar(...) drops unknown keys of nested structs": cases5["Struct keys / TestObjectCpp / bounceCar(...) drops unknown keys of nested structs"],
    "data.Struct keys / TestObjectCpp / bounceCar(...) returns a new object": cases5["Struct keys / TestObjectCpp / bounceCar(...) returns a new object"],
    "data.Struct keys / TestObjectCpp / bounceCar(...) sets omitted optional keys to undefined": cases5["Struct keys / TestObjectCpp / bounceCar(...) sets omitted optional keys to undefined"],
    "data.Struct keys / TestObjectCpp / bounceOptionalEnumStruct(...) sets every key of {} to undefined": cases5["Struct keys / TestObjectCpp / bounceOptionalEnumStruct(...) sets every key of {} to undefined"],
    "data.Struct keys / TestObjectCpp / bounceOptionalWrapper(...) sets every key of {} to undefined": cases5["Struct keys / TestObjectCpp / bounceOptionalWrapper(...) sets every key of {} to undefined"],
    "data.Struct keys / TestObjectCpp / bouncePartialStruct(...) drops unknown keys": cases5["Struct keys / TestObjectCpp / bouncePartialStruct(...) drops unknown keys"],
    "data.Struct keys / TestObjectCpp / getDriver(...) drops unknown keys of the driver": cases5["Struct keys / TestObjectCpp / getDriver(...) drops unknown keys of the driver"],
    "data.Struct keys / TestObjectSwiftKotlin / bounceCar(...) drops unknown keys": cases5["Struct keys / TestObjectSwiftKotlin / bounceCar(...) drops unknown keys"],
    "data.Struct keys / TestObjectSwiftKotlin / bounceCar(...) drops unknown keys of nested structs": cases5["Struct keys / TestObjectSwiftKotlin / bounceCar(...) drops unknown keys of nested structs"],
    "data.Struct keys / TestObjectSwiftKotlin / bounceCar(...) returns a new object": cases5["Struct keys / TestObjectSwiftKotlin / bounceCar(...) returns a new object"],
    "data.Struct keys / TestObjectSwiftKotlin / bounceCar(...) sets omitted optional keys to undefined": cases5["Struct keys / TestObjectSwiftKotlin / bounceCar(...) sets omitted optional keys to undefined"],
    "data.Struct keys / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) sets every key of {} to undefined": cases5["Struct keys / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) sets every key of {} to undefined"],
    "data.Struct keys / TestObjectSwiftKotlin / bounceOptionalWrapper(...) sets every key of {} to undefined": cases5["Struct keys / TestObjectSwiftKotlin / bounceOptionalWrapper(...) sets every key of {} to undefined"],
    "data.Struct keys / TestObjectSwiftKotlin / bouncePartialStruct(...) drops unknown keys": cases5["Struct keys / TestObjectSwiftKotlin / bouncePartialStruct(...) drops unknown keys"],
    "data.Struct keys / TestObjectSwiftKotlin / getDriver(...) drops unknown keys of the driver": cases5["Struct keys / TestObjectSwiftKotlin / getDriver(...) drops unknown keys of the driver"],
    "data.Struct roundtrips / TestObjectCpp / bounceOptionalCallback(...) returns a callable function": cases5["Struct roundtrips / TestObjectCpp / bounceOptionalCallback(...) returns a callable function"],
    "data.Struct roundtrips / TestObjectCpp / bounceOptionalCallback(...) returns a number": cases5["Struct roundtrips / TestObjectCpp / bounceOptionalCallback(...) returns a number"],
    "data.Struct roundtrips / TestObjectCpp / bounceOptionalCallback(...) returns undefined for a missing callback": cases5["Struct roundtrips / TestObjectCpp / bounceOptionalCallback(...) returns undefined for a missing callback"],
    "data.Struct roundtrips / TestObjectCpp / bounceOptionalEnumStruct(...) returns the same struct": cases5["Struct roundtrips / TestObjectCpp / bounceOptionalEnumStruct(...) returns the same struct"],
    "data.Struct roundtrips / TestObjectCpp / bounceOptionalEnumStruct(...) returns undefined for undefined": cases5["Struct roundtrips / TestObjectCpp / bounceOptionalEnumStruct(...) returns undefined for undefined"],
    "data.Struct roundtrips / TestObjectCpp / bounceOptionalWrapper(...) returns the same struct": cases5["Struct roundtrips / TestObjectCpp / bounceOptionalWrapper(...) returns the same struct"],
    "data.Struct roundtrips / TestObjectCpp / bouncePartialStruct(...) keeps a struct with 1 key": cases5["Struct roundtrips / TestObjectCpp / bouncePartialStruct(...) keeps a struct with 1 key"],
    "data.Struct roundtrips / TestObjectCpp / bouncePartialStruct(...) keeps a struct with all keys": cases5["Struct roundtrips / TestObjectCpp / bouncePartialStruct(...) keeps a struct with all keys"],
    "data.Struct roundtrips / TestObjectCpp / bouncePartialStruct(...) keeps an empty struct": cases5["Struct roundtrips / TestObjectCpp / bouncePartialStruct(...) keeps an empty struct"],
    "data.Struct roundtrips / TestObjectCpp / bounceWrappedJsStyleStruct(...) returns the same struct": cases5["Struct roundtrips / TestObjectCpp / bounceWrappedJsStyleStruct(...) returns the same struct"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalCallback(...) returns a callable function": cases5["Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalCallback(...) returns a callable function"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalCallback(...) returns a number": cases5["Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalCallback(...) returns a number"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalCallback(...) returns undefined for a missing callback": cases5["Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalCallback(...) returns undefined for a missing callback"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) returns the same struct": cases5["Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) returns the same struct"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) returns undefined for undefined": cases5["Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) returns undefined for undefined"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalWrapper(...) returns the same struct": cases5["Struct roundtrips / TestObjectSwiftKotlin / bounceOptionalWrapper(...) returns the same struct"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bouncePartialStruct(...) keeps a struct with 1 key": cases5["Struct roundtrips / TestObjectSwiftKotlin / bouncePartialStruct(...) keeps a struct with 1 key"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bouncePartialStruct(...) keeps a struct with all keys": cases5["Struct roundtrips / TestObjectSwiftKotlin / bouncePartialStruct(...) keeps a struct with all keys"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bouncePartialStruct(...) keeps an empty struct": cases5["Struct roundtrips / TestObjectSwiftKotlin / bouncePartialStruct(...) keeps an empty struct"],
    "data.Struct roundtrips / TestObjectSwiftKotlin / bounceWrappedJsStyleStruct(...) returns the same struct": cases5["Struct roundtrips / TestObjectSwiftKotlin / bounceWrappedJsStyleStruct(...) returns the same struct"],
    'data.Struct values / TestObjectCpp / areCarsEqual(...) returns false for someVariant 1 vs "1"': cases5['Struct values / TestObjectCpp / areCarsEqual(...) returns false for someVariant 1 vs "1"'],
    "data.Struct values / TestObjectCpp / areCarsEqual(...) returns false when only a passenger differs": cases5["Struct values / TestObjectCpp / areCarsEqual(...) returns false when only a passenger differs"],
    "data.Struct values / TestObjectCpp / areCarsEqual(...) returns false when only the driver is missing": cases5["Struct values / TestObjectCpp / areCarsEqual(...) returns false when only the driver is missing"],
    "data.Struct values / TestObjectCpp / areCarsEqual(...) returns true for equal copies": cases5["Struct values / TestObjectCpp / areCarsEqual(...) returns true for equal copies"],
    "data.Struct values / TestObjectCpp / bounceCar(...) keeps a number someVariant": cases5["Struct values / TestObjectCpp / bounceCar(...) keeps a number someVariant"],
    "data.Struct values / TestObjectCpp / bounceCar(...) keeps a numeric string someVariant as a string": cases5["Struct values / TestObjectCpp / bounceCar(...) keeps a numeric string someVariant as a string"],
    "data.Struct values / TestObjectCpp / bounceCar(...) keeps an empty favouriteTrack": cases5["Struct values / TestObjectCpp / bounceCar(...) keeps an empty favouriteTrack"],
    "data.Struct values / TestObjectCpp / bounceCar(...) keeps isFast: false": cases5["Struct values / TestObjectCpp / bounceCar(...) keeps isFast: false"],
    "data.Struct values / TestObjectCpp / bounceOptionalEnumStruct(...) keeps falsy values": cases5["Struct values / TestObjectCpp / bounceOptionalEnumStruct(...) keeps falsy values"],
    "data.Struct values / TestObjectCpp / bounceWrappedJsStyleStruct(...) keeps every item": cases5["Struct values / TestObjectCpp / bounceWrappedJsStyleStruct(...) keeps every item"],
    "data.Struct values / TestObjectCpp / isCarElectric(...) returns true for an electric car": cases5["Struct values / TestObjectCpp / isCarElectric(...) returns true for an electric car"],
    "data.Struct values / TestObjectCpp / sumUpAllPassengers(...) adds no separator for one passenger": cases5["Struct values / TestObjectCpp / sumUpAllPassengers(...) adds no separator for one passenger"],
    "data.Struct values / TestObjectCpp / sumUpAllPassengers(...) returns an empty string for no cars": cases5["Struct values / TestObjectCpp / sumUpAllPassengers(...) returns an empty string for no cars"],
    "data.Struct values / TestObjectCpp / sumUpAllPassengers(...) returns an empty string without passengers": cases5["Struct values / TestObjectCpp / sumUpAllPassengers(...) returns an empty string without passengers"],
    'data.Struct values / TestObjectSwiftKotlin / areCarsEqual(...) returns false for someVariant 1 vs "1"': cases5['Struct values / TestObjectSwiftKotlin / areCarsEqual(...) returns false for someVariant 1 vs "1"'],
    "data.Struct values / TestObjectSwiftKotlin / areCarsEqual(...) returns false when only a passenger differs": cases5["Struct values / TestObjectSwiftKotlin / areCarsEqual(...) returns false when only a passenger differs"],
    "data.Struct values / TestObjectSwiftKotlin / areCarsEqual(...) returns false when only the driver is missing": cases5["Struct values / TestObjectSwiftKotlin / areCarsEqual(...) returns false when only the driver is missing"],
    "data.Struct values / TestObjectSwiftKotlin / areCarsEqual(...) returns true for equal copies": cases5["Struct values / TestObjectSwiftKotlin / areCarsEqual(...) returns true for equal copies"],
    "data.Struct values / TestObjectSwiftKotlin / bounceCar(...) keeps a number someVariant": cases5["Struct values / TestObjectSwiftKotlin / bounceCar(...) keeps a number someVariant"],
    "data.Struct values / TestObjectSwiftKotlin / bounceCar(...) keeps a numeric string someVariant as a string": cases5["Struct values / TestObjectSwiftKotlin / bounceCar(...) keeps a numeric string someVariant as a string"],
    "data.Struct values / TestObjectSwiftKotlin / bounceCar(...) keeps an empty favouriteTrack": cases5["Struct values / TestObjectSwiftKotlin / bounceCar(...) keeps an empty favouriteTrack"],
    "data.Struct values / TestObjectSwiftKotlin / bounceCar(...) keeps isFast: false": cases5["Struct values / TestObjectSwiftKotlin / bounceCar(...) keeps isFast: false"],
    "data.Struct values / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) keeps falsy values": cases5["Struct values / TestObjectSwiftKotlin / bounceOptionalEnumStruct(...) keeps falsy values"],
    "data.Struct values / TestObjectSwiftKotlin / bounceWrappedJsStyleStruct(...) keeps every item": cases5["Struct values / TestObjectSwiftKotlin / bounceWrappedJsStyleStruct(...) keeps every item"],
    "data.Struct values / TestObjectSwiftKotlin / isCarElectric(...) returns true for an electric car": cases5["Struct values / TestObjectSwiftKotlin / isCarElectric(...) returns true for an electric car"],
    "data.Struct values / TestObjectSwiftKotlin / sumUpAllPassengers(...) adds no separator for one passenger": cases5["Struct values / TestObjectSwiftKotlin / sumUpAllPassengers(...) adds no separator for one passenger"],
    "data.Struct values / TestObjectSwiftKotlin / sumUpAllPassengers(...) returns an empty string for no cars": cases5["Struct values / TestObjectSwiftKotlin / sumUpAllPassengers(...) returns an empty string for no cars"],
    "data.Struct values / TestObjectSwiftKotlin / sumUpAllPassengers(...) returns an empty string without passengers": cases5["Struct values / TestObjectSwiftKotlin / sumUpAllPassengers(...) returns an empty string without passengers"],
    "data.Unsigned containers / TestObjectCpp / bounceNestedUnsignedArray(...) preserves every level": cases5["Unsigned containers / TestObjectCpp / bounceNestedUnsignedArray(...) preserves every level"],
    "data.Unsigned containers / TestObjectCpp / bounceNestedUnsignedArrayAsync(...) resolves every level": cases5["Unsigned containers / TestObjectCpp / bounceNestedUnsignedArrayAsync(...) resolves every level"],
    "data.Unsigned containers / TestObjectCpp / bounceOptionalUnsignedArray(...) preserves a missing and a present array": cases5["Unsigned containers / TestObjectCpp / bounceOptionalUnsignedArray(...) preserves a missing and a present array"],
    "data.Unsigned containers / TestObjectCpp / bounceUnsignedArray(...) preserves all 64 bits": cases5["Unsigned containers / TestObjectCpp / bounceUnsignedArray(...) preserves all 64 bits"],
    "data.Unsigned containers / TestObjectCpp / bounceUnsignedArrayAsync(...) resolves all 64 bits": cases5["Unsigned containers / TestObjectCpp / bounceUnsignedArrayAsync(...) resolves all 64 bits"],
    "data.Unsigned containers / TestObjectCpp / bounceUnsignedArrayMap(...) preserves arrays of all 64 bits": cases5["Unsigned containers / TestObjectCpp / bounceUnsignedArrayMap(...) preserves arrays of all 64 bits"],
    "data.Unsigned containers / TestObjectCpp / bounceUnsignedArrayVariant(...) preserves arrays and strings": cases5["Unsigned containers / TestObjectCpp / bounceUnsignedArrayVariant(...) preserves arrays and strings"],
    "data.Unsigned containers / TestObjectCpp / bounceUnsignedAsync(...) resolves all 64 bits": cases5["Unsigned containers / TestObjectCpp / bounceUnsignedAsync(...) resolves all 64 bits"],
    "data.Unsigned containers / TestObjectCpp / bounceUnsignedMap(...) preserves all 64 bits": cases5["Unsigned containers / TestObjectCpp / bounceUnsignedMap(...) preserves all 64 bits"],
    "data.Unsigned containers / TestObjectCpp / bounceUnsignedVariant(...) preserves all 64 bits and strings": cases5["Unsigned containers / TestObjectCpp / bounceUnsignedVariant(...) preserves all 64 bits and strings"],
    "data.Unsigned containers / TestObjectCpp / callNestedUnsignedArrayCallback(...) passes every level to JS and back": cases5["Unsigned containers / TestObjectCpp / callNestedUnsignedArrayCallback(...) passes every level to JS and back"],
    "data.Unsigned containers / TestObjectCpp / callUnsignedArrayCallback(...) passes all 64 bits to JS and back": cases5["Unsigned containers / TestObjectCpp / callUnsignedArrayCallback(...) passes all 64 bits to JS and back"],
    "data.Unsigned containers / TestObjectCpp / callUnsignedArrayCallbackAsync(...) resolves the JS array": cases5["Unsigned containers / TestObjectCpp / callUnsignedArrayCallbackAsync(...) resolves the JS array"],
    "data.Unsigned containers / TestObjectCpp / callUnsignedCallbackAsync(...) resolves the JS result": cases5["Unsigned containers / TestObjectCpp / callUnsignedCallbackAsync(...) resolves the JS result"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceNestedUnsignedArray(...) preserves every level": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceNestedUnsignedArray(...) preserves every level"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceNestedUnsignedArrayAsync(...) resolves every level": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceNestedUnsignedArrayAsync(...) resolves every level"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceOptionalUnsignedArray(...) preserves a missing and a present array": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceOptionalUnsignedArray(...) preserves a missing and a present array"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedArray(...) preserves all 64 bits": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedArray(...) preserves all 64 bits"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedArrayAsync(...) resolves all 64 bits": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedArrayAsync(...) resolves all 64 bits"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedArrayMap(...) preserves arrays of all 64 bits": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedArrayMap(...) preserves arrays of all 64 bits"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedArrayVariant(...) preserves arrays and strings": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedArrayVariant(...) preserves arrays and strings"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedAsync(...) resolves all 64 bits": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedAsync(...) resolves all 64 bits"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedMap(...) preserves all 64 bits": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedMap(...) preserves all 64 bits"],
    "data.Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedVariant(...) preserves all 64 bits and strings": cases5["Unsigned containers / TestObjectSwiftKotlin / bounceUnsignedVariant(...) preserves all 64 bits and strings"],
    "data.Unsigned containers / TestObjectSwiftKotlin / callNestedUnsignedArrayCallback(...) passes every level to JS and back": cases5["Unsigned containers / TestObjectSwiftKotlin / callNestedUnsignedArrayCallback(...) passes every level to JS and back"],
    "data.Unsigned containers / TestObjectSwiftKotlin / callUnsignedArrayCallback(...) passes all 64 bits to JS and back": cases5["Unsigned containers / TestObjectSwiftKotlin / callUnsignedArrayCallback(...) passes all 64 bits to JS and back"],
    "data.Unsigned containers / TestObjectSwiftKotlin / callUnsignedArrayCallbackAsync(...) resolves the JS array": cases5["Unsigned containers / TestObjectSwiftKotlin / callUnsignedArrayCallbackAsync(...) resolves the JS array"],
    "data.Unsigned containers / TestObjectSwiftKotlin / callUnsignedCallbackAsync(...) resolves the JS result": cases5["Unsigned containers / TestObjectSwiftKotlin / callUnsignedCallbackAsync(...) resolves the JS result"],
    "data.Unsigned struct roundtrips / TestObjectCpp / roundtripUnsignedScalar preserves all 64 bits": cases5["Unsigned struct roundtrips / TestObjectCpp / roundtripUnsignedScalar preserves all 64 bits"],
    "data.Unsigned struct roundtrips / TestObjectCpp / roundtripUnsignedValues preserves values in containers and callbacks": cases5["Unsigned struct roundtrips / TestObjectCpp / roundtripUnsignedValues preserves values in containers and callbacks"],
    "data.Unsigned struct roundtrips / TestObjectSwiftKotlin / roundtripUnsignedScalar preserves all 64 bits": cases5["Unsigned struct roundtrips / TestObjectSwiftKotlin / roundtripUnsignedScalar preserves all 64 bits"],
    "data.Unsigned struct roundtrips / TestObjectSwiftKotlin / roundtripUnsignedValues preserves values in containers and callbacks": cases5["Unsigned struct roundtrips / TestObjectSwiftKotlin / roundtripUnsignedValues preserves values in containers and callbacks"],
    "interop.C++ consuming Swift HybridObjects / adapter factories preserve the registered Swift classes": cases6["C++ consuming Swift HybridObjects / adapter factories preserve the registered Swift classes"],
    "interop.C++ consuming Swift HybridObjects / ancestor adapters dispatch through three Swift inheritance levels": cases6["C++ consuming Swift HybridObjects / ancestor adapters dispatch through three Swift inheritance levels"],
    "interop.C++ consuming Swift HybridObjects / calls dispatch to the actual Swift implementation": cases6["C++ consuming Swift HybridObjects / calls dispatch to the actual Swift implementation"],
    "interop.C++ consuming Swift HybridObjects / converts a callback and Promise around a Swift method call": cases6["C++ consuming Swift HybridObjects / converts a callback and Promise around a Swift method call"],
    "interop.C++ consuming Swift HybridObjects / converts both members of a Swift variant": cases6["C++ consuming Swift HybridObjects / converts both members of a Swift variant"],
    "interop.C++ consuming Swift HybridObjects / converts structs and enums for a Swift method call": cases6["C++ consuming Swift HybridObjects / converts structs and enums for a Swift method call"],
    "interop.C++ consuming Swift HybridObjects / external adapters call the original Swift implementation": cases6["C++ consuming Swift HybridObjects / external adapters call the original Swift implementation"],
    "interop.C++ consuming Swift HybridObjects / external adapters read callback properties": cases6["C++ consuming Swift HybridObjects / external adapters read callback properties"],
    "interop.C++ consuming Swift HybridObjects / external protocol implementations keep their class and dispatch": cases6["C++ consuming Swift HybridObjects / external protocol implementations keep their class and dispatch"],
    "interop.C++ consuming Swift HybridObjects / external Swift structs preserve absent optional fields": cases6["C++ consuming Swift HybridObjects / external Swift structs preserve absent optional fields"],
    "interop.C++ consuming Swift HybridObjects / external Swift structs preserve false, zero, and integer limits": cases6["C++ consuming Swift HybridObjects / external Swift structs preserve false, zero, and integer limits"],
    "interop.C++ consuming Swift HybridObjects / external Swift structs preserve populated optional fields": cases6["C++ consuming Swift HybridObjects / external Swift structs preserve populated optional fields"],
    "interop.C++ consuming Swift HybridObjects / multiple Swift implementations share the same class and prototype": cases6["C++ consuming Swift HybridObjects / multiple Swift implementations share the same class and prototype"],
    "interop.C++ consuming Swift HybridObjects / retained adapters keep Swift objects alive across JS garbage collection": cases6["C++ consuming Swift HybridObjects / retained adapters keep Swift objects alive across JS garbage collection"],
    "interop.C++ consuming Swift HybridObjects / retaining and returning an adapter preserves JS identity": cases6["C++ consuming Swift HybridObjects / retaining and returning an adapter preserves JS identity"],
    "interop.C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces a Swift Child created from C++": cases6["C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces a Swift Child created from C++"],
    "interop.C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces a Swift/Kotlin Base": cases6["C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces a Swift/Kotlin Base"],
    "interop.C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces a Swift/Kotlin Child": cases6["C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces a Swift/Kotlin Child"],
    "interop.C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces a TestObjectSwiftKotlin": cases6["C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces a TestObjectSwiftKotlin"],
    "interop.C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces itself": cases6["C++ only / TestObjectCpp / bounceAnyHybrid(...) bounces itself"],
    "interop.C++ only / TestObjectCpp / bounceAnyHybrid(...) result does not equal a different object": cases6["C++ only / TestObjectCpp / bounceAnyHybrid(...) result does not equal a different object"],
    "interop.C++ only / TestObjectCpp / bounceAnyHybrid(...) returns the same object": cases6["C++ only / TestObjectCpp / bounceAnyHybrid(...) returns the same object"],
    "interop.C++ only / TestObjectCpp / bounceAnyHybrid(...) throws for a plain object": cases6["C++ only / TestObjectCpp / bounceAnyHybrid(...) throws for a plain object"],
    "interop.C++ only / TestObjectCpp / bounceAnyHybrid(...) throws for undefined": cases6["C++ only / TestObjectCpp / bounceAnyHybrid(...) throws for undefined"],
    "interop.C++ only / TestObjectCpp / bounceCustomType(...) bounces a unicode string": cases6["C++ only / TestObjectCpp / bounceCustomType(...) bounces a unicode string"],
    "interop.C++ only / TestObjectCpp / bounceCustomType(...) bounces an empty string": cases6["C++ only / TestObjectCpp / bounceCustomType(...) bounces an empty string"],
    "interop.C++ only / TestObjectCpp / bounceCustomType(...) keeps an embedded NUL character": cases6["C++ only / TestObjectCpp / bounceCustomType(...) keeps an embedded NUL character"],
    "interop.C++ only / TestObjectCpp / bounceCustomType(...) returns the same value": cases6["C++ only / TestObjectCpp / bounceCustomType(...) returns the same value"],
    "interop.C++ only / TestObjectCpp / bounceCustomType(...) throws for a number": cases6["C++ only / TestObjectCpp / bounceCustomType(...) throws for a number"],
    "interop.C++ only / TestObjectCpp / flip(...) keeps NaN, Infinity and -0": cases6["C++ only / TestObjectCpp / flip(...) keeps NaN, Infinity and -0"],
    "interop.C++ only / TestObjectCpp / flip(...) throws for 4 items": cases6["C++ only / TestObjectCpp / flip(...) throws for 4 items"],
    "interop.C++ only / TestObjectCpp / flip(...) throws for a non-array object": cases6["C++ only / TestObjectCpp / flip(...) throws for a non-array object"],
    "interop.C++ only / TestObjectCpp / flip(...) throws for a string": cases6["C++ only / TestObjectCpp / flip(...) throws for a string"],
    "interop.C++ only / TestObjectCpp / flip(...) throws for a string item": cases6["C++ only / TestObjectCpp / flip(...) throws for a string item"],
    "interop.C++ only / TestObjectCpp / flip(...) throws for an empty array": cases6["C++ only / TestObjectCpp / flip(...) throws for an empty array"],
    "interop.C++ only / TestObjectCpp / flip([10, 20, 30]) reverses the tuple": cases6["C++ only / TestObjectCpp / flip([10, 20, 30]) reverses the tuple"],
    "interop.C++ only / TestObjectCpp / flip([10, 20]) throws at wrong size": cases6["C++ only / TestObjectCpp / flip([10, 20]) throws at wrong size"],
    "interop.C++ only / TestObjectCpp / getVariantHybridEnum(...) bounces a HybridObject": cases6["C++ only / TestObjectCpp / getVariantHybridEnum(...) bounces a HybridObject"],
    "interop.C++ only / TestObjectCpp / getVariantHybridEnum(...) bounces every Powertrain": cases6["C++ only / TestObjectCpp / getVariantHybridEnum(...) bounces every Powertrain"],
    "interop.C++ only / TestObjectCpp / getVariantHybridEnum(...) throws for a Person": cases6["C++ only / TestObjectCpp / getVariantHybridEnum(...) throws for a Person"],
    "interop.C++ only / TestObjectCpp / getVariantHybridEnum(...) throws for a TestObjectSwiftKotlin": cases6["C++ only / TestObjectCpp / getVariantHybridEnum(...) throws for a TestObjectSwiftKotlin"],
    "interop.C++ only / TestObjectCpp / getVariantHybridEnum(...) throws for an unknown string": cases6["C++ only / TestObjectCpp / getVariantHybridEnum(...) throws for an unknown string"],
    "interop.C++ only / TestObjectCpp / getVariantTuple(...) checks every item, not just the first": cases6["C++ only / TestObjectCpp / getVariantTuple(...) checks every item, not just the first"],
    "interop.C++ only / TestObjectCpp / getVariantTuple(...) converts Float2": cases6["C++ only / TestObjectCpp / getVariantTuple(...) converts Float2"],
    "interop.C++ only / TestObjectCpp / getVariantTuple(...) converts Float3": cases6["C++ only / TestObjectCpp / getVariantTuple(...) converts Float3"],
    "interop.C++ only / TestObjectCpp / getVariantTuple(...) keeps NaN and Infinity": cases6["C++ only / TestObjectCpp / getVariantTuple(...) keeps NaN and Infinity"],
    "interop.C++ only / TestObjectCpp / getVariantTuple(...) throws at wrong size (5 items)": cases6["C++ only / TestObjectCpp / getVariantTuple(...) throws at wrong size (5 items)"],
    "interop.C++ only / TestObjectCpp / getVariantTuple(...) throws at wrong type (string)": cases6["C++ only / TestObjectCpp / getVariantTuple(...) throws at wrong type (string)"],
    "interop.C++ only / TestObjectCpp / getVariantTuple(...) throws at wrong type (string[])": cases6["C++ only / TestObjectCpp / getVariantTuple(...) throws at wrong type (string[])"],
    "interop.C++ only / TestObjectCpp / getVariantTuple(...) throws for an empty array": cases6["C++ only / TestObjectCpp / getVariantTuple(...) throws for an empty array"],
    "interop.C++ only / TestObjectCpp / passTuple(...) bounces falsy values": cases6["C++ only / TestObjectCpp / passTuple(...) bounces falsy values"],
    "interop.C++ only / TestObjectCpp / passTuple(...) returns the same tuple": cases6["C++ only / TestObjectCpp / passTuple(...) returns the same tuple"],
    "interop.C++ only / TestObjectCpp / passTuple(...) throws for 4 items": cases6["C++ only / TestObjectCpp / passTuple(...) throws for 4 items"],
    "interop.C++ only / TestObjectCpp / passTuple(...) throws for a number in place of the string": cases6["C++ only / TestObjectCpp / passTuple(...) throws for a number in place of the string"],
    "interop.C++ only / TestObjectCpp / passTuple(...) throws for a string in place of the boolean": cases6["C++ only / TestObjectCpp / passTuple(...) throws for a string in place of the boolean"],
    "interop.C++ only / TestObjectCpp / rawJsiFunc(...) keeps undefined and null arguments": cases6["C++ only / TestObjectCpp / rawJsiFunc(...) keeps undefined and null arguments"],
    "interop.C++ only / TestObjectCpp / rawJsiFunc(...) passes functions by reference": cases6["C++ only / TestObjectCpp / rawJsiFunc(...) passes functions by reference"],
    "interop.C++ only / TestObjectCpp / rawJsiFunc(...) passes objects by reference": cases6["C++ only / TestObjectCpp / rawJsiFunc(...) passes objects by reference"],
    "interop.C++ only / TestObjectCpp / rawJsiFunc(...) returns its arguments as an array": cases6["C++ only / TestObjectCpp / rawJsiFunc(...) returns its arguments as an array"],
    "interop.C++ only / TestObjectCpp / rawJsiFunc(...) throws for a `this` without NativeState": cases6["C++ only / TestObjectCpp / rawJsiFunc(...) throws for a `this` without NativeState"],
    "interop.C++ only / TestObjectCpp / rawJsiFunc(...) throws for a different HybridObject as `this`": cases6["C++ only / TestObjectCpp / rawJsiFunc(...) throws for a different HybridObject as `this`"],
    "interop.C++ only / TestObjectCpp / rawJsiFunc() returns an empty array without arguments": cases6["C++ only / TestObjectCpp / rawJsiFunc() returns an empty array without arguments"],
    "interop.C++ only / TestObjectCpp / someTuple keeps its value after a failed set": cases6["C++ only / TestObjectCpp / someTuple keeps its value after a failed set"],
    "interop.C++ only / TestObjectCpp / someTuple roundtrips [55, 'hello']": cases6["C++ only / TestObjectCpp / someTuple roundtrips [55, 'hello']"],
    "interop.C++ only / TestObjectCpp / someTuple roundtrips NaN and an empty string": cases6["C++ only / TestObjectCpp / someTuple roundtrips NaN and an empty string"],
    "interop.C++ only / TestObjectCpp / someTuple throws for 1 item": cases6["C++ only / TestObjectCpp / someTuple throws for 1 item"],
    "interop.C++ only / TestObjectCpp / someTuple throws for a number in place of the string": cases6["C++ only / TestObjectCpp / someTuple throws for a number in place of the string"],
    "interop.Callbacks across modules / TestObjectCpp returns the JS function set on SharedSpecializationsCpp": cases6["Callbacks across modules / TestObjectCpp returns the JS function set on SharedSpecializationsCpp"],
    "interop.Callbacks across modules / TestObjectSwiftKotlin returns the JS function set on SharedSpecializations": cases6["Callbacks across modules / TestObjectSwiftKotlin returns the JS function set on SharedSpecializations"],
    "interop.Declared C++ inheritance / C++ and Swift classes keep distinct identities": cases6["Declared C++ inheritance / C++ and Swift classes keep distinct identities"],
    "interop.Declared C++ inheritance / constructors and prototypes follow the declared hierarchy": cases6["Declared C++ inheritance / constructors and prototypes follow the declared hierarchy"],
    "interop.Declared C++ inheritance / factories reuse the registered C++ class": cases6["Declared C++ inheritance / factories reuse the registered C++ class"],
    "interop.Declared C++ inheritance / inherited methods call the C++ implementation": cases6["Declared C++ inheritance / inherited methods call the C++ implementation"],
    "interop.Declared C++ inheritance / three-level C++ inheritance dispatches inherited methods and getters": cases6["Declared C++ inheritance / three-level C++ inheritance dispatches inherited methods and getters"],
    "interop.Declared C++ inheritance / three-level C++ upcasts and downcasts preserve the original object": cases6["Declared C++ inheritance / three-level C++ upcasts and downcasts preserve the original object"],
    "interop.Declared C++ inheritance / three-level constructors and prototypes follow the declared C++ hierarchy": cases6["Declared C++ inheritance / three-level constructors and prototypes follow the declared C++ hierarchy"],
    "interop.Declared C++ inheritance / upcasting and downcasting preserve the original object": cases6["Declared C++ inheritance / upcasting and downcasting preserve the original object"],
    "interop.External HybridObject conversions / TestObjectCpp / bounceExternalHybrid({}) throws because it has no NativeState": cases6["External HybridObject conversions / TestObjectCpp / bounceExternalHybrid({}) throws because it has no NativeState"],
    "interop.External HybridObject conversions / TestObjectCpp / bounceExternalHybrid(another HybridObject type) throws": cases6["External HybridObject conversions / TestObjectCpp / bounceExternalHybrid(another HybridObject type) throws"],
    "interop.External HybridObject conversions / TestObjectCpp / bounceExternalStruct({}) throws for the missing object": cases6["External HybridObject conversions / TestObjectCpp / bounceExternalStruct({}) throws for the missing object"],
    "interop.External HybridObject conversions / TestObjectCpp / bounceExternalVariant(another HybridObject type) throws": cases6["External HybridObject conversions / TestObjectCpp / bounceExternalVariant(another HybridObject type) throws"],
    "interop.External HybridObject conversions / TestObjectCpp / bounceExternalVariant(number) throws": cases6["External HybridObject conversions / TestObjectCpp / bounceExternalVariant(number) throws"],
    "interop.External HybridObject conversions / TestObjectCpp / createExternalVariantFromFunc(...) calls the factory once": cases6["External HybridObject conversions / TestObjectCpp / createExternalVariantFromFunc(...) calls the factory once"],
    "interop.External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalHybrid({}) throws because it has no NativeState": cases6["External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalHybrid({}) throws because it has no NativeState"],
    "interop.External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalHybrid(another HybridObject type) throws": cases6["External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalHybrid(another HybridObject type) throws"],
    "interop.External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalStruct({}) throws for the missing object": cases6["External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalStruct({}) throws for the missing object"],
    "interop.External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalVariant(another HybridObject type) throws": cases6["External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalVariant(another HybridObject type) throws"],
    "interop.External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalVariant(number) throws": cases6["External HybridObject conversions / TestObjectSwiftKotlin / bounceExternalVariant(number) throws"],
    "interop.External HybridObject conversions / TestObjectSwiftKotlin / createExternalVariantFromFunc(...) calls the factory once": cases6["External HybridObject conversions / TestObjectSwiftKotlin / createExternalVariantFromFunc(...) calls the factory once"],
    "interop.External HybridObject subclasses / TestObjectCpp / bounceExternalHybrid(createInternalObject()) returns the same object": cases6["External HybridObject subclasses / TestObjectCpp / bounceExternalHybrid(createInternalObject()) returns the same object"],
    "interop.External HybridObject subclasses / TestObjectCpp / bounceExternalStruct(...) keeps an internal object": cases6["External HybridObject subclasses / TestObjectCpp / bounceExternalStruct(...) keeps an internal object"],
    "interop.External HybridObject subclasses / TestObjectCpp / bounceExternalVariant(createInternalObject()) returns the same object": cases6["External HybridObject subclasses / TestObjectCpp / bounceExternalVariant(createInternalObject()) returns the same object"],
    "interop.External HybridObject subclasses / TestObjectCpp / createExternalVariantFromFunc(...) returns an internal object": cases6["External HybridObject subclasses / TestObjectCpp / createExternalVariantFromFunc(...) returns an internal object"],
    "interop.External HybridObject subclasses / TestObjectCpp / createInternalObject() implements createOptionalPrimitivesHolder(...)": cases6["External HybridObject subclasses / TestObjectCpp / createInternalObject() implements createOptionalPrimitivesHolder(...)"],
    'interop.External HybridObject subclasses / TestObjectCpp / createInternalObject() is named "SomeExternalObject"': cases6['External HybridObject subclasses / TestObjectCpp / createInternalObject() is named "SomeExternalObject"'],
    "interop.External HybridObject subclasses / TestObjectCpp / createInternalObject() returns a new object every call": cases6["External HybridObject subclasses / TestObjectCpp / createInternalObject() returns a new object every call"],
    "interop.External HybridObject subclasses / TestObjectSwiftKotlin / bounceExternalHybrid(createInternalObject()) returns the same object": cases6["External HybridObject subclasses / TestObjectSwiftKotlin / bounceExternalHybrid(createInternalObject()) returns the same object"],
    "interop.External HybridObject subclasses / TestObjectSwiftKotlin / bounceExternalStruct(...) keeps an internal object": cases6["External HybridObject subclasses / TestObjectSwiftKotlin / bounceExternalStruct(...) keeps an internal object"],
    "interop.External HybridObject subclasses / TestObjectSwiftKotlin / bounceExternalVariant(createInternalObject()) returns the same object": cases6["External HybridObject subclasses / TestObjectSwiftKotlin / bounceExternalVariant(createInternalObject()) returns the same object"],
    "interop.External HybridObject subclasses / TestObjectSwiftKotlin / createExternalVariantFromFunc(...) returns an internal object": cases6["External HybridObject subclasses / TestObjectSwiftKotlin / createExternalVariantFromFunc(...) returns an internal object"],
    "interop.External HybridObject subclasses / TestObjectSwiftKotlin / createInternalObject() implements createOptionalPrimitivesHolder(...)": cases6["External HybridObject subclasses / TestObjectSwiftKotlin / createInternalObject() implements createOptionalPrimitivesHolder(...)"],
    'interop.External HybridObject subclasses / TestObjectSwiftKotlin / createInternalObject() is named "SomeExternalObject"': cases6['External HybridObject subclasses / TestObjectSwiftKotlin / createInternalObject() is named "SomeExternalObject"'],
    "interop.External HybridObject subclasses / TestObjectSwiftKotlin / createInternalObject() returns a new object every call": cases6["External HybridObject subclasses / TestObjectSwiftKotlin / createInternalObject() returns a new object every call"],
    "interop.External HybridObjects / TestObjectCpp / bounceExternalHybrid(...) returns the same object": cases6["External HybridObjects / TestObjectCpp / bounceExternalHybrid(...) returns the same object"],
    "interop.External HybridObjects / TestObjectCpp / bounceExternalStruct(...) returns the same struct": cases6["External HybridObjects / TestObjectCpp / bounceExternalStruct(...) returns the same struct"],
    "interop.External HybridObjects / TestObjectCpp / bounceExternalVariant(...) returns a string": cases6["External HybridObjects / TestObjectCpp / bounceExternalVariant(...) returns a string"],
    "interop.External HybridObjects / TestObjectCpp / bounceExternalVariant(...) returns an external object": cases6["External HybridObjects / TestObjectCpp / bounceExternalVariant(...) returns an external object"],
    "interop.External HybridObjects / TestObjectCpp / createExternalVariantFromFunc(...) returns the factory result": cases6["External HybridObjects / TestObjectCpp / createExternalVariantFromFunc(...) returns the factory result"],
    "interop.External HybridObjects / TestObjectCpp / createInternalObject() returns a subclass that overrides getValue()": cases6["External HybridObjects / TestObjectCpp / createInternalObject() returns a subclass that overrides getValue()"],
    "interop.External HybridObjects / TestObjectSwiftKotlin / bounceExternalHybrid(...) returns the same object": cases6["External HybridObjects / TestObjectSwiftKotlin / bounceExternalHybrid(...) returns the same object"],
    "interop.External HybridObjects / TestObjectSwiftKotlin / bounceExternalStruct(...) returns the same struct": cases6["External HybridObjects / TestObjectSwiftKotlin / bounceExternalStruct(...) returns the same struct"],
    "interop.External HybridObjects / TestObjectSwiftKotlin / bounceExternalVariant(...) returns a string": cases6["External HybridObjects / TestObjectSwiftKotlin / bounceExternalVariant(...) returns a string"],
    "interop.External HybridObjects / TestObjectSwiftKotlin / bounceExternalVariant(...) returns an external object": cases6["External HybridObjects / TestObjectSwiftKotlin / bounceExternalVariant(...) returns an external object"],
    "interop.External HybridObjects / TestObjectSwiftKotlin / createExternalVariantFromFunc(...) returns the factory result": cases6["External HybridObjects / TestObjectSwiftKotlin / createExternalVariantFromFunc(...) returns the factory result"],
    "interop.External HybridObjects / TestObjectSwiftKotlin / createInternalObject() returns a subclass that overrides getValue()": cases6["External HybridObjects / TestObjectSwiftKotlin / createInternalObject() returns a subclass that overrides getValue()"],
    "interop.Namespaced custom types / callbacks and promises use their module's struct and enum": cases6["Namespaced custom types / callbacks and promises use their module's struct and enum"],
    "interop.Namespaced custom types / same-named enums preserve each module's members and values": cases6["Namespaced custom types / same-named enums preserve each module's members and values"],
    "interop.Namespaced custom types / same-named structs preserve each module's fields": cases6["Namespaced custom types / same-named structs preserve each module's fields"],
    "interop.Namespaced HybridObjects / constructor names and object descriptions stay unqualified": cases6["Namespaced HybridObjects / constructor names and object descriptions stay unqualified"],
    "interop.Namespaced HybridObjects / registry lookups return each package's exported constructor": cases6["Namespaced HybridObjects / registry lookups return each package's exported constructor"],
    "interop.Namespaced HybridObjects / same-named classes have independent prototypes": cases6["Namespaced HybridObjects / same-named classes have independent prototypes"],
    "interop.Namespaced HybridObjects / same-named exports identify their own native implementations": cases6["Namespaced HybridObjects / same-named exports identify their own native implementations"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules await callbacks with results": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules await callbacks with results"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules await JS Promises": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules await JS Promises"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules call inline callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules call inline callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules call JS callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules call JS callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules forward JS Promise rejections": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules forward JS Promise rejections"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules return native callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / both modules return native callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / callback fields roundtrip through both modules": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / callback fields roundtrip through both modules"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / callback properties keep their value": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / callback properties keep their value"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / Promises resolve from both modules": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectCpp / Promises resolve from both modules"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules await callbacks with results": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules await callbacks with results"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules await JS Promises": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules await JS Promises"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules call inline callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules call inline callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules call JS callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules call JS callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules forward JS Promise rejections": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules forward JS Promise rejections"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules return native callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / both modules return native callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / callback fields roundtrip through both modules": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / callback fields roundtrip through both modules"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / callback properties keep their value": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / callback properties keep their value"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / Promises resolve from both modules": cases6["Promise and Callback specializations shared across modules / SharedSpecializations + TestObjectSwiftKotlin / Promises resolve from both modules"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules await callbacks with results": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules await callbacks with results"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules await JS Promises": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules await JS Promises"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules call inline callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules call inline callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules call JS callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules call JS callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules forward JS Promise rejections": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules forward JS Promise rejections"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules return native callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / both modules return native callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / callback fields roundtrip through both modules": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / callback fields roundtrip through both modules"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / callback properties keep their value": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / callback properties keep their value"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / Promises resolve from both modules": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectCpp / Promises resolve from both modules"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules await callbacks with results": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules await callbacks with results"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules await JS Promises": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules await JS Promises"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules call inline callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules call inline callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules call JS callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules call JS callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules forward JS Promise rejections": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules forward JS Promise rejections"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules return native callbacks": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / both modules return native callbacks"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / callback fields roundtrip through both modules": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / callback fields roundtrip through both modules"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / callback properties keep their value": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / callback properties keep their value"],
    "interop.Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / Promises resolve from both modules": cases6["Promise and Callback specializations shared across modules / SharedSpecializationsCpp + TestObjectSwiftKotlin / Promises resolve from both modules"],
    'interop.SomeExternalObject / getValue() returns "Hello world!"': cases6['SomeExternalObject / getValue() returns "Hello world!"'],
    'interop.SomeExternalObject / name is "SomeExternalObject"': cases6['SomeExternalObject / name is "SomeExternalObject"'],
    "interop.SomeExternalObject / numberCallback keeps its value": cases6["SomeExternalObject / numberCallback keeps its value"],
    'interop.SomeExternalObject / toString() is "[HybridObject SomeExternalObject]"': cases6['SomeExternalObject / toString() is "[HybridObject SomeExternalObject]"'],
    "interop.SomeExternalObject optional primitives / createOptionalPrimitivesHolder(...) keeps Int64 max": cases6["SomeExternalObject optional primitives / createOptionalPrimitivesHolder(...) keeps Int64 max"],
    "interop.SomeExternalObject optional primitives / createOptionalPrimitivesHolder(...) keeps UInt64 max and Int64 min": cases6["SomeExternalObject optional primitives / createOptionalPrimitivesHolder(...) keeps UInt64 max and Int64 min"],
    "interop.SomeExternalObject optional primitives / createOptionalPrimitivesHolder() leaves every field undefined": cases6["SomeExternalObject optional primitives / createOptionalPrimitivesHolder() leaves every field undefined"],
    "interop.SomeExternalObject optional primitives / createOptionalPrimitivesHolder(0, false, 0n, 0n) keeps falsy values": cases6["SomeExternalObject optional primitives / createOptionalPrimitivesHolder(0, false, 0n, 0n) keeps falsy values"],
    "interop.SomeExternalObject optional primitives / createOptionalPrimitivesHolder(5, true, 7n, 13n) sets every field": cases6["SomeExternalObject optional primitives / createOptionalPrimitivesHolder(5, true, 7n, 13n) sets every field"],
    "interop.SomeExternalObject optional primitives / createOptionalPrimitivesHolder(5) only sets optionalNumber": cases6["SomeExternalObject optional primitives / createOptionalPrimitivesHolder(5) only sets optionalNumber"],
    "interop.SomeExternalObject optional primitives / createOptionalPrimitivesHolder(undefined, true) only sets optionalBoolean": cases6["SomeExternalObject optional primitives / createOptionalPrimitivesHolder(undefined, true) only sets optionalBoolean"],
    "interop.Subclasses of external HybridObjects / C++ adapters dispatch to the subclass": cases6["Subclasses of external HybridObjects / C++ adapters dispatch to the subclass"],
    "interop.Subclasses of external HybridObjects / extend the other module's JS class": cases6["Subclasses of external HybridObjects / extend the other module's JS class"],
    "interop.Subclasses of external HybridObjects / inherited callback properties keep their value": cases6["Subclasses of external HybridObjects / inherited callback properties keep their value"],
    "interop.Subclasses of external HybridObjects / inherited methods return the other module's structs": cases6["Subclasses of external HybridObjects / inherited methods return the other module's structs"],
    "interop.Subclasses of external HybridObjects / pass through APIs that take the base type": cases6["Subclasses of external HybridObjects / pass through APIs that take the base type"],
    "interop.Subclasses of external HybridObjects / read their own and inherited members": cases6["Subclasses of external HybridObjects / read their own and inherited members"],
    "interop.Swift values from a C++-only module / projects the external struct and enum into the consuming Swift module": cases6["Swift values from a C++-only module / projects the external struct and enum into the consuming Swift module"],
    "memory.Memory / TestObjectCpp / awaitAndGetPromise(...) listeners can be destroyed on another thread after resolving": cases7["Memory / TestObjectCpp / awaitAndGetPromise(...) listeners can be destroyed on another thread after resolving"],
    "memory.Memory / TestObjectCpp / awaitAndGetPromise(...) listeners can be destroyed on another thread while pending": cases7["Memory / TestObjectCpp / awaitAndGetPromise(...) listeners can be destroyed on another thread while pending"],
    "memory.Memory / TestObjectCpp / createNativeCallback(...) callbacks still work after gc()": cases7["Memory / TestObjectCpp / createNativeCallback(...) callbacks still work after gc()"],
    "memory.Memory / TestObjectCpp / dispose() calls optionalCallback one last time": cases7["Memory / TestObjectCpp / dispose() calls optionalCallback one last time"],
    "memory.Memory / TestObjectCpp / newTestObject() objects are reclaimed by JS GC": cases7["Memory / TestObjectCpp / newTestObject() objects are reclaimed by JS GC"],
    "memory.Memory / TestObjectCpp / newTestObject() objects are released by manual dispose()": cases7["Memory / TestObjectCpp / newTestObject() objects are released by manual dispose()"],
    "memory.Memory / TestObjectCpp / NitroModules.updateMemorySize(obj) updates external memory pressure": cases7["Memory / TestObjectCpp / NitroModules.updateMemorySize(obj) updates external memory pressure"],
    "memory.Memory / TestObjectSwiftKotlin / awaitAndGetPromise(...) listeners can be destroyed on another thread after resolving": cases7["Memory / TestObjectSwiftKotlin / awaitAndGetPromise(...) listeners can be destroyed on another thread after resolving"],
    "memory.Memory / TestObjectSwiftKotlin / awaitAndGetPromise(...) listeners can be destroyed on another thread while pending": cases7["Memory / TestObjectSwiftKotlin / awaitAndGetPromise(...) listeners can be destroyed on another thread while pending"],
    "memory.Memory / TestObjectSwiftKotlin / createNativeCallback(...) callbacks still work after gc()": cases7["Memory / TestObjectSwiftKotlin / createNativeCallback(...) callbacks still work after gc()"],
    "memory.Memory / TestObjectSwiftKotlin / dispose() calls optionalCallback one last time": cases7["Memory / TestObjectSwiftKotlin / dispose() calls optionalCallback one last time"],
    "memory.Memory / TestObjectSwiftKotlin / newTestObject() objects are reclaimed by JS GC": cases7["Memory / TestObjectSwiftKotlin / newTestObject() objects are reclaimed by JS GC"],
    "memory.Memory / TestObjectSwiftKotlin / newTestObject() objects are released by manual dispose()": cases7["Memory / TestObjectSwiftKotlin / newTestObject() objects are released by manual dispose()"],
    "memory.Memory / TestObjectSwiftKotlin / NitroModules.updateMemorySize(obj) updates external memory pressure": cases7["Memory / TestObjectSwiftKotlin / NitroModules.updateMemorySize(obj) updates external memory pressure"],
    "memory.Memory budgets / only the four allocation stress cases receive a longer budget": cases7["Memory budgets / only the four allocation stress cases receive a longer budget"],
    "memory.NitroModules memory / NitroModules.createNativeArrayBuffer(...) reports external memory pressure": cases7["NitroModules memory / NitroModules.createNativeArrayBuffer(...) reports external memory pressure"],
    "nitro-modules.getHybridClass / {} is not an instance of T": cases8["getHybridClass / {} is not an instance of T"],
    "nitro-modules.getHybridClass / a different HybridObject type is not an instance of T": cases8["getHybridClass / a different HybridObject type is not an instance of T"],
    "nitro-modules.getHybridClass / an existing instance is an instance of T": cases8["getHybridClass / an existing instance is an instance of T"],
    "nitro-modules.getHybridClass / getHybridClass throws for an unregistered name": cases8["getHybridClass / getHybridClass throws for an unregistered name"],
    "nitro-modules.getHybridClass / new T() creates a HybridObject": cases8["getHybridClass / new T() creates a HybridObject"],
    "nitro-modules.getHybridClass / new T() creates a new instance every time": cases8["getHybridClass / new T() creates a new instance every time"],
    "nitro-modules.getHybridClass / new T() is an instance of T": cases8["getHybridClass / new T() is an instance of T"],
    "nitro-modules.getHybridClass / new T().equals(itself) is true": cases8["getHybridClass / new T().equals(itself) is true"],
    "nitro-modules.getHybridClass / returns the same constructor for the same name": cases8["getHybridClass / returns the same constructor for the same name"],
    "nitro-modules.getHybridClass instanceof / TestObjectCpp / createBase() is an instance of registered Base": cases8["getHybridClass instanceof / TestObjectCpp / createBase() is an instance of registered Base"],
    "nitro-modules.getHybridClass instanceof / TestObjectCpp / createBase() is not an instance of Child": cases8["getHybridClass instanceof / TestObjectCpp / createBase() is not an instance of Child"],
    "nitro-modules.getHybridClass instanceof / TestObjectCpp / createBaseActualChild() is an instance of registered Child": cases8["getHybridClass instanceof / TestObjectCpp / createBaseActualChild() is an instance of registered Child"],
    "nitro-modules.getHybridClass instanceof / TestObjectCpp / createChild() is an instance of registered Base": cases8["getHybridClass instanceof / TestObjectCpp / createChild() is an instance of registered Base"],
    "nitro-modules.getHybridClass instanceof / TestObjectCpp / createChild() is an instance of registered Child": cases8["getHybridClass instanceof / TestObjectCpp / createChild() is an instance of registered Child"],
    "nitro-modules.getHybridClass instanceof / TestObjectCpp / testObject is not an instance of Base": cases8["getHybridClass instanceof / TestObjectCpp / testObject is not an instance of Base"],
    "nitro-modules.getHybridClass instanceof / TestObjectSwiftKotlin / createBase() is an instance of registered Base": cases8["getHybridClass instanceof / TestObjectSwiftKotlin / createBase() is an instance of registered Base"],
    "nitro-modules.getHybridClass instanceof / TestObjectSwiftKotlin / createBase() is not an instance of Child": cases8["getHybridClass instanceof / TestObjectSwiftKotlin / createBase() is not an instance of Child"],
    "nitro-modules.getHybridClass instanceof / TestObjectSwiftKotlin / createBaseActualChild() is an instance of registered Child": cases8["getHybridClass instanceof / TestObjectSwiftKotlin / createBaseActualChild() is an instance of registered Child"],
    "nitro-modules.getHybridClass instanceof / TestObjectSwiftKotlin / createChild() is an instance of registered Base": cases8["getHybridClass instanceof / TestObjectSwiftKotlin / createChild() is an instance of registered Base"],
    "nitro-modules.getHybridClass instanceof / TestObjectSwiftKotlin / createChild() is an instance of registered Child": cases8["getHybridClass instanceof / TestObjectSwiftKotlin / createChild() is an instance of registered Child"],
    "nitro-modules.getHybridClass instanceof / TestObjectSwiftKotlin / testObject is not an instance of Base": cases8["getHybridClass instanceof / TestObjectSwiftKotlin / testObject is not an instance of Base"],
    "nitro-modules.NitroModules / buildType is debug or release": cases8["NitroModules / buildType is debug or release"],
    "nitro-modules.NitroModules / createNativeArrayBuffer(...) returns a writable ArrayBuffer": cases8["NitroModules / createNativeArrayBuffer(...) returns a writable ArrayBuffer"],
    "nitro-modules.NitroModules / createNativeArrayBuffer(...) returns independent memory every call": cases8["NitroModules / createNativeArrayBuffer(...) returns independent memory every call"],
    "nitro-modules.NitroModules / createNativeArrayBuffer(0) has a byteLength of 0": cases8["NitroModules / createNativeArrayBuffer(0) has a byteLength of 0"],
    "nitro-modules.NitroModules / createNativeArrayBuffer(1) has a byteLength of 1": cases8["NitroModules / createNativeArrayBuffer(1) has a byteLength of 1"],
    "nitro-modules.NitroModules / createNativeArrayBuffer(16777216) has a byteLength of 16777216": cases8["NitroModules / createNativeArrayBuffer(16777216) has a byteLength of 16777216"],
    "nitro-modules.NitroModules / createNativeArrayBuffer(4097) has a byteLength of 4097": cases8["NitroModules / createNativeArrayBuffer(4097) has a byteLength of 4097"],
    "nitro-modules.NitroModules / getAllHybridClassNames() returns every autolinked HybridObject": cases8["NitroModules / getAllHybridClassNames() returns every autolinked HybridObject"],
    "nitro-modules.NitroModules / isHybridObject(NitroModules) is true": cases8["NitroModules / isHybridObject(NitroModules) is true"],
    'nitro-modules.NitroModules / name is "NitroModulesProxy"': cases8['NitroModules / name is "NitroModulesProxy"'],
    'nitro-modules.NitroModules / toString() is "[HybridObject NitroModulesProxy]"': cases8['NitroModules / toString() is "[HybridObject NitroModulesProxy]"'],
    "nitro-modules.NitroModules / version is a semver string": cases8["NitroModules / version is a semver string"],
    "nitro-modules.NitroModules / version matches the nitro-core JS package": cases8["NitroModules / version matches the nitro-core JS package"],
    "nitro-modules.NitroModules registry / getAllHybridClassNames() has no duplicates": cases8["NitroModules registry / getAllHybridClassNames() has no duplicates"],
    "nitro-modules.NitroModules registry / getHybridClass(...) returns a class that creates independent instances": cases8["NitroModules registry / getHybridClass(...) returns a class that creates independent instances"],
    "nitro-modules.NitroModules registry / getHybridClass('test.Base') returns an object named \"Base\"": cases8[`NitroModules registry / getHybridClass('test.Base') returns an object named "Base"`],
    "nitro-modules.NitroModules registry / getHybridClass('test.Child') returns an object named \"Child\"": cases8[`NitroModules registry / getHybridClass('test.Child') returns an object named "Child"`],
    "nitro-modules.NitroModules registry / getHybridClass('test.external.SomeExternalObject') returns an object named \"SomeExternalObject\"": cases8[`NitroModules registry / getHybridClass('test.external.SomeExternalObject') returns an object named "SomeExternalObject"`],
    "nitro-modules.NitroModules registry / getHybridClass('test.PlatformObject') returns an object named \"PlatformObject\"": cases8[`NitroModules registry / getHybridClass('test.PlatformObject') returns an object named "PlatformObject"`],
    "nitro-modules.NitroModules registry / getHybridClass('test.TestObjectCpp') returns an object named \"TestObjectCpp\"": cases8[`NitroModules registry / getHybridClass('test.TestObjectCpp') returns an object named "TestObjectCpp"`],
    "nitro-modules.NitroModules registry / getHybridClass('test.TestObjectSwiftKotlin') returns an object named \"TestObjectSwiftKotlin\"": cases8[`NitroModules registry / getHybridClass('test.TestObjectSwiftKotlin') returns an object named "TestObjectSwiftKotlin"`],
    "nitro-modules.NitroModules registry / getHybridClass(unknown name) error asks to regenerate bindings": cases8["NitroModules registry / getHybridClass(unknown name) error asks to regenerate bindings"],
    "nitro-modules.NitroModules registry / getHybridClass(unknown name) throws a not-registered error": cases8["NitroModules registry / getHybridClass(unknown name) throws a not-registered error"],
    "nitro-modules.NitroModules registry / hasHybridClass(...) is case-sensitive": cases8["NitroModules registry / hasHybridClass(...) is case-sensitive"],
    "nitro-modules.NitroModules registry / hasHybridClass(...) is true for every getAllHybridClassNames() entry": cases8["NitroModules registry / hasHybridClass(...) is true for every getAllHybridClassNames() entry"],
    "nitro-modules.NitroModules registry / hasHybridClass(unknown name) is false": cases8["NitroModules registry / hasHybridClass(unknown name) is false"],
    "nitro-modules.NitroModules type checks / hasNativeState(...) is false for primitives": cases8["NitroModules type checks / hasNativeState(...) is false for primitives"],
    "nitro-modules.NitroModules type checks / hasNativeState({}) is false": cases8["NitroModules type checks / hasNativeState({}) is false"],
    "nitro-modules.NitroModules type checks / hasNativeState(a JS ArrayBuffer) is false": cases8["NitroModules type checks / hasNativeState(a JS ArrayBuffer) is false"],
    "nitro-modules.NitroModules type checks / hasNativeState(a native ArrayBuffer) is false": cases8["NitroModules type checks / hasNativeState(a native ArrayBuffer) is false"],
    "nitro-modules.NitroModules type checks / isHybridObject(...) is false for primitives": cases8["NitroModules type checks / isHybridObject(...) is false for primitives"],
    "nitro-modules.NitroModules type checks / isHybridObject({}) is false": cases8["NitroModules type checks / isHybridObject({}) is false"],
    "nitro-modules.NitroModules type checks / isHybridObject(a HybridObject prototype) is false": cases8["NitroModules type checks / isHybridObject(a HybridObject prototype) is false"],
    "nitro-modules.NitroModules type checks / isHybridObject(a native ArrayBuffer) is false": cases8["NitroModules type checks / isHybridObject(a native ArrayBuffer) is false"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / box({}) throws because it has no NativeState": cases8["NitroModules with a HybridObject / TestObjectCpp / box({}) throws because it has no NativeState"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / box(newTestObject()).unbox() returns that new object": cases8["NitroModules with a HybridObject / TestObjectCpp / box(newTestObject()).unbox() returns that new object"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / box(testObject) is not a HybridObject itself": cases8["NitroModules with a HybridObject / TestObjectCpp / box(testObject) is not a HybridObject itself"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / box(testObject) only exposes unbox": cases8["NitroModules with a HybridObject / TestObjectCpp / box(testObject) only exposes unbox"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / box(testObject) returns a boxed object": cases8["NitroModules with a HybridObject / TestObjectCpp / box(testObject) returns a boxed object"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / box(testObject).unbox() returns the same object": cases8["NitroModules with a HybridObject / TestObjectCpp / box(testObject).unbox() returns the same object"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / hasHybridClass(namespace + constructor.name) is true": cases8["NitroModules with a HybridObject / TestObjectCpp / hasHybridClass(namespace + constructor.name) is true"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / hasNativeState(testObject) is true": cases8["NitroModules with a HybridObject / TestObjectCpp / hasNativeState(testObject) is true"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / isHybridObject(testObject) is true": cases8["NitroModules with a HybridObject / TestObjectCpp / isHybridObject(testObject) is true"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectCpp / updateMemorySize(testObject) returns the same object": cases8["NitroModules with a HybridObject / TestObjectCpp / updateMemorySize(testObject) returns the same object"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / box({}) throws because it has no NativeState": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / box({}) throws because it has no NativeState"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / box(newTestObject()).unbox() returns that new object": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / box(newTestObject()).unbox() returns that new object"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / box(testObject) is not a HybridObject itself": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / box(testObject) is not a HybridObject itself"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / box(testObject) only exposes unbox": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / box(testObject) only exposes unbox"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / box(testObject) returns a boxed object": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / box(testObject) returns a boxed object"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / box(testObject).unbox() returns the same object": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / box(testObject).unbox() returns the same object"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / hasHybridClass(namespace + constructor.name) is true": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / hasHybridClass(namespace + constructor.name) is true"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / hasNativeState(testObject) is true": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / hasNativeState(testObject) is true"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / isHybridObject(testObject) is true": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / isHybridObject(testObject) is true"],
    "nitro-modules.NitroModules with a HybridObject / TestObjectSwiftKotlin / updateMemorySize(testObject) returns the same object": cases8["NitroModules with a HybridObject / TestObjectSwiftKotlin / updateMemorySize(testObject) returns the same object"],
    "nitro-modules.PlatformObject / getOSVersion() returns a nonempty OS version string": cases8["PlatformObject / getOSVersion() returns a nonempty OS version string"],
    "objects.HybridObject `this` binding / TestObjectCpp / a destructured method throws because `this` is unbound": cases9["HybridObject `this` binding / TestObjectCpp / a destructured method throws because `this` is unbound"],
    "objects.HybridObject `this` binding / TestObjectCpp / a method called on another HybridObject type throws": cases9["HybridObject `this` binding / TestObjectCpp / a method called on another HybridObject type throws"],
    "objects.HybridObject `this` binding / TestObjectCpp / a method called on the prototype throws": cases9["HybridObject `this` binding / TestObjectCpp / a method called on the prototype throws"],
    "objects.HybridObject `this` binding / TestObjectSwiftKotlin / a destructured method throws because `this` is unbound": cases9["HybridObject `this` binding / TestObjectSwiftKotlin / a destructured method throws because `this` is unbound"],
    "objects.HybridObject `this` binding / TestObjectSwiftKotlin / a method called on another HybridObject type throws": cases9["HybridObject `this` binding / TestObjectSwiftKotlin / a method called on another HybridObject type throws"],
    "objects.HybridObject `this` binding / TestObjectSwiftKotlin / a method called on the prototype throws": cases9["HybridObject `this` binding / TestObjectSwiftKotlin / a method called on the prototype throws"],
    "objects.HybridObject base members / TestObjectCpp / equals(itself) is true": cases9["HybridObject base members / TestObjectCpp / equals(itself) is true"],
    "objects.HybridObject base members / TestObjectCpp / equals(newTestObject()) is false": cases9["HybridObject base members / TestObjectCpp / equals(newTestObject()) is false"],
    "objects.HybridObject base members / TestObjectCpp / equals(thisObject) is true": cases9["HybridObject base members / TestObjectCpp / equals(thisObject) is true"],
    "objects.HybridObject base members / TestObjectCpp / namespace and name identify a registered HybridObject": cases9["HybridObject base members / TestObjectCpp / namespace and name identify a registered HybridObject"],
    "objects.HybridObject base members / TestObjectCpp / Object.keys(...) only lists the debug __type key": cases9["HybridObject base members / TestObjectCpp / Object.keys(...) only lists the debug __type key"],
    'objects.HybridObject base members / TestObjectCpp / toString() returns "[HybridObject <name>]"': cases9['HybridObject base members / TestObjectCpp / toString() returns "[HybridObject <name>]"'],
    "objects.HybridObject base members / TestObjectSwiftKotlin / equals(itself) is true": cases9["HybridObject base members / TestObjectSwiftKotlin / equals(itself) is true"],
    "objects.HybridObject base members / TestObjectSwiftKotlin / equals(newTestObject()) is false": cases9["HybridObject base members / TestObjectSwiftKotlin / equals(newTestObject()) is false"],
    "objects.HybridObject base members / TestObjectSwiftKotlin / equals(thisObject) is true": cases9["HybridObject base members / TestObjectSwiftKotlin / equals(thisObject) is true"],
    "objects.HybridObject base members / TestObjectSwiftKotlin / namespace and name identify a registered HybridObject": cases9["HybridObject base members / TestObjectSwiftKotlin / namespace and name identify a registered HybridObject"],
    "objects.HybridObject base members / TestObjectSwiftKotlin / Object.keys(...) only lists the debug __type key": cases9["HybridObject base members / TestObjectSwiftKotlin / Object.keys(...) only lists the debug __type key"],
    'objects.HybridObject base members / TestObjectSwiftKotlin / toString() returns "[HybridObject <name>]"': cases9['HybridObject base members / TestObjectSwiftKotlin / toString() returns "[HybridObject <name>]"'],
    "objects.HybridObject dispose() / TestObjectCpp / a method call after dispose() throws": cases9["HybridObject dispose() / TestObjectCpp / a method call after dispose() throws"],
    "objects.HybridObject dispose() / TestObjectCpp / a native reference re-wraps a disposed object in a new JS object": cases9["HybridObject dispose() / TestObjectCpp / a native reference re-wraps a disposed object in a new JS object"],
    "objects.HybridObject dispose() / TestObjectCpp / a property read after dispose() throws": cases9["HybridObject dispose() / TestObjectCpp / a property read after dispose() throws"],
    "objects.HybridObject dispose() / TestObjectCpp / a property write after dispose() throws": cases9["HybridObject dispose() / TestObjectCpp / a property write after dispose() throws"],
    "objects.HybridObject dispose() / TestObjectCpp / constructor and class name remain available after dispose()": cases9["HybridObject dispose() / TestObjectCpp / constructor and class name remain available after dispose()"],
    "objects.HybridObject dispose() / TestObjectCpp / dispose() leaves other instances usable": cases9["HybridObject dispose() / TestObjectCpp / dispose() leaves other instances usable"],
    "objects.HybridObject dispose() / TestObjectCpp / dispose() makes isHybridObject(...) false": cases9["HybridObject dispose() / TestObjectCpp / dispose() makes isHybridObject(...) false"],
    "objects.HybridObject dispose() / TestObjectCpp / dispose() returns undefined": cases9["HybridObject dispose() / TestObjectCpp / dispose() returns undefined"],
    "objects.HybridObject dispose() / TestObjectCpp / dispose() twice throws": cases9["HybridObject dispose() / TestObjectCpp / dispose() twice throws"],
    "objects.HybridObject dispose() / TestObjectCpp / toString() after dispose() throws": cases9["HybridObject dispose() / TestObjectCpp / toString() after dispose() throws"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / a method call after dispose() throws": cases9["HybridObject dispose() / TestObjectSwiftKotlin / a method call after dispose() throws"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / a native reference re-wraps a disposed object in a new JS object": cases9["HybridObject dispose() / TestObjectSwiftKotlin / a native reference re-wraps a disposed object in a new JS object"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / a property read after dispose() throws": cases9["HybridObject dispose() / TestObjectSwiftKotlin / a property read after dispose() throws"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / a property write after dispose() throws": cases9["HybridObject dispose() / TestObjectSwiftKotlin / a property write after dispose() throws"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / constructor and class name remain available after dispose()": cases9["HybridObject dispose() / TestObjectSwiftKotlin / constructor and class name remain available after dispose()"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / dispose() leaves other instances usable": cases9["HybridObject dispose() / TestObjectSwiftKotlin / dispose() leaves other instances usable"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / dispose() makes isHybridObject(...) false": cases9["HybridObject dispose() / TestObjectSwiftKotlin / dispose() makes isHybridObject(...) false"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / dispose() returns undefined": cases9["HybridObject dispose() / TestObjectSwiftKotlin / dispose() returns undefined"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / dispose() twice throws": cases9["HybridObject dispose() / TestObjectSwiftKotlin / dispose() twice throws"],
    "objects.HybridObject dispose() / TestObjectSwiftKotlin / toString() after dispose() throws": cases9["HybridObject dispose() / TestObjectSwiftKotlin / toString() after dispose() throws"],
    "objects.HybridObject equals() / TestObjectCpp / equals({}) throws because it has no NativeState": cases9["HybridObject equals() / TestObjectCpp / equals({}) throws because it has no NativeState"],
    "objects.HybridObject equals() / TestObjectCpp / equals(a HybridObject of another type) is false": cases9["HybridObject equals() / TestObjectCpp / equals(a HybridObject of another type) is false"],
    "objects.HybridObject equals() / TestObjectCpp / equals(undefined) throws": cases9["HybridObject equals() / TestObjectCpp / equals(undefined) throws"],
    "objects.HybridObject equals() / TestObjectSwiftKotlin / equals({}) throws because it has no NativeState": cases9["HybridObject equals() / TestObjectSwiftKotlin / equals({}) throws because it has no NativeState"],
    "objects.HybridObject equals() / TestObjectSwiftKotlin / equals(a HybridObject of another type) is false": cases9["HybridObject equals() / TestObjectSwiftKotlin / equals(a HybridObject of another type) is false"],
    "objects.HybridObject equals() / TestObjectSwiftKotlin / equals(undefined) throws": cases9["HybridObject equals() / TestObjectSwiftKotlin / equals(undefined) throws"],
    "objects.HybridObject identity / TestObjectCpp / different instances share the same prototype": cases9["HybridObject identity / TestObjectCpp / different instances share the same prototype"],
    "objects.HybridObject identity / TestObjectCpp / newTestObject() returns a different JS object every time": cases9["HybridObject identity / TestObjectCpp / newTestObject() returns a different JS object every time"],
    "objects.HybridObject identity / TestObjectCpp / newTestObject().equals(newTestObject()) is false": cases9["HybridObject identity / TestObjectCpp / newTestObject().equals(newTestObject()) is false"],
    "objects.HybridObject identity / TestObjectCpp / thisObject returns the instance itself": cases9["HybridObject identity / TestObjectCpp / thisObject returns the instance itself"],
    "objects.HybridObject identity / TestObjectCpp / thisObject returns the same JS object every time": cases9["HybridObject identity / TestObjectCpp / thisObject returns the same JS object every time"],
    "objects.HybridObject identity / TestObjectCpp / thisObject.equals(thisObject) is true": cases9["HybridObject identity / TestObjectCpp / thisObject.equals(thisObject) is true"],
    "objects.HybridObject identity / TestObjectSwiftKotlin / different instances share the same prototype": cases9["HybridObject identity / TestObjectSwiftKotlin / different instances share the same prototype"],
    "objects.HybridObject identity / TestObjectSwiftKotlin / newTestObject() returns a different JS object every time": cases9["HybridObject identity / TestObjectSwiftKotlin / newTestObject() returns a different JS object every time"],
    "objects.HybridObject identity / TestObjectSwiftKotlin / newTestObject().equals(newTestObject()) is false": cases9["HybridObject identity / TestObjectSwiftKotlin / newTestObject().equals(newTestObject()) is false"],
    "objects.HybridObject identity / TestObjectSwiftKotlin / thisObject returns the instance itself": cases9["HybridObject identity / TestObjectSwiftKotlin / thisObject returns the instance itself"],
    "objects.HybridObject identity / TestObjectSwiftKotlin / thisObject returns the same JS object every time": cases9["HybridObject identity / TestObjectSwiftKotlin / thisObject returns the same JS object every time"],
    "objects.HybridObject identity / TestObjectSwiftKotlin / thisObject.equals(thisObject) is true": cases9["HybridObject identity / TestObjectSwiftKotlin / thisObject.equals(thisObject) is true"],
    "objects.HybridObject identity in containers / TestObjectCpp / bounceHybridObjects(...) keeps the JS identity of every element": cases9["HybridObject identity in containers / TestObjectCpp / bounceHybridObjects(...) keeps the JS identity of every element"],
    "objects.HybridObject identity in containers / TestObjectSwiftKotlin / bounceHybridObjects(...) keeps the JS identity of every element": cases9["HybridObject identity in containers / TestObjectSwiftKotlin / bounceHybridObjects(...) keeps the JS identity of every element"],
    'objects.HybridObject members / TestObjectCpp / __type is "HybridObject<name>" in debug': cases9['HybridObject members / TestObjectCpp / __type is "HybridObject<name>" in debug'],
    "objects.HybridObject members / TestObjectCpp / addNumbers.length is its parameter count": cases9["HybridObject members / TestObjectCpp / addNumbers.length is its parameter count"],
    "objects.HybridObject members / TestObjectCpp / addNumbers.name is the method name": cases9["HybridObject members / TestObjectCpp / addNumbers.name is the method name"],
    "objects.HybridObject members / TestObjectCpp / methods are enumerable, read-only and not configurable": cases9["HybridObject members / TestObjectCpp / methods are enumerable, read-only and not configurable"],
    "objects.HybridObject members / TestObjectCpp / property getters read the instance bound to `this`": cases9["HybridObject members / TestObjectCpp / property getters read the instance bound to `this`"],
    "objects.HybridObject members / TestObjectCpp / prototype is frozen in debug": cases9["HybridObject members / TestObjectCpp / prototype is frozen in debug"],
    "objects.HybridObject members / TestObjectCpp / readonly properties only have a getter": cases9["HybridObject members / TestObjectCpp / readonly properties only have a getter"],
    "objects.HybridObject members / TestObjectCpp / writable properties have a getter and a setter": cases9["HybridObject members / TestObjectCpp / writable properties have a getter and a setter"],
    'objects.HybridObject members / TestObjectSwiftKotlin / __type is "HybridObject<name>" in debug': cases9['HybridObject members / TestObjectSwiftKotlin / __type is "HybridObject<name>" in debug'],
    "objects.HybridObject members / TestObjectSwiftKotlin / addNumbers.length is its parameter count": cases9["HybridObject members / TestObjectSwiftKotlin / addNumbers.length is its parameter count"],
    "objects.HybridObject members / TestObjectSwiftKotlin / addNumbers.name is the method name": cases9["HybridObject members / TestObjectSwiftKotlin / addNumbers.name is the method name"],
    "objects.HybridObject members / TestObjectSwiftKotlin / methods are enumerable, read-only and not configurable": cases9["HybridObject members / TestObjectSwiftKotlin / methods are enumerable, read-only and not configurable"],
    "objects.HybridObject members / TestObjectSwiftKotlin / property getters read the instance bound to `this`": cases9["HybridObject members / TestObjectSwiftKotlin / property getters read the instance bound to `this`"],
    "objects.HybridObject members / TestObjectSwiftKotlin / prototype is frozen in debug": cases9["HybridObject members / TestObjectSwiftKotlin / prototype is frozen in debug"],
    "objects.HybridObject members / TestObjectSwiftKotlin / readonly properties only have a getter": cases9["HybridObject members / TestObjectSwiftKotlin / readonly properties only have a getter"],
    "objects.HybridObject members / TestObjectSwiftKotlin / writable properties have a getter and a setter": cases9["HybridObject members / TestObjectSwiftKotlin / writable properties have a getter and a setter"],
    "objects.HybridObject prototype / TestObjectCpp / prototype has no NativeState, only the instance has one": cases9["HybridObject prototype / TestObjectCpp / prototype has no NativeState, only the instance has one"],
    "objects.HybridObject prototype / TestObjectCpp / prototype has simpleFunc": cases9["HybridObject prototype / TestObjectCpp / prototype has simpleFunc"],
    "objects.HybridObject prototype / TestObjectCpp / prototype inherits the shared HybridObject root toString": cases9["HybridObject prototype / TestObjectCpp / prototype inherits the shared HybridObject root toString"],
    "objects.HybridObject prototype / TestObjectCpp / prototype of the prototype has toString and equals": cases9["HybridObject prototype / TestObjectCpp / prototype of the prototype has toString and equals"],
    "objects.HybridObject prototype / TestObjectSwiftKotlin / prototype has no NativeState, only the instance has one": cases9["HybridObject prototype / TestObjectSwiftKotlin / prototype has no NativeState, only the instance has one"],
    "objects.HybridObject prototype / TestObjectSwiftKotlin / prototype has simpleFunc": cases9["HybridObject prototype / TestObjectSwiftKotlin / prototype has simpleFunc"],
    "objects.HybridObject prototype / TestObjectSwiftKotlin / prototype inherits the shared HybridObject root toString": cases9["HybridObject prototype / TestObjectSwiftKotlin / prototype inherits the shared HybridObject root toString"],
    "objects.HybridObject prototype / TestObjectSwiftKotlin / prototype of the prototype has toString and equals": cases9["HybridObject prototype / TestObjectSwiftKotlin / prototype of the prototype has toString and equals"],
    "objects.HybridObject-returning members / TestObjectCpp / newTestObject() returns a HybridObject of the same type": cases9["HybridObject-returning members / TestObjectCpp / newTestObject() returns a HybridObject of the same type"],
    "objects.HybridObject-returning members / TestObjectCpp / thisObject returns a HybridObject of the same type": cases9["HybridObject-returning members / TestObjectCpp / thisObject returns a HybridObject of the same type"],
    "objects.HybridObject-returning members / TestObjectSwiftKotlin / newTestObject() returns a HybridObject of the same type": cases9["HybridObject-returning members / TestObjectSwiftKotlin / newTestObject() returns a HybridObject of the same type"],
    "objects.HybridObject-returning members / TestObjectSwiftKotlin / thisObject returns a HybridObject of the same type": cases9["HybridObject-returning members / TestObjectSwiftKotlin / thisObject returns a HybridObject of the same type"],
    'objects.Inheritance / TestObjectCpp / createBase() has name "Base"': cases9['Inheritance / TestObjectCpp / createBase() has name "Base"'],
    "objects.Inheritance / TestObjectCpp / createBase() returns a Base": cases9["Inheritance / TestObjectCpp / createBase() returns a Base"],
    'objects.Inheritance / TestObjectCpp / createBaseActualChild() has name "Child"': cases9['Inheritance / TestObjectCpp / createBaseActualChild() has name "Child"'],
    "objects.Inheritance / TestObjectCpp / createBaseActualChild() has overridden toString()": cases9["Inheritance / TestObjectCpp / createBaseActualChild() has overridden toString()"],
    "objects.Inheritance / TestObjectCpp / createBaseActualChild() is actually a Child": cases9["Inheritance / TestObjectCpp / createBaseActualChild() is actually a Child"],
    "objects.Inheritance / TestObjectCpp / createBaseActualChild() returns a Base": cases9["Inheritance / TestObjectCpp / createBaseActualChild() returns a Base"],
    "objects.Inheritance / TestObjectCpp / createBaseActualGrandchild() preserves the Grandchild type": cases9["Inheritance / TestObjectCpp / createBaseActualGrandchild() preserves the Grandchild type"],
    'objects.Inheritance / TestObjectCpp / createChild() has name "Child"': cases9['Inheritance / TestObjectCpp / createChild() has name "Child"'],
    "objects.Inheritance / TestObjectCpp / createChild() has overridden toString()": cases9["Inheritance / TestObjectCpp / createChild() has overridden toString()"],
    "objects.Inheritance / TestObjectCpp / createChild() returns a Child with Base members": cases9["Inheritance / TestObjectCpp / createChild() returns a Child with Base members"],
    "objects.Inheritance / TestObjectCpp / createChildActualGrandchild() preserves the Grandchild type": cases9["Inheritance / TestObjectCpp / createChildActualGrandchild() preserves the Grandchild type"],
    "objects.Inheritance / TestObjectCpp / createGrandchild() returns a Grandchild with Child and Base members": cases9["Inheritance / TestObjectCpp / createGrandchild() returns a Grandchild with Child and Base members"],
    'objects.Inheritance / TestObjectSwiftKotlin / createBase() has name "Base"': cases9['Inheritance / TestObjectSwiftKotlin / createBase() has name "Base"'],
    "objects.Inheritance / TestObjectSwiftKotlin / createBase() returns a Base": cases9["Inheritance / TestObjectSwiftKotlin / createBase() returns a Base"],
    'objects.Inheritance / TestObjectSwiftKotlin / createBaseActualChild() has name "Child"': cases9['Inheritance / TestObjectSwiftKotlin / createBaseActualChild() has name "Child"'],
    "objects.Inheritance / TestObjectSwiftKotlin / createBaseActualChild() has overridden toString()": cases9["Inheritance / TestObjectSwiftKotlin / createBaseActualChild() has overridden toString()"],
    "objects.Inheritance / TestObjectSwiftKotlin / createBaseActualChild() is actually a Child": cases9["Inheritance / TestObjectSwiftKotlin / createBaseActualChild() is actually a Child"],
    "objects.Inheritance / TestObjectSwiftKotlin / createBaseActualChild() returns a Base": cases9["Inheritance / TestObjectSwiftKotlin / createBaseActualChild() returns a Base"],
    "objects.Inheritance / TestObjectSwiftKotlin / createBaseActualGrandchild() preserves the Grandchild type": cases9["Inheritance / TestObjectSwiftKotlin / createBaseActualGrandchild() preserves the Grandchild type"],
    'objects.Inheritance / TestObjectSwiftKotlin / createChild() has name "Child"': cases9['Inheritance / TestObjectSwiftKotlin / createChild() has name "Child"'],
    "objects.Inheritance / TestObjectSwiftKotlin / createChild() has overridden toString()": cases9["Inheritance / TestObjectSwiftKotlin / createChild() has overridden toString()"],
    "objects.Inheritance / TestObjectSwiftKotlin / createChild() returns a Child with Base members": cases9["Inheritance / TestObjectSwiftKotlin / createChild() returns a Child with Base members"],
    "objects.Inheritance / TestObjectSwiftKotlin / createChildActualGrandchild() preserves the Grandchild type": cases9["Inheritance / TestObjectSwiftKotlin / createChildActualGrandchild() preserves the Grandchild type"],
    "objects.Inheritance / TestObjectSwiftKotlin / createGrandchild() returns a Grandchild with Child and Base members": cases9["Inheritance / TestObjectSwiftKotlin / createGrandchild() returns a Grandchild with Child and Base members"],
    "objects.Inheritance casts / TestObjectCpp / bounceBase({}) throws because it has no NativeState": cases9["Inheritance casts / TestObjectCpp / bounceBase({}) throws because it has no NativeState"],
    "objects.Inheritance casts / TestObjectCpp / bounceBase(another HybridObject type) throws": cases9["Inheritance casts / TestObjectCpp / bounceBase(another HybridObject type) throws"],
    "objects.Inheritance casts / TestObjectCpp / bounceBase(Base) returns the same Base": cases9["Inheritance casts / TestObjectCpp / bounceBase(Base) returns the same Base"],
    "objects.Inheritance casts / TestObjectCpp / bounceBase(Child) returns the same Child": cases9["Inheritance casts / TestObjectCpp / bounceBase(Child) returns the same Child"],
    "objects.Inheritance casts / TestObjectCpp / bounceBase(createBaseActualChild()) returns the same object": cases9["Inheritance casts / TestObjectCpp / bounceBase(createBaseActualChild()) returns the same object"],
    "objects.Inheritance casts / TestObjectCpp / bounceChild(Base) throws": cases9["Inheritance casts / TestObjectCpp / bounceChild(Base) throws"],
    "objects.Inheritance casts / TestObjectCpp / bounceChild(Child) returns the same Child": cases9["Inheritance casts / TestObjectCpp / bounceChild(Child) returns the same Child"],
    "objects.Inheritance casts / TestObjectCpp / bounceChild(createBaseActualChild()) accepts the actual Child": cases9["Inheritance casts / TestObjectCpp / bounceChild(createBaseActualChild()) accepts the actual Child"],
    "objects.Inheritance casts / TestObjectCpp / bounceChildBase(Base) throws": cases9["Inheritance casts / TestObjectCpp / bounceChildBase(Base) throws"],
    "objects.Inheritance casts / TestObjectCpp / bounceChildBase(Child) returns the same Child": cases9["Inheritance casts / TestObjectCpp / bounceChildBase(Child) returns the same Child"],
    "objects.Inheritance casts / TestObjectCpp / castBase(Child) returns the same Child": cases9["Inheritance casts / TestObjectCpp / castBase(Child) returns the same Child"],
    "objects.Inheritance casts / TestObjectCpp / castBase(createBaseActualChild()) returns the same object": cases9["Inheritance casts / TestObjectCpp / castBase(createBaseActualChild()) returns the same object"],
    "objects.Inheritance casts / TestObjectCpp / castBase(registered Child) returns the same object": cases9["Inheritance casts / TestObjectCpp / castBase(registered Child) returns the same object"],
    "objects.Inheritance casts / TestObjectCpp / Grandchild roundtrips through Grandchild, Child and Base": cases9["Inheritance casts / TestObjectCpp / Grandchild roundtrips through Grandchild, Child and Base"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceBase({}) throws because it has no NativeState": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceBase({}) throws because it has no NativeState"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceBase(another HybridObject type) throws": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceBase(another HybridObject type) throws"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceBase(Base) returns the same Base": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceBase(Base) returns the same Base"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceBase(Child) returns the same Child": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceBase(Child) returns the same Child"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceBase(createBaseActualChild()) returns the same object": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceBase(createBaseActualChild()) returns the same object"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceChild(Base) throws": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceChild(Base) throws"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceChild(Child) returns the same Child": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceChild(Child) returns the same Child"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceChild(createBaseActualChild()) accepts the actual Child": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceChild(createBaseActualChild()) accepts the actual Child"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceChildBase(Base) throws": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceChildBase(Base) throws"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / bounceChildBase(Child) returns the same Child": cases9["Inheritance casts / TestObjectSwiftKotlin / bounceChildBase(Child) returns the same Child"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / castBase(Child) returns the same Child": cases9["Inheritance casts / TestObjectSwiftKotlin / castBase(Child) returns the same Child"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / castBase(createBaseActualChild()) returns the same object": cases9["Inheritance casts / TestObjectSwiftKotlin / castBase(createBaseActualChild()) returns the same object"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / castBase(registered Child) returns the same object": cases9["Inheritance casts / TestObjectSwiftKotlin / castBase(registered Child) returns the same object"],
    "objects.Inheritance casts / TestObjectSwiftKotlin / Grandchild roundtrips through Grandchild, Child and Base": cases9["Inheritance casts / TestObjectSwiftKotlin / Grandchild roundtrips through Grandchild, Child and Base"],
    "objects.Inheritance members / TestObjectCpp / Base and Child do not have Grandchild members": cases9["Inheritance members / TestObjectCpp / Base and Child do not have Grandchild members"],
    "objects.Inheritance members / TestObjectCpp / createBase() does not have Child methods": cases9["Inheritance members / TestObjectCpp / createBase() does not have Child methods"],
    "objects.Inheritance members / TestObjectCpp / createBase() has the default toString()": cases9["Inheritance members / TestObjectCpp / createBase() has the default toString()"],
    "objects.Inheritance members / TestObjectCpp / createChild() is not equal to another Child": cases9["Inheritance members / TestObjectCpp / createChild() is not equal to another Child"],
    "objects.Inheritance members / TestObjectCpp / createGrandchild() inherits Child and Base methods": cases9["Inheritance members / TestObjectCpp / createGrandchild() inherits Child and Base methods"],
    "objects.Inheritance members / TestObjectSwiftKotlin / Base and Child do not have Grandchild members": cases9["Inheritance members / TestObjectSwiftKotlin / Base and Child do not have Grandchild members"],
    "objects.Inheritance members / TestObjectSwiftKotlin / createBase() does not have Child methods": cases9["Inheritance members / TestObjectSwiftKotlin / createBase() does not have Child methods"],
    "objects.Inheritance members / TestObjectSwiftKotlin / createBase() has the default toString()": cases9["Inheritance members / TestObjectSwiftKotlin / createBase() has the default toString()"],
    "objects.Inheritance members / TestObjectSwiftKotlin / createChild() is not equal to another Child": cases9["Inheritance members / TestObjectSwiftKotlin / createChild() is not equal to another Child"],
    "objects.Inheritance members / TestObjectSwiftKotlin / createGrandchild() inherits Child and Base methods": cases9["Inheritance members / TestObjectSwiftKotlin / createGrandchild() inherits Child and Base methods"],
    "objects.Inheritance prototypes / TestObjectCpp / createBase() prototype chain is Base, HybridObject": cases9["Inheritance prototypes / TestObjectCpp / createBase() prototype chain is Base, HybridObject"],
    "objects.Inheritance prototypes / TestObjectCpp / createBaseActualChild() has the Child prototype": cases9["Inheritance prototypes / TestObjectCpp / createBaseActualChild() has the Child prototype"],
    "objects.Inheritance prototypes / TestObjectCpp / createChild() prototype chain is Child, Base, HybridObject": cases9["Inheritance prototypes / TestObjectCpp / createChild() prototype chain is Child, Base, HybridObject"],
    "objects.Inheritance prototypes / TestObjectCpp / createChild() prototype extends the createBase() prototype": cases9["Inheritance prototypes / TestObjectCpp / createChild() prototype extends the createBase() prototype"],
    "objects.Inheritance prototypes / TestObjectCpp / createChild() reuses its implementation's constructor and prototype": cases9["Inheritance prototypes / TestObjectCpp / createChild() reuses its implementation's constructor and prototype"],
    "objects.Inheritance prototypes / TestObjectCpp / createChild() shares the registered Child prototype": cases9["Inheritance prototypes / TestObjectCpp / createChild() shares the registered Child prototype"],
    "objects.Inheritance prototypes / TestObjectCpp / createGrandchild() prototype extends Child and Base": cases9["Inheritance prototypes / TestObjectCpp / createGrandchild() prototype extends Child and Base"],
    "objects.Inheritance prototypes / TestObjectSwiftKotlin / createBase() prototype chain is Base, HybridObject": cases9["Inheritance prototypes / TestObjectSwiftKotlin / createBase() prototype chain is Base, HybridObject"],
    "objects.Inheritance prototypes / TestObjectSwiftKotlin / createBaseActualChild() has the Child prototype": cases9["Inheritance prototypes / TestObjectSwiftKotlin / createBaseActualChild() has the Child prototype"],
    "objects.Inheritance prototypes / TestObjectSwiftKotlin / createChild() prototype chain is Child, Base, HybridObject": cases9["Inheritance prototypes / TestObjectSwiftKotlin / createChild() prototype chain is Child, Base, HybridObject"],
    "objects.Inheritance prototypes / TestObjectSwiftKotlin / createChild() prototype extends the createBase() prototype": cases9["Inheritance prototypes / TestObjectSwiftKotlin / createChild() prototype extends the createBase() prototype"],
    "objects.Inheritance prototypes / TestObjectSwiftKotlin / createChild() reuses its implementation's constructor and prototype": cases9["Inheritance prototypes / TestObjectSwiftKotlin / createChild() reuses its implementation's constructor and prototype"],
    "objects.Inheritance prototypes / TestObjectSwiftKotlin / createChild() shares the registered Child prototype": cases9["Inheritance prototypes / TestObjectSwiftKotlin / createChild() shares the registered Child prototype"],
    "objects.Inheritance prototypes / TestObjectSwiftKotlin / createGrandchild() prototype extends Child and Base": cases9["Inheritance prototypes / TestObjectSwiftKotlin / createGrandchild() prototype extends Child and Base"],
    "objects.Static methods / TestObjectCpp / functions report their name and arity": cases9["Static methods / TestObjectCpp / functions report their name and arity"],
    "objects.Static methods / TestObjectCpp / functions work detached and from JavaScript subclasses": cases9["Static methods / TestObjectCpp / functions work detached and from JavaScript subclasses"],
    "objects.Static methods / TestObjectCpp / invalid arguments throw": cases9["Static methods / TestObjectCpp / invalid arguments throw"],
    "objects.Static methods / TestObjectCpp / long and runtime-built strings round-trip": cases9["Static methods / TestObjectCpp / long and runtime-built strings round-trip"],
    "objects.Static methods / TestObjectCpp / native errors carry the method name and message": cases9["Static methods / TestObjectCpp / native errors carry the method name and message"],
    "objects.Static methods / TestObjectCpp / numbers and booleans round-trip": cases9["Static methods / TestObjectCpp / numbers and booleans round-trip"],
    "objects.Static methods / TestObjectCpp / strings keep every character": cases9["Static methods / TestObjectCpp / strings keep every character"],
    "objects.Static methods / TestObjectCpp / structs round-trip": cases9["Static methods / TestObjectCpp / structs round-trip"],
    "objects.Static methods / TestObjectSwiftKotlin / functions report their name and arity": cases9["Static methods / TestObjectSwiftKotlin / functions report their name and arity"],
    "objects.Static methods / TestObjectSwiftKotlin / functions work detached and from JavaScript subclasses": cases9["Static methods / TestObjectSwiftKotlin / functions work detached and from JavaScript subclasses"],
    "objects.Static methods / TestObjectSwiftKotlin / invalid arguments throw": cases9["Static methods / TestObjectSwiftKotlin / invalid arguments throw"],
    "objects.Static methods / TestObjectSwiftKotlin / long and runtime-built strings round-trip": cases9["Static methods / TestObjectSwiftKotlin / long and runtime-built strings round-trip"],
    "objects.Static methods / TestObjectSwiftKotlin / native errors carry the method name and message": cases9["Static methods / TestObjectSwiftKotlin / native errors carry the method name and message"],
    "objects.Static methods / TestObjectSwiftKotlin / numbers and booleans round-trip": cases9["Static methods / TestObjectSwiftKotlin / numbers and booleans round-trip"],
    "objects.Static methods / TestObjectSwiftKotlin / strings keep every character": cases9["Static methods / TestObjectSwiftKotlin / strings keep every character"],
    "objects.Static methods / TestObjectSwiftKotlin / structs round-trip": cases9["Static methods / TestObjectSwiftKotlin / structs round-trip"],
    "objects.Static properties / TestObjectCpp / invalid values leave the writable property unchanged": cases9["Static properties / TestObjectCpp / invalid values leave the writable property unchanged"],
    "objects.Static properties / TestObjectCpp / JavaScript subclasses inherit the same static storage": cases9["Static properties / TestObjectCpp / JavaScript subclasses inherit the same static storage"],
    "objects.Static properties / TestObjectCpp / properties are non-enumerable, non-configurable accessors": cases9["Static properties / TestObjectCpp / properties are non-enumerable, non-configurable accessors"],
    "objects.Static properties / TestObjectCpp / readonlyNumber cannot be changed": cases9["Static properties / TestObjectCpp / readonlyNumber cannot be changed"],
    "objects.Static properties / TestObjectCpp / separate instances share the constructor's property": cases9["Static properties / TestObjectCpp / separate instances share the constructor's property"],
    "objects.Static properties / TestObjectSwiftKotlin / invalid values leave the writable property unchanged": cases9["Static properties / TestObjectSwiftKotlin / invalid values leave the writable property unchanged"],
    "objects.Static properties / TestObjectSwiftKotlin / JavaScript subclasses inherit the same static storage": cases9["Static properties / TestObjectSwiftKotlin / JavaScript subclasses inherit the same static storage"],
    "objects.Static properties / TestObjectSwiftKotlin / properties are non-enumerable, non-configurable accessors": cases9["Static properties / TestObjectSwiftKotlin / properties are non-enumerable, non-configurable accessors"],
    "objects.Static properties / TestObjectSwiftKotlin / readonlyNumber cannot be changed": cases9["Static properties / TestObjectSwiftKotlin / readonlyNumber cannot be changed"],
    "objects.Static properties / TestObjectSwiftKotlin / separate instances share the constructor's property": cases9["Static properties / TestObjectSwiftKotlin / separate instances share the constructor's property"],
    "objects.Three-level Swift inheritance / borrowed ancestor getters dispatch to the Grandchild implementation": cases9["Three-level Swift inheritance / borrowed ancestor getters dispatch to the Grandchild implementation"],
    "objects.Three-level Swift inheritance / borrowed ancestor methods accept Grandchild receivers": cases9["Three-level Swift inheritance / borrowed ancestor methods accept Grandchild receivers"],
    "objects.Three-level Swift inheritance / constructors and prototypes preserve every declared level": cases9["Three-level Swift inheritance / constructors and prototypes preserve every declared level"],
    "objects.registeredGrandchildConstructor": registeredGrandchildConstructor,
    "runtime.Errors / TestObjectCpp / addNumbers(...) still works after funcThatThrows() threw": cases10["Errors / TestObjectCpp / addNumbers(...) still works after funcThatThrows() threw"],
    'runtime.Errors / TestObjectCpp / castBase(...) error message is "<name>.castBase(...): <native message>"': cases10['Errors / TestObjectCpp / castBase(...) error message is "<name>.castBase(...): <native message>"'],
    'runtime.Errors / TestObjectCpp / funcThatThrows(...) error message is "<name>.funcThatThrows(...): <native message>"': cases10['Errors / TestObjectCpp / funcThatThrows(...) error message is "<name>.funcThatThrows(...): <native message>"'],
    "runtime.Errors / TestObjectCpp / funcThatThrows() throws an Error instance": cases10["Errors / TestObjectCpp / funcThatThrows() throws an Error instance"],
    "runtime.Errors / TestObjectCpp / funcThatThrows() throws with the method name and message": cases10["Errors / TestObjectCpp / funcThatThrows() throws with the method name and message"],
    "runtime.Errors / TestObjectCpp / funcThatThrows(1) throws an argument count error": cases10["Errors / TestObjectCpp / funcThatThrows(1) throws an argument count error"],
    'runtime.Errors / TestObjectCpp / funcThatThrowsBeforePromise(...) error message is "<name>.funcThatThrowsBeforePromise(...): <native message>"': cases10['Errors / TestObjectCpp / funcThatThrowsBeforePromise(...) error message is "<name>.funcThatThrowsBeforePromise(...): <native message>"'],
    "runtime.Errors / TestObjectCpp / funcThatThrowsBeforePromise() throws before creating a Promise": cases10["Errors / TestObjectCpp / funcThatThrowsBeforePromise() throws before creating a Promise"],
    'runtime.Errors / TestObjectCpp / throwError(...) error message is "<name>.throwError(...): <native message>"': cases10['Errors / TestObjectCpp / throwError(...) error message is "<name>.throwError(...): <native message>"'],
    "runtime.Errors / TestObjectCpp / throwError(...) keeps a custom error name": cases10["Errors / TestObjectCpp / throwError(...) keeps a custom error name"],
    "runtime.Errors / TestObjectCpp / throwError(...) keeps the name of a TypeError": cases10["Errors / TestObjectCpp / throwError(...) keeps the name of a TypeError"],
    "runtime.Errors / TestObjectCpp / throwError(...) throws a conversion error for a non-Error argument": cases10["Errors / TestObjectCpp / throwError(...) throws a conversion error for a non-Error argument"],
    "runtime.Errors / TestObjectCpp / throwError() without an argument throws an argument count error": cases10["Errors / TestObjectCpp / throwError() without an argument throws an argument count error"],
    "runtime.Errors / TestObjectCpp / throwError(error) rethrows the JS error message": cases10["Errors / TestObjectCpp / throwError(error) rethrows the JS error message"],
    "runtime.Errors / TestObjectSwiftKotlin / addNumbers(...) still works after funcThatThrows() threw": cases10["Errors / TestObjectSwiftKotlin / addNumbers(...) still works after funcThatThrows() threw"],
    'runtime.Errors / TestObjectSwiftKotlin / castBase(...) error message is "<name>.castBase(...): <native message>"': cases10['Errors / TestObjectSwiftKotlin / castBase(...) error message is "<name>.castBase(...): <native message>"'],
    'runtime.Errors / TestObjectSwiftKotlin / funcThatThrows(...) error message is "<name>.funcThatThrows(...): <native message>"': cases10['Errors / TestObjectSwiftKotlin / funcThatThrows(...) error message is "<name>.funcThatThrows(...): <native message>"'],
    "runtime.Errors / TestObjectSwiftKotlin / funcThatThrows() throws an Error instance": cases10["Errors / TestObjectSwiftKotlin / funcThatThrows() throws an Error instance"],
    "runtime.Errors / TestObjectSwiftKotlin / funcThatThrows() throws with the method name and message": cases10["Errors / TestObjectSwiftKotlin / funcThatThrows() throws with the method name and message"],
    "runtime.Errors / TestObjectSwiftKotlin / funcThatThrows(1) throws an argument count error": cases10["Errors / TestObjectSwiftKotlin / funcThatThrows(1) throws an argument count error"],
    'runtime.Errors / TestObjectSwiftKotlin / funcThatThrowsBeforePromise(...) error message is "<name>.funcThatThrowsBeforePromise(...): <native message>"': cases10['Errors / TestObjectSwiftKotlin / funcThatThrowsBeforePromise(...) error message is "<name>.funcThatThrowsBeforePromise(...): <native message>"'],
    "runtime.Errors / TestObjectSwiftKotlin / funcThatThrowsBeforePromise() throws before creating a Promise": cases10["Errors / TestObjectSwiftKotlin / funcThatThrowsBeforePromise() throws before creating a Promise"],
    'runtime.Errors / TestObjectSwiftKotlin / throwError(...) error message is "<name>.throwError(...): <native message>"': cases10['Errors / TestObjectSwiftKotlin / throwError(...) error message is "<name>.throwError(...): <native message>"'],
    "runtime.Errors / TestObjectSwiftKotlin / throwError(...) keeps a custom error name": cases10["Errors / TestObjectSwiftKotlin / throwError(...) keeps a custom error name"],
    "runtime.Errors / TestObjectSwiftKotlin / throwError(...) keeps the name of a TypeError": cases10["Errors / TestObjectSwiftKotlin / throwError(...) keeps the name of a TypeError"],
    "runtime.Errors / TestObjectSwiftKotlin / throwError(...) throws a conversion error for a non-Error argument": cases10["Errors / TestObjectSwiftKotlin / throwError(...) throws a conversion error for a non-Error argument"],
    "runtime.Errors / TestObjectSwiftKotlin / throwError() without an argument throws an argument count error": cases10["Errors / TestObjectSwiftKotlin / throwError() without an argument throws an argument count error"],
    "runtime.Errors / TestObjectSwiftKotlin / throwError(error) rethrows the JS error message": cases10["Errors / TestObjectSwiftKotlin / throwError(error) rethrows the JS error message"],
    "runtime.concurrentNativePromises": concurrentNativePromises,
    "runtime.microtasksDrainInOrder": microtasksDrainInOrder,
    "values.Argument count validation / TestObjectCpp / addNumbers(...) checks the argument count before the types": cases11["Argument count validation / TestObjectCpp / addNumbers(...) checks the argument count before the types"],
    "values.Argument count validation / TestObjectCpp / addNumbers(...) throws for one argument": cases11["Argument count validation / TestObjectCpp / addNumbers(...) throws for one argument"],
    "values.Argument count validation / TestObjectCpp / addNumbers(...) throws for three arguments": cases11["Argument count validation / TestObjectCpp / addNumbers(...) throws for three arguments"],
    "values.Argument count validation / TestObjectCpp / addNumbers() throws for no arguments": cases11["Argument count validation / TestObjectCpp / addNumbers() throws for no arguments"],
    "values.Argument count validation / TestObjectCpp / multipleArguments(...) throws for a missing argument": cases11["Argument count validation / TestObjectCpp / multipleArguments(...) throws for a missing argument"],
    "values.Argument count validation / TestObjectCpp / simpleFunc(...) throws for an unexpected argument": cases11["Argument count validation / TestObjectCpp / simpleFunc(...) throws for an unexpected argument"],
    "values.Argument count validation / TestObjectSwiftKotlin / addNumbers(...) checks the argument count before the types": cases11["Argument count validation / TestObjectSwiftKotlin / addNumbers(...) checks the argument count before the types"],
    "values.Argument count validation / TestObjectSwiftKotlin / addNumbers(...) throws for one argument": cases11["Argument count validation / TestObjectSwiftKotlin / addNumbers(...) throws for one argument"],
    "values.Argument count validation / TestObjectSwiftKotlin / addNumbers(...) throws for three arguments": cases11["Argument count validation / TestObjectSwiftKotlin / addNumbers(...) throws for three arguments"],
    "values.Argument count validation / TestObjectSwiftKotlin / addNumbers() throws for no arguments": cases11["Argument count validation / TestObjectSwiftKotlin / addNumbers() throws for no arguments"],
    "values.Argument count validation / TestObjectSwiftKotlin / multipleArguments(...) throws for a missing argument": cases11["Argument count validation / TestObjectSwiftKotlin / multipleArguments(...) throws for a missing argument"],
    "values.Argument count validation / TestObjectSwiftKotlin / simpleFunc(...) throws for an unexpected argument": cases11["Argument count validation / TestObjectSwiftKotlin / simpleFunc(...) throws for an unexpected argument"],
    "values.Argument type validation / TestObjectCpp / addNumbers(...) throws for a BigInt": cases11["Argument type validation / TestObjectCpp / addNumbers(...) throws for a BigInt"],
    "values.Argument type validation / TestObjectCpp / addNumbers(...) throws for a numeric string": cases11["Argument type validation / TestObjectCpp / addNumbers(...) throws for a numeric string"],
    "values.Argument type validation / TestObjectCpp / addNumbers(...) throws for an explicit undefined": cases11["Argument type validation / TestObjectCpp / addNumbers(...) throws for an explicit undefined"],
    "values.Argument type validation / TestObjectCpp / addStrings(...) throws for a number": cases11["Argument type validation / TestObjectCpp / addStrings(...) throws for a number"],
    "values.Argument type validation / TestObjectCpp / boolValue setter throws for a number instead of coercing it": cases11["Argument type validation / TestObjectCpp / boolValue setter throws for a number instead of coercing it"],
    "values.Argument type validation / TestObjectCpp / bounceNull(...) throws for a falsy non-null value": cases11["Argument type validation / TestObjectCpp / bounceNull(...) throws for a falsy non-null value"],
    "values.Argument type validation / TestObjectCpp / int64Value setter throws for a number": cases11["Argument type validation / TestObjectCpp / int64Value setter throws for a number"],
    "values.Argument type validation / TestObjectCpp / multipleArguments(...) throws for a number instead of a boolean": cases11["Argument type validation / TestObjectCpp / multipleArguments(...) throws for a number instead of a boolean"],
    "values.Argument type validation / TestObjectCpp / numberValue setter throws for a BigInt": cases11["Argument type validation / TestObjectCpp / numberValue setter throws for a BigInt"],
    "values.Argument type validation / TestObjectCpp / numberValue setter throws for a numeric string": cases11["Argument type validation / TestObjectCpp / numberValue setter throws for a numeric string"],
    "values.Argument type validation / TestObjectCpp / stringValue setter throws for a number": cases11["Argument type validation / TestObjectCpp / stringValue setter throws for a number"],
    "values.Argument type validation / TestObjectCpp / uint64Value setter throws for a number": cases11["Argument type validation / TestObjectCpp / uint64Value setter throws for a number"],
    "values.Argument type validation / TestObjectSwiftKotlin / addNumbers(...) throws for a BigInt": cases11["Argument type validation / TestObjectSwiftKotlin / addNumbers(...) throws for a BigInt"],
    "values.Argument type validation / TestObjectSwiftKotlin / addNumbers(...) throws for a numeric string": cases11["Argument type validation / TestObjectSwiftKotlin / addNumbers(...) throws for a numeric string"],
    "values.Argument type validation / TestObjectSwiftKotlin / addNumbers(...) throws for an explicit undefined": cases11["Argument type validation / TestObjectSwiftKotlin / addNumbers(...) throws for an explicit undefined"],
    "values.Argument type validation / TestObjectSwiftKotlin / addStrings(...) throws for a number": cases11["Argument type validation / TestObjectSwiftKotlin / addStrings(...) throws for a number"],
    "values.Argument type validation / TestObjectSwiftKotlin / boolValue setter throws for a number instead of coercing it": cases11["Argument type validation / TestObjectSwiftKotlin / boolValue setter throws for a number instead of coercing it"],
    "values.Argument type validation / TestObjectSwiftKotlin / bounceNull(...) throws for a falsy non-null value": cases11["Argument type validation / TestObjectSwiftKotlin / bounceNull(...) throws for a falsy non-null value"],
    "values.Argument type validation / TestObjectSwiftKotlin / int64Value setter throws for a number": cases11["Argument type validation / TestObjectSwiftKotlin / int64Value setter throws for a number"],
    "values.Argument type validation / TestObjectSwiftKotlin / multipleArguments(...) throws for a number instead of a boolean": cases11["Argument type validation / TestObjectSwiftKotlin / multipleArguments(...) throws for a number instead of a boolean"],
    "values.Argument type validation / TestObjectSwiftKotlin / numberValue setter throws for a BigInt": cases11["Argument type validation / TestObjectSwiftKotlin / numberValue setter throws for a BigInt"],
    "values.Argument type validation / TestObjectSwiftKotlin / numberValue setter throws for a numeric string": cases11["Argument type validation / TestObjectSwiftKotlin / numberValue setter throws for a numeric string"],
    "values.Argument type validation / TestObjectSwiftKotlin / stringValue setter throws for a number": cases11["Argument type validation / TestObjectSwiftKotlin / stringValue setter throws for a number"],
    "values.Argument type validation / TestObjectSwiftKotlin / uint64Value setter throws for a number": cases11["Argument type validation / TestObjectSwiftKotlin / uint64Value setter throws for a number"],
    "values.Basic functions / TestObjectCpp / addNumbers(5, 13) returns 18": cases11["Basic functions / TestObjectCpp / addNumbers(5, 13) returns 18"],
    'values.Basic functions / TestObjectCpp / addStrings("hello ", "world") returns "hello world"': cases11['Basic functions / TestObjectCpp / addStrings("hello ", "world") returns "hello world"'],
    "values.Basic functions / TestObjectCpp / bounceNull(null) returns null": cases11["Basic functions / TestObjectCpp / bounceNull(null) returns null"],
    "values.Basic functions / TestObjectCpp / bounceNull(undefined) throws": cases11["Basic functions / TestObjectCpp / bounceNull(undefined) throws"],
    "values.Basic functions / TestObjectCpp / multipleArguments(...) returns undefined": cases11["Basic functions / TestObjectCpp / multipleArguments(...) returns undefined"],
    "values.Basic functions / TestObjectCpp / simpleFunc() returns undefined": cases11["Basic functions / TestObjectCpp / simpleFunc() returns undefined"],
    "values.Basic functions / TestObjectSwiftKotlin / addNumbers(5, 13) returns 18": cases11["Basic functions / TestObjectSwiftKotlin / addNumbers(5, 13) returns 18"],
    'values.Basic functions / TestObjectSwiftKotlin / addStrings("hello ", "world") returns "hello world"': cases11['Basic functions / TestObjectSwiftKotlin / addStrings("hello ", "world") returns "hello world"'],
    "values.Basic functions / TestObjectSwiftKotlin / bounceNull(null) returns null": cases11["Basic functions / TestObjectSwiftKotlin / bounceNull(null) returns null"],
    "values.Basic functions / TestObjectSwiftKotlin / bounceNull(undefined) throws": cases11["Basic functions / TestObjectSwiftKotlin / bounceNull(undefined) throws"],
    "values.Basic functions / TestObjectSwiftKotlin / multipleArguments(...) returns undefined": cases11["Basic functions / TestObjectSwiftKotlin / multipleArguments(...) returns undefined"],
    "values.Basic functions / TestObjectSwiftKotlin / simpleFunc() returns undefined": cases11["Basic functions / TestObjectSwiftKotlin / simpleFunc() returns undefined"],
    "values.BigInt boundaries / TestObjectCpp / int64Value keeps its value when the setter throws": cases11["BigInt boundaries / TestObjectCpp / int64Value keeps its value when the setter throws"],
    "values.BigInt boundaries / TestObjectCpp / int64Value roundtrips 0n": cases11["BigInt boundaries / TestObjectCpp / int64Value roundtrips 0n"],
    "values.BigInt boundaries / TestObjectCpp / int64Value roundtrips INT64_MAX": cases11["BigInt boundaries / TestObjectCpp / int64Value roundtrips INT64_MAX"],
    "values.BigInt boundaries / TestObjectCpp / int64Value roundtrips INT64_MIN": cases11["BigInt boundaries / TestObjectCpp / int64Value roundtrips INT64_MIN"],
    "values.BigInt boundaries / TestObjectCpp / int64Value setter throws for INT64_MAX + 1n": cases11["BigInt boundaries / TestObjectCpp / int64Value setter throws for INT64_MAX + 1n"],
    "values.BigInt boundaries / TestObjectCpp / int64Value setter throws for INT64_MIN - 1n": cases11["BigInt boundaries / TestObjectCpp / int64Value setter throws for INT64_MIN - 1n"],
    "values.BigInt boundaries / TestObjectCpp / uint64Value roundtrips 0n": cases11["BigInt boundaries / TestObjectCpp / uint64Value roundtrips 0n"],
    "values.BigInt boundaries / TestObjectCpp / uint64Value roundtrips UINT64_MAX": cases11["BigInt boundaries / TestObjectCpp / uint64Value roundtrips UINT64_MAX"],
    "values.BigInt boundaries / TestObjectCpp / uint64Value roundtrips values above INT64_MAX": cases11["BigInt boundaries / TestObjectCpp / uint64Value roundtrips values above INT64_MAX"],
    "values.BigInt boundaries / TestObjectCpp / uint64Value setter throws for UINT64_MAX + 1n": cases11["BigInt boundaries / TestObjectCpp / uint64Value setter throws for UINT64_MAX + 1n"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / int64Value keeps its value when the setter throws": cases11["BigInt boundaries / TestObjectSwiftKotlin / int64Value keeps its value when the setter throws"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / int64Value roundtrips 0n": cases11["BigInt boundaries / TestObjectSwiftKotlin / int64Value roundtrips 0n"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / int64Value roundtrips INT64_MAX": cases11["BigInt boundaries / TestObjectSwiftKotlin / int64Value roundtrips INT64_MAX"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / int64Value roundtrips INT64_MIN": cases11["BigInt boundaries / TestObjectSwiftKotlin / int64Value roundtrips INT64_MIN"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / int64Value setter throws for INT64_MAX + 1n": cases11["BigInt boundaries / TestObjectSwiftKotlin / int64Value setter throws for INT64_MAX + 1n"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / int64Value setter throws for INT64_MIN - 1n": cases11["BigInt boundaries / TestObjectSwiftKotlin / int64Value setter throws for INT64_MIN - 1n"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / uint64Value roundtrips 0n": cases11["BigInt boundaries / TestObjectSwiftKotlin / uint64Value roundtrips 0n"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / uint64Value roundtrips UINT64_MAX": cases11["BigInt boundaries / TestObjectSwiftKotlin / uint64Value roundtrips UINT64_MAX"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / uint64Value roundtrips values above INT64_MAX": cases11["BigInt boundaries / TestObjectSwiftKotlin / uint64Value roundtrips values above INT64_MAX"],
    "values.BigInt boundaries / TestObjectSwiftKotlin / uint64Value setter throws for UINT64_MAX + 1n": cases11["BigInt boundaries / TestObjectSwiftKotlin / uint64Value setter throws for UINT64_MAX + 1n"],
    "values.Generated enum string helpers / parseTruckPowertrain(...) parses every member": cases11["Generated enum string helpers / parseTruckPowertrain(...) parses every member"],
    "values.Generated enum string helpers / parseTruckPowertrain(...) returns undefined for the native case name": cases11["Generated enum string helpers / parseTruckPowertrain(...) returns undefined for the native case name"],
    "values.Generated enum string helpers / stringifyTruckPowertrain(...) returns the JS value of every member": cases11["Generated enum string helpers / stringifyTruckPowertrain(...) returns the JS value of every member"],
    "values.is*/has* accessor naming / TestObjectCpp / hasBoolean is false": cases11["is*/has* accessor naming / TestObjectCpp / hasBoolean is false"],
    "values.is*/has* accessor naming / TestObjectCpp / hasBooleanWritable roundtrips": cases11["is*/has* accessor naming / TestObjectCpp / hasBooleanWritable roundtrips"],
    "values.is*/has* accessor naming / TestObjectCpp / isBoolean is false": cases11["is*/has* accessor naming / TestObjectCpp / isBoolean is false"],
    "values.is*/has* accessor naming / TestObjectCpp / isBooleanWritable roundtrips": cases11["is*/has* accessor naming / TestObjectCpp / isBooleanWritable roundtrips"],
    "values.is*/has* accessor naming / TestObjectCpp / isolatedBoolean roundtrips": cases11["is*/has* accessor naming / TestObjectCpp / isolatedBoolean roundtrips"],
    "values.is*/has* accessor naming / TestObjectCpp / isTextValue roundtrips": cases11["is*/has* accessor naming / TestObjectCpp / isTextValue roundtrips"],
    "values.is*/has* accessor naming / TestObjectSwiftKotlin / hasBoolean is false": cases11["is*/has* accessor naming / TestObjectSwiftKotlin / hasBoolean is false"],
    "values.is*/has* accessor naming / TestObjectSwiftKotlin / hasBooleanWritable roundtrips": cases11["is*/has* accessor naming / TestObjectSwiftKotlin / hasBooleanWritable roundtrips"],
    "values.is*/has* accessor naming / TestObjectSwiftKotlin / isBoolean is false": cases11["is*/has* accessor naming / TestObjectSwiftKotlin / isBoolean is false"],
    "values.is*/has* accessor naming / TestObjectSwiftKotlin / isBooleanWritable roundtrips": cases11["is*/has* accessor naming / TestObjectSwiftKotlin / isBooleanWritable roundtrips"],
    "values.is*/has* accessor naming / TestObjectSwiftKotlin / isolatedBoolean roundtrips": cases11["is*/has* accessor naming / TestObjectSwiftKotlin / isolatedBoolean roundtrips"],
    "values.is*/has* accessor naming / TestObjectSwiftKotlin / isTextValue roundtrips": cases11["is*/has* accessor naming / TestObjectSwiftKotlin / isTextValue roundtrips"],
    "values.Nullability & optional properties / TestObjectCpp / nullValue roundtrips null": cases11["Nullability & optional properties / TestObjectCpp / nullValue roundtrips null"],
    "values.Nullability & optional properties / TestObjectCpp / nullValue setter throws for a number": cases11["Nullability & optional properties / TestObjectCpp / nullValue setter throws for a number"],
    "values.Nullability & optional properties / TestObjectCpp / nullValue setter throws for undefined": cases11["Nullability & optional properties / TestObjectCpp / nullValue setter throws for undefined"],
    "values.Nullability & optional properties / TestObjectCpp / optionalArray roundtrips an array": cases11["Nullability & optional properties / TestObjectCpp / optionalArray roundtrips an array"],
    "values.Nullability & optional properties / TestObjectCpp / optionalArray roundtrips undefined": cases11["Nullability & optional properties / TestObjectCpp / optionalArray roundtrips undefined"],
    "values.Nullability & optional properties / TestObjectCpp / optionalCallback roundtrips a function and undefined": cases11["Nullability & optional properties / TestObjectCpp / optionalCallback roundtrips a function and undefined"],
    "values.Nullability & optional properties / TestObjectCpp / optionalEnum roundtrips a value": cases11["Nullability & optional properties / TestObjectCpp / optionalEnum roundtrips a value"],
    "values.Nullability & optional properties / TestObjectCpp / optionalEnum roundtrips undefined": cases11["Nullability & optional properties / TestObjectCpp / optionalEnum roundtrips undefined"],
    "values.Nullability & optional properties / TestObjectCpp / optionalHybrid roundtrips the same HybridObject": cases11["Nullability & optional properties / TestObjectCpp / optionalHybrid roundtrips the same HybridObject"],
    "values.Nullability & optional properties / TestObjectCpp / optionalHybrid roundtrips undefined": cases11["Nullability & optional properties / TestObjectCpp / optionalHybrid roundtrips undefined"],
    "values.Nullability & optional properties / TestObjectCpp / optionalOldEnum rejects a string": cases11["Nullability & optional properties / TestObjectCpp / optionalOldEnum rejects a string"],
    "values.Nullability & optional properties / TestObjectCpp / optionalOldEnum rejects an unknown integer": cases11["Nullability & optional properties / TestObjectCpp / optionalOldEnum rejects an unknown integer"],
    "values.Nullability & optional properties / TestObjectCpp / optionalOldEnum rejects fractional and out-of-range numbers": cases11["Nullability & optional properties / TestObjectCpp / optionalOldEnum rejects fractional and out-of-range numbers"],
    "values.Nullability & optional properties / TestObjectCpp / optionalOldEnum roundtrips a value": cases11["Nullability & optional properties / TestObjectCpp / optionalOldEnum roundtrips a value"],
    "values.Nullability & optional properties / TestObjectCpp / optionalOldEnum roundtrips undefined": cases11["Nullability & optional properties / TestObjectCpp / optionalOldEnum roundtrips undefined"],
    "values.Nullability & optional properties / TestObjectCpp / optionalString roundtrips a string and undefined": cases11["Nullability & optional properties / TestObjectCpp / optionalString roundtrips a string and undefined"],
    "values.Nullability & optional properties / TestObjectCpp / stringOrNull roundtrips a string and null": cases11["Nullability & optional properties / TestObjectCpp / stringOrNull roundtrips a string and null"],
    "values.Nullability & optional properties / TestObjectCpp / stringOrUndefined roundtrips a string and undefined": cases11["Nullability & optional properties / TestObjectCpp / stringOrUndefined roundtrips a string and undefined"],
    "values.Nullability & optional properties / TestObjectCpp / stringOrUndefined setter throws for null": cases11["Nullability & optional properties / TestObjectCpp / stringOrUndefined setter throws for null"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / nullValue roundtrips null": cases11["Nullability & optional properties / TestObjectSwiftKotlin / nullValue roundtrips null"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / nullValue setter throws for a number": cases11["Nullability & optional properties / TestObjectSwiftKotlin / nullValue setter throws for a number"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / nullValue setter throws for undefined": cases11["Nullability & optional properties / TestObjectSwiftKotlin / nullValue setter throws for undefined"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalArray roundtrips an array": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalArray roundtrips an array"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalArray roundtrips undefined": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalArray roundtrips undefined"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalCallback roundtrips a function and undefined": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalCallback roundtrips a function and undefined"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalEnum roundtrips a value": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalEnum roundtrips a value"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalEnum roundtrips undefined": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalEnum roundtrips undefined"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalHybrid roundtrips the same HybridObject": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalHybrid roundtrips the same HybridObject"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalHybrid roundtrips undefined": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalHybrid roundtrips undefined"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum rejects a string": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum rejects a string"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum rejects an unknown integer": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum rejects an unknown integer"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum rejects fractional and out-of-range numbers": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum rejects fractional and out-of-range numbers"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum roundtrips a value": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum roundtrips a value"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum roundtrips undefined": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalOldEnum roundtrips undefined"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / optionalString roundtrips a string and undefined": cases11["Nullability & optional properties / TestObjectSwiftKotlin / optionalString roundtrips a string and undefined"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / stringOrNull roundtrips a string and null": cases11["Nullability & optional properties / TestObjectSwiftKotlin / stringOrNull roundtrips a string and null"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / stringOrUndefined roundtrips a string and undefined": cases11["Nullability & optional properties / TestObjectSwiftKotlin / stringOrUndefined roundtrips a string and undefined"],
    "values.Nullability & optional properties / TestObjectSwiftKotlin / stringOrUndefined setter throws for null": cases11["Nullability & optional properties / TestObjectSwiftKotlin / stringOrUndefined setter throws for null"],
    "values.Number edge cases / TestObjectCpp / addNumbers(-0, -0) returns -0": cases11["Number edge cases / TestObjectCpp / addNumbers(-0, -0) returns -0"],
    "values.Number edge cases / TestObjectCpp / addNumbers(0.1, 0.2) matches JS double addition": cases11["Number edge cases / TestObjectCpp / addNumbers(0.1, 0.2) matches JS double addition"],
    "values.Number edge cases / TestObjectCpp / addNumbers(Infinity, -Infinity) returns NaN": cases11["Number edge cases / TestObjectCpp / addNumbers(Infinity, -Infinity) returns NaN"],
    "values.Number edge cases / TestObjectCpp / addNumbers(MAX_SAFE_INTEGER, 2) rounds to 2^53": cases11["Number edge cases / TestObjectCpp / addNumbers(MAX_SAFE_INTEGER, 2) rounds to 2^53"],
    "values.Number edge cases / TestObjectCpp / addNumbers(MAX_VALUE, MAX_VALUE) overflows to Infinity": cases11["Number edge cases / TestObjectCpp / addNumbers(MAX_VALUE, MAX_VALUE) overflows to Infinity"],
    "values.Number edge cases / TestObjectCpp / addNumbers(MIN_VALUE, MIN_VALUE) does not flush subnormals to 0": cases11["Number edge cases / TestObjectCpp / addNumbers(MIN_VALUE, MIN_VALUE) does not flush subnormals to 0"],
    "values.Number edge cases / TestObjectCpp / addNumbers(NaN, 1) returns NaN": cases11["Number edge cases / TestObjectCpp / addNumbers(NaN, 1) returns NaN"],
    "values.Number edge cases / TestObjectCpp / numberValue keeps full double precision": cases11["Number edge cases / TestObjectCpp / numberValue keeps full double precision"],
    "values.Number edge cases / TestObjectCpp / numberValue keeps the sign of -0": cases11["Number edge cases / TestObjectCpp / numberValue keeps the sign of -0"],
    "values.Number edge cases / TestObjectCpp / numberValue roundtrips -Infinity": cases11["Number edge cases / TestObjectCpp / numberValue roundtrips -Infinity"],
    "values.Number edge cases / TestObjectCpp / numberValue roundtrips 2^64 without integer truncation": cases11["Number edge cases / TestObjectCpp / numberValue roundtrips 2^64 without integer truncation"],
    "values.Number edge cases / TestObjectCpp / numberValue roundtrips Infinity": cases11["Number edge cases / TestObjectCpp / numberValue roundtrips Infinity"],
    "values.Number edge cases / TestObjectCpp / numberValue roundtrips NaN": cases11["Number edge cases / TestObjectCpp / numberValue roundtrips NaN"],
    "values.Number edge cases / TestObjectCpp / numberValue roundtrips Number.MAX_SAFE_INTEGER": cases11["Number edge cases / TestObjectCpp / numberValue roundtrips Number.MAX_SAFE_INTEGER"],
    "values.Number edge cases / TestObjectCpp / numberValue roundtrips Number.MAX_VALUE": cases11["Number edge cases / TestObjectCpp / numberValue roundtrips Number.MAX_VALUE"],
    "values.Number edge cases / TestObjectCpp / numberValue roundtrips the subnormal Number.MIN_VALUE": cases11["Number edge cases / TestObjectCpp / numberValue roundtrips the subnormal Number.MIN_VALUE"],
    "values.Number edge cases / TestObjectSwiftKotlin / addNumbers(-0, -0) returns -0": cases11["Number edge cases / TestObjectSwiftKotlin / addNumbers(-0, -0) returns -0"],
    "values.Number edge cases / TestObjectSwiftKotlin / addNumbers(0.1, 0.2) matches JS double addition": cases11["Number edge cases / TestObjectSwiftKotlin / addNumbers(0.1, 0.2) matches JS double addition"],
    "values.Number edge cases / TestObjectSwiftKotlin / addNumbers(Infinity, -Infinity) returns NaN": cases11["Number edge cases / TestObjectSwiftKotlin / addNumbers(Infinity, -Infinity) returns NaN"],
    "values.Number edge cases / TestObjectSwiftKotlin / addNumbers(MAX_SAFE_INTEGER, 2) rounds to 2^53": cases11["Number edge cases / TestObjectSwiftKotlin / addNumbers(MAX_SAFE_INTEGER, 2) rounds to 2^53"],
    "values.Number edge cases / TestObjectSwiftKotlin / addNumbers(MAX_VALUE, MAX_VALUE) overflows to Infinity": cases11["Number edge cases / TestObjectSwiftKotlin / addNumbers(MAX_VALUE, MAX_VALUE) overflows to Infinity"],
    "values.Number edge cases / TestObjectSwiftKotlin / addNumbers(MIN_VALUE, MIN_VALUE) does not flush subnormals to 0": cases11["Number edge cases / TestObjectSwiftKotlin / addNumbers(MIN_VALUE, MIN_VALUE) does not flush subnormals to 0"],
    "values.Number edge cases / TestObjectSwiftKotlin / addNumbers(NaN, 1) returns NaN": cases11["Number edge cases / TestObjectSwiftKotlin / addNumbers(NaN, 1) returns NaN"],
    "values.Number edge cases / TestObjectSwiftKotlin / numberValue keeps full double precision": cases11["Number edge cases / TestObjectSwiftKotlin / numberValue keeps full double precision"],
    "values.Number edge cases / TestObjectSwiftKotlin / numberValue keeps the sign of -0": cases11["Number edge cases / TestObjectSwiftKotlin / numberValue keeps the sign of -0"],
    "values.Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips -Infinity": cases11["Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips -Infinity"],
    "values.Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips 2^64 without integer truncation": cases11["Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips 2^64 without integer truncation"],
    "values.Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips Infinity": cases11["Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips Infinity"],
    "values.Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips NaN": cases11["Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips NaN"],
    "values.Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips Number.MAX_SAFE_INTEGER": cases11["Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips Number.MAX_SAFE_INTEGER"],
    "values.Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips Number.MAX_VALUE": cases11["Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips Number.MAX_VALUE"],
    "values.Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips the subnormal Number.MIN_VALUE": cases11["Number edge cases / TestObjectSwiftKotlin / numberValue roundtrips the subnormal Number.MIN_VALUE"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryMiddleParam(...) throws when the last param is omitted": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryMiddleParam(...) throws when the last param is omitted"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryMiddleParam(...) with true in the middle": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryMiddleParam(...) with true in the middle"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryMiddleParam(...) with undefined in the middle": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryMiddleParam(...) with undefined in the middle"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum(...) throws for an invalid enum value": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum(...) throws for an invalid enum value"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum(...) throws for two arguments": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum(...) throws for two arguments"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum(...) with a value": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum(...) with a value"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum(...) with undefined": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum(...) with undefined"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum() with no arguments returns undefined": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalEnum() with no arguments returns undefined"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) keeps an empty string": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) keeps an empty string"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) throws for null as the optional param": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) throws for null as the optional param"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) throws for one argument too few": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) throws for one argument too few"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) throws for one argument too many": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) throws for one argument too many"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) treats an explicit undefined as omitted": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) treats an explicit undefined as omitted"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) with the optional param omitted": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) with the optional param omitted"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) with the optional param provided": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryOptionalParams(...) with the optional param provided"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryTrailingOptional(...) returns false with the optional param omitted": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryTrailingOptional(...) returns false with the optional param omitted"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryTrailingOptional(...) throws for one argument": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryTrailingOptional(...) throws for one argument"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryTrailingOptional(...) with false": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryTrailingOptional(...) with false"],
    "values.Optional parameters & argument-count validation / TestObjectCpp / tryTrailingOptional(...) with true": cases11["Optional parameters & argument-count validation / TestObjectCpp / tryTrailingOptional(...) with true"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryMiddleParam(...) throws when the last param is omitted": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryMiddleParam(...) throws when the last param is omitted"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryMiddleParam(...) with true in the middle": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryMiddleParam(...) with true in the middle"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryMiddleParam(...) with undefined in the middle": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryMiddleParam(...) with undefined in the middle"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum(...) throws for an invalid enum value": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum(...) throws for an invalid enum value"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum(...) throws for two arguments": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum(...) throws for two arguments"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum(...) with a value": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum(...) with a value"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum(...) with undefined": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum(...) with undefined"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum() with no arguments returns undefined": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalEnum() with no arguments returns undefined"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) keeps an empty string": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) keeps an empty string"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) throws for null as the optional param": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) throws for null as the optional param"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) throws for one argument too few": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) throws for one argument too few"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) throws for one argument too many": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) throws for one argument too many"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) treats an explicit undefined as omitted": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) treats an explicit undefined as omitted"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) with the optional param omitted": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) with the optional param omitted"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) with the optional param provided": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryOptionalParams(...) with the optional param provided"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryTrailingOptional(...) returns false with the optional param omitted": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryTrailingOptional(...) returns false with the optional param omitted"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryTrailingOptional(...) throws for one argument": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryTrailingOptional(...) throws for one argument"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryTrailingOptional(...) with false": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryTrailingOptional(...) with false"],
    "values.Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryTrailingOptional(...) with true": cases11["Optional parameters & argument-count validation / TestObjectSwiftKotlin / tryTrailingOptional(...) with true"],
    "values.Optional properties keep falsy values / TestObjectCpp / optionalArray keeps an empty array": cases11["Optional properties keep falsy values / TestObjectCpp / optionalArray keeps an empty array"],
    "values.Optional properties keep falsy values / TestObjectCpp / optionalOldEnum keeps OldEnum.FIRST (0)": cases11["Optional properties keep falsy values / TestObjectCpp / optionalOldEnum keeps OldEnum.FIRST (0)"],
    "values.Optional properties keep falsy values / TestObjectCpp / optionalString keeps an empty string": cases11["Optional properties keep falsy values / TestObjectCpp / optionalString keeps an empty string"],
    "values.Optional properties keep falsy values / TestObjectCpp / stringOrNull keeps an empty string": cases11["Optional properties keep falsy values / TestObjectCpp / stringOrNull keeps an empty string"],
    "values.Optional properties keep falsy values / TestObjectCpp / stringOrUndefined keeps an empty string": cases11["Optional properties keep falsy values / TestObjectCpp / stringOrUndefined keeps an empty string"],
    "values.Optional properties keep falsy values / TestObjectSwiftKotlin / optionalArray keeps an empty array": cases11["Optional properties keep falsy values / TestObjectSwiftKotlin / optionalArray keeps an empty array"],
    "values.Optional properties keep falsy values / TestObjectSwiftKotlin / optionalOldEnum keeps OldEnum.FIRST (0)": cases11["Optional properties keep falsy values / TestObjectSwiftKotlin / optionalOldEnum keeps OldEnum.FIRST (0)"],
    "values.Optional properties keep falsy values / TestObjectSwiftKotlin / optionalString keeps an empty string": cases11["Optional properties keep falsy values / TestObjectSwiftKotlin / optionalString keeps an empty string"],
    "values.Optional properties keep falsy values / TestObjectSwiftKotlin / stringOrNull keeps an empty string": cases11["Optional properties keep falsy values / TestObjectSwiftKotlin / stringOrNull keeps an empty string"],
    "values.Optional properties keep falsy values / TestObjectSwiftKotlin / stringOrUndefined keeps an empty string": cases11["Optional properties keep falsy values / TestObjectSwiftKotlin / stringOrUndefined keeps an empty string"],
    "values.Optional properties reject null / TestObjectCpp / optionalArray setter throws for null": cases11["Optional properties reject null / TestObjectCpp / optionalArray setter throws for null"],
    "values.Optional properties reject null / TestObjectCpp / optionalCallback setter throws for null": cases11["Optional properties reject null / TestObjectCpp / optionalCallback setter throws for null"],
    "values.Optional properties reject null / TestObjectCpp / optionalEnum setter throws for null": cases11["Optional properties reject null / TestObjectCpp / optionalEnum setter throws for null"],
    "values.Optional properties reject null / TestObjectCpp / optionalEnumPlusOne setter throws for null": cases11["Optional properties reject null / TestObjectCpp / optionalEnumPlusOne setter throws for null"],
    "values.Optional properties reject null / TestObjectCpp / optionalHybrid setter throws for null": cases11["Optional properties reject null / TestObjectCpp / optionalHybrid setter throws for null"],
    "values.Optional properties reject null / TestObjectCpp / optionalOldEnum setter throws for null": cases11["Optional properties reject null / TestObjectCpp / optionalOldEnum setter throws for null"],
    "values.Optional properties reject null / TestObjectCpp / optionalString keeps its value when the setter throws": cases11["Optional properties reject null / TestObjectCpp / optionalString keeps its value when the setter throws"],
    "values.Optional properties reject null / TestObjectCpp / optionalString setter throws for null": cases11["Optional properties reject null / TestObjectCpp / optionalString setter throws for null"],
    "values.Optional properties reject null / TestObjectCpp / stringOrNull setter throws for undefined": cases11["Optional properties reject null / TestObjectCpp / stringOrNull setter throws for undefined"],
    "values.Optional properties reject null / TestObjectSwiftKotlin / optionalArray setter throws for null": cases11["Optional properties reject null / TestObjectSwiftKotlin / optionalArray setter throws for null"],
    "values.Optional properties reject null / TestObjectSwiftKotlin / optionalCallback setter throws for null": cases11["Optional properties reject null / TestObjectSwiftKotlin / optionalCallback setter throws for null"],
    "values.Optional properties reject null / TestObjectSwiftKotlin / optionalEnum setter throws for null": cases11["Optional properties reject null / TestObjectSwiftKotlin / optionalEnum setter throws for null"],
    "values.Optional properties reject null / TestObjectSwiftKotlin / optionalEnumPlusOne setter throws for null": cases11["Optional properties reject null / TestObjectSwiftKotlin / optionalEnumPlusOne setter throws for null"],
    "values.Optional properties reject null / TestObjectSwiftKotlin / optionalHybrid setter throws for null": cases11["Optional properties reject null / TestObjectSwiftKotlin / optionalHybrid setter throws for null"],
    "values.Optional properties reject null / TestObjectSwiftKotlin / optionalOldEnum setter throws for null": cases11["Optional properties reject null / TestObjectSwiftKotlin / optionalOldEnum setter throws for null"],
    "values.Optional properties reject null / TestObjectSwiftKotlin / optionalString keeps its value when the setter throws": cases11["Optional properties reject null / TestObjectSwiftKotlin / optionalString keeps its value when the setter throws"],
    "values.Optional properties reject null / TestObjectSwiftKotlin / optionalString setter throws for null": cases11["Optional properties reject null / TestObjectSwiftKotlin / optionalString setter throws for null"],
    "values.Optional properties reject null / TestObjectSwiftKotlin / stringOrNull setter throws for undefined": cases11["Optional properties reject null / TestObjectSwiftKotlin / stringOrNull setter throws for undefined"],
    "values.optionalCallback getter / TestObjectCpp / optionalCallback getter preserves the original JS function": cases11["optionalCallback getter / TestObjectCpp / optionalCallback getter preserves the original JS function"],
    "values.optionalCallback getter / TestObjectCpp / optionalCallback getter returns a function that calls the JS callback": cases11["optionalCallback getter / TestObjectCpp / optionalCallback getter returns a function that calls the JS callback"],
    "values.optionalCallback getter / TestObjectSwiftKotlin / optionalCallback getter preserves the original JS function": cases11["optionalCallback getter / TestObjectSwiftKotlin / optionalCallback getter preserves the original JS function"],
    "values.optionalCallback getter / TestObjectSwiftKotlin / optionalCallback getter returns a function that calls the JS callback": cases11["optionalCallback getter / TestObjectSwiftKotlin / optionalCallback getter returns a function that calls the JS callback"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnum setter throws for the TruckPowertrain-only value": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnum setter throws for the TruckPowertrain-only value"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips '2stroke'": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips '2stroke'"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips 'diesel'": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips 'diesel'"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips 'electric'": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips 'electric'"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips 'gas'": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips 'gas'"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips 'hybrid'": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips 'hybrid'"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips undefined": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne roundtrips undefined"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne setter is case-sensitive": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne setter is case-sensitive"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne setter throws for a value outside the union": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne setter throws for a value outside the union"],
    "values.optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne setter throws for the native case name of '2stroke'": cases11["optionalEnumPlusOne / TestObjectCpp / optionalEnumPlusOne setter throws for the native case name of '2stroke'"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnum setter throws for the TruckPowertrain-only value": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnum setter throws for the TruckPowertrain-only value"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips '2stroke'": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips '2stroke'"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips 'diesel'": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips 'diesel'"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips 'electric'": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips 'electric'"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips 'gas'": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips 'gas'"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips 'hybrid'": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips 'hybrid'"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips undefined": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne roundtrips undefined"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne setter is case-sensitive": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne setter is case-sensitive"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne setter throws for a value outside the union": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne setter throws for a value outside the union"],
    "values.optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne setter throws for the native case name of '2stroke'": cases11["optionalEnumPlusOne / TestObjectSwiftKotlin / optionalEnumPlusOne setter throws for the native case name of '2stroke'"],
    "values.Primitive properties / TestObjectCpp / boolValue roundtrips": cases11["Primitive properties / TestObjectCpp / boolValue roundtrips"],
    "values.Primitive properties / TestObjectCpp / computedValue uses native getters and setters": cases11["Primitive properties / TestObjectCpp / computedValue uses native getters and setters"],
    "values.Primitive properties / TestObjectCpp / int64Value roundtrips a negative BigInt": cases11["Primitive properties / TestObjectCpp / int64Value roundtrips a negative BigInt"],
    "values.Primitive properties / TestObjectCpp / int64Value roundtrips a positive BigInt": cases11["Primitive properties / TestObjectCpp / int64Value roundtrips a positive BigInt"],
    "values.Primitive properties / TestObjectCpp / numberValue roundtrips": cases11["Primitive properties / TestObjectCpp / numberValue roundtrips"],
    "values.Primitive properties / TestObjectCpp / stringValue roundtrips": cases11["Primitive properties / TestObjectCpp / stringValue roundtrips"],
    "values.Primitive properties / TestObjectCpp / uint64Value roundtrips a positive BigInt": cases11["Primitive properties / TestObjectCpp / uint64Value roundtrips a positive BigInt"],
    "values.Primitive properties / TestObjectCpp / uint64Value setter throws for a negative BigInt": cases11["Primitive properties / TestObjectCpp / uint64Value setter throws for a negative BigInt"],
    "values.Primitive properties / TestObjectSwiftKotlin / boolValue roundtrips": cases11["Primitive properties / TestObjectSwiftKotlin / boolValue roundtrips"],
    "values.Primitive properties / TestObjectSwiftKotlin / computedValue uses native getters and setters": cases11["Primitive properties / TestObjectSwiftKotlin / computedValue uses native getters and setters"],
    "values.Primitive properties / TestObjectSwiftKotlin / int64Value roundtrips a negative BigInt": cases11["Primitive properties / TestObjectSwiftKotlin / int64Value roundtrips a negative BigInt"],
    "values.Primitive properties / TestObjectSwiftKotlin / int64Value roundtrips a positive BigInt": cases11["Primitive properties / TestObjectSwiftKotlin / int64Value roundtrips a positive BigInt"],
    "values.Primitive properties / TestObjectSwiftKotlin / numberValue roundtrips": cases11["Primitive properties / TestObjectSwiftKotlin / numberValue roundtrips"],
    "values.Primitive properties / TestObjectSwiftKotlin / stringValue roundtrips": cases11["Primitive properties / TestObjectSwiftKotlin / stringValue roundtrips"],
    "values.Primitive properties / TestObjectSwiftKotlin / uint64Value roundtrips a positive BigInt": cases11["Primitive properties / TestObjectSwiftKotlin / uint64Value roundtrips a positive BigInt"],
    "values.Primitive properties / TestObjectSwiftKotlin / uint64Value setter throws for a negative BigInt": cases11["Primitive properties / TestObjectSwiftKotlin / uint64Value setter throws for a negative BigInt"],
    "values.String edge cases / TestObjectCpp / addStrings(...) concatenates emoji": cases11["String edge cases / TestObjectCpp / addStrings(...) concatenates emoji"],
    "values.String edge cases / TestObjectCpp / addStrings(...) keeps NUL characters": cases11["String edge cases / TestObjectCpp / addStrings(...) keeps NUL characters"],
    'values.String edge cases / TestObjectCpp / addStrings("", "") returns an empty string': cases11['String edge cases / TestObjectCpp / addStrings("", "") returns an empty string'],
    "values.String edge cases / TestObjectCpp / stringValue keeps combining characters unnormalized": cases11["String edge cases / TestObjectCpp / stringValue keeps combining characters unnormalized"],
    "values.String edge cases / TestObjectCpp / stringValue roundtrips a 1 MiB string": cases11["String edge cases / TestObjectCpp / stringValue roundtrips a 1 MiB string"],
    "values.String edge cases / TestObjectCpp / stringValue roundtrips an embedded NUL character": cases11["String edge cases / TestObjectCpp / stringValue roundtrips an embedded NUL character"],
    "values.String edge cases / TestObjectCpp / stringValue roundtrips an empty string": cases11["String edge cases / TestObjectCpp / stringValue roundtrips an empty string"],
    "values.String edge cases / TestObjectCpp / stringValue roundtrips emoji (surrogate pairs and ZWJ sequences)": cases11["String edge cases / TestObjectCpp / stringValue roundtrips emoji (surrogate pairs and ZWJ sequences)"],
    "values.String edge cases / TestObjectCpp / stringValue roundtrips multi-byte UTF-8 text": cases11["String edge cases / TestObjectCpp / stringValue roundtrips multi-byte UTF-8 text"],
    "values.String edge cases / TestObjectCpp / stringValue roundtrips newlines and tabs": cases11["String edge cases / TestObjectCpp / stringValue roundtrips newlines and tabs"],
    "values.String edge cases / TestObjectSwiftKotlin / addStrings(...) concatenates emoji": cases11["String edge cases / TestObjectSwiftKotlin / addStrings(...) concatenates emoji"],
    "values.String edge cases / TestObjectSwiftKotlin / addStrings(...) keeps NUL characters": cases11["String edge cases / TestObjectSwiftKotlin / addStrings(...) keeps NUL characters"],
    'values.String edge cases / TestObjectSwiftKotlin / addStrings("", "") returns an empty string': cases11['String edge cases / TestObjectSwiftKotlin / addStrings("", "") returns an empty string'],
    "values.String edge cases / TestObjectSwiftKotlin / stringValue keeps combining characters unnormalized": cases11["String edge cases / TestObjectSwiftKotlin / stringValue keeps combining characters unnormalized"],
    "values.String edge cases / TestObjectSwiftKotlin / stringValue roundtrips a 1 MiB string": cases11["String edge cases / TestObjectSwiftKotlin / stringValue roundtrips a 1 MiB string"],
    "values.String edge cases / TestObjectSwiftKotlin / stringValue roundtrips an embedded NUL character": cases11["String edge cases / TestObjectSwiftKotlin / stringValue roundtrips an embedded NUL character"],
    "values.String edge cases / TestObjectSwiftKotlin / stringValue roundtrips an empty string": cases11["String edge cases / TestObjectSwiftKotlin / stringValue roundtrips an empty string"],
    "values.String edge cases / TestObjectSwiftKotlin / stringValue roundtrips emoji (surrogate pairs and ZWJ sequences)": cases11["String edge cases / TestObjectSwiftKotlin / stringValue roundtrips emoji (surrogate pairs and ZWJ sequences)"],
    "values.String edge cases / TestObjectSwiftKotlin / stringValue roundtrips multi-byte UTF-8 text": cases11["String edge cases / TestObjectSwiftKotlin / stringValue roundtrips multi-byte UTF-8 text"],
    "values.String edge cases / TestObjectSwiftKotlin / stringValue roundtrips newlines and tabs": cases11["String edge cases / TestObjectSwiftKotlin / stringValue roundtrips newlines and tabs"],
    "values.String-union enum or null / bouncePowertrainOrNull(...) bounces every member": cases11["String-union enum or null / bouncePowertrainOrNull(...) bounces every member"],
    "values.String-union enum or null / bouncePowertrainOrNull(...) bounces null": cases11["String-union enum or null / bouncePowertrainOrNull(...) bounces null"],
    "values.Variant edge cases / TestObjectCpp / bounceComplexVariant(...) accepts a number through AnyJSON": cases11["Variant edge cases / TestObjectCpp / bounceComplexVariant(...) accepts a number through AnyJSON"],
    "values.Variant edge cases / TestObjectCpp / bounceComplexVariant(...) falls back to an AnyJSON for a mismatching struct": cases11["Variant edge cases / TestObjectCpp / bounceComplexVariant(...) falls back to an AnyJSON for a mismatching struct"],
    "values.Variant edge cases / TestObjectCpp / bounceVariantUnionEnum(...) bounces every Powertrain": cases11["Variant edge cases / TestObjectCpp / bounceVariantUnionEnum(...) bounces every Powertrain"],
    "values.Variant edge cases / TestObjectCpp / bounceVariantUnionEnum(...) throws for a Car with an unknown powertrain": cases11["Variant edge cases / TestObjectCpp / bounceVariantUnionEnum(...) throws for a Car with an unknown powertrain"],
    "values.Variant edge cases / TestObjectCpp / bounceVariantUnionEnum(...) throws for a differently cased Powertrain": cases11["Variant edge cases / TestObjectCpp / bounceVariantUnionEnum(...) throws for a differently cased Powertrain"],
    "values.Variant edge cases / TestObjectCpp / createChild().bounceVariant(...) bounces a Car": cases11["Variant edge cases / TestObjectCpp / createChild().bounceVariant(...) bounces a Car"],
    "values.Variant edge cases / TestObjectCpp / createChild().bounceVariant(...) throws for a number": cases11["Variant edge cases / TestObjectCpp / createChild().bounceVariant(...) throws for a number"],
    "values.Variant edge cases / TestObjectCpp / getVariantEnum(...) bounces false": cases11["Variant edge cases / TestObjectCpp / getVariantEnum(...) bounces false"],
    "values.Variant edge cases / TestObjectCpp / getVariantEnum(...) bounces OldEnum.FIRST (0)": cases11["Variant edge cases / TestObjectCpp / getVariantEnum(...) bounces OldEnum.FIRST (0)"],
    "values.Variant edge cases / TestObjectCpp / getVariantEnum(...) throws for a fractional number": cases11["Variant edge cases / TestObjectCpp / getVariantEnum(...) throws for a fractional number"],
    "values.Variant edge cases / TestObjectCpp / getVariantEnum(...) throws for a negative number": cases11["Variant edge cases / TestObjectCpp / getVariantEnum(...) throws for a negative number"],
    "values.Variant edge cases / TestObjectCpp / getVariantEnum(...) throws one past the last enum value": cases11["Variant edge cases / TestObjectCpp / getVariantEnum(...) throws one past the last enum value"],
    "values.Variant edge cases / TestObjectCpp / getVariantHybrid(...) bounces another instance of the same type": cases11["Variant edge cases / TestObjectCpp / getVariantHybrid(...) bounces another instance of the same type"],
    "values.Variant edge cases / TestObjectCpp / getVariantHybrid(...) throws for the other TestObject implementation": cases11["Variant edge cases / TestObjectCpp / getVariantHybrid(...) throws for the other TestObject implementation"],
    "values.Variant edge cases / TestObjectCpp / getVariantObjects(...) bounces a Car without optional keys": cases11["Variant edge cases / TestObjectCpp / getVariantObjects(...) bounces a Car without optional keys"],
    "values.Variant edge cases / TestObjectCpp / getVariantObjects(...) drops unknown keys from a Person": cases11["Variant edge cases / TestObjectCpp / getVariantObjects(...) drops unknown keys from a Person"],
    "values.Variant edge cases / TestObjectCpp / getVariantObjects(...) resolves an object matching Person and Car to Person": cases11["Variant edge cases / TestObjectCpp / getVariantObjects(...) resolves an object matching Person and Car to Person"],
    "values.Variant edge cases / TestObjectCpp / getVariantObjects(...) throws for a Car without passengers": cases11["Variant edge cases / TestObjectCpp / getVariantObjects(...) throws for a Car without passengers"],
    "values.Variant edge cases / TestObjectCpp / getVariantObjects(...) throws for a Person without age": cases11["Variant edge cases / TestObjectCpp / getVariantObjects(...) throws for a Person without age"],
    "values.Variant edge cases / TestObjectCpp / getVariantObjects(...) throws for an array of Persons": cases11["Variant edge cases / TestObjectCpp / getVariantObjects(...) throws for an array of Persons"],
    "values.Variant edge cases / TestObjectCpp / getVariantWeirdNumbersEnum(...) bounces every enum value": cases11["Variant edge cases / TestObjectCpp / getVariantWeirdNumbersEnum(...) bounces every enum value"],
    "values.Variant edge cases / TestObjectCpp / getVariantWeirdNumbersEnum(...) bounces false": cases11["Variant edge cases / TestObjectCpp / getVariantWeirdNumbersEnum(...) bounces false"],
    "values.Variant edge cases / TestObjectCpp / getVariantWeirdNumbersEnum(...) throws between two enum values": cases11["Variant edge cases / TestObjectCpp / getVariantWeirdNumbersEnum(...) throws between two enum values"],
    "values.Variant edge cases / TestObjectCpp / passAllEmptyObjectVariant(...) bounces a Child as the same object": cases11["Variant edge cases / TestObjectCpp / passAllEmptyObjectVariant(...) bounces a Child as the same object"],
    "values.Variant edge cases / TestObjectCpp / passAllEmptyObjectVariant(...) throws for a non-Base HybridObject": cases11["Variant edge cases / TestObjectCpp / passAllEmptyObjectVariant(...) throws for a non-Base HybridObject"],
    "values.Variant edge cases / TestObjectCpp / passAllEmptyObjectVariant(...) throws for a wrongly typed OptionalWrapper": cases11["Variant edge cases / TestObjectCpp / passAllEmptyObjectVariant(...) throws for a wrongly typed OptionalWrapper"],
    "values.Variant edge cases / TestObjectCpp / passNamedVariant(...) bounces a Car": cases11["Variant edge cases / TestObjectCpp / passNamedVariant(...) bounces a Car"],
    "values.Variant edge cases / TestObjectCpp / passNamedVariant(...) throws for a number": cases11["Variant edge cases / TestObjectCpp / passNamedVariant(...) throws for a number"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) bounces 0 as a number": cases11["Variant edge cases / TestObjectCpp / passVariant(...) bounces 0 as a number"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) bounces an empty string": cases11["Variant edge cases / TestObjectCpp / passVariant(...) bounces an empty string"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) bounces NaN": cases11["Variant edge cases / TestObjectCpp / passVariant(...) bounces NaN"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) keeps a numeric string a string": cases11["Variant edge cases / TestObjectCpp / passVariant(...) keeps a numeric string a string"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) returns a fallback for a string array": cases11["Variant edge cases / TestObjectCpp / passVariant(...) returns a fallback for a string array"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) returns a fallback for an empty array": cases11["Variant edge cases / TestObjectCpp / passVariant(...) returns a fallback for an empty array"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) returns a fallback for false": cases11["Variant edge cases / TestObjectCpp / passVariant(...) returns a fallback for false"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) throws for a bigint": cases11["Variant edge cases / TestObjectCpp / passVariant(...) throws for a bigint"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) throws for a mixed number/string array": cases11["Variant edge cases / TestObjectCpp / passVariant(...) throws for a mixed number/string array"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) throws for nested arrays": cases11["Variant edge cases / TestObjectCpp / passVariant(...) throws for nested arrays"],
    "values.Variant edge cases / TestObjectCpp / passVariant(...) throws for null with every accepted type": cases11["Variant edge cases / TestObjectCpp / passVariant(...) throws for null with every accepted type"],
    "values.Variant edge cases / TestObjectCpp / someVariant keeps a numeric string a string": cases11["Variant edge cases / TestObjectCpp / someVariant keeps a numeric string a string"],
    "values.Variant edge cases / TestObjectCpp / someVariant keeps its value after a failed set": cases11["Variant edge cases / TestObjectCpp / someVariant keeps its value after a failed set"],
    "values.Variant edge cases / TestObjectCpp / someVariant roundtrips -0": cases11["Variant edge cases / TestObjectCpp / someVariant roundtrips -0"],
    "values.Variant edge cases / TestObjectCpp / someVariant switches from a string back to a number": cases11["Variant edge cases / TestObjectCpp / someVariant switches from a string back to a number"],
    "values.Variant edge cases / TestObjectCpp / someVariant throws when set to null": cases11["Variant edge cases / TestObjectCpp / someVariant throws when set to null"],
    "values.Variant edge cases / TestObjectCpp / someVariant throws when set to undefined": cases11["Variant edge cases / TestObjectCpp / someVariant throws when set to undefined"],
    "values.Variant edge cases / TestObjectSwiftKotlin / bounceComplexVariant(...) accepts a number through AnyJSON": cases11["Variant edge cases / TestObjectSwiftKotlin / bounceComplexVariant(...) accepts a number through AnyJSON"],
    "values.Variant edge cases / TestObjectSwiftKotlin / bounceComplexVariant(...) falls back to an AnyJSON for a mismatching struct": cases11["Variant edge cases / TestObjectSwiftKotlin / bounceComplexVariant(...) falls back to an AnyJSON for a mismatching struct"],
    "values.Variant edge cases / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) bounces every Powertrain": cases11["Variant edge cases / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) bounces every Powertrain"],
    "values.Variant edge cases / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for a Car with an unknown powertrain": cases11["Variant edge cases / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for a Car with an unknown powertrain"],
    "values.Variant edge cases / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for a differently cased Powertrain": cases11["Variant edge cases / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for a differently cased Powertrain"],
    "values.Variant edge cases / TestObjectSwiftKotlin / createChild().bounceVariant(...) bounces a Car": cases11["Variant edge cases / TestObjectSwiftKotlin / createChild().bounceVariant(...) bounces a Car"],
    "values.Variant edge cases / TestObjectSwiftKotlin / createChild().bounceVariant(...) throws for a number": cases11["Variant edge cases / TestObjectSwiftKotlin / createChild().bounceVariant(...) throws for a number"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) bounces false": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) bounces false"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) bounces OldEnum.FIRST (0)": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) bounces OldEnum.FIRST (0)"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) throws for a fractional number": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) throws for a fractional number"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) throws for a negative number": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) throws for a negative number"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) throws one past the last enum value": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantEnum(...) throws one past the last enum value"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantHybrid(...) bounces another instance of the same type": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantHybrid(...) bounces another instance of the same type"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantHybrid(...) throws for the other TestObject implementation": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantHybrid(...) throws for the other TestObject implementation"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) bounces a Car without optional keys": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) bounces a Car without optional keys"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) drops unknown keys from a Person": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) drops unknown keys from a Person"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) resolves an object matching Person and Car to Person": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) resolves an object matching Person and Car to Person"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) throws for a Car without passengers": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) throws for a Car without passengers"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) throws for a Person without age": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) throws for a Person without age"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) throws for an array of Persons": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantObjects(...) throws for an array of Persons"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) bounces every enum value": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) bounces every enum value"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) bounces false": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) bounces false"],
    "values.Variant edge cases / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) throws between two enum values": cases11["Variant edge cases / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) throws between two enum values"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) bounces a Child as the same object": cases11["Variant edge cases / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) bounces a Child as the same object"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) throws for a non-Base HybridObject": cases11["Variant edge cases / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) throws for a non-Base HybridObject"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) throws for a wrongly typed OptionalWrapper": cases11["Variant edge cases / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) throws for a wrongly typed OptionalWrapper"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passNamedVariant(...) bounces a Car": cases11["Variant edge cases / TestObjectSwiftKotlin / passNamedVariant(...) bounces a Car"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passNamedVariant(...) throws for a number": cases11["Variant edge cases / TestObjectSwiftKotlin / passNamedVariant(...) throws for a number"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) bounces 0 as a number": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) bounces 0 as a number"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) bounces an empty string": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) bounces an empty string"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) bounces NaN": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) bounces NaN"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) keeps a numeric string a string": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) keeps a numeric string a string"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) returns a fallback for a string array": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) returns a fallback for a string array"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) returns a fallback for an empty array": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) returns a fallback for an empty array"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) returns a fallback for false": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) returns a fallback for false"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) throws for a bigint": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) throws for a bigint"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) throws for a mixed number/string array": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) throws for a mixed number/string array"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) throws for nested arrays": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) throws for nested arrays"],
    "values.Variant edge cases / TestObjectSwiftKotlin / passVariant(...) throws for null with every accepted type": cases11["Variant edge cases / TestObjectSwiftKotlin / passVariant(...) throws for null with every accepted type"],
    "values.Variant edge cases / TestObjectSwiftKotlin / someVariant keeps a numeric string a string": cases11["Variant edge cases / TestObjectSwiftKotlin / someVariant keeps a numeric string a string"],
    "values.Variant edge cases / TestObjectSwiftKotlin / someVariant keeps its value after a failed set": cases11["Variant edge cases / TestObjectSwiftKotlin / someVariant keeps its value after a failed set"],
    "values.Variant edge cases / TestObjectSwiftKotlin / someVariant roundtrips -0": cases11["Variant edge cases / TestObjectSwiftKotlin / someVariant roundtrips -0"],
    "values.Variant edge cases / TestObjectSwiftKotlin / someVariant switches from a string back to a number": cases11["Variant edge cases / TestObjectSwiftKotlin / someVariant switches from a string back to a number"],
    "values.Variant edge cases / TestObjectSwiftKotlin / someVariant throws when set to null": cases11["Variant edge cases / TestObjectSwiftKotlin / someVariant throws when set to null"],
    "values.Variant edge cases / TestObjectSwiftKotlin / someVariant throws when set to undefined": cases11["Variant edge cases / TestObjectSwiftKotlin / someVariant throws when set to undefined"],
    "values.Variants / TestObjectCpp / bounceComplexVariant(...) bounces a callback": cases11["Variants / TestObjectCpp / bounceComplexVariant(...) bounces a callback"],
    "values.Variants / TestObjectCpp / bounceComplexVariant(...) bounces a Promise": cases11["Variants / TestObjectCpp / bounceComplexVariant(...) bounces a Promise"],
    "values.Variants / TestObjectCpp / bounceComplexVariant(...) bounces a struct": cases11["Variants / TestObjectCpp / bounceComplexVariant(...) bounces a struct"],
    "values.Variants / TestObjectCpp / bounceComplexVariant(...) bounces an AnyJSON": cases11["Variants / TestObjectCpp / bounceComplexVariant(...) bounces an AnyJSON"],
    "values.Variants / TestObjectCpp / bounceComplexVariant(...) bounces an ArrayBuffer": cases11["Variants / TestObjectCpp / bounceComplexVariant(...) bounces an ArrayBuffer"],
    "values.Variants / TestObjectCpp / bounceVariantUnionEnum(...) bounces a Car": cases11["Variants / TestObjectCpp / bounceVariantUnionEnum(...) bounces a Car"],
    "values.Variants / TestObjectCpp / bounceVariantUnionEnum(...) throws for a boolean": cases11["Variants / TestObjectCpp / bounceVariantUnionEnum(...) throws for a boolean"],
    "values.Variants / TestObjectCpp / bounceVariantUnionEnum(...) throws for a wrong object": cases11["Variants / TestObjectCpp / bounceVariantUnionEnum(...) throws for a wrong object"],
    "values.Variants / TestObjectCpp / bounceVariantUnionEnum(...) throws for an unknown string": cases11["Variants / TestObjectCpp / bounceVariantUnionEnum(...) throws for an unknown string"],
    "values.Variants / TestObjectCpp / createChild().bounceVariant(...) bounces a string": cases11["Variants / TestObjectCpp / createChild().bounceVariant(...) bounces a string"],
    "values.Variants / TestObjectCpp / getVariantEnum(...) bounces a boolean": cases11["Variants / TestObjectCpp / getVariantEnum(...) bounces a boolean"],
    "values.Variants / TestObjectCpp / getVariantEnum(...) bounces an enum": cases11["Variants / TestObjectCpp / getVariantEnum(...) bounces an enum"],
    "values.Variants / TestObjectCpp / getVariantEnum(...) throws for a string": cases11["Variants / TestObjectCpp / getVariantEnum(...) throws for a string"],
    "values.Variants / TestObjectCpp / getVariantEnum(...) throws for an out-of-range number": cases11["Variants / TestObjectCpp / getVariantEnum(...) throws for an out-of-range number"],
    "values.Variants / TestObjectCpp / getVariantHybrid(...) bounces a HybridObject": cases11["Variants / TestObjectCpp / getVariantHybrid(...) bounces a HybridObject"],
    "values.Variants / TestObjectCpp / getVariantHybrid(...) bounces a Person": cases11["Variants / TestObjectCpp / getVariantHybrid(...) bounces a Person"],
    "values.Variants / TestObjectCpp / getVariantHybrid(...) throws for a string": cases11["Variants / TestObjectCpp / getVariantHybrid(...) throws for a string"],
    "values.Variants / TestObjectCpp / getVariantHybrid(...) throws for a wrong object": cases11["Variants / TestObjectCpp / getVariantHybrid(...) throws for a wrong object"],
    "values.Variants / TestObjectCpp / getVariantObjects(...) bounces a Car": cases11["Variants / TestObjectCpp / getVariantObjects(...) bounces a Car"],
    "values.Variants / TestObjectCpp / getVariantObjects(...) bounces a Car with a driver": cases11["Variants / TestObjectCpp / getVariantObjects(...) bounces a Car with a driver"],
    "values.Variants / TestObjectCpp / getVariantObjects(...) bounces a Person": cases11["Variants / TestObjectCpp / getVariantObjects(...) bounces a Person"],
    "values.Variants / TestObjectCpp / getVariantObjects(...) throws for a string": cases11["Variants / TestObjectCpp / getVariantObjects(...) throws for a string"],
    "values.Variants / TestObjectCpp / getVariantObjects(...) throws for a wrong object": cases11["Variants / TestObjectCpp / getVariantObjects(...) throws for a wrong object"],
    "values.Variants / TestObjectCpp / getVariantWeirdNumbersEnum(...) bounces a boolean": cases11["Variants / TestObjectCpp / getVariantWeirdNumbersEnum(...) bounces a boolean"],
    "values.Variants / TestObjectCpp / getVariantWeirdNumbersEnum(...) throws for a string": cases11["Variants / TestObjectCpp / getVariantWeirdNumbersEnum(...) throws for a string"],
    "values.Variants / TestObjectCpp / getVariantWeirdNumbersEnum(...) throws for an out-of-range number": cases11["Variants / TestObjectCpp / getVariantWeirdNumbersEnum(...) throws for an out-of-range number"],
    "values.Variants / TestObjectCpp / passAllEmptyObjectVariant(...) bounces a Base": cases11["Variants / TestObjectCpp / passAllEmptyObjectVariant(...) bounces a Base"],
    "values.Variants / TestObjectCpp / passAllEmptyObjectVariant(...) bounces an empty object": cases11["Variants / TestObjectCpp / passAllEmptyObjectVariant(...) bounces an empty object"],
    "values.Variants / TestObjectCpp / passAllEmptyObjectVariant(...) bounces an OptionalWrapper": cases11["Variants / TestObjectCpp / passAllEmptyObjectVariant(...) bounces an OptionalWrapper"],
    "values.Variants / TestObjectCpp / passNamedVariant(...) bounces a string": cases11["Variants / TestObjectCpp / passNamedVariant(...) bounces a string"],
    "values.Variants / TestObjectCpp / passVariant(...) bounces a number": cases11["Variants / TestObjectCpp / passVariant(...) bounces a number"],
    "values.Variants / TestObjectCpp / passVariant(...) bounces a string": cases11["Variants / TestObjectCpp / passVariant(...) bounces a string"],
    "values.Variants / TestObjectCpp / passVariant(...) returns a fallback for an array": cases11["Variants / TestObjectCpp / passVariant(...) returns a fallback for an array"],
    "values.Variants / TestObjectCpp / passVariant(...) throws for an object": cases11["Variants / TestObjectCpp / passVariant(...) throws for an object"],
    "values.Variants / TestObjectCpp / someVariant roundtrips a number": cases11["Variants / TestObjectCpp / someVariant roundtrips a number"],
    "values.Variants / TestObjectCpp / someVariant roundtrips a string": cases11["Variants / TestObjectCpp / someVariant roundtrips a string"],
    "values.Variants / TestObjectCpp / someVariant throws when set to a boolean": cases11["Variants / TestObjectCpp / someVariant throws when set to a boolean"],
    "values.Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces a callback": cases11["Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces a callback"],
    "values.Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces a Promise": cases11["Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces a Promise"],
    "values.Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces a struct": cases11["Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces a struct"],
    "values.Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces an AnyJSON": cases11["Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces an AnyJSON"],
    "values.Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces an ArrayBuffer": cases11["Variants / TestObjectSwiftKotlin / bounceComplexVariant(...) bounces an ArrayBuffer"],
    "values.Variants / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) bounces a Car": cases11["Variants / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) bounces a Car"],
    "values.Variants / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for a boolean": cases11["Variants / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for a boolean"],
    "values.Variants / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for a wrong object": cases11["Variants / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for a wrong object"],
    "values.Variants / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for an unknown string": cases11["Variants / TestObjectSwiftKotlin / bounceVariantUnionEnum(...) throws for an unknown string"],
    "values.Variants / TestObjectSwiftKotlin / createChild().bounceVariant(...) bounces a string": cases11["Variants / TestObjectSwiftKotlin / createChild().bounceVariant(...) bounces a string"],
    "values.Variants / TestObjectSwiftKotlin / getVariantEnum(...) bounces a boolean": cases11["Variants / TestObjectSwiftKotlin / getVariantEnum(...) bounces a boolean"],
    "values.Variants / TestObjectSwiftKotlin / getVariantEnum(...) bounces an enum": cases11["Variants / TestObjectSwiftKotlin / getVariantEnum(...) bounces an enum"],
    "values.Variants / TestObjectSwiftKotlin / getVariantEnum(...) throws for a string": cases11["Variants / TestObjectSwiftKotlin / getVariantEnum(...) throws for a string"],
    "values.Variants / TestObjectSwiftKotlin / getVariantEnum(...) throws for an out-of-range number": cases11["Variants / TestObjectSwiftKotlin / getVariantEnum(...) throws for an out-of-range number"],
    "values.Variants / TestObjectSwiftKotlin / getVariantHybrid(...) bounces a HybridObject": cases11["Variants / TestObjectSwiftKotlin / getVariantHybrid(...) bounces a HybridObject"],
    "values.Variants / TestObjectSwiftKotlin / getVariantHybrid(...) bounces a Person": cases11["Variants / TestObjectSwiftKotlin / getVariantHybrid(...) bounces a Person"],
    "values.Variants / TestObjectSwiftKotlin / getVariantHybrid(...) throws for a string": cases11["Variants / TestObjectSwiftKotlin / getVariantHybrid(...) throws for a string"],
    "values.Variants / TestObjectSwiftKotlin / getVariantHybrid(...) throws for a wrong object": cases11["Variants / TestObjectSwiftKotlin / getVariantHybrid(...) throws for a wrong object"],
    "values.Variants / TestObjectSwiftKotlin / getVariantObjects(...) bounces a Car": cases11["Variants / TestObjectSwiftKotlin / getVariantObjects(...) bounces a Car"],
    "values.Variants / TestObjectSwiftKotlin / getVariantObjects(...) bounces a Car with a driver": cases11["Variants / TestObjectSwiftKotlin / getVariantObjects(...) bounces a Car with a driver"],
    "values.Variants / TestObjectSwiftKotlin / getVariantObjects(...) bounces a Person": cases11["Variants / TestObjectSwiftKotlin / getVariantObjects(...) bounces a Person"],
    "values.Variants / TestObjectSwiftKotlin / getVariantObjects(...) throws for a string": cases11["Variants / TestObjectSwiftKotlin / getVariantObjects(...) throws for a string"],
    "values.Variants / TestObjectSwiftKotlin / getVariantObjects(...) throws for a wrong object": cases11["Variants / TestObjectSwiftKotlin / getVariantObjects(...) throws for a wrong object"],
    "values.Variants / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) bounces a boolean": cases11["Variants / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) bounces a boolean"],
    "values.Variants / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) throws for a string": cases11["Variants / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) throws for a string"],
    "values.Variants / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) throws for an out-of-range number": cases11["Variants / TestObjectSwiftKotlin / getVariantWeirdNumbersEnum(...) throws for an out-of-range number"],
    "values.Variants / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) bounces a Base": cases11["Variants / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) bounces a Base"],
    "values.Variants / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) bounces an empty object": cases11["Variants / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) bounces an empty object"],
    "values.Variants / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) bounces an OptionalWrapper": cases11["Variants / TestObjectSwiftKotlin / passAllEmptyObjectVariant(...) bounces an OptionalWrapper"],
    "values.Variants / TestObjectSwiftKotlin / passNamedVariant(...) bounces a string": cases11["Variants / TestObjectSwiftKotlin / passNamedVariant(...) bounces a string"],
    "values.Variants / TestObjectSwiftKotlin / passVariant(...) bounces a number": cases11["Variants / TestObjectSwiftKotlin / passVariant(...) bounces a number"],
    "values.Variants / TestObjectSwiftKotlin / passVariant(...) bounces a string": cases11["Variants / TestObjectSwiftKotlin / passVariant(...) bounces a string"],
    "values.Variants / TestObjectSwiftKotlin / passVariant(...) returns a fallback for an array": cases11["Variants / TestObjectSwiftKotlin / passVariant(...) returns a fallback for an array"],
    "values.Variants / TestObjectSwiftKotlin / passVariant(...) throws for an object": cases11["Variants / TestObjectSwiftKotlin / passVariant(...) throws for an object"],
    "values.Variants / TestObjectSwiftKotlin / someVariant roundtrips a number": cases11["Variants / TestObjectSwiftKotlin / someVariant roundtrips a number"],
    "values.Variants / TestObjectSwiftKotlin / someVariant roundtrips a string": cases11["Variants / TestObjectSwiftKotlin / someVariant roundtrips a string"],
    "values.Variants / TestObjectSwiftKotlin / someVariant throws when set to a boolean": cases11["Variants / TestObjectSwiftKotlin / someVariant throws when set to a boolean"]
  });
})();

//# debugId=5AB2A050C573930E64756E2164756E21
