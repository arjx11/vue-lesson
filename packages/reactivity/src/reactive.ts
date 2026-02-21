import { isObject } from '@vue/shared'
import { EnumFlags, proxyHandler } from './baseHandler';

const map = new WeakMap();

function createReactiveObject(target: object) {
    if (!isObject(target)) {
        return target
    }
    if (map.has(target)) {
        return map.get(target)
    }
    if (target[EnumFlags.IS_REACTIVE]) {
        return target
    }
    const proxy = new Proxy(target, proxyHandler(target))
    map.set(target, proxy)
    return proxy
}

export function reactive(target: object) {
    return createReactiveObject(target);
}