import { assertValidEntry } from './src/contract.ts';
import { formulaText } from './src/formula.ts';
import { writeEntry } from './src/output.ts';

assertValidEntry(formulaText);
writeEntry(formulaText);
