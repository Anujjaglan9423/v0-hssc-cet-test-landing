export type InstagramEvent = {account:string; actor:string|null; username:string|null; kind:"dm"|"story_reply"|"story_mention"|"comment"|"mention"; external:string; body:string|null; media:string|null; at:string};
export function verifySignature(raw:Buffer, signature:string|null, secret:string|undefined):boolean;
export function normalizeEvents(payload:unknown, account:string):InstagramEvent[];
export function dmWindow(at:string|null, now?:number):boolean;
export function privateWindow(at:string|null, now?:number):boolean;
export function requestedTest(body:string|null):boolean;
export function unifiedGraphUrl(version:string,path:string):URL;
export function assignedAccountMatches(identity:unknown,assigned:unknown,business:string,account:string):boolean;
export function unifiedProfile(profile:unknown,account:string):{username:string;followers:number|null;media:number|null}|null;

export function recentOwnedComments(media:unknown,account:string,now?:number):{events:InstagramEvent[];posts:number;limited:boolean};
