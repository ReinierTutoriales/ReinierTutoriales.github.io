import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const pkg = JSON.parse(await readFile('package.json','utf8'));
for (const [name, installed] of Object.entries({...pkg.dependencies,...pkg.devDependencies})) {
  const metadata = JSON.parse(execFileSync('npm',['view',name+'@latest','version','engines','peerDependencies','--json'],{encoding:'utf8'}));
  console.log(JSON.stringify({name,installed,...(typeof metadata === 'string' ? {version:metadata} : metadata)}));
}
