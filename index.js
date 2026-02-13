var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");

function clear(){
    ctx.clearRect(0,0,canvas.width, canvas.height)
}

let input = document.getElementById("input")

input.addEventListener('change', (e) => {
    let file = e.target.files[0];
    let fr = new FileReader();
    fr.onload = e => {
        console.log(fr.result)
    }
    fr.readAsText(file)
})




class Vertex {
    constructor(x, y, z){
        this.x = x;
        this.y = y;
        this.id = `${x};${y}`
    }
}

class Tri{
    constructor(){
        this.verticeArray = []
    }
}

class Mesh{
    constructor(){
        this.tris = []
    }
}

