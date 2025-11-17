var offsetX = -0.4;
var offsetY = -0.5;

var N1 = [-1.4, 0.0 + offsetY, 0.0];
var N2 = [-1.4, 1.0 + offsetY, 0.0];
var N3 = [-1.1, 0.0 + offsetY, 0.0];
var N4 = [-1.1, 1.0 + offsetY, 0.0];
var N5 = [-1.5, 0.0 + offsetY, 0.0];
var N6 = [-1.5, 1.0 + offsetY, 0.0];
var N7 = [-1.0, 0.0 + offsetY, 0.0];
var N8 = [-1.0, 1.0 + offsetY, 0.0];

var N9 = [-1.4, 0.0 + offsetY, -0.2];
var N10 = [-1.4, 1.0 + offsetY, -0.2];
var N11 = [-1.1, 0.0 + offsetY, -0.2];
var N12 = [-1.1, 1.0 + offsetY, -0.2];
var N13 = [-1.5, 0.0 + offsetY, -0.2];
var N14 = [-1.5, 1.0 + offsetY, -0.2];
var N15 = [-1.0, 0.0 + offsetY, -0.2];
var N16 = [-1.0, 1.0 + offsetY, -0.2];

var linesN = [
    ...N1, ...N2,
    ...N3, ...N4,
    ...N5, ...N6,
    ...N7, ...N8,

    ...N1, ...N5,
    ...N2, ...N6,
    ...N3, ...N7,
    ...N4, ...N8,

    ...N9, ...N10,
    ...N11, ...N12,
    ...N13, ...N14,
    ...N15, ...N16,

    ...N9, ...N13,
    ...N10, ...N14,
    ...N11, ...N15,
    ...N12, ...N16,

    ...N1, ...N9,
    ...N2, ...N10,
    ...N3, ...N11,
    ...N4, ...N12,

    ...N5, ...N13,
    ...N6, ...N14,
    ...N7, ...N15,
    ...N8, ...N16,

    ...N6, ...N3,
    ...N2, ...N7,
    ...N14, ...N11,
    ...N10, ...N15
];

var verticesN = [
    ...N1, ...N2, ...N3, ...N4,
    ...N5, ...N6, ...N7, ...N8,
    ...N9, ...N10, ...N11, ...N12,
    ...N13, ...N14, ...N15, ...N16
];

var facesN = [
    0,1,4,
    1,5,4,
    2,3,6,
    3,7,6,

    8,9,12,
    9,13,12,
    10,11,14,
    11,15,14,

    0,1,8,
    1,9,8,
    2,3,10,
    3,11,10,

    4,5,12,
    5,13,12,
    6,7,14,
    7,15,14,

    0,4,8,
    4,12,8,
    1,5,9,
    5,13,9,

    2,6,10,
    6,14,10,
    3,7,11,
    7,15,11,

    6,9,14,
    1,6,14,
    2,10,5,
    5,10,13,

    9,13,10,
    9,10,14,
    1,2,5,
    1,5,6
];

var A1 = [-0.1 + offsetX, 1.0 + offsetY, 0.0];
var A2 = [0.1 + offsetX, 1.0 + offsetY, 0.0];
var A3 = [-0.5 + offsetX, 0.0 + offsetY, 0.0];
var A4 = [-0.3 + offsetX, 0.0 + offsetY, 0.0];
var A5 = [0.5 + offsetX, 0.0 + offsetY, 0.0];
var A6 = [0.3 + offsetX, 0.0 + offsetY, 0.0];
var A7 = [-0.2 + offsetX, 0.25 + offsetY, 0.0];
var A8 = [0.2 + offsetX, 0.25 + offsetY, 0.0];
var A9 = [0.0 + offsetX, 0.75 + offsetY, 0.];

var A10 = [-0.1 + offsetX, 1.0 + offsetY, -0.2];
var A11 = [0.1 + offsetX, 1.0 + offsetY, -0.2];
var A12 = [-0.5 + offsetX, 0.0 + offsetY, -0.2];
var A13 = [-0.3 + offsetX, 0.0 + offsetY, -0.2];
var A14 = [0.5 + offsetX, 0.0 + offsetY, -0.2];
var A15 = [0.3 + offsetX, 0.0 + offsetY, -0.2];
var A16 = [-0.2 + offsetX, 0.25 + offsetY, -0.2];
var A17 = [0.2 + offsetX, 0.25 + offsetY, -0.2];
var A18 = [0.0 + offsetX, 0.75 + offsetY, -0.2];


