import { v293 } from "./v2.9.3";
import { v2100 } from "./v2.10.0";
import { v2110 } from "./v2.11.0";
import { v2111 } from "./v2.11.1";
import { v2120 } from "./v2.12.0";
import { v2121 } from "./v2.12.1";
import { v2130 } from "./v2.13.0";
import { v2140 } from "./v2.14.0";
import { v2150 } from "./v2.15.0";
import { v2160 } from "./v2.16.0";
import { v2171 } from "./v2.17.1";

type Props = {
  label: string;
  changing: number;
  upstream: number;
  downstream: number;
};
const Base: React.FC<Props> = ({ label, changing, upstream, downstream }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: 16, minWidth: 220 }}>
      <h3>{label}</h3>
      <p>changing: {changing}</p>
      <p>
        upstream: {upstream} {upstream === changing ? "✅" : "❌"} (expected{" "}
        {changing})
      </p>
      <p>
        downstream: {downstream} {downstream === changing * 2 ? "✅" : "❌"}{" "}
        (expected {changing * 2})
      </p>
    </div>
  );
};

const V2_9_3: React.FC = () => {
  const changing = v293.useAtomValue(v293.changingAtom);
  const upstream = v293.useAtomValue(v293.upstreamAtom);
  const downstream = v293.useAtomValue(v293.downstreamAtom);
  return <Base label="jotai v2.9.3" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_10_0: React.FC = () => {
  const changing = v2100.useAtomValue(v2100.changingAtom);
  const upstream = v2100.useAtomValue(v2100.upstreamAtom);
  const downstream = v2100.useAtomValue(v2100.downstreamAtom);
  return <Base label="jotai v2.10.0" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_11_0: React.FC = () => {
  const changing = v2110.useAtomValue(v2110.changingAtom);
  const upstream = v2110.useAtomValue(v2110.upstreamAtom);
  const downstream = v2110.useAtomValue(v2110.downstreamAtom);
  return <Base label="jotai v2.11.0" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_11_1: React.FC = () => {
  const changing = v2111.useAtomValue(v2111.changingAtom);
  const upstream = v2111.useAtomValue(v2111.upstreamAtom);
  const downstream = v2111.useAtomValue(v2111.downstreamAtom);
  return <Base label="jotai v2.11.1" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_12_0: React.FC = () => {
  const changing = v2120.useAtomValue(v2120.changingAtom);
  const upstream = v2120.useAtomValue(v2120.upstreamAtom);
  const downstream = v2120.useAtomValue(v2120.downstreamAtom);
  return <Base label="jotai v2.12.0" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_12_1: React.FC = () => {
  const changing = v2121.useAtomValue(v2121.changingAtom);
  const upstream = v2121.useAtomValue(v2121.upstreamAtom);
  const downstream = v2121.useAtomValue(v2121.downstreamAtom);
  return <Base label="jotai v2.12.1" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_13_0: React.FC = () => {
  const changing = v2130.useAtomValue(v2130.changingAtom);
  const upstream = v2130.useAtomValue(v2130.upstreamAtom);
  const downstream = v2130.useAtomValue(v2130.downstreamAtom);
  return <Base label="jotai v2.13.0" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_14_0: React.FC = () => {
  const changing = v2140.useAtomValue(v2140.changingAtom);
  const upstream = v2140.useAtomValue(v2140.upstreamAtom);
  const downstream = v2140.useAtomValue(v2140.downstreamAtom);
  return <Base label="jotai v2.14.0" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_15_0: React.FC = () => {
  const changing = v2150.useAtomValue(v2150.changingAtom);
  const upstream = v2150.useAtomValue(v2150.upstreamAtom);
  const downstream = v2150.useAtomValue(v2150.downstreamAtom);
  return <Base label="jotai v2.15.0" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_16_0: React.FC = () => {
  const changing = v2160.useAtomValue(v2160.changingAtom);
  const upstream = v2160.useAtomValue(v2160.upstreamAtom);
  const downstream = v2160.useAtomValue(v2160.downstreamAtom);
  return <Base label="jotai v2.16.0" changing={changing} upstream={upstream} downstream={downstream} />;
};
const V2_17_1: React.FC = () => {
  const changing = v2171.useAtomValue(v2171.changingAtom);
  const upstream = v2171.useAtomValue(v2171.upstreamAtom);
  const downstream = v2171.useAtomValue(v2171.downstreamAtom);
  return <Base label="jotai v2.17.1" changing={changing} upstream={upstream} downstream={downstream} />;
};

export default function App() {
  const setV293 = v293.useSetAtom(v293.changingAtom);
  const setV2100 = v2100.useSetAtom(v2100.changingAtom);
  const setV2110 = v2110.useSetAtom(v2110.changingAtom);
  const setV2111 = v2111.useSetAtom(v2111.changingAtom);
  const setV2120 = v2120.useSetAtom(v2120.changingAtom);
  const setv2121 = v2121.useSetAtom(v2121.changingAtom);
  const setV2130 = v2130.useSetAtom(v2130.changingAtom);
  const setV2140 = v2140.useSetAtom(v2140.changingAtom);
  const setV2150 = v2150.useSetAtom(v2150.changingAtom);
  const setV2160 = v2160.useSetAtom(v2160.changingAtom);
  const setV2171 = v2171.useSetAtom(v2171.changingAtom);

  const increment = () => {
    const inc = (c: number) => c + 1;
    setV293(inc);
    setV2100(inc);
    setV2110(inc);
    setV2111(inc);
    setV2120(inc);
    setv2121(inc);
    setV2130(inc);
    setV2140(inc);
    setV2150(inc);
    setV2160(inc);
    setV2171(inc);
  };

  return (
    <div style={{ padding: 32 }}>
      <button
        onClick={increment}
        style={{ marginBottom: 24, fontSize: 16, padding: "8px 24px" }}
      >
        increment (all versions)
      </button>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <V2_9_3 />
        <V2_10_0 />
        <V2_11_0 />
        <V2_11_1 />
        <V2_12_0 />
        <V2_12_1 />
        <V2_13_0 />
        <V2_14_0 />
        <V2_15_0 />
        <V2_16_0 />
        <V2_17_1 />
      </div>
    </div>
  );
}
