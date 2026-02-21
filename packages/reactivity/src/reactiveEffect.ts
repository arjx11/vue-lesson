const deps = new WeakMap();

export function track(target, key) {
    let _trackId = 0;
    console.log(111, target, key)
    if (deps.has(target)) {
        const depsMap = new Map();
        depsMap.set(key, createMap())
    }
}

const createMap = () => {

}