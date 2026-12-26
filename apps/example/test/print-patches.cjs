// ReactLynx sends its tree to the main thread as lists of operations. Prints each list on its own line.
globalThis.onPatch = ({ data }) => {
  const patches = JSON.parse(data).patchList.flatMap(({ snapshotPatch }) => (snapshotPatch ? [snapshotPatch] : []))
  if (patches.length) console.log(`patch ${JSON.stringify(patches)}`)
}
