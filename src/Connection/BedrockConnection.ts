import { Server } from "../Server.ts";
import { BaseConnection  } from "./BaseConnection.ts";

import bedrock_protocol from 'bedrock-protocol'

export class BedrockConnection extends BaseConnection {
    constructor(public serverInstance: Server) {
        var serverConfig = serverInstance.getConfig();
        super("1.21.93", serverConfig.get("server_ip"), serverConfig.get("bedrock_port"), serverConfig.get("online_mode"));

        const rawConnection = bedrock_protocol.createServer({
            host: this.ip,
            port: this.port,
            version: "1.21.93",
            motd: {
                motd: serverConfig.get("motd"),
                levelName: "levelName"
            }
        })
        rawConnection.on('connect', client => {
            client.on('join', () => {

            })

            client.on('close', () => {
                
            })
        })
        
    }
}