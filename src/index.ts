import { Composition } from 'remotion';
import { ChickenIntro, schema } from './ChickenIntro';

export const RemotionVideo = () => {
  return (
    <>
      <Composition
        id="ChickenIntro"
        component={ChickenIntro}
        schema={schema}
        defaultProps={{
          titleText: 'Welcome to Chicken Test!',
          subtitleText: 'Powered by OpenClaw 🐔',
        }}
        durationInFrames={180} // 6 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
