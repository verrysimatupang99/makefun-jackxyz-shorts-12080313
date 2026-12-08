import { assertValidEntry } from './src/contract.ts';
import { assertEditorialContract } from './src/editorial.ts';
import { formulaText } from './src/formula.ts';
import { writeEntry } from './src/output.ts';

assertValidEntry(formulaText);
assertEditorialContract(formulaText);
writeEntry(formulaText);
