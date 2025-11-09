import { BaseConnection  } from "./BaseConnection.ts";

export class JavaConnection extends BaseConnection {
    constructor(public ip: string, public port: number, public online_mode: boolean ) {
        super(ip, port, online_mode);
    }
}