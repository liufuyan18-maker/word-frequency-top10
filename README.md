# word-frequency-top10

Entry for the Make.fun bounty "Fastest Top-10 Word Frequency Sprint in Node".

`main.ts` (plain JavaScript, Node 22) reads the single file in `/input`,
counts lowercase a-z words with a `Map` (safe for words like `constructor`),
and writes `/output/<id>.out` with the 10 most frequent words,
one `<word> <count>` per line, sorted by count descending then word ascending.

Run: `node main.ts`
