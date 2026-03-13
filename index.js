var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");
function clear() {
    ctx === null || ctx === void 0 ? void 0 : ctx.clearRect(0, 0, canvas.width, canvas.height);
}
var input = document.getElementById("input");
input === null || input === void 0 ? void 0 : input.addEventListener('change', function (e) {
    var _a;
    var target = e.target;
    var file = (_a = target.files) === null || _a === void 0 ? void 0 : _a[0];
    if (!file)
        return;
    var fr = new FileReader();
    fr.readAsText(file);
    fr.onload = function (e) {
        if (typeof fr.result === "string") {
            newMesh(fr.result);
        }
        else
            console.error("Contents of file arent string type");
    };
});
function newMesh(inputValue) {
    var lines = inputValue.split(/[\r\n]+/);
    var mesh = new Mesh();
    var vertexCounter = 0;
    var _loop_1 = function (i) {
        switch (lines[i].split(" ")[0]) {
            case "#":
                //ignore comments
                break;
            case "mtllib":
                //ignore material name
                break;
            case "o":
                //ignore object name
                break;
            case "v":
                vertexCounter += 1;
                mesh.vertices.push(new Vertex2(parseFloat(lines[i].split(' ')[1]), parseFloat(lines[i].split(' ')[2]), vertexCounter /*, lines[i].split(' ')[3]*/));
                break;
            case "vn":
                //ignore normals for now
                break;
            case "vt":
                //ignore textures
                break;
            case "s":
                //ignore smoothing
                break;
            case "usemtl":
                //ignore material
                break;
            case "f":
                var faceInfo = lines[i].replace(/(f ?)/, "").split(" ");
                var face_1 = new Face();
                faceInfo.map(function (value, index) {
                    face_1.vertices.push(mesh.vertices[parseInt(value[0]) - 1]);
                });
                for (var j in face_1.vertices) {
                    var idx = parseInt(j);
                    var v1 = face_1.vertices.at(idx - 1);
                    var v2 = face_1.vertices.at(idx);
                    if (v1 != undefined && v2 != undefined) {
                        face_1.edges.push(new Edge2(v1, v2));
                    }
                }
                mesh.faces.push(face_1);
            default:
                break;
        }
    };
    for (var i in lines) {
        _loop_1(i);
    }
    console.log(mesh);
}
var Vertex2 = /** @class */ (function () {
    function Vertex2(x, y, id) {
        this.x = x;
        this.y = y;
        this.id = id;
    }
    return Vertex2;
}());
var Edge2 = /** @class */ (function () {
    function Edge2(vertex1, vertex2) {
        this.vertex1 = vertex1;
        this.vertex2 = vertex2;
    }
    return Edge2;
}());
var Face = /** @class */ (function () {
    function Face(edges) {
        if (edges === void 0) { edges = []; }
        this.edges = edges;
        this.vertices = [];
    }
    return Face;
}());
var Mesh = /** @class */ (function () {
    function Mesh() {
        this.vertices = [];
        this.faces = [];
    }
    return Mesh;
}());
