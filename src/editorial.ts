const REQUIRED_MARKERS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['hook lock', ['H0-2:', 'CU', '06:00', 'VO', '1 tx', '🔁which tx?']],
  ['caption lock', ['C:', '1word', 'Anton64pt', 'x50%', 'y76%', 'proof', 'risk']],
  ['retention map', ['R:', '2-5', '6RH', '@02', '@3:30', '@05', '20RH', 'revert', 'airdrop?', '→0']],
  ['tool chain', ['T:', 'Veo3', '9:16', '8s×4', 'ELv3', 'WhisperX', 'CapCut']],
  ['series carry', ['S:', 'next', 'H/C/R']],
];

export function assertEditorialContract(text: string): void {
  const lines = text.split('\n');
  if (lines.length !== REQUIRED_MARKERS.length) {
    throw new Error(`formula must use ${REQUIRED_MARKERS.length} lock lines; got ${lines.length}`);
  }
  for (const [index, [name, markers]] of REQUIRED_MARKERS.entries()) {
    const line = lines[index] ?? '';
    const missing = markers.filter((marker) => !line.includes(marker));
    if (missing.length > 0) {
      throw new Error(`${name} is missing ${missing.join(', ')}`);
    }
  }
}
