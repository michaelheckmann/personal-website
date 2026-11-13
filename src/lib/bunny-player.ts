type PlayerEvents = {
  ready: undefined;
  play: undefined;
  pause: undefined;
  ended: undefined;
  timeupdate: { seconds: number; duration: number };
  error: { code?: number } | undefined;
};

export type Player = {
  on<Event extends keyof PlayerEvents>(
    event: Event,
    callback: (data: PlayerEvents[Event]) => void,
  ): void;
  off(event: string): void;
  play(): void;
  pause(): void;
  getDuration(callback: (duration: number) => void): void;
  setCurrentTime(seconds: number): void;
  destroy?(): void;
};
type PlayerApi = { Player: new (frame: HTMLIFrameElement) => Player };
type PlayerWindow = Window & { playerjs?: PlayerApi };
let apiPromise: Promise<PlayerApi> | undefined;

export function loadPlayerApi() {
  return (apiPromise ??= new Promise<PlayerApi>((resolve, reject) => {
    const existing = (window as PlayerWindow).playerjs;
    if (existing) return resolve(existing);
    const script = document.createElement("script");
    script.src =
      "https://assets.mediadelivery.net/playerjs/playerjs-latest.min.js";
    script.onload = () => {
      const api = (window as PlayerWindow).playerjs;
      if (api) resolve(api);
      else {
        apiPromise = undefined;
        script.remove();
        reject(new Error("Video controls unavailable"));
      }
    };
    script.onerror = () => {
      apiPromise = undefined;
      script.remove();
      reject(new Error("Video controls unavailable"));
    };
    document.head.appendChild(script);
  }));
}
