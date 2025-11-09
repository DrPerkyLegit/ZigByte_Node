import { Server } from "../Server.ts";
import { BaseConnection  } from "./BaseConnection.ts";

export class BedrockConnection extends BaseConnection {
    constructor(public serverInstance: Server) {
        var serverConfig = serverInstance.getConfig();
        super(serverConfig.get("server_ip"), serverConfig.get("bedrock_port"), serverConfig.get("online_mode"));

        
    }
}