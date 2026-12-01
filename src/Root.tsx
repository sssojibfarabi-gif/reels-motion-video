import { Composition } from "remotion";
import { FikraVideo } from "./Composition";

export const RemotionRoot = () => {
  return (
    <Composition
      id="Fikra"
      component={FikraVideo}
      durationInFrames={240}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
