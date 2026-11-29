import { EventEmitter } from "events";

// Singleton emitter shared between the SSE controller and the BullMQ worker.
// When the worker finishes, it emits to this, and the SSE controller
// which is listening sends the update to the connected browser.
const tripEmitter = new EventEmitter();

// Prevent memory leak warnings for apps with many concurrent trips
tripEmitter.setMaxListeners(500);

export default tripEmitter;
