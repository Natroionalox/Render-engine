class Scene{
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D | null;
    meshList: Mesh[];
    camera: CameraOrtographic|Camera1Point;
    constructor(canvas = <HTMLCanvasElement> document.getElementById("canvas"), ctx =  canvas.getContext("2d"), meshList = [], camera = new CameraOrtographic){
        this.canvas = canvas;
        this.ctx = ctx;
        this.meshList = meshList;
        this.camera = camera;
    }
    clear(): void{
        this.ctx?.clearRect(0,0,this.canvas.width, this.canvas.height);
    }
}

class Object2D {
    x: number;
    y: number;
    constructor(x: number, y: number){
        this.x = x;
        this.y = y;
    }    
}

class Vertex2 extends Object2D {
    id: number;
    constructor(x: number, y: number, id: number){
        super(x, y);
        this.id = id;
    }
}

class Vertex3 extends Vertex2{
    z: number;
    constructor(x: number, y: number, z: number, id: number){
        super(x,y,id)
        this.z = z;
    }
}

class Vector2 extends Object2D {
    constructor(x: number, y: number){
        super(x, y);
    }
}

class Vector3 extends Vector2{
    z: number;
    constructor(x: number, y: number, z: number){
        super(x,y)
        this.z = z;
    }
}

class CameraOrtographic extends Object2D{
    zoom: number;
    rotation: number;
    constructor(x: number = 0, y: number = 0, zoom: number = 1, rotation = 0){
        super(x, y);
        this.rotation = rotation;
        this.zoom = zoom;
    }
    move(force: Vector3) {
        this.x += force.x*this.zoom;
        this.y += force.y*this.zoom;
        this.zoom += force.z*this.zoom;
        this.draw();
    }
    rotate(force: number){
        this.rotation += force;
        this.draw();
    }
    draw(): void{
        scene.clear();
        scene.ctx?.beginPath();
        scene.ctx?.moveTo(0, (scene.canvas.height/2));
        scene.ctx?.lineTo((scene.canvas.width), (scene.canvas.height/2));
        scene.ctx?.stroke();
        const centreX = scene.canvas.width/2
        const centreY = scene.canvas.height/2
        for(const mesh of scene.meshList){
            const distanceMod: number = -this.zoom/100 /*+ potential vertice depth*/ 
            for(const face of mesh.faces){
                for(const edge of face.edges){
                    const dx1 = ((edge.vertex1.x)-scene.camera.x)
                    const dy1 = ((edge.vertex1.y)-scene.camera.y)
                    const dx2 = ((edge.vertex2.x)-scene.camera.x)
                    const dy2 = ((edge.vertex2.y)-scene.camera.y)
                    scene.ctx?.beginPath();
                    scene.ctx?.moveTo(
                        centreX+((dx1*Math.cos(this.rotation) - (dy1*-Math.sin(this.rotation))) / distanceMod),
                        centreY+((dx1*Math.sin(this.rotation) - (dy1*Math.cos(this.rotation))) / distanceMod));

                    scene.ctx?.lineTo(
                        centreX+((dx2*Math.cos(this.rotation) - (dy2*-Math.sin(this.rotation))) / distanceMod),
                        centreY+((dx2*Math.sin(this.rotation) - (dy2*Math.cos(this.rotation))) / distanceMod));
                    scene.ctx?.stroke();
                }
            }
        }
    }
}


