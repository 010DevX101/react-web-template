const DEFAULT_FRIENDLY_MESSAGE = "An unexpected error occurred. Please try again later.";
export default class BaseError extends Error {
	friendlyMessage: string;
	constructor(message: string, friendlyMessage?: string) {
		super(message);
		this.friendlyMessage = friendlyMessage || DEFAULT_FRIENDLY_MESSAGE;
		Object.setPrototypeOf(this, BaseError.prototype);
	}
}
