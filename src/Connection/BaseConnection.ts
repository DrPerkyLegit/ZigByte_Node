export class BaseConnection {
    constructor(public version: string, public ip: string, public port: number, public online_mode: boolean) {

    }
}