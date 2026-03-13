let canvas = <HTMLCanvasElement> document.getElementById("canvas");
let ctx =  canvas.getContext("2d");


function clear(): void{
    ctx?.clearRect(0,0,canvas.width, canvas.height);
}

let input = document.getElementById("input");

input?.addEventListener('change', (e: Event) => {
    const target = e.target as HTMLInputElement;

    const file = target.files?.[0];
    if (!file) return;

    let fr = new FileReader();
    fr.readAsText(file);
    fr.onload = e => {
        if (typeof fr.result === "string"){
            newMesh(fr.result);
        }else console.error("Contents of file arent string type")
    }
})

function newMesh(inputValue: string): void{
    let lines: string[] = inputValue.split(/[\r\n]+/);
    let mesh: Mesh = new Mesh();
    let vertexCounter: number = 0;
    for(let i in lines){
        switch (lines[i].split(" ")[0])
        {
            case "#":
                //ignore comments
                break
            case "mtllib":
                //ignore material name
                break
            case "o":
                //ignore object name
                break
            case "v":
                vertexCounter += 1;
                mesh.vertices.push(new Vertex2(parseFloat(lines[i].split(' ')[1]), parseFloat(lines[i].split(' ')[2]), vertexCounter/*, lines[i].split(' ')[3]*/));
                break
            case "vn":
                //ignore normals for now
                break
            case "vt":
                //ignore textures
                break
            case "s":
                //ignore smoothing
                break
            case "usemtl":
                //ignore material
                break
            case "f":
                let faceInfo: string[] = lines[i].replace(/(f ?)/, "").split(" ");
                let face: Face = new Face();
                faceInfo.map((value: string, index: number) => {
                    face.vertices.push(mesh.vertices[parseInt(value[0])-1]);
                });
                
                for(let j in face.vertices){
                    const idx: number = parseInt(j);
                    const v1: Vertex2|undefined = face.vertices.at(idx-1);
                    const v2: Vertex2|undefined = face.vertices.at(idx);

                    if(v1 != undefined && v2 != undefined){
                        face.edges.push(new Edge2(v1, v2))
                    }
                    
                }
                
                mesh.faces.push(face)

            default:
                break
        }
        
    }
    console.log(mesh);
}


class Vertex2 {
    x: number;
    y: number;
    id: number;
    constructor(x: number, y: number, id: number){
        this.x = x;
        this.y = y;
        this.id = id;
    }
}

class Edge2{
    vertex1: Vertex2;
    vertex2: Vertex2;
    constructor(vertex1: Vertex2, vertex2: Vertex2){
        this.vertex1 = vertex1;
        this.vertex2 = vertex2;
    }
}

class Face{
    vertices: Vertex2[];
    edges: Edge2[];
    constructor(edges: Edge2[] = []){
        this.edges = edges;
        this.vertices = [];
    }
}

class Mesh{
    vertices: Vertex2[];
    faces: Face[];
    constructor(){
        this.vertices = [];
        this.faces = [];
    }
}

