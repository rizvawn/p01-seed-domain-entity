export class Task {
    public id: string;
    public title: string;
    public isComplete: boolean;

    constructor(id: string, title: string) {
        this.id = id;
        this.title = title;
        this.isComplete = false;
    }
}