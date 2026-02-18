import { atom, useAtomValue, useSetAtom } from "jotai-latest";

const makeAtoms = () => {
  const stableAtom = atom(0);
  const closureAtom = atom((get) => (x: number) => {
    const s = get(stableAtom);

    return x + s;
  });

  const changingAtom = atom(0);
  const upstreamAtom = atom((get) => {
    const n = get(changingAtom);
    const fn = get(closureAtom);

    return fn(n);
  });
  const downstreamAtom = atom((get) => get(upstreamAtom) * 2);

  return { changingAtom, upstreamAtom, downstreamAtom };
};

export const v2171 = { ...makeAtoms(), useSetAtom, useAtomValue };
