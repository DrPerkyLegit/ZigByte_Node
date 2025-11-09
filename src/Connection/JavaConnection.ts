import { Server } from "../Server.ts";
import { BaseConnection  } from "./BaseConnection.ts";
import mc_protocol from 'minecraft-protocol'
import mc_data from 'minecraft-data'

export class JavaConnection extends BaseConnection {
    private globalChatIndex: number;

    private rawConnection: mc_protocol.Server;

    constructor(public serverInstance: Server) {
        var serverConfig = serverInstance.getConfig();
        super("1.21.5", serverConfig.get("server_ip"), serverConfig.get("java_port"), serverConfig.get("online_mode"));

        this.globalChatIndex = 1;
        this.rawConnection = mc_protocol.createServer({
            "motd": serverConfig.get('motd'),
            'maxPlayers': serverConfig.get('max-players'),
            "port": this.port,
            "online-mode": this.online_mode,
            "version": this.version
        });

        this.rawConnection.on("listening", () => {
            console.log('Java Connection Listening: ', this.port)
        })

        const minecraftData = mc_data(this.version);
        const loginPacket = minecraftData.loginPacket;

        this.rawConnection.on('connection', (client) => {
            //client.on('packet', (packet) => {
                //console.log(packet)
            //})
            client.on('connect', () => {
                client.write('login', {
                    entityId: client.id,
                    isHardcore: false,
                    gameMode: 0,
                    previousGameMode: 1,
                    worldNames: loginPacket.worldNames,
                    dimensionCodec: loginPacket.dimensionCodec,
                    dimension: loginPacket.dimension,
                    worldName: 'minecraft:overworld',
                    hashedSeed: [0, 0],
                    maxPlayers: this.rawConnection.maxPlayers,
                    viewDistance: 10,
                    reducedDebugInfo: false,
                    enableRespawnScreen: true,
                    isDebug: false,
                    isFlat: false
                })

                client.write('position', {
                    x: 0,
                    y: 1.62,
                    z: 0,
                    yaw: 0,
                    pitch: 0,
                    flags: 0x00
                })
            })

            client.on('end', () => {
                
            })
        })

    }
}