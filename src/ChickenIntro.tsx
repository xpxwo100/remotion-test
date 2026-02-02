import { useVideoConfig, spring, useCurrentFrame } from 'remotion';
import { z } from 'zod';

export const schema = {
  titleText: z.string().default('Welcome to Chicken Test!'),
  subtitleText: z.string().default('Powered by OpenClaw 🐔'),
};

export const ChickenIntro = ({ titleText, subtitleText }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 标题动画 - 从底部淡入
  const titleOpacity = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 30,
  });

  const titleY = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 30,
    from: 100,
  });

  // 副标题动画 - 延迟出现
  const subtitleOpacity = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 90,
  });

  const subtitleScale = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 90,
    from: 0.5,
  });

  return (
    <div
      style={{
        flex: 1,
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* 装饰性圆形 */}
      <div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,255,136,0.1) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* 主标题 */}
      <div
        style={{
          fontSize: 72,
          fontWeight: 'bold',
          color: '#00ff88',
          textShadow: '0 0 30px rgba(0,255,136,0.5)',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: 'center',
          padding: '0 40px',
        }}
      >
        {titleText}
      </div>

      {/* 副标题 */}
      <div
        style={{
          fontSize: 36,
          color: '#ffffff',
          marginTop: 40,
          opacity: subtitleOpacity,
          transform: `scale(${subtitleScale})`,
        }}
      >
        {subtitleText}
      </div>

      {/* 底部装饰 */}
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          display: 'flex',
          gap: 20,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#00ff88',
          }}
        />
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#ff6b6b',
          }}
        />
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#4ecdc4',
          }}
        />
      </div>
    </div>
  );
};
