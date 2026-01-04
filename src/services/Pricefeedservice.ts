
export type PriceCallback = (price: number) => void;

export class PriceFeedService {
  private intervalId?: NodeJS.Timeout;
  private subscribers: PriceCallback[] = [];

  start() {
    if (this.intervalId) return;
    this.intervalId = setInterval(() => {
      const price = +(100 + Math.random() * 100).toFixed(2);
      this.subscribers.forEach(cb => cb(price));
    }, 2000);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  subscribe(cb: PriceCallback) {
    this.subscribers.push(cb);
  }

  unsubscribe(cb: PriceCallback) {
    this.subscribers = this.subscribers.filter(sub => sub !== cb);
  }
}
