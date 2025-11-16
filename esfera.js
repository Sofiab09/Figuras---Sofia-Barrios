var escenaE = new THREE.Scene();
var camaraE = new THREE.PerspectiveCamera(45,1,0.1,1000);
var renderE = new THREE.WebGLRenderer({canvas: document.getElementById("esferaMini")});
renderE.setSize(200,180);
renderE.setClearColor(0xffffff);


var luzE = new THREE.PointLight(0xffffff);
luzE.position.set(5,5,5);
escenaE.add(luzE);

var esferaMini = new THREE.Mesh(new THREE.SphereGeometry(1,32,32), new THREE.MeshStandardMaterial({color:"#800020"}));
escenaE.add(esferaMini);

camaraE.position.z = 3;

function animarEsfera(){
    esferaMini.rotation.y += 0.01;
    renderE.render(escenaE, camaraE);
    requestAnimationFrame(animarEsfera);
}
animarEsfera();
