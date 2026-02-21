// packages/shared/src/index.ts
function isObject(value) {
  return value !== null && typeof value === "object";
}

// packages/reactivity/src/effect.ts
function effect(fn, options = {}) {
  const _effet = new ReactiveEffect(fn, () => {
    _effet.run();
  });
  _effet.run();
}
var activeEffect;
var ReactiveEffect = class {
  constructor(fn, scheduler) {
    this.fn = fn;
    this.scheduler = scheduler;
  }
  run() {
    let lastEffect = activeEffect;
    try {
      activeEffect = this;
      return this.fn();
    } finally {
      activeEffect = lastEffect;
    }
  }
};

// packages/reactivity/src/reactiveEffect.ts
var deps = /* @__PURE__ */ new WeakMap();
function track(target, key) {
  let _trackId = 0;
  console.log(111, target, key);
  if (deps.has(target)) {
    const depsMap = /* @__PURE__ */ new Map();
    depsMap.set(key, createMap());
  }
}
var createMap = () => {
};

// packages/reactivity/src/baseHandler.ts
var EnumFlags = {
  IS_REACTIVE: "__v_isReactive"
};
function proxyHandler(target) {
  return {
    get(target2, key, receiver) {
      console.log("get", key, activeEffect);
      if (key === EnumFlags.IS_REACTIVE) {
        return true;
      }
      track(target2, key);
      return Reflect.get(target2, key, receiver);
    },
    set(target2, key, value, receiver) {
      console.log("set", key, value);
      return Reflect.set(target2, key, value, receiver);
    }
  };
}

// packages/reactivity/src/reactive.ts
var map = /* @__PURE__ */ new WeakMap();
function createReactiveObject(target) {
  if (!isObject(target)) {
    return target;
  }
  if (map.has(target)) {
    return map.get(target);
  }
  if (target[EnumFlags.IS_REACTIVE]) {
    return target;
  }
  const proxy = new Proxy(target, proxyHandler(target));
  map.set(target, proxy);
  return proxy;
}
function reactive(target) {
  return createReactiveObject(target);
}
export {
  effect,
  reactive
};
//# sourceMappingURL=reactivity.js.map
