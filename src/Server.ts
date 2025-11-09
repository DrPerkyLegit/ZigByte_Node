import { BedrockConnection } from "./Connection/BedrockConnection.ts";
import { JavaConnection } from "./Connection/JavaConnection.ts";
import PropertiesReader from "properties-reader";


export class Server {
    private serverConfig: any;
    private javaConnection: JavaConnection;
    private bedrockConnection: BedrockConnection;

    static Instance: Server;

    constructor() {
        this.serverConfig = PropertiesReader("config/server.properties");

        this.javaConnection = new JavaConnection(this.serverConfig.get("server_ip"), this.serverConfig.get("java_port"), this.serverConfig.get("online_mode"));
        this.bedrockConnection = new BedrockConnection(this.serverConfig.get("server_ip"), this.serverConfig.get("bedrock_port"), this.serverConfig.get("online_mode"));
        //console.log(this.serverConfig);
    }

    static Init() {
        Server.Instance = new Server();


    }

}