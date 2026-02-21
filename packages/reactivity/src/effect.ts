import { ReactiveEffectOptions } from "vue";

export function effect(fn, options: ReactiveEffectOptions = {}) {
    const _effet = new ReactiveEffect(fn, () => {
        _effet.run()
    })
    _effet.run()
}
export let activeEffect
class ReactiveEffect {
    constructor(public fn, public scheduler) {

    }
    run() {
        let lastEffect = activeEffect;
        try {
            activeEffect = this;
            return this.fn();
        }
        finally {
            activeEffect = lastEffect;
        }
    }
}