// Input-only audio tap. Keep real-time work in the audio thread small.
class Tap extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buf = new Float32Array(2048);
    this.ptr = 0;
  }
  process(inputs) {
    const chunk = inputs[0]?.[0];
    if (chunk) {
      this.buf.set(chunk, this.ptr);
      this.ptr += chunk.length;
      if (this.ptr === this.buf.length) {
        this.port.postMessage(this.buf);
        this.ptr = 0;
      }
    }
    return true;
  }
}
registerProcessor('ssait-tap', Tap);