class Camera1Point extends Object2D{
    z: number;
    rotation: number;
    focal: number;
    constructor(x: number = 0, y: number = 0, z: number = 1, rotation = 0, focal: number = 4){
        super(x, y);
        this.rotation = rotation;
        this.z = z;
        this.focal = focal;
    }
    move(force: Vector3) {
        this.x += force.x*this.z;
        this.y += force.y*this.z;
        this.z += force.z;
        this.draw();
    }
    rotate(force: number){
        this.rotation += force;
        this.draw();
    }
    draw(): void{
        scene.clear();
        scene.ctx?.beginPath();
        scene.ctx?.moveTo(0, (scene.canvas.height/2));
        scene.ctx?.lineTo((scene.canvas.width), (scene.canvas.height/2));
        scene.ctx?.stroke();
        const centreX = scene.canvas.width/2
        const centreY = scene.canvas.height/2
        for(const mesh of scene.meshList){
            for(const face of mesh.faces){
                for(const edge of face.edges){
                    const distanceMod1: number = this.focal/Math.abs(edge.vertex1.z-this.z)
                    const distanceMod2: number = this.focal/Math.abs(edge.vertex2.z-this.z)
                    const dx1 = ((edge.vertex1.x)-scene.camera.x)
                    const dy1 = ((edge.vertex1.y)-scene.camera.y)
                    const dx2 = ((edge.vertex2.x)-scene.camera.x)
                    const dy2 = ((edge.vertex2.y)-scene.camera.y)
                    scene.ctx?.beginPath();
                    scene.ctx?.moveTo(
                        centreX+((dx1*Math.cos(this.rotation) - (dy1*-Math.sin(this.rotation))) * distanceMod1),
                        centreY+((dx1*Math.sin(this.rotation) - (dy1*Math.cos(this.rotation))) * distanceMod1));

                    scene.ctx?.lineTo(
                        centreX+((dx2*Math.cos(this.rotation) - (dy2*-Math.sin(this.rotation))) * distanceMod2),
                        centreY+((dx2*Math.sin(this.rotation) - (dy2*Math.cos(this.rotation))) * distanceMod2));
                    scene.ctx?.stroke();
                }
            }
        }
    }
}


class Edge3{
    vertex1: Vertex3;
    vertex2: Vertex3;
    constructor(vertex1: Vertex3, vertex2: Vertex3){
        this.vertex1 = vertex1;
        this.vertex2 = vertex2;
    }
}

class Face{
    vertices: Vertex3[];
    edges: Edge3[];
    constructor(edges: Edge3[] = []){
        this.edges = edges;
        this.vertices = [];
    }
}

class Mesh{
    vertices: Vertex3[];
    faces: Face[];
    constructor(){
        this.vertices = [];
        this.faces = [];
    }
}

function moveQuery(): void{
    const strength: number = 0.1;
    document.addEventListener('keydown', (e) =>{
        switch (e.code){
            case 'KeyW':
                scene.camera.move(new Vector3(strength*-Math.sin(scene.camera.rotation), strength*Math.cos(scene.camera.rotation), 0));
                break
            case 'KeyA':
                scene.camera.move(new Vector3(-strength*Math.cos(scene.camera.rotation), strength*-Math.sin(scene.camera.rotation), 0));
                break
            case 'KeyS':
                scene.camera.move(new Vector3(strength*Math.sin(scene.camera.rotation), -strength*Math.cos(scene.camera.rotation), 0));
                break
            case 'KeyD':
                scene.camera.move(new Vector3(strength*Math.cos(scene.camera.rotation), strength*Math.sin(scene.camera.rotation), 0));
                break
            case 'Space':
                scene.camera.move(new Vector3(0, 0, -strength));
                
                break
            case 'ShiftRight':
            case 'ShiftLeft':
                scene.camera.move(new Vector3(0, 0, strength));
                
                break
            case 'Comma':
                scene.camera.rotate(10/360);
                break
            case 'Period':
                scene.camera.rotate(-10/360);
                break

            default:
                break

        }
    })
}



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
                mesh.vertices.push(new Vertex3(parseFloat(lines[i].split(' ')[1]), -parseFloat(lines[i].split(' ')[2]), vertexCounter, parseFloat(lines[i].split(' ')[3])));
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

                function objIndexToArrayIndex(i: number, length: number): number{
                    return i >= 0 ? i-1 : length+i;
                }

                faceInfo.map((value: string, index: number) => {
                    const rawIndex = parseInt(value.split("/")[0])
                    index = objIndexToArrayIndex(rawIndex, mesh.vertices.length)
                    const v = mesh.vertices.at(index)
                    if(v != undefined) face.vertices.push(v);
                });
                
                for(let j in face.vertices){
                    const idx: number = parseInt(j);
                    const v1: Vertex3|undefined = face.vertices.at(idx-1);
                    const v2: Vertex3|undefined = face.vertices.at(idx);

                    if(v1 != undefined && v2 != undefined){
                        face.edges.push(new Edge3(v1, v2));
                    }
                    
                }
                mesh.faces.push(face);

            default:
                break
        }
        
    }
    scene.meshList.push(mesh);
    scene.camera.draw();
    moveQuery();
}

const scene = new Scene;
const input = document.getElementById("input");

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
    input.blur();
})