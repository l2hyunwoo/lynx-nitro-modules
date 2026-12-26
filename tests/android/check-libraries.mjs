// Checks the shared libraries of the host APK: 16 KB page alignment for the 64-bit ABIs, which are the only ones that need
// it, and no Node-API symbols leaking out of or linked into Nitro. Usage: node check-libraries.mjs <apk>
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';

const NDK_VERSION = '27.1.12297006';
const sdk = process.env.ANDROID_HOME ?? join(homedir(), 'Library/Android/sdk');
const prebuilt = join(sdk, 'ndk', NDK_VERSION, 'toolchains/llvm/prebuilt');
const llvm = (tool, args) => execFileSync(join(prebuilt, readdirSync(prebuilt)[0], 'bin', tool), args, { encoding: 'utf8' });

export function checkLibraries(apk) {
  const out = mkdtempSync(join(tmpdir(), 'lnm-apk-'));
  try {
    execFileSync('unzip', ['-q', apk, 'lib/*/libNitro*.so', '-d', out]);
    for (const abi of readdirSync(join(out, 'lib'))) {
      const dir = join(out, 'lib', abi);
      for (const name of ['libNitroModules.so', 'libNitroTest.so', 'libNitroTestExternal.so']) {
        const alignments = [...llvm('llvm-readelf', ['-lW', join(dir, name)]).matchAll(/^\s+LOAD\s.*\s(0x[0-9a-f]+)$/gm)].map((m) => Number(m[1]));
        if (!alignments.length || (abi.includes('64') && alignments.some((a) => a % 0x4000))) throw new Error(`${abi}/${name} is not aligned to 16 KB pages`);
      }
      const nodeApi = llvm('llvm-nm', ['-D', join(dir, 'libNitroModules.so')]).match(/\bnapi_\w+/g);
      if (nodeApi) throw new Error(`${abi}/libNitroModules.so has dynamic Node-API symbols: ${nodeApi.join(', ')}`);
      console.log(`${abi}: Nitro libraries ${abi.includes('64') ? 'are 16 KB aligned and ' : ''}expose no Node-API symbols`);
    }
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) checkLibraries(process.argv[2]);
