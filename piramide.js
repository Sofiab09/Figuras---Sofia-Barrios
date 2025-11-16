var escenaP = new THREE.Scene();
var camaraP = new THREE.PerspectiveCamera(45,1,0.1,1000);
var renderP = new THREE.WebGLRenderer({canvas: document.getElementById("piramideMini")});
renderP.setSize(180,180);
renderP.setClearColor(0xffffff);

var luzP = new THREE.PointLight(0xffffff);
luzP.position.set(5,5,5);
escenaP.add(luzP);

var piramideMini = new THREE.Mesh(new THREE.ConeGeometry(1.3,2,4), new THREE.MeshStandardMaterial({color:"#00FFC8"}));
escenaP.add(piramideMini);

camaraP.position.z = 3;

function animarPiramide(){
    piramideMini.rotation.y += 0.01;
    renderP.render(escenaP, camaraP);
    requestAnimationFrame(animarPiramide);
}
animarPiramide();
