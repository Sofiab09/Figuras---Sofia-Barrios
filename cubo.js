var escenaC = new THREE.Scene();
var camaraC = new THREE.PerspectiveCamera(45,1,0.1,1000);
var renderC = new THREE.WebGLRenderer({canvas: document.getElementById("cuboMini")});
renderC.setSize(180,180);
renderC.setClearColor(0xffffff);

var luzC = new THREE.PointLight(0xffffff);
luzC.position.set(5,5,5);
escenaC.add(luzC);

var cuboMini = new THREE.Mesh(new THREE.BoxGeometry(1.5,1.5,1.5), new THREE.MeshStandardMaterial({color:"#FF69B4"}));
escenaC.add(cuboMini);

camaraC.position.z = 3;

function animarCubo(){
    cuboMini.rotation.y += 0.01;
    renderC.render(escenaC, camaraC);
    requestAnimationFrame(animarCubo);
}
animarCubo();
