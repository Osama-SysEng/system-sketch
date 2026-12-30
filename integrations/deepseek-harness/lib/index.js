import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

export const name = 'systemsketch-dsh';
export const PACKAGE_NAME = '@Osama-SysEng/system-sketch-dsh';

export function resolveSystemSketchSkillRoot(profileBaseUrl) {
  if (!profileBaseUrl) {
    throw new Error('systemsketch-dsh: missing DSH profile baseUrl for package resolution');
  }
  let manifestPath;
  try {
    manifestPath = createRequire(profileBaseUrl).resolve(`${PACKAGE_NAME}/package.json`);
  } catch (error) {
    throw new Error(
      `systemsketch-dsh: cannot resolve ${PACKAGE_NAME}/package.json from the DSH profile`,
      { cause: error },
    );
  }
  return join(dirname(manifestPath), 'skills');
}
