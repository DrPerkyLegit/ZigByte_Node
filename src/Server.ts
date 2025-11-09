import { BedrockConnection } from "./Connection/BedrockConnection.ts";
import { JavaConnection } from "./Connection/JavaConnection.ts";
import PropertiesReader from "properties-reader";


export class Server {
    protected serverConfig: any;
    private javaConnection: JavaConnection;
    //private bedrockConnection: BedrockConnection;

    static Instance: Server;

    constructor() {
        this.serverConfig = PropertiesReader("config/server.properties");

        this.javaConnection = new JavaConnection(this);
        //this.bedrockConnection = new BedrockConnection(this);
        //console.log(this.serverConfig);
    }

    public getConfig(): any {
        return this.serverConfig;
    }

    static Init() {
        Server.Instance = new Server();
    }

}