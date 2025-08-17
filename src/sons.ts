export class Som{
    private audio: HTMLAudioElement;
    constructor(som: string, loop: boolean = false, volume: number = 1){
        this.audio = new Audio(som);
        this.audio.loop = loop;
        this.audio.volume = volume;
    }

    public tocarSom(): void{
        this.audio.play();
    }

    public pararSom(): void{
        this.audio.pause();
    }

    public setVolume(volume: number): void{
        this.audio.volume = volume;
    }

}