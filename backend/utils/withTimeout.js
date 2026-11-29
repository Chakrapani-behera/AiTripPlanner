export const withTimeout = async (promise, ms) => {
    let timerId;
    const timeout = new Promise((_, reject) => {
        timerId = setTimeout(() => reject(new Error("Ai Timeout")), ms);
    });
    return Promise.race([promise, timeout]).finally(() => {
        clearTimeout(timerId); // ✅ clears the actual timer handle
    });
};