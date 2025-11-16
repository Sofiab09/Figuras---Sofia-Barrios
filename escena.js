var escena = new THREE.Scene();
var camara = new THREE.PerspectiveCamera(45, 3, 0.1, 1000);
var render = new THREE.WebGLRenderer();
render.setSize(900, 300);
render.setClearColor(0xffffff);
document.getElementById("grande").appendChild(render.domElement);

var luz = new THREE.PointLight(0xffffff);
luz.position.set(10,10,10);
escena.add(luz);

var mEsfera = new THREE.Mesh(new THREE.SphereGeometry(1,32,32), new THREE.MeshStandardMaterial({color:"#800020"}));
mEsfera.position.x = -3;
escena.add(mEsfera);

var mCubo = new THREE.Mesh(new THREE.BoxGeometry(2,2,2), new THREE.MeshStandardMaterial({color:"#FF69B4"}));
escena.add(mCubo);

var mPiramide = new THREE.Mesh(new THREE.ConeGeometry(1.5,2,4), new THREE.MeshStandardMaterial({color:"#00FFC8"}));
mPiramide.position.x = 3;
escena.add(mPiramide);

camara.position.z = 6;

function animar(){
    mEsfera.rotation.y += 0.01;
    mCubo.rotation.y += 0.01;
    mPiramide.rotation.y += 0.01;
    render.render(escena, camara);
    requestAnimationFrame(animar);
}
animar();
