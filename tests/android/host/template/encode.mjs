// Writes src/androidTest/assets/test.lynx.bundle: a template whose background script runs whatever source the TestHost
// native module returns. Run it only to change the template:
//   npm install --prefix <dir> @lynx-js/tasm@0.0.58 && node encode.mjs <dir>
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const { encode } = createRequire(resolve(process.argv[2], 'package.json'))('@lynx-js/tasm');

const mainThread = `globalThis.renderPage = function () {
  var page = __CreatePage('0', 0);
  __FlushElementTree(page);
};
globalThis.updatePage = function () {};
globalThis.processData = function (data) { return data; };`;
const background = `(function () {
  return { init: function (params) { (0, eval)(params.tt.NativeModules.TestHost.source()).init(params); } };
})()`;

const { status, error_msg, buffer } = await encode({
  compilerOptions: {
    enableFiberArch: true,
    useLepusNG: true,
    enableReuseContext: true,
    bundleModuleMode: 'ReturnByFunction',
    templateDebugUrl: '',
    debugInfoOutside: true,
    defaultDisplayLinear: true,
    enableCSSInvalidation: true,
    enableCSSSelector: true,
    enableLepusDebug: false,
    enableRemoveCSSScope: true,
    targetSdkVersion: '3.2',
    defaultOverflowVisible: true,
  },
  sourceContent: { dsl: 'react_nodiff', appType: 'card', config: { lepusStrict: true } },
  css: { cssMap: {}, cssSource: {}, contentMap: {} },
  lepusCode: { root: mainThread, lepusChunk: {} },
  manifest: { '/app-service.js': background },
  customSections: {},
});
if (status !== 0) throw new Error(error_msg);
writeFileSync(new URL('../src/androidTest/assets/test.lynx.bundle', import.meta.url), buffer);
