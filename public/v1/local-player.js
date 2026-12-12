// Adapt the frozen controls to local HTML video files.
class Player {
  constructor(video) {
    this.video = video;
    this.events = new AbortController();
  }
  on(name, callback) {
    const video = this.video;
    video.addEventListener(name === "ready" ? "loadedmetadata" : name, () => {
      callback({ seconds: video.currentTime, duration: video.duration, code: video.error?.code });
    }, { signal: this.events.signal });
  }
  play() { this.video.play().catch(() => {}); }
  pause() { this.video.pause(); }
  setCurrentTime(seconds) { this.video.currentTime = seconds; }
  getDuration(callback) { callback(this.video.duration); }
  off() { this.events.abort(); }
  destroy() { this.events.abort(); this.video.pause(); }
}
export async function t() { return { Player }; }
