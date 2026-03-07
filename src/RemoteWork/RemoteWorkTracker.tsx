import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { IntroScene } from "./IntroScene";
import { DashboardScene } from "./DashboardScene";
import { TasksScene } from "./TasksScene";
import { ReportsScene } from "./ReportsScene";
import { OutroScene } from "./OutroScene";

// Scene durations (in frames at 30fps)
const INTRO_DURATION = 100;
const DASHBOARD_DURATION = 150;
const TASKS_DURATION = 150;
const REPORTS_DURATION = 150;
const OUTRO_DURATION = 130;

export const TOTAL_FRAMES =
  INTRO_DURATION + DASHBOARD_DURATION + TASKS_DURATION + REPORTS_DURATION + OUTRO_DURATION;

// Scene labels (for reference)
const INTRO_START = 0;
const DASHBOARD_START = INTRO_DURATION;
const TASKS_START = DASHBOARD_START + DASHBOARD_DURATION;
const REPORTS_START = TASKS_START + TASKS_DURATION;
const OUTRO_START = REPORTS_START + REPORTS_DURATION;

const SceneTransition: React.FC<{ from: number; to: number; opacity: number }> = ({ opacity }) => (
  <AbsoluteFill style={{
    background: "#0F172A",
    opacity,
    pointerEvents: "none",
  }} />
);

export const RemoteWorkTracker: React.FC = () => {
  const frame = useCurrentFrame();

  // Crossfade helper: fade out at end of each scene, fade in at start of next
  const fadeFrames = 10;

  const introOpacity = interpolate(
    frame,
    [INTRO_START, INTRO_START + fadeFrames, DASHBOARD_START - fadeFrames, DASHBOARD_START],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const dashboardOpacity = interpolate(
    frame,
    [DASHBOARD_START, DASHBOARD_START + fadeFrames, TASKS_START - fadeFrames, TASKS_START],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tasksOpacity = interpolate(
    frame,
    [TASKS_START, TASKS_START + fadeFrames, REPORTS_START - fadeFrames, REPORTS_START],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const reportsOpacity = interpolate(
    frame,
    [REPORTS_START, REPORTS_START + fadeFrames, OUTRO_START - fadeFrames, OUTRO_START],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const outroOpacity = interpolate(
    frame,
    [OUTRO_START, OUTRO_START + fadeFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: "#0F172A" }}>
      {/* Intro */}
      <AbsoluteFill style={{ opacity: introOpacity }}>
        <Sequence from={INTRO_START} durationInFrames={INTRO_DURATION + fadeFrames}>
          <IntroScene />
        </Sequence>
      </AbsoluteFill>

      {/* Dashboard */}
      <AbsoluteFill style={{ opacity: dashboardOpacity }}>
        <Sequence from={DASHBOARD_START} durationInFrames={DASHBOARD_DURATION + fadeFrames}>
          <DashboardScene />
        </Sequence>
      </AbsoluteFill>

      {/* Tasks */}
      <AbsoluteFill style={{ opacity: tasksOpacity }}>
        <Sequence from={TASKS_START} durationInFrames={TASKS_DURATION + fadeFrames}>
          <TasksScene />
        </Sequence>
      </AbsoluteFill>

      {/* Reports */}
      <AbsoluteFill style={{ opacity: reportsOpacity }}>
        <Sequence from={REPORTS_START} durationInFrames={REPORTS_DURATION + fadeFrames}>
          <ReportsScene />
        </Sequence>
      </AbsoluteFill>

      {/* Outro */}
      <AbsoluteFill style={{ opacity: outroOpacity }}>
        <Sequence from={OUTRO_START} durationInFrames={OUTRO_DURATION}>
          <OutroScene />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