var linesA = [
    ...A1, ...A2,
    ...A10, ...A11,
    ...A1, ...A10,
    ...A2, ...A11,

    ...A3, ...A4,
    ...A12, ...A13,
    ...A3, ...A12,
    ...A4, ...A13,

    ...A5, ...A6,
    ...A14, ...A15,
    ...A5, ...A14,
    ...A6, ...A15,

    ...A7, ...A8,
    ...A16, ...A17,
    ...A7, ...A16,
    ...A8, ...A17,

    ...A1, ...A3,
    ...A2, ...A5,
    ...A4, ...A9,
    ...A6, ...A9,

    ...A10, ...A12,
    ...A11, ...A14,
    ...A13, ...A18,
    ...A15, ...A18
];

var verticesA = [
    ...A1, ...A2, ...A3, ...A4, ...A5, ...A6, ...A7, ...A8, ...A9,
    ...A10, ...A11, ...A12, ...A13, ...A14, ...A15, ...A16, ...A17, ...A18
];

var facesA = [
    0,1,9,
    1,9,10,
    6,7,15,
    7,15,16,

    2,3,11,
    3,11,12,
    4,5,13,
    5,13,14,

    0,1,2,
    1,2,3,
    9,10,11,
    10,11,12,

    0,1,4,
    1,4,5,
    9,10,13,
    10,13,14,

    0,2,9,
    2,9,11,
    1,3,10,
    3,10,12,

    1,4,10,
    4,10,13,
    5,7,14,
    7,14,16,

    8,17,5,
    8,17,15,
    8,17,3,
    8,17,12
];

var T1 = [2.0 + offsetX, 1.0 + offsetY, 0.0];
var T2 = [1.3 + offsetX, 1.0 + offsetY, 0.0];
var T3 = [2.0 + offsetX, 0.8 + offsetY, 0.0];
var T4 = [1.3 + offsetX, 0.8 + offsetY, 0.0];

var T5 = [2.0 + offsetX, 1.0 + offsetY, -0.2];
var T6 = [1.3 + offsetX, 1.0 + offsetY, -0.2];
var T7 = [2.0 + offsetX, 0.8 + offsetY, -0.2];
var T8 = [1.3 + offsetX, 0.8 + offsetY, -0.2];

var T9 = [1.3 + offsetX, 0.0 + offsetY, 0.0];
var T10 = [1.5 + offsetX, 0.0 + offsetY, 0.0];
var T11 = [1.3 + offsetX, 0.0 + offsetY, -0.2];
var T12 = [1.5 + offsetX, 0.0 + offsetY, -0.2];

var linesT = [
    ...T1, ...T2,
    ...T2, ...T4,
    ...T3, ...T4,
    ...T3, ...T1,

    ...T5, ...T6,
    ...T6, ...T8,
    ...T7, ...T8,
    ...T7, ...T5,

    ...T1, ...T5,
    ...T2, ...T6,
    ...T3, ...T7,
    ...T4, ...T8,

    ...T9, ...T10,
    ...T11, ...T12,
    ...T9, ...T11,
    ...T10, ...T12,

    ...T1, ...T9,
    ...T3, ...T10,
    ...T5, ...T11,
    ...T7, ...T12
];

var verticesT = [
    ...T1, ...T2, ...T3, ...T4,
    ...T5, ...T6, ...T7, ...T8,
    ...T9, ...T10, ...T11, ...T12
];

var facesT = [
    0,1,4,
    1,5,4,
    2,3,6,
    3,7,6,

    0,2,4,
    2,6,4,
    1,3,5,
    3,7,5,

    0,1,6,
    1,5,6,
    0,2,3,
    0,3,7,

    8,9,10,
    9,11,10,

    0,2,8,
    2,8,9,
    4,6,10,
    6,10,11,

    2,6,9,
    6,9,11,
    0,4,8,
    4,8,10
];

var lines = [...linesN, ...linesA, ...linesT];

var vertices = [...verticesN, ...verticesA, ...verticesT];

var faces = [];

faces.push(...facesN);

var offsetA = verticesN.length/3;
faces.push(...facesA.map(i => i + offsetA));

var offsetT = offsetA + verticesA.length/3;
faces.push(...facesT.map(i => i + offsetT));

var lineColors = [];
for (let i = 0; i < linesN.length/3; i++){ lineColors.push(1,0,1); }
for (let i = 0; i < linesA.length/3; i++){ lineColors.push(1,0,1); }
for (let i = 0; i < linesT.length/3; i++){ lineColors.push(1,0,1); }

var faceColors = [];
for (let i = 0; i < verticesN.length/3; i++){ faceColors.push(0,0,1); }
for (let i = 0; i < verticesA.length/3; i++){ faceColors.push(0,0,1); }
for (let i = 0; i < verticesT.length/3; i++){ faceColors.push(0,0,1); }

var scale = 0.5;

for (let i = 0; i < lines.length; i++) {
  lines[i] *= scale;
}

for (let i = 0; i < vertices.length; i++) {
  vertices[i] *= scale;
}