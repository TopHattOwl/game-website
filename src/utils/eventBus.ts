
type EventHandler<T = any> = (data: T) => void;


class EventBus {
    private events: Record<string, EventHandler[]> = {};

    on<T>(eventName: string, handler: EventHandler<T>) {
        if (!this.events[eventName]) {
            this.events[eventName] = [];
        }
        this.events[eventName].push(handler);
    }

    off(eventName: string, handler?: EventHandler) {
        if (!this.events[eventName]) return;
        
        if (handler) {
            this.events[eventName] = this.events[eventName].filter(h => h !== handler);
        } else {
            delete this.events[eventName];
        }
    }

    emit<T>(eventName: string, data?: T) {
        const handlers = this.events[eventName];
        if (handlers) {
            handlers.forEach(handler => handler(data));
        }
    }
}

export const eventBus = new EventBus();