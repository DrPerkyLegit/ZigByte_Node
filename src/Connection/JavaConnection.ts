import { Server } from "../Server.ts";
import { BaseConnection  } from "./BaseConnection.ts";

export class JavaConnection extends BaseConnection {
    constructor(public serverInstance: Server) {
        var serverConfig = serverInstance.getConfig();
        super(serverConfig.get("server_ip"), serverConfig.get("java_port"), serverConfig.get("online_mode"));

        

    }
}