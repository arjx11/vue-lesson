import minimist from 'minimist';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import esbuild from 'esbuild';

const argv = minimist(process.argv.slice(2));
// 拿到当前文件的文件路径 D:\code\vue-lesson\scripts\dev.js
const __filename = fileURLToPath(import.meta.url);
// 拿到当前文件的目录路径 D:\code\vue-lesson\scripts
const __dirname = dirname(__filename);
const require = createRequire(import.meta.url);

const target = argv._[0] || 'reactivity';
const format = argv.f || 'esm';
console.log(argv);

const entry = resolve(__dirname, `../packages/${target}/src/index.ts`);
const pkg = require(`../packages/${target}/package.json`);

//console.log(__filename, __dirname);
console.log(entry, 1, resolve(__dirname, `../packages/${target}/dist/${target}.js`));

esbuild.context({
    entryPoints: [entry],
    outfile: resolve(__dirname, `../packages/${target}/dist/${target}.js`),
    format,
    bundle: true,
    sourcemap: true,
    globalName: pkg.buildOptions.name,
    platform: 'browser',
}).then(ctx => {
    console.log(`${pkg.name} build success`);
    return ctx.watch();
})
