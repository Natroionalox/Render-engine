var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Scene = /** @class */ (function () {
    function Scene(canvas, ctx, meshList, camera) {
        if (canvas === void 0) { canvas = document.getElementById("canvas"); }
        if (ctx === void 0) { ctx = canvas.getContext("2d"); }
        if (meshList === void 0) { meshList = []; }
        if (camera === void 0) { camera = new CameraOrtographic; }
        this.canvas = canvas;
        this.ctx = ctx;
        this.meshList = meshList;
        this.camera = camera;
    }
    Scene.prototype.clear = function () {
        var _a;
        (_a = this.ctx) === null || _a === void 0 ? void 0 : _a.clearRect(0, 0, this.canvas.width, this.canvas.height);
    };
    return Scene;
}());
var Object2D = /** @class */ (function () {
    function Object2D(x, y) {
        this.x = x;
        this.y = y;
    }
    return Object2D;
}());
var Vertex2 = /** @class */ (function (_super) {
    __extends(Vertex2, _super);
    function Vertex2(x, y, id) {
        var _this = _super.call(this, x, y) || this;
        _this.id = id;
        return _this;
    }
    return Vertex2;
}(Object2D));
var Vertex3 = /** @class */ (function (_super) {
    __extends(Vertex3, _super);
    function Vertex3(x, y, z, id) {
        var _this = _super.call(this, x, y, id) || this;
        _this.z = z;
        return _this;
    }
    return Vertex3;
}(Vertex2));
var Vector2 = /** @class */ (function (_super) {
    __extends(Vector2, _super);
    function Vector2(x, y) {
        return _super.call(this, x, y) || this;
    }
    return Vector2;
}(Object2D));
var Vector3 = /** @class */ (function (_super) {
    __extends(Vector3, _super);
    function Vector3(x, y, z) {
        var _this = _super.call(this, x, y) || this;
        _this.z = z;
        return _this;
    }
    return Vector3;
}(Vector2));
var CameraOrtographic = /** @class */ (function (_super) {
    __extends(CameraOrtographic, _super);
    function CameraOrtographic(x, y, zoom, rotation) {
        if (x === void 0) { x = 0; }
        if (y === void 0) { y = 0; }
        if (zoom === void 0) { zoom = 1; }
        if (rotation === void 0) { rotation = 0; }
        var _this = _super.call(this, x, y) || this;
        _this.rotation = rotation;
        _this.zoom = zoom;
        return _this;
    }
    CameraOrtographic.prototype.move = function (force) {
        this.x += force.x * this.zoom;
        this.y += force.y * this.zoom;
        this.zoom += force.z * this.zoom;
        this.draw();
    };
    CameraOrtographic.prototype.rotate = function (force) {
        this.rotation += force;
        this.draw();
    };
    CameraOrtographic.prototype.draw = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        scene.clear();
        (_a = scene.ctx) === null || _a === void 0 ? void 0 : _a.beginPath();
        (_b = scene.ctx) === null || _b === void 0 ? void 0 : _b.moveTo(0, (scene.canvas.height / 2));
        (_c = scene.ctx) === null || _c === void 0 ? void 0 : _c.lineTo((scene.canvas.width), (scene.canvas.height / 2));
        (_d = scene.ctx) === null || _d === void 0 ? void 0 : _d.stroke();
        var centreX = scene.canvas.width / 2;
        var centreY = scene.canvas.height / 2;
        for (var _i = 0, _j = scene.meshList; _i < _j.length; _i++) {
            var mesh = _j[_i];
            var distanceMod = -this.zoom / 100; /*+ potential vertice depth*/
            for (var _k = 0, _l = mesh.faces; _k < _l.length; _k++) {
                var face = _l[_k];
                for (var _m = 0, _o = face.edges; _m < _o.length; _m++) {
                    var edge = _o[_m];
                    var dx1 = ((edge.vertex1.x) - scene.camera.x);
                    var dy1 = ((edge.vertex1.y) - scene.camera.y);
                    var dx2 = ((edge.vertex2.x) - scene.camera.x);
                    var dy2 = ((edge.vertex2.y) - scene.camera.y);
                    (_e = scene.ctx) === null || _e === void 0 ? void 0 : _e.beginPath();
                    (_f = scene.ctx) === null || _f === void 0 ? void 0 : _f.moveTo(centreX + ((dx1 * Math.cos(this.rotation) - (dy1 * -Math.sin(this.rotation))) / distanceMod), centreY + ((dx1 * Math.sin(this.rotation) - (dy1 * Math.cos(this.rotation))) / distanceMod));
                    (_g = scene.ctx) === null || _g === void 0 ? void 0 : _g.lineTo(centreX + ((dx2 * Math.cos(this.rotation) - (dy2 * -Math.sin(this.rotation))) / distanceMod), centreY + ((dx2 * Math.sin(this.rotation) - (dy2 * Math.cos(this.rotation))) / distanceMod));
                    (_h = scene.ctx) === null || _h === void 0 ? void 0 : _h.stroke();
                }
            }
        }
    };
    return CameraOrtographic;
}(Object2D));
var Camera1Point = /** @class */ (function (_super) {
    __extends(Camera1Point, _super);
    function Camera1Point(x, y, z, rotation, focal) {
        if (x === void 0) { x = 0; }
        if (y === void 0) { y = 0; }
        if (z === void 0) { z = 1; }
        if (rotation === void 0) { rotation = 0; }
        if (focal === void 0) { focal = 4; }
        var _this = _super.call(this, x, y) || this;
        _this.rotation = rotation;
        _this.z = z;
        _this.focal = focal;
        return _this;
    }
    Camera1Point.prototype.move = function (force) {
        this.x += force.x * this.z;
        this.y += force.y * this.z;
        this.z += force.z;
        this.draw();
    };
    Camera1Point.prototype.rotate = function (force) {
        this.rotation += force;
        this.draw();
    };
    Camera1Point.prototype.draw = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        scene.clear();
        (_a = scene.ctx) === null || _a === void 0 ? void 0 : _a.beginPath();
        (_b = scene.ctx) === null || _b === void 0 ? void 0 : _b.moveTo(0, (scene.canvas.height / 2));
        (_c = scene.ctx) === null || _c === void 0 ? void 0 : _c.lineTo((scene.canvas.width), (scene.canvas.height / 2));
        (_d = scene.ctx) === null || _d === void 0 ? void 0 : _d.stroke();
        var centreX = scene.canvas.width / 2;
        var centreY = scene.canvas.height / 2;
        for (var _i = 0, _j = scene.meshList; _i < _j.length; _i++) {
            var mesh = _j[_i];
            for (var _k = 0, _l = mesh.faces; _k < _l.length; _k++) {
                var face = _l[_k];
                for (var _m = 0, _o = face.edges; _m < _o.length; _m++) {
                    var edge = _o[_m];
                    var distanceMod1 = this.focal / Math.abs(edge.vertex1.z - this.z);
                    var distanceMod2 = this.focal / Math.abs(edge.vertex2.z - this.z);
                    var dx1 = ((edge.vertex1.x) - scene.camera.x);
                    var dy1 = ((edge.vertex1.y) - scene.camera.y);
                    var dx2 = ((edge.vertex2.x) - scene.camera.x);
                    var dy2 = ((edge.vertex2.y) - scene.camera.y);
                    (_e = scene.ctx) === null || _e === void 0 ? void 0 : _e.beginPath();
                    (_f = scene.ctx) === null || _f === void 0 ? void 0 : _f.moveTo(centreX + ((dx1 * Math.cos(this.rotation) - (dy1 * -Math.sin(this.rotation))) * distanceMod1), centreY + ((dx1 * Math.sin(this.rotation) - (dy1 * Math.cos(this.rotation))) * distanceMod1));
                    (_g = scene.ctx) === null || _g === void 0 ? void 0 : _g.lineTo(centreX + ((dx2 * Math.cos(this.rotation) - (dy2 * -Math.sin(this.rotation))) * distanceMod2), centreY + ((dx2 * Math.sin(this.rotation) - (dy2 * Math.cos(this.rotation))) * distanceMod2));
                    (_h = scene.ctx) === null || _h === void 0 ? void 0 : _h.stroke();
                }
            }
        }
    };
    return Camera1Point;
}(Object2D));
var Edge3 = /** @class */ (function () {
    function Edge3(vertex1, vertex2) {
        this.vertex1 = vertex1;
        this.vertex2 = vertex2;
    }
    return Edge3;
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
function moveQuery() {
    var strength = 0.1;
    document.addEventListener('keydown', function (e) {
        switch (e.code) {
            case 'KeyW':
                scene.camera.move(new Vector3(strength * -Math.sin(scene.camera.rotation), strength * Math.cos(scene.camera.rotation), 0));
                break;
            case 'KeyA':
                scene.camera.move(new Vector3(-strength * Math.cos(scene.camera.rotation), strength * -Math.sin(scene.camera.rotation), 0));
                break;
            case 'KeyS':
                scene.camera.move(new Vector3(strength * Math.sin(scene.camera.rotation), -strength * Math.cos(scene.camera.rotation), 0));
                break;
            case 'KeyD':
                scene.camera.move(new Vector3(strength * Math.cos(scene.camera.rotation), strength * Math.sin(scene.camera.rotation), 0));
                break;
            case 'Space':
                scene.camera.move(new Vector3(0, 0, -strength));
                break;
            case 'ShiftRight':
            case 'ShiftLeft':
                scene.camera.move(new Vector3(0, 0, strength));
                break;
            case 'Comma':
                scene.camera.rotate(10 / 360);
                break;
            case 'Period':
                scene.camera.rotate(-10 / 360);
                break;
            default:
                break;
        }
    });
}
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
                mesh.vertices.push(new Vertex3(parseFloat(lines[i].split(' ')[1]), -parseFloat(lines[i].split(' ')[2]), vertexCounter, parseFloat(lines[i].split(' ')[3])));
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
                function objIndexToArrayIndex(i, length) {
                    return i >= 0 ? i - 1 : length + i;
                }
                faceInfo.map(function (value, index) {
                    var rawIndex = parseInt(value.split("/")[0]);
                    index = objIndexToArrayIndex(rawIndex, mesh.vertices.length);
                    var v = mesh.vertices.at(index);
                    if (v != undefined)
                        face_1.vertices.push(v);
                });
                for (var j in face_1.vertices) {
                    var idx = parseInt(j);
                    var v1 = face_1.vertices.at(idx - 1);
                    var v2 = face_1.vertices.at(idx);
                    if (v1 != undefined && v2 != undefined) {
                        face_1.edges.push(new Edge3(v1, v2));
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
    scene.meshList.push(mesh);
    scene.camera.draw();
    moveQuery();
}
var scene = new Scene;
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
    input.blur();
});
