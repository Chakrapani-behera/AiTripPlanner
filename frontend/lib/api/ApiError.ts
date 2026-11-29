// Important Deep Concept
// extends means:
// Child depends on parent initialization
// So:
// super()
// must happen first.
export class ApiError extends Error{
    status:number
    constructor(message:string, status:number) {
        super(message);
        this.status = status;
    }
}