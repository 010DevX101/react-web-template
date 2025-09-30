const DEFAULT_FRIENDLY_MESSAGE = "An unexpected error occurred. Please try again later.";
export default class BaseError extends Error {
	friendlyMessage: string;
	statusCode: number;
	constructor(message: string, friendlyMessage?: string) {
		super(message);
		this.friendlyMessage = friendlyMessage || DEFAULT_FRIENDLY_MESSAGE;
		this.statusCode = -1;
		Object.setPrototypeOf(this, BaseError.prototype);
	}
}
