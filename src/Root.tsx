import React from "react";
import { Composition } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
import { BucephalusShort, BUCEPHALUS_FRAMES } from "./videos/bucephalus/Bucephalus";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="BridgeShort"
        component={BridgeShort}
        durationInFrames={BRIDGE_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BucephalusShort"
        component={BucephalusShort}
        durationInFrames={BUCEPHALUS_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
