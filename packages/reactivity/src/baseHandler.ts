import { activeEffect } from "./effect"
import { track } from "./reactiveEffect"

export const EnumFlags = {
    IS_REACTIVE: '__v_isReactive'
}

export function proxyHandler(target: object):ProxyHandler<any> {
    return {
        get(target, key, receiver) {
            console.log('get', key, activeEffect)
            if (key === EnumFlags.IS_REACTIVE) {
                return true
            }
            track(target, key)
            return Reflect.get(target, key, receiver)
        },
        set(target, key, value, receiver) {
            console.log('set', key, value)
            return Reflect.set(target, key, value, receiver)
        }
    }
}
